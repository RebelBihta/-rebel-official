# Online leaderboard deployment

The website keeps local personal bests active even when this backend is not configured.

1. Create a Supabase project on its free tier.
2. Run supabase/leaderboard.sql in the SQL Editor.
3. Deploy supabase/functions/leaderboard/index.ts as an Edge Function named leaderboard.
4. Add Edge Function secrets SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
5. Set ALLOWED_ORIGIN to https://rebelbihta.github.io (recommended).
6. In arcade-config.js set leaderboardEndpoint to https://YOUR_PROJECT_REF.supabase.co/functions/v1/leaderboard.
7. Test one score submission and the GET leaderboard endpoint before announcing global rankings.

Security notes:
- The service-role key belongs only in Edge Function secrets. Never place it in GitHub Pages or browser JavaScript.
- The table has no public RLS insert/select policies. Browser requests go through the Edge Function.
- The function validates game IDs, nickname and score range, and applies a basic per-IP in-memory rate limit. This is abuse friction, not strong anti-cheat or a guaranteed distributed rate limiter.
- Public leaderboards can still receive manipulated client scores. Treat them as casual community records, not competitive tournament results, unless server-side gameplay verification is added.
