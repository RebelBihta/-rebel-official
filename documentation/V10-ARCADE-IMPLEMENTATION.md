# REBEL ARCADE V10 implementation notes

## Included in this branch
- Ten new playable realm mini-games built as lightweight offline Canvas experiences.
- The six existing Classic Arcade games and three Rebel City games remain in place.
- Realm portal cards launch the new games instead of showing Coming Soon for those ten slots.
- Original synthesized ambient audio and short UI/game sound effects; audio starts only after a user gesture.
- Cinematic Arcade intro with a skip control and reduced-motion support.
- Local XP, achievements and score records remain device-local through the existing player/arcade modules.
- Supabase schema and Edge Function scaffolding for a real online leaderboard; it stays disabled until the site owner configures and deploys the backend.

## Important
The ten new realm games are 2D arcade mini-games/prototypes, not full 3D AAA games. They are designed to run without paid assets or a game server. Real online scores require Supabase configuration; local scores continue to work without it.

## Android testing
Open the site on Android Chrome. Enter Arcade, tap the sound control once to enable generated ambient audio, open each realm, and test touch/swipe. Browser audio is intentionally not autoplayed.

## Leaderboard setup
1. Create a free Supabase project.
2. Run supabase/leaderboard.sql in SQL Editor.
3. Deploy supabase/functions/leaderboard/index.ts as the leaderboard Edge Function.
4. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY as Edge Function secrets.
5. Set leaderboardEndpoint in arcade-config.js to your project function URL.
6. Commit the config update. Never expose the service-role key in website files.

## Community
The single REBEL GLOBAL CHAT scope is retained separately from the game leaderboard. It requires Supabase Auth, Realtime, database and Storage configuration. It must not be represented as live until a project is configured and tested.
