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
