// Deploy as Supabase Edge Function: submit-score
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Content-Type": "application/json" };
const games = new Set(["snake", "tic-tac-toe", "2048", "flappy", "reaction", "memory"]);
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const url = Deno.env.get("SUPABASE_URL")!;
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const db = createClient(url, key);
  try {
    if (req.method === "GET") {
      const game = new URL(req.url).searchParams.get("game") || "";
      if (!games.has(game)) return new Response(JSON.stringify({ error: "Invalid game" }), { status: 400, headers: cors });
      let query = db.from("arcade_scores").select("nickname,score,created_at").eq("game", game).order("score", { ascending: game === "reaction" }).order("created_at", { ascending: true }).limit(10);
      const { data, error } = await query;
      if (error) throw error;
      return new Response(JSON.stringify({ scores: data || [] }), { headers: cors });
    }
    if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: cors });
    const body = await req.json();
    const game = String(body.game || "");
    const nickname = String(body.nickname || "REBEL PLAYER").replace(/[<>\x00-\x1f]/g, "").trim().slice(0, 18);
    const score = Number(body.score);
    if (!games.has(game) || !nickname || !Number.isSafeInteger(score) || score < 0) return new Response(JSON.stringify({ error: "Invalid score submission" }), { status: 400, headers: cors });
    // Basic plausibility ceilings. Browser games cannot provide perfect anti-cheat verification.
    const max = { snake: 500, "tic-tac-toe": 1000, "2048": 1000000, flappy: 10000, reaction: 10000, memory: 1000 }[game];
    if (score > max) return new Response(JSON.stringify({ error: "Score outside allowed range" }), { status: 400, headers: cors });
    const { error } = await db.from("arcade_scores").insert({ game, nickname, score });
    if (error) throw error;
    return new Response(JSON.stringify({ ok: true }), { headers: cors });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Leaderboard temporarily unavailable" }), { status: 500, headers: cors });
  }
});
