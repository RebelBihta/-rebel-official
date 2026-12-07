import {
  generateAuthenticationOptions,
  generateRegistrationOptions,
  verifyAuthenticationResponse,
  verifyRegistrationResponse,
} from "@simplewebauthn/server";
import { AuthState } from "./auth-state";

interface Env {
  DB: D1Database;
  AUTH_STATE: DurableObjectNamespace;
  SITE_ORIGIN: string;
  RP_ID: string;
  RP_NAME: string;
}
type Json = Record<string, unknown>;

const json = (data: Json, status = 200, origin = "") => new Response(JSON.stringify(data), {
  status,
  headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store, max-age=0",
    "pragma": "no-cache",
    ...(origin ? { "access-control-allow-origin": origin, "vary": "Origin" } : {}),
    "x-content-type-options": "nosniff",
    "referrer-policy": "no-referrer",
  },
});
const randomBytes = (length: number) => crypto.getRandomValues(new Uint8Array(length));
const b64url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
const fromB64url = (value: string) => {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - value.length % 4) % 4);
  return Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
};
const hash = async (value: string) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
const parseBody = async (request: Request): Promise<Json | null> => {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 65536) return null;
  try {
    const raw = await request.text();
    if (raw.length > 65536) return null;
    const value = JSON.parse(raw);
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch { return null; }
};
const stateStub = (env: Env, key: string) => env.AUTH_STATE.get(env.AUTH_STATE.idFromName(key));
const consumeRate = async (env: Env, ip: string, key: string, limit: number, windowMs: number) => {
  const response = await stateStub(env, "ip:" + ip).fetch("https://auth-state/rate/check", {
    method: "POST", body: JSON.stringify({ key, limit, windowMs }),
  });
  if (!response.ok) return false;
  const result = await response.json() as { allowed: boolean };
  return result.allowed === true;
};
const saveChallenge = async (env: Env, id: string, record: Record<string, unknown>) => {
  const response = await stateStub(env, "challenge:" + id).fetch("https://auth-state/challenge/put", {
    method: "POST", body: JSON.stringify(record),
  });
  if (!response.ok) throw new Error("Unable to save authentication challenge");
};
const takeChallenge = async (env: Env, id: string) => {
  const response = await stateStub(env, "challenge:" + id).fetch("https://auth-state/challenge/consume", { method: "POST" });
  if (!response.ok) return null;
  return await response.json() as Record<string, unknown>;
};
const getIp = (request: Request) => request.headers.get("CF-Connecting-IP") || "unknown";
const createSession = async (env: Env, userId: string) => {
  const token = b64url(randomBytes(32));
  const now = Math.floor(Date.now() / 1000);
  const expires = now + 60 * 60 * 24 * 30;
  const sessionId = crypto.randomUUID();
  await env.DB.prepare(
    "INSERT INTO sessions (id,user_id,token_hash,created_at,expires_at,last_seen_at) VALUES (?,?,?,?,?,?)"
  ).bind(sessionId, userId, await hash(token), now, expires, now).run();
  return { token, expiresAt: expires };
};
const authenticate = async (request: Request, env: Env) => {
  const header = request.headers.get("Authorization") || "";
  if (!header.startsWith("Bearer ") || header.length > 256) return null;
  const token = header.slice(7);
  if (!/^[A-Za-z0-9_-]{40,60}$/.test(token)) return null;
  const now = Math.floor(Date.now() / 1000);
  const session = await env.DB.prepare(
    "SELECT s.id AS session_id,s.user_id,s.last_seen_at,u.username,u.display_name,u.avatar_object_key FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.revoked_at IS NULL AND s.expires_at>? AND u.disabled_at IS NULL LIMIT 1"
  ).bind(await hash(token), now).first<Record<string, unknown>>();
  if (!session) return null;
  if (now - Number(session.last_seen_at || 0) >= 300) {
    await env.DB.prepare("UPDATE sessions SET last_seen_at=? WHERE id=?").bind(now, session.session_id).run();
  }
  return session;
};
const allowedOrigin = (request: Request, env: Env) => request.headers.get("Origin") === env.SITE_ORIGIN;

async function handle(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const origin = request.headers.get("Origin") || "";
  if (request.method === "OPTIONS") {
    if (origin !== env.SITE_ORIGIN) return new Response(null, { status: 403 });
    return new Response(null, { status: 204, headers: {
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "GET, POST, DELETE, OPTIONS",
      "access-control-allow-headers": "content-type, authorization",
      "access-control-max-age": "600",
      "vary": "Origin",
    }});
  }
  if (!env.SITE_ORIGIN || !env.RP_ID || origin !== env.SITE_ORIGIN) return json({ error: "Origin not allowed" }, 403);
  if (url.pathname === "/health" && request.method === "GET") return json({ ok: true, service: "REBEL CONNECT API", stage: "passkey-foundation" }, 200, origin);

  if (url.pathname === "/v1/auth/passkey/register/options" && request.method === "POST") {
    if (!(await consumeRate(env, getIp(request), "register", 8, 15 * 60 * 1000))) return json({ error: "Too many attempts. Try again later." }, 429, origin);
    const body = await parseBody(request);
    const username = typeof body?.username === "string" ? body.username.trim().toLowerCase() : "";
    const displayName = typeof body?.displayName === "string" ? body.displayName.trim() : "";
    if (!/^[a-z0-9_]{3,24}$/.test(username) || displayName.length < 1 || displayName.length > 48) return json({ error: "Invalid username or display name." }, 400, origin);
    const exists = await env.DB.prepare("SELECT 1 FROM users WHERE username=? COLLATE NOCASE LIMIT 1").bind(username).first();
    if (exists) return json({ error: "Username is unavailable." }, 409, origin);
    const userId = crypto.randomUUID();
    const webauthnUserId = b64url(randomBytes(32));
    const options = await generateRegistrationOptions({
      rpName: env.RP_NAME || "REBEL CONNECT",
      rpID: env.RP_ID,
      userName: username,
      userDisplayName: displayName,
      userID: fromB64url(webauthnUserId),
      attestationType: "none",
      authenticatorSelection: { residentKey: "required", userVerification: "required" },
      supportedAlgorithmIDs: [-7, -257],
    });
    const challengeId = crypto.randomUUID();
    await saveChallenge(env, challengeId, {
      challenge: options.challenge, flow: "registration", userId, username, displayName, webauthnUserId,
      expiresAt: Date.now() + 5 * 60 * 1000,
    });
    return json({ challengeId, options }, 200, origin);
  }

  if (url.pathname === "/v1/auth/passkey/register/verify" && request.method === "POST") {
    if (!(await consumeRate(env, getIp(request), "register-verify", 8, 15 * 60 * 1000))) return json({ error: "Too many attempts." }, 429, origin);
    const body = await parseBody(request);
    if (typeof body?.challengeId !== "string" || !/^[0-9a-f-]{36}$/i.test(body.challengeId) || !body.response || typeof body.response !== "object") return json({ error: "Invalid request." }, 400, origin);
    const saved = await takeChallenge(env, body.challengeId);
    if (!saved || saved.flow !== "registration" || typeof saved.challenge !== "string" || typeof saved.userId !== "string" || typeof saved.username !== "string" || typeof saved.displayName !== "string" || typeof saved.webauthnUserId !== "string") return json({ error: "Challenge expired or already used." }, 410, origin);
    try {
      const verification = await verifyRegistrationResponse({
        response: body.response as never,
        expectedChallenge: saved.challenge,
        expectedOrigin: env.SITE_ORIGIN,
        expectedRPID: env.RP_ID,
        requireUserVerification: true,
      });
      if (!verification.verified || !verification.registrationInfo) return json({ error: "Passkey verification failed." }, 400, origin);
      const credential = verification.registrationInfo.credential;
      const now = Math.floor(Date.now() / 1000);
      await env.DB.batch([
        env.DB.prepare("INSERT INTO users (id,username,display_name,created_at,updated_at) VALUES (?,?,?,?,?)")
          .bind(saved.userId, saved.username, saved.displayName, now, now),
        env.DB.prepare("INSERT INTO passkey_credentials (credential_id,user_id,webauthn_user_id,public_key,sign_count,transports_json,created_at,last_used_at) VALUES (?,?,?,?,?,?,?,?)")
          .bind(credential.id, saved.userId, saved.webauthnUserId, credential.publicKey, credential.counter, JSON.stringify(credential.transports || []), now, now),
      ]);
      const session = await createSession(env, saved.userId);
      return json({ ok: true, user: { id: saved.userId, username: saved.username, displayName: saved.displayName }, ...session }, 201, origin);
    } catch {
      return json({ error: "Could not complete passkey registration. Try a different username or start again." }, 400, origin);
    }
  }

  if (url.pathname === "/v1/auth/passkey/login/options" && request.method === "POST") {
    if (!(await consumeRate(env, getIp(request), "login", 12, 15 * 60 * 1000))) return json({ error: "Too many attempts. Try again later." }, 429, origin);
    const options = await generateAuthenticationOptions({ rpID: env.RP_ID, userVerification: "required" });
    const challengeId = crypto.randomUUID();
    await saveChallenge(env, challengeId, { challenge: options.challenge, flow: "authentication", ip: getIp(request), expiresAt: Date.now() + 5 * 60 * 1000 });
    return json({ challengeId, options }, 200, origin);
  }

  if (url.pathname === "/v1/auth/passkey/login/verify" && request.method === "POST") {
    if (!(await consumeRate(env, getIp(request), "login-verify", 12, 15 * 60 * 1000))) return json({ error: "Too many attempts." }, 429, origin);
    const body = await parseBody(request);
    if (typeof body?.challengeId !== "string" || !/^[0-9a-f-]{36}$/i.test(body.challengeId) || !body.response || typeof body.response !== "object" || typeof (body.response as Record<string, unknown>).id !== "string" || ((body.response as Record<string, unknown>).id as string).length > 2048) return json({ error: "Invalid request." }, 400, origin);
    const saved = await takeChallenge(env, body.challengeId);
    if (!saved || saved.flow !== "authentication" || saved.ip !== getIp(request) || typeof saved.challenge !== "string") return json({ error: "Challenge expired or already used." }, 410, origin);
    const credentialId = (body.response as Record<string, unknown>).id as string;
    const record = await env.DB.prepare(
      "SELECT c.credential_id,c.user_id,c.webauthn_user_id,c.public_key,c.sign_count,c.transports_json,u.username,u.display_name FROM passkey_credentials c JOIN users u ON u.id=c.user_id WHERE c.credential_id=? AND u.disabled_at IS NULL LIMIT 1"
    ).bind(credentialId).first<Record<string, unknown>>();
    if (!record) return json({ error: "Passkey not recognized." }, 401, origin);
    const assertion = body.response as Record<string, unknown>;
    const assertionData = assertion.response as Record<string, unknown> | undefined;
    if (typeof assertionData?.userHandle !== "string" || assertionData.userHandle !== record.webauthn_user_id) return json({ error: "Passkey account handle mismatch." }, 401, origin);
    try {
      const verification = await verifyAuthenticationResponse({
        response: body.response as never,
        expectedChallenge: saved.challenge,
        expectedOrigin: env.SITE_ORIGIN,
        expectedRPID: env.RP_ID,
        requireUserVerification: true,
        credential: {
          id: String(record.credential_id),
          publicKey: new Uint8Array(record.public_key as ArrayBuffer),
          counter: Number(record.sign_count),
          transports: JSON.parse(String(record.transports_json || "[]")),
        },
      });
      if (!verification.verified) return json({ error: "Passkey verification failed." }, 401, origin);
      const now = Math.floor(Date.now() / 1000);
      await env.DB.prepare("UPDATE passkey_credentials SET sign_count=?,last_used_at=? WHERE credential_id=?")
        .bind(verification.authenticationInfo.newCounter, now, credentialId).run();
      const session = await createSession(env, String(record.user_id));
      return json({ ok: true, user: { id: record.user_id, username: record.username, displayName: record.display_name }, ...session }, 200, origin);
    } catch {
      return json({ error: "Passkey verification failed." }, 401, origin);
    }
  }

  if (url.pathname === "/v1/me" && request.method === "GET") {
    if (!(await consumeRate(env, getIp(request), "me", 60, 60 * 1000))) return json({ error: "Too many requests." }, 429, origin);
    const session = await authenticate(request, env);
    if (!session) return json({ error: "Authentication required." }, 401, origin);
    return json({ user: { id: session.user_id, username: session.username, displayName: session.display_name, avatarObjectKey: session.avatar_object_key || null } }, 200, origin);
  }

  if (url.pathname === "/v1/auth/logout" && request.method === "POST") {
    const header = request.headers.get("Authorization") || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : "";
    if (token) await env.DB.prepare("UPDATE sessions SET revoked_at=? WHERE token_hash=? AND revoked_at IS NULL")
      .bind(Math.floor(Date.now() / 1000), await hash(token)).run();
    return json({ ok: true }, 200, origin);
  }

  return json({ error: "Not found." }, 404, origin);
}

export { AuthState };
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    try { return await handle(request, env); }
    catch { return json({ error: "Service temporarily unavailable." }, 503); }
  },
};
