# Architecture — THE REBEL OFFICIAL

Last inspected: 2026-12-06. This guide describes the current tracked repository, not a claim that every remote integration is operational.

## Repository overview

- Static multi-page website at the repository root, published at https://rebelbihta.github.io/-rebel-official/
- Android companion app in `android-app/`
- Shared site configuration in `config.js`; shared styles/scripts are separate files at the root.
- PWA support through `manifest.webmanifest`, `sw.js`, `pwa.js`, and `offline.html`.
- Theme system through `theme-studio.css` and `theme-studio.js`, with additional visual stylesheets.
- Server/edge integrations are represented by `cloudflare-worker/`, `wrangler.jsonc`, and `supabase/`.
- GitHub Actions workflows live in `.github/workflows/`.

## Website architecture

The website is a multi-page HTML/CSS/JavaScript project, not a conventional bundled React/Vue app. Main page families include:
- Creator/site pages: `index.html`, `about.html`, `profile.html`, `contact.html`, `social.html`, `photography.html`, `bike.html`, `travel.html`, `quotes.html`.
- Entertainment: `movies.html`, `trailers.html`, `anime.html`, `live.html`, `reels.html`.
- Music/media: `music.html`, `rebel-player.html`, `rebel-stream.html`.
- Gaming: `gaming.html`, `arcade.html`, `game-details.html`, `realms.html`, `realm*.html`, `aaa/`, plus individual game pages.
- Creator/admin tools: `creator-studio.html`, `source-studio.html`, `admin.html`, `memory.html`, `community.html`.

Feature modules are generally split into page-specific JS/CSS files (examples: `anime-zone.js/css`, `arcade-*.js/css`, `music-hub.js/css`, `theme-studio.js/css`, `reels-zone.js/css`). Inspect page script tags before changing a module.

## Android architecture

- Gradle project root: `android-app/`
- Application ID / namespace: `com.therebelofficial.app`
- Main Kotlin sources: `android-app/app/src/main/java/com/therebelofficial/app/MainActivity.kt` and `RebelHomeView.kt`
- Android manifest: `android-app/app/src/main/AndroidManifest.xml`
- Build: Android Gradle Plugin 8.7.3, Kotlin Android plugin 2.0.21, Gradle 8.9 in CI, Java 17, compile SDK 35, min SDK 26, target SDK 34.
- The native app wraps website pages in a WebView and provides a native dashboard/navigation/theme layer. Confirm details in source before changing behavior.

## Data and integrations

Tracked integration areas:
- `cloudflare-worker/rebel-admin.js` and `wrangler.jsonc`
- `supabase/community.sql`, `supabase/leaderboard.sql`, and `supabase/functions/leaderboard/index.ts`
- `app-update.json` is the website-hosted Android update manifest.
- `config.js` is the site content/settings source. Do not copy its private values into documentation or public issues.

Do not assume that a configured integration is deployed, provisioned or working. Verify provider dashboards, environment variables, migrations and live behavior.

## Safe change workflow

1. Read `docs/AI_HANDOFF.md` and the relevant guide.
2. Inspect the current files and git history; do not rely on old chat descriptions.
3. Preserve a known-good snapshot/branch before risky work.
4. Make focused changes and run the checks documented in `TESTING.md`.
5. Update docs and `CHANGELOG.md` in the same change.
6. Mark implementation, testing, merge and deployment as separate states.

## V4 architecture additions (development branch)

- **Search:** `search.html` + `search.js` use a curated static index for visitor pages, artists, songs and games, then merge published entries from `content/rebel-content.json`. The Android native search dialog opens this page inside the WebView.
- **Creator publishing:** Creator Studio keeps local drafts and JSON backup/import/export. Optional live publishing sends only published entries to Cloudflare Worker `POST /api/content/publish`; the Worker validates the feed, creates a timestamped backup in `.rebel-backups/`, then commits `content/rebel-content.json` using a server-side GitHub token. Worker deployment and secrets are still required.
- **Public content:** `content-feed.js` renders quote/Shayari entries on Quotes and music entries on Music. Search reads the same public JSON feed.
- **Music:** `music-library.js` uses official YouTube privacy-enhanced embeds only for entries with approved video IDs; other tracks use official provider links. Queue transport, shuffle, favourites and recent history are client-side.
- **Arcade:** `realm-game.js` now includes Target Strike and Penalty Shootout in addition to the existing mini-games. `game-details.js` supplies device/controls profiles.
- **PWA updates:** `pwa.js` detects waiting service workers in installed standalone apps and asks before activation; `sw.js` waits for SKIP_WAITING and fetches `app-update.json` network-only. The shell cache includes Search, Music, Creator Studio and Arcade assets.
- **Native APK updates:** `app-update.json` includes `installMode`. `fresh-install` is the safe current mode; `in-place` is permitted only after permanent signing continuity is verified. Android CI blocks public release when permanent signing secrets are absent.

These V4 additions are on `release/big-update-v4` / PR #86 and are not yet deployed to production.


## REBEL CONNECT foundation (2026-12-07)

- Website entry: `connect.html`, with `connect.css` and fail-closed `connect.js`; privacy model: `REBEL_CONNECT_PRIVACY.html`.
- Detailed design and launch gates: `docs/REBEL_CONNECT_PLAN.md`.
- Locked choices: phone OTP with limited free quota, no chat history, no offline delivery.
- The current page is an interface scaffold only. OTP, chat, calls and presence are deliberately disabled. No provider credentials or backend are committed.
- Proposed future backend: Firebase Phone Auth; server-verified identity and scoped Supabase Realtime private Broadcast/Presence; reviewed E2EE; WebRTC 1:1 calling with budget-capped TURN.
- Do not add persistent message storage, logs containing message bodies, public realtime channels or service-role secrets to clients.


## REBEL CONNECT backend bootstrap (development)

- Firebase Phone Auth runs in the browser with in-memory auth persistence; `connect-config.js` contains public client identifiers only.
- `supabase/functions/connect-auth/index.ts` validates Firebase ID tokens using Google's secure-token JWKS and signs short-lived Realtime JWTs server-side. Service-role key and Supabase JWT secret remain Edge Function secrets.
- `supabase/migrations/202612070001_rebel_connect_ephemeral.sql` stores only invite hashes and two-party session metadata; invites expire in 5 minutes and sessions in 12 hours. No messages table or persistent chat body is used.
- Private Realtime Broadcast policies authorize only the two Firebase UIDs in the active session. The browser refreshes the scoped Realtime JWT in memory.
- Setup: `docs/REBEL_CONNECT_SETUP.md`. Current implementation stops at OTP/invite/private-session bootstrap; peer message transport, WebRTC calls and TURN remain pending.

- The client uses a WebRTC DataChannel for temporary chat text and WebRTC audio/video transceivers for 1:1 calls. DTLS/DTLS-SRTP protect peer traffic; a short fingerprint safety code must be compared out-of-band by both users before controls unlock. No chat content is persisted.
- The Edge Function can mint short-lived coturn REST credentials when TURN secrets are configured. STUN-only fallback is best-effort.

## REBEL CONNECT (development)

- `connect.html` / `connect.js` implement a PeerJS 1.5.4 browser client for the website and Android WebView.
- PeerJS cloud is the third-party signalling service; WebRTC carries direct text/audio/video when network conditions permit. No custom application backend, auth provider or message database is used.
- Phone number is public in the PeerJS identity. Contacts are device-local; message content is memory-only. See `docs/REBEL_CONNECT_PLAN.md` and `REBEL_CONNECT_PRIVACY.html`.
- Android camera/microphone WebView grants are restricted to the trusted HTTPS site origin in `MainActivity`; Android TV is not a REBEL CONNECT target.
