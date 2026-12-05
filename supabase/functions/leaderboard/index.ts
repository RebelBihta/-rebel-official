const corsHeaders = {
  "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") || "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json",
  "Vary": "Origin"
};
const games = new Set([
  "street-racer","traffic-dodge","police-escape","snake","tic-tac-toe","2048","flappy","reaction","memory",
  "realm-axe-throw","realm-rune-memory","realm-frost-survival","realm-haunted-escape","realm-hidden-object",
  "realm-midnight-survival","realm-ember-leap","realm-dragon-duel","realm-gravity-drift","realm-meteor-shield"
]);
const limits = new Map<string, { start: number; count: number }>();
function reply(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: corsHeaders });
}
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "GET" && req.method !== "POST") return reply({ error: "Method not allowed" }, 405);
  const base = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!base || !key) return reply({ error: "Leaderboard backend is not configured" }, 503);
  const origin = req.headers.get("origin") || "";
  const allowed = Deno.env.get("ALLOWED_ORIGIN");
  if (allowed && origin && origin !== allowed) return reply({ error: "Origin not allowed" }, 403);
  const headers = { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" };
  const table = base.replace(/\/$/, "") + "/rest/v1/arcade_scores";
  if (req.method === "GET") {
    const url = new URL(req.url);
    const game = url.searchParams.get("game") || "";
    if (!games.has(game)) return reply({ error: "Unknown game" }, 400);
    const order = game === "reaction" ? "score.asc,created_at.asc" : "score.desc,created_at.asc";
    const endpoint = table + "?select=nickname,score,created_at&game=eq." + encodeURIComponent(game) + "&order=" + encodeURIComponent(order) + "&limit=10";
    const response = await fetch(endpoint, { headers });
    if (!response.ok) return reply({ error: "Leaderboard query failed" }, 502);
    const scores = await response.json();
    return reply({ scores });
  }
  const length = Number(req.headers.get("content-length") || 0);
  if (length > 2048) return reply({ error: "Payload too large" }, 413);
  const ip = req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const now = Date.now();
  const limit = limits.get(ip);
  if (limit && now - limit.start < 60000 && limit.count >= 20) return reply({ error: "Rate limit reached. Try again shortly." }, 429);
  if (!limit || now - limit.start >= 60000) limits.set(ip, { start: now, count: 1 });
  else limits.set(ip, { start: limit.start, count: limit.count + 1 });
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return reply({ error: "Invalid JSON" }, 400); }
  const game = String(body.game || "");
  const nickname = String(body.nickname || "REBEL PLAYER").replace(/[<>\x00-\x1f]/g, "").trim().slice(0, 18) || "REBEL PLAYER";
  const score = Number(body.score);
  if (!games.has(game) || !Number.isSafeInteger(score) || score < 0 || score > 10000000) return reply({ error: "Invalid score submission" }, 400);
  const response = await fetch(table, { method: "POST", headers: { ...headers, Prefer: "return=minimal" }, body: JSON.stringify({ game, nickname, score }) });
  if (!response.ok) return reply({ error: "Score could not be saved" }, 502);
  return reply({ ok: true }, 201);
});
