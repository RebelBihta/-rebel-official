## 2026-12-09 — REBEL KART RACING integration scaffold (development)
- Follow-up: added a native Android home Live Modules tile labelled KART RACING, routed to `kart-racing.html`; updated `RebelLiveTiles.kt` destination allow-list and `content/live-tiles.json` feed together.
- Android candidate bumped to 3.8.8 / versionCode 31. Latest site quality checks and Android release build passed on PR head `8ff3d0759c0c8796ef659ea1c75dd4400563f237`; permanent signer verification passed and signed APK artifact is available in Actions run 48327366994. Physical-device install/gameplay QA remains required; do not update `app-update.json` or publish a release yet.

- Working branch: feature/rebel-kart-racing-integration.
- Adds kart-racing.html and kart-racing.css as a branded REBEL ARCADE launch page.
- Adds entry points from Gaming Zone (gaming.html) and REBEL ARCADE library (arcade.html).
- Browser launch currently links to Source Quest's experimental SuperTuxKart 1.5 WebAssembly build; it is third-party hosted, not a REBEL-hosted game service.
- The native Android home Live Modules rail includes a KART RACING shortcut routed to `kart-racing.html` through the existing trusted WebView.
- First launch may download ~350 MB and requires a compatible browser, WebGL 2/WebAssembly threads and hardware acceleration.
- Do not claim REBEL multiplayer, self-hosted game files, a custom branded engine, APK integration, physical device testing or production deployment until each is actually completed.
- Full roadmap and license notes: docs/REBEL_KART_RACING_PLAN.md.

## 2026-12-09 — REBEL AI V4 Android 3.8.6 permission polish
- Android 13+ explicitly requests POST_NOTIFICATIONS together with RECORD_AUDIO when enabling Always Listen; mic grant is evaluated by permission name/index.
- Version 3.8.6 / versionCode 29; 3.8.5 release remains preserved.
- Android build and permanent signer verification must pass before release.

## 2026-12-09 — REBEL AI V4 Always Listen (development)

- Branch: `feature/rebel-ai-v4-always-listen`.
- Adds a user-initiated microphone foreground service, persistent notification with STOP action, wake phrase detection (`Hey REBEL` / Hindi variants), Hindi voice prompt and command handoff to AI chat.
- Adds microphone foreground-service declarations and an explicit AI-page enable/pause control. No auto-start at boot.
- SpeechRecognizer offline behavior and screen-off reliability vary by Android version, OEM and speech service. Physical phone QA is mandatory; do not claim guaranteed offline recognition or production reliability yet.
- Existing AI backend, Admin controls, memory and web search remain intact.

## 2026-12-09 — Compact premium Android update prompt (development)\n\n- Replaces the default large text-only APK update alert with a compact REBEL-branded dark panel, red accent, version chip, trimmed release notes and concise install guidance. Download/update and LATER behavior remains intact; force-update metadata still controls dismissal.\n\n## 2026-12-09 — REBEL WALLPAPERS V2 (merged + deployed)

- PR #196 merged to `main` at `eee3f6374460e89a1ad580c9b652aeca8f241d2f`.
- Anime, Space and City quick filters are live; Pexels and Pixabay category discovery links adapt to the selected category, with Zedge retained as an external source.
- PR quality run 48268286419, main quality run 48268347203 and Pages deployment run 48268346186 passed.
- Website-only; no APK rebuild was needed. The shared JSON feed still contains eight sample entries. Original REBEL-exclusive wallpaper artwork remains pending; do not treat UI mockups as wallpaper assets.
- Never scrape, hotlink, mirror or redistribute source-site images. Do not claim verified 4K dimensions unless the original asset dimensions have been checked.

## 2026-12-09 — REBEL WALLPAPERS category catalogue (merged + deployed)

- The visual category catalogue includes All, Cars, Bikes, Nature, Gaming, AMOLED, Anime, Abstract, Space and City. Counts are derived from the shared JSON feed and selecting a tile filters the existing gallery.
- Responsive five-column desktop / two-column mobile layout; search, category chips, preview/download and external source links remain available.
- Included in the V2 deployment through PR #196.

## 2026-12-09 — REBEL WALLPAPERS HD/4K foundation (development)

- Adds outbound discovery links for Pexels and Pixabay (plus category searches) alongside Zedge. These sources open in the current REBEL view; assets are previewed/downloaded on their original platforms, not mirrored into REBEL. Pexels prohibits redistribution on wallpaper platforms; Pixabay prohibits standalone distribution, so do not copy their originals into our catalogue.

- Zedge category links navigate in the current page rather than opening a new tab, so the Android app's existing WebView keeps the destination inside REBEL where Zedge permits WebView access; ordinary browsers stay on the Zedge site. Zedge thumbnails/content are not embedded or mirrored without an authorized feed/license.

- Adds a responsive REBEL WALLPAPERS gallery for the website and Android app WebView route, with search, category filters, preview overlay and high-resolution download links.
- Adds a shared `content/wallpapers.json` catalogue, initially seeded with eight Unsplash-hosted sample entries. Resolution is source-dependent; do not claim every image is native 4K without checking its original dimensions.
- Adds direct external Zedge discovery links for all wallpapers, Anime, Cars, Gaming and Nature. Zedge content is not copied, hotlinked or redistributed; users open Zedge to preview/download under its own terms because Zedge states its content is owned by Zedge or its licensors and does not grant reuse rights by default.
- Adds a direct WALLPAPERS shortcut to the native Android dashboard and homepage directory. Android Set Wallpaper remains a Gallery handoff after download; direct system wallpaper-setting API is not yet implemented.
- Updates the PWA shell/cache, sitemap and automated validation. Android source version is prepared as 3.8.3 / versionCode 26; signed release and deployment remain pending.
## 2026-12-09 — REBEL NEXUS UI V4 Android redesign (merged + published)

- Merged PR #188 to main at f9aabd71398cd3f5afc003eb514ac32cd89166fb; published immutable GitHub Release app-v3.8.0 (Android 3.8.0 / versionCode 23), APK size 765,261 bytes.
- Android CI build passed and verified the APK SHA-256 signer certificate against the existing permanent production keystore; signed APK artifact and GitHub Release publication succeeded (workflow run 48254294579).
- REBEL Site Quality Checks passed (run 48254294580); GitHub Pages deployment passed (run 48254293830). Root app-update.json now points to the verified v3.8.0 release and keeps in-place install mode for v3.6.2+.
- Physical Android phone and Android TV/Google TV visual, playback and remote-control testing remains outstanding; CI success is not a claim of physical-device QA.
- Redesigned the native Android phone dashboard with a cinematic NEXUS hero, theme-aware glass panels, premium quick-access rail, refreshed featured/live poster rails, Continue Watching, and a floating five-item dock.
- Added RebelAmbientView.kt: lightweight Canvas particles, ambient radial glow and slow light sweep. Motion is attached/visible-only and respects Android's animator setting; no network calls or new dependencies.
- Refreshed Android TV dashboard with the same ambient visual language, larger hero, clearer rails and stronger D-pad focus ring. Seven themes and theme-aware launcher aliases remain.
- Updated native browser toolbar/navigation styling and release workflow notes for in-place update continuity.
- Preserved website WebView routes, search, favourites, downloads, HTML5 playback/fullscreen, playback resume, update checker, live poster/tile feeds, cached fallbacks, seven themes and the configured permanent signing key.
- Release target is intended as in-place for v3.6.2+ only when CI verifies the same permanent production certificate. Root app-update.json deliberately remains on published v3.7.1 until a signed v3.8.0 release asset exists.
- CI compilation and physical Android/Android TV visual/interaction tests are pending. Do not claim a public APK or live update until build, signer verification and release publication succeed.

## 2026-12-07 — REBEL V17 homepage live showcase (merged + deployed)

- PR #176 merged to `main` at `1a1ef058e5eff8d1c6ea77196e2a88c066576b1a`.
- Adds a homepage Live Tiles section backed by `content/live-tiles.json`; updating the feed changes visible destinations without editing homepage markup.
- Converts the featured poster rail to render curated entries from `content/featured-posters.json`, using HTTPS artwork and existing local Movies / Anime / Trailers / Series destinations.
- Includes safe destination allowlists, DOM text rendering, lazy-loaded poster images and visual fallbacks if a remote artwork host fails. Static fallback cards remain if JavaScript or feeds fail.
- Site Quality and all-page audit passed in run 47881131277; Pages build and deployment passed in run 47881130395.
- Versioned source artifact: `THE-REBEL-OFFICIAL-V17-source-2026-12-07` (artifact ID `16088555479`).
- Website-only; no native app, SEO metadata, Browser, or REBEL CONNECT changes. Physical Android visual QA is still pending.

## 2026-12-07 — REBEL V17 homepage live showcase (development)

- Adds a homepage Live Tiles section backed by `content/live-tiles.json`; updating the feed changes the visible destinations without editing homepage markup.
- Converts the featured poster rail to render curated entries from `content/featured-posters.json`, using HTTPS artwork and existing local Movies / Anime / Trailers / Series destinations.
- Includes safe destination allowlists, DOM text rendering, lazy-loaded poster images and visual fallbacks if a remote artwork host fails.
- Adds responsive premium showcase styling and updates the service worker to cache the new assets and refresh both JSON feeds with network-first behavior.
- Existing static homepage fallback cards remain available if JavaScript or the feeds fail. Website-only; no native app, SEO metadata, Browser, or REBEL CONNECT changes. CI and Pages deployment pending; no physical Android visual QA claimed.

## 2026-12-07 — REBEL V16 shared premium surface system (PR validation pending)

- Adds rebel-v16-premium.css as a shared, progressive visual layer for common cards, poster tiles, buttons, forms and focus states; it preserves existing page-specific layouts and feature styles.
- Loads the stylesheet through the shared app.js shell so nested pages receive the same treatment without editing every HTML page.
- Adds restrained premium border/shadow/hover states, consistent rounded surfaces, accessible keyboard focus, mobile-safe hover behavior and reduced-motion safeguards.
- Advances PWA shell cache to rebel-official-v80-premium-surfaces and precaches the new CSS.
- Updates validation to require the V16 shared stylesheet and current cache key.
- Website-only change. No SEO metadata, page destinations, content feeds, native Android source or REBEL CONNECT behavior changed. Automated validation and Pages deployment are pending; no physical-device visual test or PageSpeed score is claimed.

## 2026-12-07 — REBEL V13 homepage rendering and mobile optimization (merged)

- PR #171 merged to `main` at `7612e2f54e2ea2e66622523c9a6872654b8f39f7`; Site Quality validation passed in run 47875155283.
- Removed the unused Three.js CDN download and its homepage-only 3D loader/styles; current homepage markup has no `#hero3d` canvas, so this was unused network and script work.
- Removed the unused homepage `home-future.js` include; its generic reveal observer duplicated the existing V17 section reveal behavior on this page.
- Preloads `banner.jpg`, the CSS hero background/LCP artwork.
- Adds `home-performance.css`: browser-native offscreen section rendering, lighter mobile header and card effects, static mobile hero background, and reduced-motion handling.
- Refreshes the PWA shell cache to `rebel-official-v78-home-rendering` and adds the new CSS to precache.
- No content, destination links, SEO metadata, REBEL CONNECT, or Android native source changes. Site Quality validation passed; Pages deployment and physical Android testing remain unverified.

## 2026-12-07 — REBEL V12 shared asset and mobile loading cleanup (merged)

- PR #170 merged to `main` at `6c79d8e3448691dce8ec0cee1ab754a16c6e5acd`; Site Quality run 47874032065 passed.
- Shared `app.js` now resolves device optimization assets from the GitHub Pages repository root, preventing relative-path failures on nested pages.
- Theme Studio fallback loading waits until the document has parsed and checks for existing stylesheet/script tags first, avoiding duplicate Theme Studio instances on pages that already include them.
- Shared fallback versions are aligned to device optimization JS v3, Theme Studio CSS v9 and JS v10.
- Homepage duplicate stale Browser bridge v1 include removed; the shared v2 loader remains.
- Scope is website-only; no REBEL CONNECT or Android native source changes. Site Quality passed; Pages deployment and physical device/browser verification are not independently confirmed.


## 2026-12-07 — REBEL V11 homepage and global in-site browser (merged + deployed)

- PR #169 merged to `main` at `a11876878eefcbb425c9c8fdcc1499c48f6ecf09`; main Site Quality and Pages deployment passed.
- Homepage includes a visible 22-destination directory linking to existing pages; no duplicate catalogues or page migrations.
- `rebel-v11-home.css?v=1` provides the responsive homepage destination grid.
- `rebel-browser-bridge.js?v=2` routes external HTTP(S) anchors through `rebel-browser.html?url=...` on pages loading the shared `app.js` shell. Same-origin links, downloads and native protocol links are excluded. Explicit opt-out: `data-no-rebel-browser` or `data-rebel-browser="off"`.
- PWA cache key after V12: `rebel-official-v77-mobile-loading`; external providers may refuse iframe embedding and require the Browser OPEN fallback.
- Scope excludes REBEL CONNECT and Android native source. Automated checks and Pages deployment passed; physical device/browser checks remain unverified.


## 2026-12-07 — Android native auto-update v3.7.1 development

- Branch: `fix/native-auto-mandatory-updates-v3-7-1`.
- Native app cold-start update check now bypasses the six-hour throttle; resume checks remain throttled. This ensures each fresh launch checks the live `app-update.json` manifest.
- Manifest supports optional boolean `forceUpdate`. True displays a non-cancelable Update Now dialog; false/absent keeps the existing Download APK / Later prompt.
- Source version is 3.7.1 / versionCode 22; manifest points to the future immutable `app-v3.7.1` asset and sets `forceUpdate: true`, `installMode: in-place`.
- Bootstrap caveat: an installed v3.7.0 binary cannot acquire the changed native startup logic from a website edit. It must receive one manual Check for Updates and install v3.7.1. Thereafter, cold launches check automatically and a mandatory manifest release can block dismissal.
- Do not claim completion until Android CI passes, the APK signer matches the existing permanent production certificate, release publication succeeds, and GitHub Pages serves the new manifest. Physical device testing remains separate.
## REBEL dual update notification system — implementation branch (2026-12-07)

- Branch: `feature/rebel-dual-update-notifier-v1`.
- Canonical Android updater metadata is `app-update.json`, synchronized to published v3.6.1 / versionCode 19 and the immutable app-v3.6.1 APK URL. Install mode remains `fresh-install` because the published APK uses a one-release key.
- Website browser popup added in `rebel-update.js`, loaded by shared `app.js`; it reads the same manifest, routes to `download.html#android-mobile`, remembers dismissal per version and suppresses itself for the native REBEL Android WebView user agent.
- Native `MainActivity` updater already existed and is retained: it compares manifest versionCode, checks on create/resume with a six-hour throttle, and uses Android Download Manager. Do not duplicate or replace it.
- PWA cache bumped to v70 and notice script precached; updater manifest remains no-store.
- New technical guide: `docs/REBEL_UPDATE_SYSTEM.md`. Site validator covers manifest and popup wiring.
- Status: implementation branch only; PR, CI, Pages deploy and physical device/browser checks pending. No APK rebuild is required for the web-only popup change.
## REBEL v3.6.0 remote featured catalogue — published (2026-12-07)

- Branch: `feature/rebel-v3.6-remote-featured-catalogue`; Android versionCode 18 / versionName 3.6.0.
- Shared source of truth: `content/featured-posters.json` (schema `rebel-featured-catalogue-v1`).
- Android parser/fetcher: `RebelFeaturedCatalogue.kt`; validates HTTPS feed, JSON schema, fields, poster URLs and allow-listed local destinations; caches last valid feed and keeps fallback cards.
- Mobile and Android TV dashboards refresh the shared catalogue; Trailer Studio loads the same JSON, supports query prefill and official YouTube search routing.
- PWA cache v67 includes the JSON and uses network-first refresh with offline cached fallback.
- PR #153 merged at `48be7e33e435b56fbad3d62f815f0d7593335697`. PR Android run 47799547736 and site run 47799547683 passed; main Android run 47799753219, site run 47799753197 and Pages deploy 47799752703 passed. Release: https://github.com/RebelBihta/-rebel-official/releases/tag/app-v3.6.0; APK: https://github.com/RebelBihta/-rebel-official/releases/download/app-v3.6.0/REBEL-OFFICIAL.apk; SHA-256 `f7f7507fb6a33b82c0e3b48a75482283da958569b7d4f6b974e2c432561a736a`. Physical phone/TV verification remains pending.
- This is remote-curated metadata, not live TMDB API integration or guaranteed trailer playback.

# AI Handoff — THE REBEL OFFICIAL

> **Mandatory:** Read this file, `README.md`, `docs/PROJECT_INVENTORY.md` and the relevant technical guide before making changes. This document is the cross-AI continuity record.

Last repository inspection/update: 2026-12-07.

## Latest verified update — 2026-12-07

- Android crash-resilience PR #145 merged to main at `26d6daf305e7925d71a37e92a32c0dea89ce0479`; main Android CI and site quality passed (runs 47792121341 and 47792121403).
- Android v3.6.0 fresh-install APK published: https://github.com/RebelBihta/-rebel-official/releases/download/app-v3.6.0/REBEL-OFFICIAL.apk; SHA-256 `f7f7507fb6a33b82c0e3b48a75482283da958569b7d4f6b974e2c432561a736a` (751,325 bytes). Permanent signing is not configured; back up data before uninstalling an older build.
- PR #146 merged as `75dc1887f91dd1d4e7b5c8d672dea71cce596611`. Site-quality validation run 47794552242 and GitHub Pages build/deploy run 47794551023 both passed.
- Deployed Movie Hub batch includes Trailer Studio v2, curated poster catalogue, category/search filters, official YouTube trailer discovery, internal browser bridge routing, duplicate-search fix, Movie Box/Zoryva/Hindi cinema PWA cache integration and escaped-newline markup corrections.
- Poster data is curated static metadata, not a live TMDB API. Trailer buttons route to official YouTube search results, not an embedded guaranteed player. Real-device visual/playback verification remains pending.
- The launcher alias patch is defensive hardening, not confirmed root-cause proof for the user's reported crash. Physical crash reproduction and Logcat remain pending.
- The old `release/big-update-v4` branch is divergent and 270 commits behind main; do not merge it directly.

## Android v3.5.2 complete native theme palette — published 2026-12-07

- PR #149 merged at `37583bb0aea7291262aba9246316872d2885c7da`; versionCode 16 / versionName 3.5.2. Main Android workflow 47795897575 and site-quality workflow 47795897519 passed. Release: https://github.com/RebelBihta/-rebel-official/releases/tag/app-v3.5.2.
- Fixes hard-coded REBEL red selected state in mobile bottom navigation and makes toolbar brand/title/subtitle/action buttons plus selected navigation use `RebelThemePalette`.
- `app-update.json` and `download.html` point to the immutable published `app-v3.5.2` release. SHA-256: `253a16518c17b088350bde505221b4175608314f204115bf892e4c3ede26e45e`.
- Physical phone/TV visual verification remains pending; this patch addresses a confirmed source-level theme inconsistency but does not certify all seven themes on hardware.

## Latest Android release and next candidate — 2026-12-07

- v3.5.2 is published at https://github.com/RebelBihta/-rebel-official/releases/tag/app-v3.5.2; versionCode 16; APK SHA-256 `253a16518c17b088350bde505221b4175608314f204115bf892e4c3ede26e45e`. Fresh-install only because permanent signing is unavailable.
- Main Android workflow run 47795897575 and site-quality run 47795897519 passed for v3.5.2 main commit `37583bb0aea7291262aba9246316872d2885c7da`.
- v3.5.3 candidate branch `perf/rebel-v3.5.3-shared-poster-cache`, versionCode 17, introduces a shared HTTPS-only cached poster loader for mobile and TV. CI and device verification pending.
- Do not claim device-level crash is fixed without physical reproduction and Logcat.

## Android v3.5.3 shared poster loader — published

- Branch: `perf/rebel-v3.5.3-shared-poster-cache`; versionCode 17 / versionName 3.5.3.
- Adds shared HTTPS-only poster loading for mobile and TV with a bounded three-thread executor, LRU bitmap cache, sampled RGB_565 decode, timeouts, response/MIME/size checks and themed fallback surfaces.
- Replaces one-thread-per-image downloads in `RebelHomeView.kt` and `TvMainActivity.kt`.
- PR #150 merged at `8e9e8101e84f5a9f5accf10f11a6e8448dd9b13a`; Android run 47797452948, site-quality run 47797452734 and Pages deployment run 47797449970 passed. Release `app-v3.5.3` published with SHA-256 `147cb63470dd377b595598109d200ef4be69e79b78f977e5bbf711f7f54fea2d`. Physical phone/TV verification remains pending.

## 1. Identity and constraints

- Project: **THE REBEL OFFICIAL**
- Site title: **The Rebel Official | Gaming Creator, Music and Visuals**
- Repository: https://github.com/RebelBihta/-rebel-official
- Main branch: `main`
- Production URL recorded in project: https://rebelbihta.github.io/-rebel-official/
- Project identity: REBEL
- Budget preference: free solutions; do not add paid services/subscriptions without explicit approval.
- Working context: Android phone is an important working device; provide mobile-friendly instructions where possible.

## 2. Mission

Maintain a premium creator website and companion Android app covering creator identity, gaming, music, entertainment, visual content and interactive experiences. Preserve existing working behavior and project history. This repository is the canonical source of truth, not chat history.

## 3. Current repository facts inspected on 2026-12-07

- Git tree contains 219 entries (recursive tree response was not truncated).
- Website is a static multi-page HTML/CSS/JavaScript project. Latest validated Pages artifact contains 69 HTML pages.
- Main website areas: creator/profile, movies/trailers/anime/live/reels, music/player/stream, gaming/arcade/realms/AAA, quotes/photography/bike/travel, community and creator/admin tools.
- Shared site configuration is in `config.js`; do not copy its private settings into documentation, issues or public examples.
- Theme implementation files include `theme-studio.css` and `theme-studio.js`.
- PWA files include `manifest.webmanifest`, `sw.js`, `pwa.js` and `offline.html`.
- Cloudflare-related files: `wrangler.jsonc` and `cloudflare-worker/rebel-admin.js`.
- Supabase-related files: SQL files and `supabase/functions/leaderboard/index.ts`.
- CI workflows: `.github/workflows/site-quality.yml` and `.github/workflows/android-app.yml`.
- Android source is present under `android-app/`.
- Three historical ZIP archives are tracked at repository root. All passed ZIP integrity tests; SHA-256 checksums are recorded in `docs/BACKUP_MANIFEST_2026-12-06.md`.
- Public Android release `app-v3.5.1` contains `REBEL-OFFICIAL.apk`; SHA-256 is `d4d442c0c386fc8bb5697c73c0a04c04fd4b208a113167b5620d9c8170a7a094`. The release requires fresh installation due to signing-key rotation.

## 4. Website and feature requirements

### Brand and SEO
- Website title and brand above.
- Previously reported SEO work: canonical and Open Graph URLs, sitemap.xml, robots.txt, Google site verification and structured data.
- Search Console ownership/sitemap/indexing were previously reported as successful; brand-query ranking remained a concern.
- Verify current metadata and live status before claiming SEO or deployment success.

### Main requested site areas
- Premium creator homepage and social presence.
- REBEL ARCADE: top navigation, REALMS shortcut, PC/Android gaming sections, featured game, cards, categories/search, previews, detail pages and Play Now launching real games. Requested filters: Racing, Action, Adventure, Horror, Survival, Shooting and Sports.
- Anime zone with trailers and artwork; reference site previously shared: https://hindi-anime.com/.
- Movies and entertainment.
- REBEL MUSIC with a streaming-style UX; playback should remain on the website where legally/technically supported. Only use authorized, licensed, public-domain or user-owned audio/artwork; do not bypass DRM/provider restrictions.
- Quotes/attitude Shayari and creator content upload management were discussed as future improvements; verify current implementation before marking complete.

### Themes
- Owner requested multiple selectable premium themes for website and Android app, with Liquid Glass as a design direction.
- Theme changes should affect the full UI consistently, not only one accent color.
- Android app README lists seven native theme names: REBEL RED, ROYAL GOLD, CYBER NEON, MIDNIGHT, PURE LIGHT, EMERALD, LIQUID GLASS.
- Verify actual website theme names, persistence and page coverage in source.

## 5. Android app — inspected configuration

- Project: `android-app/`
- Package/application ID and namespace: `com.therebelofficial.app`
- Version: `3.5.1`, versionCode `15` (PR #145 merged; v3.5.1 release published and verified).
- minSdk 26, targetSdk 34, compileSdk 35
- AGP 8.7.3; Kotlin Android plugin 2.0.21
- CI uses Java 17 and Gradle 8.9
- Kotlin sources include `MainActivity.kt` and `RebelHomeView.kt`.
- App README describes native dashboard/navigation, themes, favourites, recent activity, Continue Watching, WebView, HTML5 media, fullscreen, file chooser, downloads and offline cache. Treat these as documented features; physical-device tests remain separate.

### Update system
- Website manifest: `app-update.json`; currently targets versionCode 15 / versionName 3.5.1 and the published versioned `app-v3.5.1` asset.
- APK URL in manifest points to the versioned `app-v3.5.1/REBEL-OFFICIAL.apk` asset.
- App README describes checking the manifest on open/resume (no more than once every six hours), showing an in-app popup and downloading through Android Download Manager.
- Android requires user confirmation to install; do not promise silent installation.
- CI supports permanent signing only when all four production signing secrets are configured. The v3.5.1 main-branch workflow generated a one-run fresh-install signing key and published the versioned APK. Permanent signing was skipped; do not assume in-place update compatibility.
- Do not commit keystore/signing secrets. In-place updates require the same package and signing certificate as the installed app.

## 6. Backup audit completed on 2026-12-06

See `docs/BACKUP_MANIFEST_2026-12-06.md` for checksums and artifact identifiers.

- Downloaded GitHub Pages artifact ID `15977202339` from successful Pages run `47624877596`, source commit `e641b147ba89cd1a0d144e9f4cbf403d129804bd`.
- The Pages build, artifact upload and deploy jobs in run `47624877596` all completed successfully.
- Ran `node scripts/validate-site.mjs` on the extracted snapshot: PASSED (51 JavaScript files, 5 JSON files, local references in 68 HTML pages).
- All three historical ZIPs passed `unzip -t`; SHA-256 checksums are committed in the backup manifest.
- Created local source snapshot v1 and then refreshed v2: `THE-REBEL-OFFICIAL-source-snapshot-2026-12-06-v2.zip`, 1,845,993 bytes, SHA-256 `3b5ff7f9c56bdb0f33a82e1049484aa582b3a019669149db62fc130157c7353f`. It contains 223 entries and passed ZIP integrity testing.
- V2 uses Pages artifact ID `15976474073`, run `47625075486`, commit `cb590bc116f806ae0e0db36dcd1bbb4131512884`. That Pages run was cancelled after artifact creation; therefore v2 is a locally validated source/build snapshot, not proof that that exact commit was deployed.
- V2 validation passed (51 JavaScript files, 5 JSON files and local references in 69 HTML pages).
- The ZIP excludes `.git` and `.github/workflows/`; GitHub main remains the canonical full source.
- Binary upload to a permanent GitHub Release is not exposed by the available GitHub integration. The archive is available in the current ChatGPT conversation; its checksum and provenance are committed in Git.
- Android workflow run `47623814759` completed successfully, but generated a fresh-install APK using a one-run key. Physical device installation remains untested.

## 7. Required change record

Every accepted change must record:
- What and why changed.
- Exact files/folders changed.
- Dependencies/configuration changes.
- Build/run instructions.
- Tests actually executed and results/device/browser.
- Separate implementation, test, merge and deployment statuses.
- Release version/date, commit SHA, artifact URL/checksum and rollback path.

Update relevant guide(s) and `docs/CHANGELOG.md` in the same PR/commit.

## 8. Known historical notes from project context

- PR #71 (Movies) and PR #72 (Arcade/Racing) were previously reported merged; verify current PR status if relying on that.
- Earlier PRs #67, #68 and #13 were reported closed/replaced.
- Prior website version notes exist in root files `V5_1_FIX_NOTES.txt`, `V5_2_NOTES.txt`, `V5_3_NOTES.txt`, `V5_4_NOTES.txt`, `V5_5_NOTES.txt`.
- Android release notes are in `android-app/RELEASE_NOTES_V3.md`.
- Historical notes are owner/project records, not proof of current test status.

## 9. Outstanding verification

- [ ] Upload the new dated source ZIP to a permanent GitHub Release asset.
- [ ] Inspect the latest workflow status after the documentation commits; a later Pages run was cancelled after artifact creation.
- [ ] Verify GitHub Pages currently serves the latest main commit.
- [ ] Verify Cloudflare/Supabase deployments and required environment variable names without exposing secret values.
- [ ] Build Android from the canonical main source tree.
- [ ] Test website and APK on real devices.
- [ ] Verify update popup/download/install path and signing continuity.
- [ ] Create a separate Android source-only archive if required.

## 10. Instructions to every future AI/developer

1. Read this handoff and linked guides first.
2. Inspect current source and Git history before planning.
3. Never assume a feature is complete because it was requested or documented.
4. Never fabricate tests, builds, deployments, APIs, media rights or release artifacts.
5. Preserve existing behavior and historical backups; branch before risky refactors.
6. Prefer free/open solutions and explain costs before adding them.
7. Make reviewable changes; do not force-push or delete history.
8. Keep this handoff, inventory, guides and changelog updated continuously.

## 8. Active V4 development — 2026-12-06

- Development branch: `release/big-update-v4`; keep production `main` unchanged until review and verification.
- Master scope and acceptance criteria: `docs/BIG_UPDATE_V4_MASTER_PLAN.md`.
- Implemented on the V4 branch: Android updater now understands `installMode=fresh-install|in-place`; current `app-update.json` explicitly remains `fresh-install` because the published APK signing key was rotated. The in-place path requests Android's install-from-this-source permission and launches the package installer after download.
- Android CI run `47625851713` completed successfully for updater commit `e42ed34236d3996c351018ab6510d72a06217262`; artifact `15977881174` passed ZIP integrity. Extracted APK SHA-256: `96a5d9c9276828cfa2889c2d9a76ff68aa2555ec283c4fdae8ffee2cf0424527`. CI used the fresh-install signing path; this is not a public release. Physical-device testing remains pending. Do not set manifest mode to `in-place` until permanent signing key continuity is verified against the installed production APK.
- Creator Studio retains device-local drafts, JSON import/export and public-feed reading, and now has an optional authenticated publish client. `cloudflare-worker/rebel-admin.js` adds `POST /api/content/publish`, which validates the content schema, backs up `content/rebel-content.json`, then commits the new feed. The Worker must be deployed with its existing `ADMIN_PASSWORD`, `GITHUB_TOKEN`, `SITE_ORIGIN`, `GITHUB_OWNER`, `GITHUB_REPO` and `GITHUB_BRANCH` configuration before this can work live. No Worker deployment or secret configuration has been performed from this chat. The password is request-only and is not stored by Creator Studio. Do not expose GitHub tokens or admin credentials in client-side code.
- Music has artist/provider discovery and a local media player foundation. Only user-owned/licensed/public-domain tracks may be hosted and played directly; third-party catalogue tracks must use authorized provider links/embeds.
- Continue by reviewing the V4 master plan, running site quality and Android CI, then implementing and testing each connected feature without claiming completion prematurely.

- Site quality workflow run `47626295501` passed for PR head `aca44f5172c15cca906fc1d7140a6f58c411db91`; JavaScript syntax, JSON and local references passed. Android CI run `47625851713` also passed. The Creator Studio Worker source/UI are still not deployed or tested against live Cloudflare secrets.

- V4 now includes `search.html` / `search.js` / `search.css`: local search covers key pages, artist/song discovery, arcade/gaming and the public Creator Studio content feed. Homepage navigation and the Android app search dialog route to it. `sitemap.xml` and `sw.js` include the new search experience. Verify CI and test search on mobile before release.

- PWA update lifecycle is now implemented in V4: installed standalone PWA users receive Update Now / Later when a new service worker waits; user confirmation sends `SKIP_WAITING`, and the app reloads on controller change. The worker bypasses cache for `app-update.json`. Browser visitors are not shown the update dialog. Physical PWA install/update testing remains pending.

- V4 Music implementation now adds official YouTube in-page embeds for additional library entries and caches Music hub/library assets in the PWA shell. The player uses the privacy-enhanced YouTube embed host; tracks without an approved embed still use official provider links. Test actual embed availability and mobile playback before release; no music files are copied into the repository.

- The PWA manifest now adds direct Search and Creator Studio shortcuts. Internal search includes the current artist roster and featured song list; the PWA service-worker cache includes Search, Creator Studio and Music assets.

- Public Creator Studio feed rendering is wired to Quotes/Shayari (quotes.html) and Music (music.html has the #music feed container). End-to-end visibility still depends on publishing content/rebel-content.json through a deployed Worker or manual repository update.

- Arcade V4 adds Target Strike and Penalty Shootout through the shared canvas mini-game engine. They are included in arcade.html filters, game-details.js, search.js and PWA offline cache. Verify both games on touch and mouse before release.

- The PWA update client has been added to the main visitor-facing pages, including Search, Music, Quotes, Arcade, Creator Studio, game details, media and profile pages; verify there are no duplicate pwa.js tags during final HTML audit.

- Latest website quality run `47627336575` passed for V4 PR head `968a9076cdacb0cbf1d44f4f2fbbde9fc5fc5155`. It covers JavaScript syntax, JSON and local page references after the Search, Music, Arcade and PWA updates.

- REBEL Music now includes previous/next transport, shuffle, upcoming queue preview, favourites and recently-played history/filter. Recent and favourites data are local to the device. Verify player control behavior and YouTube embed playback on mobile.

- Latest V4 CI evidence: Android run `47627536630` passed; artifact `15978067630` passed ZIP integrity. Extracted APK SHA-256 `888ef27fec0f8fbdb05ad917c9ee97b36ac5e5ffee38ec6f23c676d67a047094` (temporary-key CI artifact only, not a public release). Website quality run `47627536631` passed after the latest Music queue, Arcade and PWA edits.

## 2026-12-06 — Current in-progress feature

- REBEL Cinema Goldmines Edition is implemented on branch `rebel-cinema-goldmines-edition` and awaiting PR review/QA. Files: `goldmines.html`, `goldmines.css`, `goldmines.js`, `REBEL-CINEMA-GOLDMINES.md`; existing `movies.html`, `sitemap.xml`, and README are updated on that branch.
- The catalogue currently seeds four verified Goldmines uploads (Mersal, Sarrainodu, Magadheera, Yevadu). Movie selection loads the official YouTube privacy-enhanced iframe inside the page. YouTube owner embedding restrictions and other playback controls are not bypassed.
- Do not mark as deployed until the PR is merged and a successful GitHub Pages deployment is verified. Test Android Chrome and desktop playback; some videos may disallow embeds.



## REBEL CINEMA — Goldmines catalogue status (2026-12-06)
- Current poster-first Goldmines collection contains 17 curated full-movie entries.
- Each card shows only its poster and movie title; selecting it loads the official YouTube embed in-page.
- Do not list clips, Shorts, trailers, teasers or songs as movies.
- Mersal promo video ID `0DLIN6uYdLA` was confirmed to be a short promo and excluded. Add Mersal only after locating its complete official full-movie upload ID.
- YouTube embed permissions and regional/account restrictions remain controlled by YouTube and the rights holder; do not bypass them.
- Detailed catalogue and verification notes: `REBEL-CINEMA-GOLDMINES.md`.

## 2026-12-06 — Batch integration status

- REBEL Cinema Goldmines expansion was merged to main at `495040dacc45a4429529988462f1c7538c777f66`; curated catalogue count: 17. YouTube embed restrictions remain external constraints.
- REBEL MOVIES player UX batch adds persistent playback speed (0.5×–2×), volume, Space play/pause, left/right 10-second seek, M mute, and clearer player status messages. Source: `rebel-player-ux-v2.js`.
- PWA update dialog, waiting-worker activation handshake, and network-only `app-update.json` fetch are already present on main; do not re-implement them. Keep the service-worker cache version incremented when shell assets change.
- Manifest home-screen shortcuts include Music Zone; Creator Studio offline assets were already present in the main service-worker shell.
- Native Android `MainActivity.kt` already checks `app-update.json`, compares version codes, downloads the official APK and guides the user through installation. Current release manifest uses `fresh-install` because release signing key continuity is not established. Never claim seamless/in-place APK updates until the same permanent signing key is configured and verified.
- Build/deployment status must be read from the exact commit's workflow runs. A green site-quality check is not proof of Cloudflare build success, Pages deployment, APK install, or device playback.


- 2026-12-06: REBEL MINI BROWSER added on `feature/rebel-mini-browser-main`, branched from current `main`. It targets `https://music.youtube.com/` in an iframe and provides back/forward, reload, home, search, and official-site external fallback. Files: `music.html`, `rebel-mini-browser.css`, `rebel-mini-browser.js`, `sw.js`, `docs/CHANGELOG.md`, `docs/AI_HANDOFF.md`. YouTube can block full-site iframe embedding; this provider restriction is not bypassed. Validate on target Android browser/PWA before release.


## 2026-12-06 — Full website theme layout profiles (development branch)

- Branch: `feature/full-website-theme-designs`, based on current main commit `7acf11b8cab891066f5152873ecc99bc2ab86a01`.
- Added four layout profiles in `theme-layouts.css`: Luxury Editorial, Cinematic, Gaming HUD and Minimal. These adjust page composition, hero sizing/alignment, navigation treatment, card geometry, content rails/grids, spacing and mobile behavior while leaving existing page markup/features in place.
- Updated `theme-studio.js` to map existing theme IDs to a layout profile using `data-rebel-layout` and dynamically load the new stylesheet.
- Updated `sw.js` cache to `rebel-official-v25-full-theme-layouts` and precache `theme-layouts.css?v=1`.
- Mapping: Royal Gold → Luxury; Cyber Neon → Gaming; Pure Light → Minimal; REBEL Red, Midnight, Emerald and Liquid Glass → Cinematic. Existing accent/theme color variables remain active.
- Do not claim all pages are visually correct until CI and a page-by-page mobile/desktop visual review are completed. Watch for page-specific inline styles or high-specificity CSS that may override the profile rules.
- Existing Creator Studio was not edited. Do not add Creator Studio 2.0 as part of this work unless the owner reopens that scope.
- Next: run site quality checks, inspect the CSS cascade on homepage, Movies, Music, Gaming, Arcade, Quotes and secondary pages, correct any regressions, then open a PR. Merge/deploy only after CI passes.


## 2026-12-06 — Theme Studio global layout v2 work (V10 development branch)

- Active work branch: `v10-final-build-20261206` (created from the then-current `main` commit `879f98967cf046c5cce36ef28ae5c2800f26098f`).
- `theme-studio.js` now loads `theme-layouts.css?v=2` and records stylesheet readiness/failure on the root element.
- `theme-layouts.css` retains four design profiles (Luxury Editorial, Cinematic, Gaming HUD, Minimal) and adds broad selectors for non-cinema pages and generic cards/sections/buttons.
- Refreshed Theme Studio cache-busting URLs across 33 theme-enabled site pages: Home, Gaming, Arcade, Realms, Movies, Music, Quotes, Creator Studio, Reels, REBEL Browser, About, Anime, Bike, Community, Contact, Live, Photography, Profile, REBEL Player, REBEL Stream, Social, Source Studio, Trailers, Travel, Download, Realm, Realm Game, Realm Ops, REBEL City 3D, Game Details, Memory, Search and Offline.
- `sw.js` cache name is `rebel-official-v26-theme-layouts-v2`; shell references updated theme assets.
- Site validator now checks the seven theme IDs, four layout profiles, ten core page references and service-worker cache version.
- CI, production merge/deployment, browser screenshots and Android physical-device tests are still required. Keep all existing ZIP archives and historical releases unchanged.


## 2026-12-06 — V10 Theme Studio v2 release state

- PR #95 merged to `main`: https://github.com/RebelBihta/-rebel-official/pull/95.
- Release commit: `8a4d87110905fc9a7d0a264d4f906251299d00cf`.
- Seven Theme Studio choices are preserved and mapped to four page-composition profiles: Luxury Editorial, Cinematic, Gaming HUD and Minimal.
- Theme layout stylesheet v2 is loaded by Theme Studio; 33 theme-enabled pages now use refreshed CSS/JS cache URLs.
- Service worker cache: `rebel-official-v26-theme-layouts-v2`.
- Automated site validator passed in workflow `47652663067`; GitHub Pages build/deploy passed in workflow `47652662045`.
- V10 source snapshot artifact: ID `15989130768`, run `47652625787`; inner ZIP SHA-256 `9e7a2b188d2b65f41f693b7b7f4bbea0c699c0d48e7caa6685252693de801e69`. Artifact retained until 2027-01-05T13:02:35Z.
- Do not claim visual regression or Android physical-device tests passed. These remain manual release checks.
- Preserve all prior ZIP archives and release backups. Future changes must update this handoff, changelog, testing evidence and backup manifest.



## 2026-12-06 — Seven unique theme compositions refinement (active branch)

- Active branch: `v10-seven-distinct-themes-20261206`, based on deployed main commit `40dcf1014a58fdacd9805f4b1b8c73cb68a61e47`.
- One-to-one theme/layout mapping: REBEL RED → Cinematic; ROYAL GOLD → Luxury Editorial; CYBER NEON → Gaming HUD; MIDNIGHT → Monochrome Editorial; PURE LIGHT → Minimal; EMERALD → Organic Forest; LIQUID GLASS → Translucent Glass.
- New dedicated CSS profiles added for Midnight, Emerald and Glass. This removes the prior shared Cinematic mapping for those three choices.
- Theme CSS `theme-layouts.css?v=3`; Theme Studio script `theme-studio.js?v=10`; PWA cache `rebel-official-v27-seven-distinct-layouts`.
- All 33 theme-enabled pages have the script cache version refreshed. Validator expects seven profiles.
- Await CI, PR merge, Pages deployment and final artifact. Do not state the refinement is live until those succeed.


## 2026-12-06 — V10 seven unique theme layouts merged and deployed

- PR #96 merged: https://github.com/RebelBihta/-rebel-official/pull/96.
- Main commit: `f9cd0b8412be09093914623d1453bafb74e3084d`.
- Seven themes map one-to-one to seven page compositions: REBEL RED → Cinematic; ROYAL GOLD → Luxury Editorial; CYBER NEON → Gaming HUD; MIDNIGHT → Monochrome Editorial; PURE LIGHT → Minimal; EMERALD → Organic Forest; LIQUID GLASS → Translucent Glass.
- Theme CSS is `theme-layouts.css?v=3`; Theme Studio script is `theme-studio.js?v=10`; PWA cache is `rebel-official-v27-seven-distinct-layouts`.
- All 33 theme-enabled pages have refreshed script cache URLs.
- Site quality workflow `47653221360` passed; GitHub Pages build/deploy workflow `47653220283` passed.
- Final V10 source artifact ID `15989416186`, run `47653221360`; inner ZIP SHA-256 `338d16b85142160cda5dc4d0b4cbba13c6114ab93e818a7745f19077bc84b762`.
- Manual visual regression across all pages/themes and Android physical-device checks remain NOT RUN. Do not claim those passed.
- Preserve previous ZIPs and update this handoff, changelog, testing evidence and backup manifest for every future change.



## 11. V11 music mini-browser work — 2026-12-06 (development branch)

- Branch: `v11-music-mini-browser-upgrade-20261206`; production `main` is unchanged until review/merge.
- Music Zone quick search now emits `rebel:music-search`, which the in-page REBEL Mini Browser handles by navigating its iframe to the official YouTube Music search URL.
- Each song row has a **YT MUSIC** action to search that song in the embedded mini browser. Songs with known official YouTube video IDs keep the existing in-page YouTube privacy-enhanced player.
- Spotify, JioSaavn and Gaana remain external official provider links. YouTube Music iframe embedding is provider-controlled and may be refused; keep the OPEN ↗ fallback and never claim playback is guaranteed inside the iframe.
- Asset versions: `music-hub.css?v=5`, `music-hub.js?v=2`, `music-library.js?v=6`, `rebel-mini-browser.css?v=2`, `rebel-mini-browser.js?v=2`; PWA cache `rebel-official-v28-music-mini-browser-v11`.
- Validator now checks event wiring, versions and PWA shell references. CI and manual Android/desktop tests are still pending until run; do not mark them passed without evidence.


## 12. V11 deployment record — 2026-12-06

- PR #97 merged to `main`: `30fcdc83c38c23b55a580cd5f3a41e8dea5c735f`.
- Site quality workflow `47654756030`: success.
- GitHub Pages build/deploy workflow `47654755279`: success.
- V11 music quick search and per-track YouTube Music search now target the in-page Mini Browser. Existing in-page YouTube player remains for tracks with configured video IDs.
- Provider-controlled iframe restrictions still apply; physical Android and desktop playback tests remain outstanding.


## 13. V11 Goldmines catalogue UX — 2026-12-06 (development)

- Branch: `v11-goldmines-catalogue-ux-20261206`; based on current V11 main.
- Existing `goldmines.js` expected `#gm-search` but `goldmines.html` had no search input or filter controls. Added the missing search UI and genre filters, with live filtering over title, cast, year, genre and tag.
- Rebuilt cards using DOM APIs, keyboard activation, poster fallback and movie metadata; official YouTube privacy-enhanced playback and official watch fallback are retained.
- Goldmines assets now v3; PWA cache target `rebel-official-v29-goldmines-catalogue-v11`.
- CI validation checks the new controls and cache alignment. The existing seeded video IDs have not been individually re-verified in this code change; YouTube availability/embedding restrictions remain in force.


## 2026-12-06 — V11 Goldmines front shortcut (development)

- Branch: `v11-goldmines-front-shortcut-20261206`, based on current `main`.
- The REBEL MOVIES page now places a compact **WATCH GOLDMINES MOVIES** shortcut immediately below its page header and before category navigation/featured catalogue. The shortcut links to the existing `goldmines.html`; it does not duplicate the catalogue or player.
- Styling uses a compact dark-blue panel with gold play icon/accent, responsive sizing and descriptive text. The old Goldmines section lower on the page remains intact as a secondary entry point.
- PWA cache target: `rebel-official-v30-goldmines-front-shortcut-v11`.
- Files: `movies.html`, `sw.js`, `docs/CHANGELOG.md`, `docs/AI_HANDOFF.md`.
- CI, merge, Pages deployment and Android/desktop visual verification must be recorded separately; do not claim them passed until verified.

- CI follow-up: the first PR validation run found two stale hard-coded V29 expectations in `scripts/validate-site.mjs`; updated both to the V30 cache name. Re-run the site-quality workflow against the corrected branch head before merge.


## 2026-12-06 — V11 verified free-movie expansion (development)

- Branch: `v11-verified-free-movie-expansion-20261206`.
- Added 3 studio-verified full-movie listings to the existing catalogue:
  - `Bhuj: The Pride of India` — Shemaroo Movies — YouTube ID `iy5YmXmhkWY`.
  - `The Vaccine War` — Shemaroo Movies — YouTube ID `oWsbhJ9rYzI`.
  - `Nadiya Ke Paar` — Rajshri — YouTube ID `D4dsSqRuQsg`.
- These are listed as verified source-partner movies, not misattributed as Goldmines uploads. Cards show source studio attribution. The existing 17 catalogue entries were preserved but are not re-certified by this work.
- Bumped `goldmines.css/js` to v4; PWA cache to `rebel-official-v31-verified-free-movie-expansion-v11`; CI validator expects the new cache and assets.
- Preserve official YouTube embedding and OPEN fallback. Do not bypass ads, region blocks, account requirements, DRM or embed restrictions. Never download/rehost films.
- CI/deployment and manual Android/desktop tests pending until confirmed.


## 2026-12-06 — V11 verified studio-partner catalogue expansion
- Branch: `v11-cinema-partner-catalogue-20261206`, based on main commit `98eeb2d06633605f6452453c93e3d090c55eae3e`.
- Added five full-length films from verified rights-holder channels to REBEL CINEMA:
  - Musafir (Gulu Gulu) — Goldmines Telefilms — `nWxgK_r4UJY`.
  - Oh My Love Guru (Oh My Kadavule) — Goldmines Telefilms — `ZhYM-Dk-lNM`.
  - Aranmanai 3 — Goldmines Telefilms — `Y45W4L79YSY`.
  - Raja Hindustani — Shemaroo Movies — `jA3nu18WxLo`.
  - Singham Returns — Shemaroo Movies — `JtRBRHIiDdg`.
- Every new card records the rights-holder source and uses the existing official YouTube privacy-enhanced player and OPEN fallback.
- Bumped Goldmines JS asset to v5 and PWA shell to `rebel-official-v32-cinema-partner-catalogue-v11`; validator aligned.
- The new IDs were matched to official verified channel video pages and full-movie listings. YouTube embedding, ads, sign-in and regional availability remain provider-controlled.
- Manual Android/desktop playback and visual checks remain pending. Do not claim all embeds work until tested.


## 2026-12-06 — V11 REBEL CINEMA expansion 2
- Branch: `v11-cinema-expansion-2-20261206`, based on main `808055ec2b6321bd690d104855b3a7782b9aec9a`.
- Added three more complete films published by verified Shemaroo rights-holder channels:
  - Khiladi 786 (2012) — Shemaroo Movies — `JUeVsALVgU4`.
  - Dhol (2007) — Shemaroo Movies — `j-MxmDFVuA4`.
  - Deewane Huye Paagal (2005) — Shemaroo — `VYNLlBqMOgo`.
- Added explicit studio attribution, corrected release years and cast metadata; existing 25 entries are retained.
- Bumped `goldmines.js` to v6 and PWA shell to `rebel-official-v33-cinema-expansion-v11`; validator aligned.
- All playback remains through official YouTube embed and external watch fallback. YouTube controls embed eligibility, ads, sign-in and region availability.
- Automated CI, merge and Pages deployment pending; manual Android/desktop playback remains untested.


## 2026-12-06 — REBEL CINEMA provenance audit
- Added `docs/REBEL-CINEMA-CATALOGUE-AUDIT.md` to distinguish studio-attributed records from legacy entries whose exact video provenance has not yet been re-certified.
- Current catalogue remains at 28 entries; no existing movie was removed or silently relabelled.
- Audit flags missing source attribution and questionable metadata (including a suspicious year on Raja The Great) for title-by-title confirmation. Do not correct metadata without verifying the actual publisher upload.
- Next expansion should use official rights-holder channels only: Shemaroo Movies, Shemaroo, Goldmines, Rajshri, Ultra Movie Parlour, NH Studioz, B4U Movies and Pen Movies.
- Piracy portals, scraped streams, download mirrors, third-party players, DRM bypass and rehosting are out of scope.
- Physical Android and desktop playback checks remain NOT RUN.


## 2026-12-06 — REBEL CINEMA verified bulk expansion (proposed)
- Source-attributed nine legacy entries to the verified Goldmines Telefilms channel after matching their titles and video IDs with Goldmines' official catalogue evidence.
- Added three further full-length Goldmines uploads: Thalaivaa (2013), Dashing Detective (2017), and Theri (2016).
- Proposed catalogue total is 31 entries; 23 entries have named source attribution; eight legacy entries still need individual source verification.
- Goldmines JS cache target v7; PWA shell target `rebel-official-v34-cinema-verified-bulk-v11`; validator aligned.
- Official YouTube embed and official watch-page fallback remain the only playback paths. No scraping, downloading, rehosting or restriction bypass.
- Manual Android/desktop playback QA remains NOT RUN.


## 2026-12-06 — Goldmines channel bulk expansion (proposed)
- Added five full-length films from verified Goldmines-owned channels: Speedunnodu (2016), Aruvi (2016), Chandramukhi (2005), Naayak (2013, Goldmines World) and Main Hoon Lucky The Racer (2014, Goldmines Cineplex).
- Catalogue grows from 31 to 36 unique video IDs. 28 entries have named publisher attribution; eight legacy entries still require individual verification.
- Excluded short clips, songs, trailers and unrelated uploads. Do not represent the entire 14K-video channel archive as all movies.
- Goldmines JS v8; PWA shell cache `rebel-official-v35-goldmines-channel-bulk-v11`; validator aligned.
- Official YouTube embed and official watch-page fallback only. Manual Android/desktop playback remains pending.


## 2026-12-06 — Goldmines bulk expansion round 2 (proposed)
- Added five full-length uploads: Shikaar (K13, 2019), RCB: Rowdy Chakravarthy Bhai (2017), Krishna The Warrior / Krishnashtami (2016), Rowdy Gentlemen / Darvinte Parinamam (2016), and Ek Jwalamukhi / Desamuduru (2007).
- Corrected original theatrical years and added Goldmines source attribution for Sarrainodu (2016), Magadheera (2009) and Yevadu (2014).
- Catalogue grows from 36 to 41 unique video IDs; 36 entries carry named source attribution; five legacy entries remain pending: K.G.F: Chapter 1, DJ, Arya 2, Fidaa and Sivaji: The Boss.
- Goldmines JS v9; PWA shell cache `rebel-official-v36-goldmines-bulk-round2-v11`; validator aligned.
- Official YouTube embedded player and official watch fallback only. Manual Android/desktop playback remains pending.


## REBEL LIVE channel sorting — 2026-12-06

- Added a channel sort selector with Playlist order, Name A–Z, Name Z–A and Stream type options.
- Sorting applies to the currently loaded playlist and composes with search, category, favourites and recent filters; the default preserves source playlist order.
- Updated Live TV asset versions and PWA shell cache to `rebel-official-v52-live-channel-sorting`; extended automated validation and project documentation.
- No streams or channel records were added; availability and access rights remain dependent on each listed source.


## REBEL LIVE EPG, language and quality filters — 2026-12-06

- Added XMLTV EPG import by HTTPS URL. The browser parses programme entries and displays NOW / NEXT only when playlist `tvg-id` matches an XMLTV channel ID. No programme data is fabricated; unmatched channels show no guide listing.
- EPG requires a user-supplied authorised XMLTV endpoint with browser CORS access. Plain `.xml` feeds are supported; compressed `.xml.gz` feeds are not decompressed in-browser. iptv-org/epg provides guide-generation tools and source configuration, not a guaranteed single hosted India XMLTV URL.
- Added language filtering using explicit `tvg-language` metadata first, then conservative channel-name/group hints. Unknown language remains included under All languages.
- Added HD / SD / Unspecified filtering based on explicit resolution/quality hints; unlabelled channels are never guessed as HD or SD.
- Updated live.css v7, live.js v9, PWA cache `rebel-official-v53-live-epg-language-quality`, automated validation and project handoff notes. Source metadata and stream availability remain upstream-dependent.


## 10. AdSense and editorial readiness — 2026-12-06

- Owner reports an existing AdSense account but has not yet added the website.
- New pages: `rebel-journal.html` (three original guides), `privacy.html`, and `terms.html`.
- New guarded loader: `adsense.js`; public configuration key: `SITE.adsenseClientId` in `config.js`, currently blank.
- Homepage and Journal include the guarded loader. No live ad request is made until a valid owner-supplied publisher ID is configured.
- `ads.txt` is intentionally not created until the exact account-specific seller line is available.
- Sitemap includes the new pages. Before requesting AdSense review, audit all media/third-party pages and ensure all content and embeds comply with Google Publisher Policies and applicable rights.
- Next owner input required: public AdSense publisher ID in the format `ca-pub-XXXXXXXXXXXXXXXX` (never request passwords, login codes, bank details or secret keys).
- Site review, payment verification, ads.txt authorization and live ad serving are pending. Do not claim approval or earnings.


## 2026-12-06 — AdSense publisher ID configured

- Added the owner-supplied public publisher ID `ca-pub-1172629988143668` to `config.js`; the existing guarded loader is now enabled on pages that include `adsense.js`.
- Added `ads.txt` with `google.com, pub-1172629988143668, DIRECT, f08c47fec0942fa0`.
- No ad slot IDs were supplied, so manual ad units were not invented. Site/account verification, Auto ads setup, ads.txt crawl and approval remain pending.


### AdSense verification follow-up — 2026-12-06

- Fixed script execution order on the homepage: the supplied AdSense verification snippet is now directly in the document `<head>`. Previously `adsense.js` ran before `config.js` defined `window.SITE`, so its guarded loader exited without loading the AdSense script.
- The AdSense snippet now uses publisher ID `ca-pub-1172629988143668` exactly as supplied by the site owner.
- Important hosting limitation: this is a GitHub Pages project site at `/ -rebel-official/` (without the space: `/-rebel-official/`). Its `ads.txt` is published under that project path, not guaranteed at the host root `https://rebelbihta.github.io/ads.txt`. AdSense's site property and verification crawler must match the actual hosted property; if Google requires root-level `ads.txt` or a top-level domain, GitHub Pages subdomain/path hosting may not satisfy that requirement.
- Wait for GitHub Pages deployment, then retry AdSense verification. Do not claim approval or ad serving until AdSense confirms it.

## 2026-12-06 — Device optimization development
- Branch: `feat/device-optimization-android-pc-tv`; based on current main. Main is unchanged until PR review/merge.
- Added shared Android/PC/Android TV enhancements in `device-optimization.css` and `device-optimization.js`, dynamically loaded from `app.js`.
- Android TV / Google TV support uses user-agent detection and D-pad focus navigation; remote-control behavior varies by TV vendor/browser and needs physical testing.
- PWA cache target: `rebel-official-v54-device-optimization`.
- Homepage includes the guarded `adsense.js` loader after `config.js`; the loader avoids duplicating the explicit AdSense head script.
- CI and Pages deployment status must be checked on the PR; manual Android, PC and TV QA remains NOT RUN.


## 7. REBEL Series Zone — 2026-12-07

- User requested a dedicated web-series catalogue with all episodes available free online.
- Implemented initial `series.html` on branch `feature/rebel-series-zone-v1`.
- Scope is strictly legal/authorized free availability: official broadcaster/studio uploads, verified creator channels and ad-supported provider catalogues. No pirated mirrors, scraping, DRM bypass or hosted copies.
- Initial curated set includes TVF Aspirants S1 and Kota Factory S1 (5 episodes each) and official MX Player by Prime Video playlists for Case Toh Banta Hai (13), Crimes Aaj Kal (34), Love Adhura (11), Badi Heroine Banti Hai (23), Highway Love (4), Hack Crimes Online (8), Sisterhood (4), Playground S4 (39), Battleground S1 (35), Hip Hop India S2 (18), Rise and Fall S1 (57), and Hustlers (2).
- Counts are publisher playlist video counts observed during research, not guarantees that every item is a full episode or remains available. For MX collections spanning seasons, episode counts are not season counts.
- Episode buttons perform a search within the official publisher's YouTube channel; they are not hardcoded direct video links. The page explicitly discloses this limitation and provider-controlled availability.
- Official provider links include Prime Video Free with Ads, MX Player by Prime Video, TVF, TVF Play and Prasar Bharati WAVES.
- Page must be validated, reviewed, and merged before being called live. Physical Android/PC/TV playback QA remains pending.


## 2026-12-07 — REBEL TV Home development
- Branch: `feature/rebel-v11-all-phases`; PR #133 remains draft and unmerged.
- Added `tv-home.html`, `tv-home.css` and `tv-home.js` as a standalone remote-friendly big-screen hub.
- Home shelves link to existing Movies, Goldmines Cinema, Anime Zone, My Library, Arcade, Realms, Gaming, Music, Live TV and Creator Studio pages. No new streaming sources or copied media are introduced.
- Added the TV Home entry to the homepage navigation and quick links; PWA shell cache advanced to v63.
- The page loads the shared `app.js` device optimization layer. TV user-agent detection and D-pad support are best-effort; verify on physical Android TV / Google TV hardware before merging.
- Web Series implementation remains paused. CI, review, merge, Pages deployment and physical remote testing remain pending.


## 2026-12-07 — REBEL TV Player Controls
- Added `tv-player-controls.js` and `tv-player-controls.css` for TV user agents only.
- Integrated on `movies.html` (native REBEL Movies video) and `rebel-player.html` (standalone local/URL media player).
- Remote mode is explicitly enabled and provides Play/Pause, ±10s, volume ±, Mute, Fullscreen and return to native controls. Escape/Back exits the overlay first.
- PWA shell updated to precache TV player assets. Automated validation pending; confirm D-pad focus and actual remote keys on Android/Google TV before merge.


## 2026-12-07 — TV player reliability pass
- `tv-player-controls.js` / `.css` are now v2 on `movies.html` and `rebel-player.html`.
- Fullscreen API handling tolerates missing APIs and non-Promise browser implementations; Back exits fullscreen before leaving remote mode; focus restores to the enable-controls launcher.
- Media keys are handled when the browser exposes them; status reports buffering, stalled streams and playback errors.
- PWA shell cache: `rebel-official-v65-tv-player-robustness`.
- Automated CI is the next verification step; no physical TV test or production deployment is claimed.


## 2026-12-07 — Built-in browser navigation
- Android MainActivity.kt and TvMainActivity.kt now keep all top-level HTTPS navigation and HTTPS redirect chains inside the app's existing WebView.
- The app's Back action walks browsing history before returning to native home. Non-web intents (tel/mailto/sms/geo) may open their matching Android apps; HTTP and unsupported schemes are blocked.
- No extra browser engine or paid dependency was added. Websites can still refuse WebView embedding or require provider sign-in; this does not bypass DRM or site restrictions.
- Android CI and physical-device verification are pending.


## 2026-12-07 — REBEL TV browser controls
- Android TV now exposes a dedicated BROWSER launcher on the dashboard and in the MENU shortcut list.
- Remote-friendly URL dialog accepts a domain or full HTTPS URL, normalizes bare domains to HTTPS, validates the host and opens in the embedded WebView. Reload is available from the dialog.
- Existing Back behavior traverses WebView history then returns to TV Home. Real remote testing remains pending; do not claim vendor-wide compatibility before testing.


## 2026-12-07 — Movie Box provider shortcut: Zoryva (development)
- Added `https://zoryva.me/` as a fifth provider card in the existing Movie Box shelf on `movies.html`.
- Selecting ZORYVA routes through `rebel-browser.html?url=...`, opening the destination in the website's REBEL inbuilt browser rather than a separate tab.
- Preserved all four existing Movie Box provider links and the existing redirect/browser flow. Updated the script cache version to v2.
- This is a navigation shortcut only; Zoryva controls its own content, playback, availability, login, ads and embedding restrictions. No scraping, proxying or access-control bypass was added.
- **Status:** source change on a development branch; automated validation, PR review, merge and live deployment remain pending.


## 2026-12-07 — REBEL MOVIE HUB / Movie Box / Zoryva separation
- The public Movies landing page branding is **REBEL MOVIE HUB**.
- `rebel-moviebox-redirect.js` renders exactly four Movie Box provider cards: movibox.net, movieboxhd.net, themoviebox.xyz and movieboxonline.net.
- **ZORYVA STREAM** is a separate independent section/card and must never be grouped under Movie Box.
- Both use `rebel-browser.html?url=<encoded-https-url>` for the website's inbuilt browser.
- Preserve the existing movies.html catalogue modules and their local-library behavior when modifying this page.
- Validate mobile two-column Movie Box cards, separate Zoryva styling, anchor navigation and redirect routing before merge.
- External-site restrictions are not bypassed; no scraping/proxying/rehosting is part of these launch cards.
- Current status: development branch; CI, merge, GitHub Pages deployment and physical Android checks pending.


## 2026-12-07 — Always-latest Android APK website delivery
- Updated `download.html` on `main` so both Android Mobile and Android TV buttons use the stable GitHub Releases URL `https://github.com/RebelBihta/-rebel-official/releases/latest/download/REBEL-OFFICIAL.apk` instead of a hard-coded version tag.
- The download page reads the latest published GitHub release metadata and displays its version on both download cards. It also derives the install/update warning from the release notes, distinguishing one-release fresh-install signing from permanent signing.
- The existing `.github/workflows/android-app.yml` already builds APKs and, on pushes to `main`, publishes a uniquely versioned immutable `app-v<versionName>` release and marks it latest. Therefore the stable website URL automatically serves the newest published APK; historical versioned releases remain available and are not overwritten.
- Current latest published release at implementation time: `app-v3.6.0`. The v3.6.1 build from PR #155 is only a CI artifact at this point, not a published main-branch release; it must not be presented as the public website download until merged and released.
- Website source commit: `b203eb398faf07f0bce8e2612742d96ae342dcde`. Live GitHub Pages propagation still needs verification. The latest-release link and version metadata will follow future published releases automatically.

## Latest development handoff — REBEL CONNECT PeerJS (2026-12-07)

- Current branch: `feature/rebel-connect-peerjs-v1`; PR #155 is open against latest main.
- The user confirmed a backend-free PeerJS-style model and explicitly accepted using the mobile number as the public PeerJS identity.
- Current implementation replaces Firebase/Supabase OTP and custom signalling with PeerJS 1.5.4 cloud signalling + WebRTC data/media connections. This is no custom app backend, not server-free.
- Scope is Website + Android phone app only; Android TV excluded.
- Message bodies are memory-only; contacts may be stored locally. No offline delivery or chat archive.
- Phone number is exposed in the PeerJS ID and not verified. Impersonation is possible. PeerJS default public STUN/TURN is used; some NATs may still fail.
- Android MainActivity already contains trusted-origin camera/microphone WebView permission handling; manifest declares optional camera/mic hardware and permissions. Android dev version bumped to 3.6.1 / code 19; no APK built or released yet.
- Do not merge or call production-ready until CI, two-device chat/call tests, Android build and permission tests pass. Review `docs/REBEL_CONNECT_PLAN.md`, `docs/REBEL_CONNECT_SETUP.md`, `REBEL_CONNECT_PRIVACY.html`.

## REBEL CONNECT security update (development branch)
- `connect.js` rejects inbound data channels and incoming calls unless the caller's normalized phone number is already present in the recipient's local contacts. Add both users to each other's contacts before testing inbound communication.
- The allowlist reduces unsolicited contacts but is not authentication; number-based PeerJS IDs can be impersonated. Do not claim verified identity or secure-messenger status.
- Asset version is `connect.js?v=6`; service worker shell cache is v69. Manual two-device chat/call tests and independent security review remain pending.


## 2026-12-07 — Android v3.7.0 premium native UI + live tiles candidate

- Branch: `feature/rebel-nexus-ui-live-content-v3.7.0`.
- Source target: versionName 3.7.0 / versionCode 21; current published update manifest is intentionally unchanged until a verified signed release exists.
- Added `RebelLiveTiles.kt` and `content/live-tiles.json` for HTTPS remote home-destination metadata, strict schema/destination validation, bounded downloads, last-valid-feed cache and built-in fallback.
- Android phone and Android TV home dashboards now consume the same live tile feed. Existing `content/featured-posters.json` remains the remote curated poster feed; mobile artwork surfaces were enlarged.
- Updated WebView user-agent to retain `REBELAndroidApp/` and append `RebelApp/3.7.0`.
- Added site validator checks for the live tile schema and both native integrations. Android CI/site CI and physical device testing are pending; do not claim release or deployment until workflows succeed.
- Full implementation notes: `docs/REBEL_V3_7_PREMIUM_NATIVE_UI.md`.


## 2026-12-07 — Android v3.7.0 released and in-app update enabled

- Published immutable GitHub release `app-v3.7.0` with `REBEL-OFFICIAL.apk`.
- Release workflow completed successfully: permanent production signing configuration, APK build, signer identity verification against the configured permanent key, immutable tag guard, and release publication all passed.
- Updated root `app-update.json` to versionCode 21 / versionName 3.7.0, using the verified v3.7.0 APK URL and in-place update mode. Existing v3.6.2 and older releases remain unchanged.
- Site/Pages deployment for the live tile feed and app-update manifest is now the final verification step. Physical Android phone and Android TV testing remains outstanding.


## V14 all-page audit work (2026-12-07)
- Added `scripts/audit-pages.mjs` to scan every HTML page for document titles, responsive viewport metadata, description/canonical metadata, duplicate CSS/JS includes, missing image alt attributes, and broken local references.
- Added the audit to Site Quality CI. Missing titles, viewport metadata, or local targets fail CI; description/canonical gaps, duplicate assets, and missing alt attributes are reported as warnings for targeted remediation.
- Fixed a validator ordering defect so the REBEL TV player recovery/Back-handling guard is evaluated before the final error gate.
- Scope: static source audit only; no claim of visual browser testing, PageSpeed/Lighthouse measurement, or physical Android testing.


## 2026-12-07 — REBEL V15 premium mobile experience (merged + deployed)

- PR #174 merged to `main` at `b30fafa37d0adda68b4e39d96e4b517fe9d570c9`.
- Main Site Quality run 47878984952 passed; GitHub Pages deployment run 47878983054 passed.
- Versioned source snapshot `THE-REBEL-OFFICIAL-V15-source-2026-12-07` uploaded successfully (artifact ID 16086536044).


- Extends the shared device optimization layer with scrollable, safe-area-aware mobile navigation for long menus and horizontal navigation rails.
- Improves touch ergonomics for arcade navigation and the fixed REBEL dock; adds safe-area-aware bottom spacing so page content is not hidden behind the dock on supported mobile browsers.
- Tightens narrow-screen Movie Hub and Series toolbar sizing without replacing page-specific layouts.
- Bumps the shared device CSS URL and PWA shell cache to `rebel-official-v79-mobile-premium`; keeps Android TV focus/navigation behavior and reduced-motion preferences intact.
- Static CI validation is updated for the new CSS and cache versions. Visual browser and physical Android checks are still required.


## 2026-12-07 — REBEL Admin GitHub OAuth security upgrade (candidate)

- Branch: `security/rebel-admin-github-oauth`.
- Replaces the old shared ADMIN_PASSWORD header with GitHub OAuth login, exact allowlisted GitHub login, OAuth state validation and four-hour HMAC-signed bearer sessions.
- Session token is delivered in the OAuth redirect fragment, stripped from browser history by the page, and held in page memory only; no cross-site session cookie or persistent browser token is used.
- Every protected API requires the exact GitHub Pages Origin, `x-rebel-request: 1`, and a valid unexpired signed session. Manifest and Creator Studio publish paths preserve schema validation and timestamped pre-publish backups.
- Admin Console and Creator Studio now expose GitHub sign-in, session check and local sign-out controls. Public GitHub Pages still serves the static Admin HTML, but it exposes no private data/actions without authenticated Worker API access.
- Cloudflare deployment, OAuth App registration, Worker secrets/vars, CI, PR merge and live authentication tests remain pending. No secrets are committed.


## 2026-12-09 — REBEL V21 shared website UI refinement (development PR)

- Adds `rebel-ui-v21.css`, a progressive shared visual layer for the existing site: refined cinematic navigation, hero typography/spacing, quick-link chips, card surfaces, section rhythm, buttons, form focus states and responsive layouts.
- Loads the V21 stylesheet through the existing shared `app.js` asset bootstrap, after page parsing/theme assets, for pages using the shared app shell.
- Uses existing theme variables where available and does not remove or replace the seven Theme Studio themes.
- Website design/UI only. No content, backend, admin authentication, app functionality, game behavior, media providers, SEO metadata or deployment configuration intentionally changed.
- Development branch: `design/rebel-ui-v21`. Main remains unchanged pending CI and visual review.
- Automated and physical-device visual checks are pending; do not claim the production site has been updated until PR merge and Pages deployment succeed.


## REBEL MUSIC UNIVERSE V22 — multi-source in-page playback (development)

- Branch: `feature/rebel-music-universe-v22`; based on current main after V21.
- Adds a paste-a-link player to `music.html` with official embeds for YouTube videos, Spotify tracks/albums/playlists/artists/shows/episodes, SoundCloud tracks/playlists and Apple Music links.
- New resolver: `rebel-music-any.js`; styling appended to `music-hub.css`. Existing artist discovery, curated songs, favourites, recent history, queue, YouTube Music mini browser and all existing sections are preserved.
- Existing quick search can search arbitrary song/artist names in the YouTube Music mini browser. Provider playback/sign-in/ads/region restrictions remain controlled by each provider; unsupported or short links receive clear guidance rather than being scraped or proxied.
- Only HTTPS URLs are accepted. No copyrighted audio is downloaded, rehosted, DRM-bypassed or streamed from unauthorized mirrors. This does not create a universal unrestricted catalogue or guarantee every provider allows iframe playback.
- CI, live deployment and physical Android/browser playback checks are pending. Do not call production updated until PR merge and Pages deployment pass.



## REBEL MUSIC V23 — Universal YouTube song search (development)

- Adds a dedicated song/singer/album search section to Music Zone. Results are queried from the official YouTube Data API v3 through the existing Cloudflare Worker; the browser never receives the API key.
- Worker route: GET /api/music/search?q=...; requires the configured SITE_ORIGIN, matching Origin and x-rebel-request header, validates query length, limits result count to 12 and returns only video IDs plus public snippet metadata.
- Browser plays selected results using YouTube's official youtube-nocookie IFrame embed. Includes result thumbnails, channel names and Previous/Next navigation within the current result queue.
- Required Worker Secret: YOUTUBE_API_KEY. Existing admin OAuth routes/session checks remain unchanged. Public endpoint does not require admin login; it is origin-gated but this is not a full anti-abuse/rate-limiting system. Monitor Google quota and consider edge rate limiting if abused.
- YouTube API quota, copyright/region restrictions, embed availability, ads and provider policies still apply. Not every song has an embeddable official video. YouTube Music has no separate public search API used here.
- CI, Worker deployment and physical Android playback checks pending. Do not claim production rollout until Worker and Pages are deployed and tested.

- REBEL Browser YouTube shortcut now uses the existing secure Cloudflare Worker route `GET /api/music/search?q=...` (`YOUTUBE_API_KEY` Worker Secret) to render in-app video search results; it does not embed YouTube's blocked search webpage. Video playback uses the official `youtube-nocookie.com` embed and remains subject to owner/region/embed restrictions. Assets: `rebel-browser-youtube.js` and `rebel-browser-youtube.css`. Website deployment only; no APK rebuild required.


## 2026-12-09 — Android FEATURED INTEL direct YouTube handoff
- Android REBEL CINEMA FEATURED INTEL poster taps now open `rebel-browser.html?youtube=<encoded trailer query>` instead of the separate Trailers catalogue page.
- REBEL Browser reads the `youtube` query parameter, opens its custom YouTube search panel and automatically searches through the existing Cloudflare Worker YouTube Data API route.
- Results continue to show official YouTube metadata and use the official YouTube embed for playback; video owner/region/embed restrictions remain respected.
- Bumped Browser JS to v2 and PWA shell cache to `rebel-official-v83-featured-intel-youtube`. Website and Android source changed; Android APK build/release and physical-device verification are required before users receive the native app change.


## 2026-12-09 — REBEL AI V1 implementation (development branch)

- Created backup/pre-rebel-ai-2026-12-09 and feature/rebel-ai-v1 from verified main before editing; production main remains unchanged.
- Added ai.html, rebel-ai.css and rebel-ai.js with Hindi-first chat, local-only chat history and safe section navigation.
- Added /api/ai/status and /api/ai/chat to existing Worker with exact Origin/header checks, bounded input, hashed-IP KV rate limit, Workers AI primary/fallback and optional Claude secrets.
- Added AI binding to Wrangler, homepage/Admin links, PWA cache, Android More shortcut and guarded native Hindi voice bridge.
- CI, Worker deployment/binding readiness, model response tests and physical Android voice QA remain required before merge or production-live claims.


## 2026-12-09 — REBEL AI Android release 3.8.4

- Bumped Android version to 3.8.4 / versionCode 27 so existing 3.8.3 installations can receive the AI feature through the existing signed in-place updater.
- Updated app-update.json to the immutable app-v3.8.4 release URL and REBEL AI release notes.
- Hardened the native JavaScript bridge: speak/listen now work only when the top-level WebView is the official ai.html page, not arbitrary embedded pages.
- Permanent signing identity must remain the existing production keystore. CI must verify certificate continuity before publishing.
