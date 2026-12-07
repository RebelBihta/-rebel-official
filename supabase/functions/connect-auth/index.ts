import { createClient } from "npm:@supabase/supabase-js@2";
import { createRemoteJWKSet, jwtVerify, SignJWT } from "npm:jose@5.9.6";

const cors = {
  "Access-Control-Allow-Origin": Deno.env.get("CONNECT_ALLOWED_ORIGIN") ?? "https://rebelbihta.github.io",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin"
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" } });
const jwks = createRemoteJWKSet(new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"));
const hex = (bytes: Uint8Array) => Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
async function sha256(value: string) {
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value))));
}
function required(name: string) {
  const value = Deno.env.get(name);
  if (!value) throw new Error("Missing server environment setting: " + name);
  return value;
}
Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "POST required" }, 405);
  try {
    const projectId = required("FIREBASE_PROJECT_ID");
    const authHeader = req.headers.get("Authorization") ?? "";
    const firebaseToken = authHeader.replace(/^Bearer\s+/i, "");
    if (!firebaseToken || firebaseToken === authHeader) return json({ error: "Firebase ID token required" }, 401);
    const verified = await jwtVerify(firebaseToken, jwks, {
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId
    });
    const uid = String(verified.payload.sub ?? "");
    if (!uid || uid.length > 128) return json({ error: "Invalid identity" }, 401);

    const supabaseUrl = required("SUPABASE_URL");
    const serviceKey = required("SUPABASE_SERVICE_ROLE_KEY");
    const jwtSecret = required("SUPABASE_JWT_SECRET");
    const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    // Opportunistic expiry cleanup; chat payloads are never written to Postgres.
    await Promise.all([
      admin.from("connect_invites").delete().lt("expires_at", new Date().toISOString()),
      admin.from("connect_sessions").delete().lt("expires_at", new Date().toISOString())
    ]);

    const body = await req.json();
    const action = String(body.action ?? "");
    let sessionId = "";\n    let peerUid = "";
    if (action === "create_invite") {
      const { data: openInvites, error: limitError } = await admin.from("connect_invites").select("id")
        .eq("created_by", uid).gt("expires_at", new Date().toISOString()).limit(3);
      if (limitError) throw limitError;
      if ((openInvites ?? []).length >= 3) return json({ error: "You already have three active invites. Wait for them to expire." }, 429);
      const inviteCode = hex(crypto.getRandomValues(new Uint8Array(24)));
      const id = crypto.randomUUID();
      const { error } = await admin.from("connect_invites").insert({
        id, code_hash: await sha256(inviteCode), created_by: uid,
        expires_at: new Date(Date.now() + 5 * 60 * 1000).toISOString()
      });
      if (error) throw error;
      return json({ invite_code: inviteCode, session_id: id, expires_in_seconds: 300 });
    }
    if (action === "accept_invite") {
      const code = String(body.invite_code ?? "").trim().toLowerCase();
      if (!/^[a-f0-9]{48}$/.test(code)) return json({ error: "Invite code format is invalid" }, 400);
      const { data, error } = await admin.rpc("connect_accept_invite", {
        p_code_hash: await sha256(code), p_user_id: uid
      });
      if (error) return json({ error: "Invite invalid, expired, or already used" }, 400);
      sessionId = String(data);
      const { data: accepted, error: acceptedError } = await admin.from("connect_sessions").select("user_a,user_b").eq("id", sessionId).maybeSingle();
      if (acceptedError || !accepted) return json({ error: "Session could not be loaded" }, 503);
      peerUid = accepted.user_a === uid ? accepted.user_b : accepted.user_a;
    } else if (action === "refresh_token" || action === "get_ice") {
      sessionId = String(body.session_id ?? "");
      if (!/^[0-9a-f-]{36}$/i.test(sessionId)) return json({ error: "Invalid session" }, 400);
      const { data, error } = await admin.from("connect_sessions").select("id,user_a,user_b")
        .eq("id", sessionId).gt("expires_at", new Date().toISOString()).maybeSingle();
      if (error || !data || (data.user_a !== uid && data.user_b !== uid)) return json({ error: "Session not active" }, 403);
      peerUid = data.user_a === uid ? data.user_b : data.user_a;
      if (action === "get_ice") {
        const iceServers: Array<Record<string, unknown>> = [{ urls: ["stun:stun.l.google.com:19302"] }];
        const turnUrls = (Deno.env.get("TURN_URLS") ?? "").split(",").map(v => v.trim()).filter(Boolean);
        const turnSecret = Deno.env.get("TURN_SHARED_SECRET");
        if (turnUrls.length && turnSecret) {
          const expiry = Math.floor(Date.now() / 1000) + 10 * 60;
          const username = `${expiry}:${uid}`;
          const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(turnSecret), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
          const signature = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(username)));
          const credential = btoa(String.fromCharCode(...signature));
          iceServers.push({ urls: turnUrls, username, credential });
        }
        return json({ ice_servers: iceServers, peer_uid: peerUid });
      }
    } else {
      return json({ error: "Unknown action" }, 400);
    }

    const now = Math.floor(Date.now() / 1000);
    const realtimeToken = await new SignJWT({ role: "authenticated", aud: "authenticated", firebase_uid: uid, connect_session: sessionId })
      .setProtectedHeader({ alg: "HS256", typ: "JWT" })
      .setSubject(uid).setIssuedAt(now).setExpirationTime(now + 10 * 60)
      .sign(new TextEncoder().encode(jwtSecret));
    return json({ session_id: sessionId, peer_uid: peerUid, realtime_token: realtimeToken, expires_in_seconds: 600 });
  } catch (error) {
    console.error("connect-auth failure", error instanceof Error ? error.message : "unknown");
    return json({ error: "Authentication service unavailable" }, 503);
  }
});
