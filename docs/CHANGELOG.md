## 2026-12-09 — REBEL WEB GAMES: Street Racer 3D playability update

- Improves the existing first-party Three.js/WebGL Street Racer with a clearly visible START RACE / RACE AGAIN button and dedicated mobile LEFT / RIGHT touch controls.
- Retains keyboard steering, canvas touch steering, pause, difficulty, local personal best and optional sound.
- Adds a clear startup message if WebGL or the local score helper is unavailable; updates the game script cache version.
- This is an original browser game intended to run in the website and Android WebView without a separate game install. It is not a cloud-streamed commercial Android title.
- Source update committed. GitHub Pages deployment and physical Android/WebView QA remain pending; no APK rebuild or performance test is claimed.

## 2026-12-09 — REBEL KART RACING Android shortcut candidate
- Adds a dedicated Kart Racing tile to the native Android home Live Modules rail and permits its route through the safe destination allow-list.
- Updates the remote live tile feed and Android candidate to 3.8.8 / versionCode 31. Site quality checks, signed Android build and permanent signer verification passed (Actions runs 48327366996 and 48327366994). Physical-device QA remains pending; no public APK release or updater manifest change.

## 2026-12-09 — REBEL KART RACING integration scaffold (development)

- Adds a branded kart-racing launch page and responsive styling.
- Adds Gaming Zone and REBEL ARCADE entry points; existing Android app can reach the same route through its website WebView.
- Launch target is an experimental third-party SuperTuxKart 1.5 WebAssembly browser build; self-hosting, custom game branding and physical-device QA remain future work; the native Android Live Modules shortcut is included in candidate source.
- Not deployed; no APK rebuilt.

## 2026-12-09 — REBEL CINEMA Hindi-first full expansion (development)

- Adds an additive Hindi-first discovery layer on top of the existing 39-record official-upload Hindi Cinema shelf.
- Promotes Hindi Free Cinema ahead of general featured discovery; adds genre filtering, title/year sorting, per-title local My List controls and a direct navigation shortcut.
- Preserves the existing featured catalogue, Movie Box/Zoryva links, official YouTube embeds, Source Studio, direct MP4/HLS player, existing My Library and Android WebView route.
- Direct MP4/HLS catalogue remains empty until authorized stream URLs are supplied; no third-party watch page is misrepresented as a playable stream.
- Actor/director filters are not added because the current Hindi dataset does not contain verified cast/director metadata.
- Website + Android WebView source change. CI, deployment and physical-device playback QA pending.

## 2026-12-09 — Premium compact Android update prompt (development)\n\n- Restyles the native APK update dialog as a compact dark REBEL panel with red accent, version chip, concise notes and install guidance. Keeps Download/Update and optional Later actions; does not change update delivery or Android's user-confirmed installer flow. PR #195 CI and deployment pending.\n\n## 2026-12-09 — REBEL WALLPAPERS V2 (merged + deployed)

- PR #196 merged to `main` at `eee3f6374460e89a1ad580c9b652aeca8f241d2f`.
- Adds quick filters for Anime, Space and City; Pexels/Pixabay discovery links adapt to the selected category while Zedge remains available as an external source.
- Updates CSS/JS asset references and validator expectations; keeps the existing PWA cache identity consistent with repository validation.
- PR quality workflow run 48268286419 and main quality run 48268347203 passed; Pages deployment run 48268346186 passed.
- Website-only. No APK rebuild was needed. The shared JSON catalogue still contains eight sample wallpapers; original REBEL-exclusive artwork is not yet created or published.
- Source sites retain their own content and download flows. No scraping, hotlinking, mirroring or redistribution is performed.

## 2026-12-09 — REBEL WALLPAPERS visual category catalogue (merged + deployed)

- Adds category tiles for All Wallpapers, Cars, Bikes, Nature, Gaming, AMOLED, Anime, Abstract, Space and City. Counts are calculated from the current JSON feed; selecting a tile filters the existing gallery and scrolls to results. Empty categories remain visible with a zero count until matching wallpapers are added.
- Responsive grid: five columns on desktop and two on mobile. Existing search, category chips, preview/download and external source links are preserved.
- Included in the V2 deployment through PR #196.

## 2026-12-09 — REBEL WALLPAPERS HD/4K foundation (development)

- Adds Pexels and Pixabay discovery/search links alongside Zedge; source content stays on its original platform and is not republished as standalone wallpapers.

- Zedge category links open in the current page/current Android WebView instead of a separate tab; Zedge-hosted content remains on Zedge and is not copied or embedded without permission.

- Adds responsive wallpaper gallery with category filters, search, preview and high-resolution download links.
- Adds licensing-safe outbound Zedge discovery links for All, Anime, Cars, Gaming and Nature; Zedge assets remain hosted and downloadable on Zedge itself, not copied into REBEL.
- Shares a JSON wallpaper catalogue between the website and native Android dashboard WebView route.
- Adds homepage and Android dashboard shortcuts; refreshes PWA shell cache and sitemap; extends site validation.
- Initial sample image resolution depends on source availability; direct Android system wallpaper application is not yet included. PR validation and deployment pending.
## 2026-12-07 — REBEL V17 homepage live showcase (merged + deployed)

- Adds feed-driven homepage Live Tiles and featured poster artwork using the existing JSON catalogues.
- Adds responsive visual hierarchy, lazy-loaded poster images, safe local destination allowlists and fallback rendering.
- Service worker advances to `rebel-official-v81-live-showcase`; new CSS/JS are precached and both JSON feeds refresh network-first.
- PR #176 merged at `1a1ef058e5eff8d1c6ea77196e2a88c066576b1a`; Site Quality and all-page audit passed in run 47881131277; Pages deployment passed in run 47881130395.
- V17 source artifact uploaded as `THE-REBEL-OFFICIAL-V17-source-2026-12-07` (ID `16088555479`). Website-only; physical Android visual QA not claimed.

## 2026-12-07 — REBEL V17 homepage live showcase (development)

- Adds feed-driven homepage Live Tiles and featured poster artwork using the existing JSON catalogues.
- Adds responsive visual hierarchy, lazy-loaded poster images, safe local destination allowlists and fallback rendering.
- Service worker advances to `rebel-official-v81-live-showcase`; new CSS/JS are precached and both JSON feeds refresh network-first.
- Website-only. CI / Pages deployment pending; no physical-device QA claimed.

## 2026-12-07 — REBEL V16 shared premium surface system (development)

- Introduces a shared progressive CSS layer for common cards, posters, tiles, buttons and form controls without flattening page-specific designs.
- Adds consistent premium surface depth, accessible focus states, touch-friendly mobile behavior and reduced-motion safeguards.
- Shared app.js loader injects the stylesheet across root and nested pages; PWA shell cache advances to rebel-official-v80-premium-surfaces and precaches the asset.
- Validator now guards the shared stylesheet and cache version. Website-only; native app and REBEL CONNECT untouched.
- Status: PR validation and Pages deployment pending; physical-device QA not claimed.

## 2026-12-07 — REBEL V13 homepage rendering and mobile optimization (merged)

- Removes the homepage's unused Three.js CDN download, unused `hero3d.js` and unused `hero3d.css` reference; no `#hero3d` canvas exists in the homepage DOM.
- Removes the redundant `home-future.js` homepage include because its section reveal observer duplicates the V17 reveal system; keeps the existing visual stylesheet and page content.
- Preloads the cinematic `banner.jpg` hero artwork.
- Adds a focused homepage performance stylesheet with content-visibility for below-fold sections, lower-cost mobile effects, static mobile hero background, and reduced-motion safeguards.
- Updates the PWA cache to `rebel-official-v78-home-rendering`, precaches the new stylesheet, and adds validation guards.
- PR #171 merged at `7612e2f54e2ea2e66622523c9a6872654b8f39f7`; Site Quality validation passed in run 47875155283. Pages deployment and physical Android checks remain unverified. No native Android or REBEL CONNECT source changes.

## 2026-12-07 — REBEL V12 shared asset and mobile loading cleanup (merged)

- Fixes shared asset paths in `app.js` to resolve from the GitHub Pages repository root on nested pages.
- Bumps the PWA shell cache to `rebel-official-v77-mobile-loading` so the updated shared loader is fetched by installed PWAs.
- Prevents duplicate Theme Studio CSS/JS loading by checking for explicit page includes after document parsing; fallback assets use current CSS v9 / JS v10.
- Removes the homepage's duplicate stale Browser bridge v1 include; shared Browser bridge v2 remains authoritative.
- Updates site validation to guard the shared asset paths, current versions and duplicate-load prevention.
- PR #170 merged at `6c79d8e3448691dce8ec0cee1ab754a16c6e5acd`; Site Quality run 47874032065 passed. Pages deployment and physical device/browser verification are not independently confirmed. No native Android or REBEL CONNECT source changes.

## 2026-12-07 — REBEL V11 homepage and global in-site browser (merged + deployed)

- Adds a visible homepage directory for major destinations: Entertainment, Movies, TV, Gaming, Arcade, REALMS, AAA, Music, Reels, Quotes, Photography, Bike, Travel, Creator Studio, Journal, Community, Social, Search, Browser, App Download, About and Contact.
- Adds a responsive premium black/crimson card system; existing pages and their content remain the destinations, avoiding duplicate catalogues.
- Extends the existing Browser bridge to route external HTTP(S) links through `rebel-browser.html?url=...` on shared app-shell pages. Same-origin navigation, downloads, mail, phone, SMS, UPI and intent links are not intercepted. Providers may block iframe embedding; Browser OPEN remains the fallback.
- Refreshes PWA cache and precaches the Browser page, redirect bridge and homepage CSS. No REBEL CONNECT or Android native source changes.
- PR #169 merged at `a11876878eefcbb425c9c8fdcc1499c48f6ecf09`; main Site Quality and Pages deployment passed. Physical-device/browser checks remain pending.

## 2026-12-07 — Android v3.7.1 automatic mandatory updater (development)

- Changes native Android startup update check to bypass the six-hour throttle on each cold app launch; the resume path retains its throttle to avoid repeated requests while returning to the app.
- Adds optional `forceUpdate` manifest metadata. When true, the native app displays a non-cancelable Update Now dialog without a Later action; when false or absent, the normal dismissible update prompt remains.
- Bumps Android source to versionName 3.7.1 / versionCode 22 and points the manifest to the immutable future `app-v3.7.1` release, marked mandatory and in-place.
- Important bootstrap limitation: already-installed v3.7.0 cannot gain this new launch-check behaviour remotely. Users must perform one manual Check for Updates to install v3.7.1; after that, future manifest releases are checked automatically on every cold launch.
- Status: development branch. Android CI, permanent signer continuity verification, release publication and Pages deployment are pending. No device test is claimed.



## 2026-12-07 — Android v3.7.0 released and in-app update enabled

- Published immutable GitHub release `app-v3.7.0` with `REBEL-OFFICIAL.apk`.
- Release workflow completed successfully: permanent production signing configuration, APK build, signer identity verification against the configured permanent key, immutable tag guard, and release publication all passed.
- Updated root `app-update.json` to versionCode 21 / versionName 3.7.0, using the verified v3.7.0 APK URL and in-place update mode. Existing v3.6.2 and older releases remain unchanged.
- Site/Pages deployment for the live tile feed and app-update manifest is now the final verification step. Physical Android phone and Android TV testing remains outstanding.
## 2026-12-07 — Android v3.7.0 premium native UI + live content (release candidate)

- Adds a shared `content/live-tiles.json` feed for Android phone and Android TV home destinations, with HTTPS fetch, strict schema and local-destination allow-list validation, last-valid-feed caching and built-in fallback tiles.
- Keeps the existing remote featured poster catalogue and improves mobile poster card artwork size and proportions. Curated poster and tile changes can be published without rebuilding the APK.
- Adds version-aware WebView user-agent marker `RebelApp/3.7.0` while preserving `REBELAndroidApp/` compatibility.
- Advances Android source to versionName 3.7.0 / versionCode 21. Does not change the published `app-update.json`; it must not point to an APK until a signed release asset is published and verified.
- CI and physical phone/TV testing pending. No production APK publication is claimed by this source change.

## 2026-12-07 — REBEL CONNECT on-device chat history

- Adds bounded per-contact chat history stored in the current browser's localStorage, surviving page reloads on the same device/browser.
- Adds a per-conversation CLEAR action; deletion affects only this device and does not recall the other participant's copy.
- Limits history to 100 messages per contact and applies an approximate total serialized-size cap to reduce browser storage pressure.
- Clarifies that this is local-only history: no cloud sync, cross-device restore, offline delivery, or server archive.
- Bumps Connect asset versions so the website/PWA refreshes the updated client.

## 2026-12-07 — REBEL CONNECT backend foundation (development)

- Owner approved backend architecture. Added Cloudflare Workers + D1 + private R2 + SQLite-backed Durable Objects zero-cost-first plan, free-tier quotas, threat model, privacy model and staged release gates.
- Added initial D1 schema for users, WebAuthn passkeys, hashed sessions, devices, conversations, memberships, opaque encrypted-message envelopes, receipts, reactions, blocks, reports, media metadata, statuses and push subscriptions.
- Added isolated Cloudflare Worker project with passkey registration/login options and verification, single-use five-minute Durable Object challenges, IP-based attempt throttles, hashed bearer sessions, session introspection and logout.
- Discoverable passkey authentication verifies the WebAuthn user handle; challenges are one-time, expiry-bound and bound to the requesting IP. Session tokens are memory-only in the client; no localStorage/IndexedDB token persistence or third-party cookies.
- Added backend validation workflow for strict TypeScript checks and local D1 migration application. Existing PeerJS client and root static-site Wrangler config remain unchanged.
- No production credentials, account IDs, or secrets committed. Backend is not deployed or connected to live REBEL CONNECT. API routes do not yet implement messaging/media/E2EE. Persistent message routes must remain disabled until a reviewed E2EE protocol and security tests are integrated.
- Status: development branch; backend validation run 47855091109 passed (production dependency audit, Wrangler-generated types, strict TypeScript, SQLite schema/constraints, local D1 migration and Worker API smoke tests). Remote deployment, real passkey ceremony, Android WebView testing and independent security review remain pending.

## 2026-12-07 — REBEL CONNECT WhatsApp-inspired UI refresh (development)

- Reworks the Connect screen into a responsive two-pane messenger workspace with a mobile full-screen conversation, compact contact list, account drawer and call controls.
- Adds session-only timestamps, emoji picker, contact last-message preview, and per-message Reply / Copy / Delete-for-me actions. Reply is sent as quoted text; Delete-for-me removes only the local in-memory item and cannot recall the peer's copy.
- Bumps Connect assets and PWA shell cache to v73.
- Preserves the existing privacy architecture: PeerJS/WebRTC, one-to-one only, no OTP/custom backend, no permanent chat history, no offline delivery, no cloud backup.
- Status: development PR; CI, responsive visual checks and two-device Android chat/call tests required.

## 2026-12-07 — REBEL CONNECT session inbox UX

- Fixes a usability gap where incoming messages from a contact were discarded whenever a different conversation was open.
- Adds a bounded per-contact, memory-only session inbox and unread badges; opening the contact clears its unread count.
- No offline delivery, persistent chat history, local database, cloud archive or backend is added. Messages still disappear on reload/close and explicit disconnect/logout.
- Refreshes the PWA cache and connect.js asset version so the new client is loaded.
- Two-device real-world chat/call testing remains required.

## 2026-12-07 — Remove website Android APK update popup

- Removes the shared website-side Android APK release dialog from the app.js shell. Browsing or refreshing the website no longer triggers an Android app update popup.
- Keeps app-update.json and the native Android app's own update checker unchanged; future APK updates continue to be announced inside the installed Android app.
- Removes the legacy browser notice script from the PWA precache and bumps the service-worker cache key so clients replace the old cached shell.
- Keeps the website Download App page and latest GitHub Release download links intact.
- Leaves the separate PWA service-worker refresh prompt in place for installed website/PWA clients.
- No Android source, version, signing key, APK, or GitHub Release is changed.

## 2026-12-07 — Android v3.6.2 permanent-signing transition preparation

- Bumps Android versionName to 3.6.2 / versionCode 20.
- Uses only the existing permanent production keystore configured in GitHub Actions; no key generation, replacement, or key upload.
- Adds a CI certificate check: the built APK signer SHA-256 digest must match the certificate for the configured keystore alias.
- Points the native updater manifest to the versioned v3.6.2 APK and keeps `installMode: fresh-install` because v3.6.1 used a different certificate.
- Release notes explicitly explain that v3.6.1 users must back up local data, uninstall the old app and install v3.6.2 once. Future releases must reuse the same permanent key and can use in-place updates from v3.6.2 onward.
- The website Download App page already links to the latest immutable GitHub Release and reads its release notes to show fresh-install instructions. The v3.6.2 release asset becomes available there after the main-branch release workflow succeeds.
- Existing release tags/assets and historical backups remain untouched. Physical-device install/update testing remains required.
- Status: preparation branch; PR checks and publication/deployment pending.

## 2026-12-07 — Android artifact retention and immutable-tag workflow fix

- Moves Android APK artifact upload before the immutable release-tag check so a successful signed build remains downloadable from GitHub Actions even when its version tag already exists.
- Changes an existing-tag collision from a hard workflow failure into a warning and a skipped release-publish step. Existing tags and assets remain untouched.
- Keeps the fail-closed signing behavior: missing permanent signing secrets produce only a debug test APK; CI never creates an ephemeral production keystore.
- Updates the Android app guide, build/release guide and root README to reflect v3.6.1 / versionCode 19, the current signing configuration and the unresolved signing-certificate continuity check.
- Does not change Android application source, versionCode/versionName, `app-update.json`, release assets, keystores or secrets.
- Validation: GitHub Actions PR checks are pending. No physical-device test or new APK publication is claimed.

## 2026-12-07 — Android production signing fail-closed safeguard

- Removes the CI fallback that generated a one-run keystore and published a fresh-install APK when production signing secrets were missing.
- CI now validates the supplied existing keystore file and alias before using it for a release build.
- If any permanent signing secret is missing, CI builds only a debug test APK artifact; it does not create a release tag or publish a GitHub Release.
- Keeps versioned release tags/assets immutable and retains the 30-day Actions artifact policy.
- Adds `docs/ANDROID_SIGNING_SAFETY.md` and updates the Android build/release guide and app README.
- Does not modify Android source, versionCode/versionName, app-update.json, existing APKs, releases, or any keystore.
- Validation status: workflow YAML and CI behavior must be confirmed by the GitHub Actions run after this commit; no APK build or physical-device test is claimed here.

## 2026-12-07 — REBEL dual update notification system (implementation branch)

- Synchronizes the canonical `app-update.json` metadata to the published Android v3.6.1 release (versionCode 19) and its exact immutable APK/release URLs; correctly labels it fresh-install because permanent signing is not configured.
- Adds `rebel-update.js`, a version-aware website browser popup with Update Now routing to the Android download page and per-version dismissal.
- Loads the website notice from the shared `app.js` shell; suppresses the browser popup in native REBEL WebView so the existing native Android updater remains the single prompt there.
- Keeps the existing native Android updater: it fetches the same manifest, compares versionCode, runs on Activity creation/resume with a six-hour throttle, and uses Android Download Manager plus explicit install guidance.
- Bumps PWA cache to v70, precaches the notice script and retains no-store/network bypass for `app-update.json`.
- Adds validator checks and `docs/REBEL_UPDATE_SYSTEM.md` covering source of truth, release procedure and signing caveats.
- Status: branch `feature/rebel-dual-update-notifier-v1`; PR/CI/deployment and physical browser/device checks pending. No APK source/version changes in this website-only update notice batch.


## 2026-12-07 — REBEL v3.6.0 remote featured catalogue (published)

- Adds `content/featured-posters.json` as one remote-managed curated catalogue shared by Android mobile, Android TV and Trailer Studio.
- Adds `RebelFeaturedCatalogue.kt` with HTTPS-only fetch, schema/field/destination validation, 256 KB response limit, last-valid-feed preference cache and built-in fallback cards.
- Native phone and TV dashboards render fallback poster cards immediately, then refresh from the shared catalogue without requiring an app update.
- Trailer Studio v3 loads the same catalogue, keeps category/search filters, supports `?q=` query prefill and routes official trailer searches through the REBEL inbuilt browser bridge.
- PWA shell cache v67 precaches the catalogue and uses network-first refresh with cached offline fallback.
- Bumps Android versionCode 18 / versionName 3.6.0; updates updater and download links to the future immutable `app-v3.6.0` release.
- Status: PR #153 merged at `48be7e33e435b56fbad3d62f815f0d7593335697`; PR Android run 47799547736 and site run 47799547683 passed. Main Android run 47799753219, site run 47799753197 and Pages deploy 47799752703 passed. Release `app-v3.6.0` published; APK size 751,325 bytes; SHA-256 `f7f7507fb6a33b82c0e3b48a75482283da958569b7d4f6b974e2c432561a736a`. Physical phone/TV verification remains pending. v3.5.3 and earlier releases remain immutable.

## 2026-12-07 — Android v3.5.3 shared poster loader (published)

- Adds shared `RebelPosterLoader.kt` for Android mobile and Android TV dashboard artwork.
- Uses a bounded three-thread worker pool and 10% memory LRU cache to avoid one unbounded thread per poster and repeat network downloads.
- Restricts remote images to HTTPS; follows normal redirects; checks response status, image MIME type and 12 MB response limit; applies connect/read timeouts; decodes sampled RGB_565 thumbnails.
- Adds content descriptions and theme-colored fallback surfaces when artwork is missing or remote image requests fail.
- Bumps versionCode 17 / versionName 3.5.3; updates updater manifest and Android download page to immutable published `app-v3.5.3` asset.
- Status: merged PR #150; main Android run 47797452948, site-quality run 47797452734 and Pages deployment run 47797449970 passed. Release asset size 746,429 bytes; SHA-256 `147cb63470dd377b595598109d200ef4be69e79b78f977e5bbf711f7f54fea2d`. Physical phone/TV validation remains pending. v3.5.2 and earlier release assets remain immutable.

## 2026-12-07 — Android v3.5.2 complete native theme palette (development)

- Fixes a confirmed theme inconsistency: the mobile bottom navigation selected state previously retained a hard-coded REBEL red color when another theme was selected.
- Makes the toolbar brand mark/title/subtitle, toolbar action buttons, bottom navigation active/inactive states and background palette-driven across all seven native themes.
- Keeps launcher alias switching, system bars, progress indicator, favourites control, home palette and WebView theme injection synchronized.
- Bumps Android versionCode to 16 / versionName 3.5.2. The release asset and updater metadata target immutable tag `app-v3.5.2`.
- Fresh-install signing is still required until permanent production signing secrets are configured.
- Status: development branch; Android CI and site quality checks pending. Physical phone/TV visual verification remains required.

## 2026-12-07 — REBEL MOVIE HUB unified v4.0 batch (merged and deployed)

- Created isolated branch `release/rebel-movie-hub-v4.0-unified` from the latest main after merging the v3.5.1 crash-resilience patch.
- Added REBEL Trailer Studio v2: curated remote poster catalogue, category filters, instant title/category search, accessible focus states, reduced-motion support and official YouTube trailer discovery.
- Fixed duplicate trailer-search submission: the previous inline page handler and discovery script could both open separate YouTube destinations. The page now has one submit owner and routes through the REBEL inbuilt browser bridge when available.
- Fixed literal escaped-newline text in the Movie Hub page head/player controls. Added the existing Movie Box/Zoryva and Hindi cinema scripts to the PWA precache, with validator coverage. Movie Box remains the four user-supplied domains and Zoryva stays a separate destination, both opening through the REBEL browser page.
- Added poster-load failure fallback, theme-aware trailer controls/cards and the new script/page to the PWA shell cache (v66).
- Updated the site validator's PWA cache expectation from v65 to v66; the previous hard-coded assertion rejected the intentional cache version bump and produced misleading missing-assets errors.
- Poster records are curated metadata with remote TMDB image URLs; this is not a live TMDB API feed. Trailer actions open official YouTube search results; no third-party video is rehosted or falsely labelled as embedded/live playback.
- Status: merged to main as PR #146 at `75dc1887f91dd1d4e7b5c8d672dea71cce596611`. Site-quality run `47794552242` and GitHub Pages build/deploy run `47794551023` passed. Android source and APK releases were not changed in this PR. Physical-device and browser playback checks remain pending. Existing release assets remain unchanged.

## 2026-12-07 — Android v3.5.1 crash-resilience patch merged

- Bumps Android versionCode to 15 / versionName 3.5.1; v3.5.0 and earlier release assets remain immutable.
- Hardens dynamic phone and Android TV launcher-alias updates: package-manager/OEM launcher failures are logged and isolated instead of propagating into Activity startup or theme selection.
- Updates app updater metadata and Mobile/TV download links to the versioned app-v3.5.1 release URL. PR #145 merged as `26d6daf305e7925d71a37e92a32c0dea89ce0479`; Android fresh-install build and site-quality checks passed on the PR head. Main-branch release published as `app-v3.5.1` (744,553-byte APK; SHA-256 `d4d442c0c386fc8bb5697c73c0a04c04fd4b208a113167b5620d9c8170a7a094`).
- Physical-device verification is still required. If the app continues to crash, capture the Android crash screen or Logcat stack trace to identify any unrelated startup fault.

## 2026-12-07 — Android v3.4.0 published

- Published immutable GitHub Release app-v3.4.0 (versionCode 13) after the merged Android build and site quality checks succeeded.
- Includes coordinated mobile/TV cinematic poster rails, native 3D touch/focus surfaces and shared seven-theme palette with persisted Theme Studio selection.
- Android TV Theme Studio is accessible from the remote MENU; Mobile and TV share the same saved theme preference.
- APK uses a one-release signing key because permanent production signing secrets are not configured. Fresh install required; previous installation may need uninstall before installing v3.4.0. Existing releases are unchanged.
- Physical Android phone and TV/remote playback tests remain pending; successful CI confirms build, not device certification.

## 2026-12-07 — REBEL Android + Android TV cinematic 3D / live-poster / unified theme batch (development)

- Added a shared native palette for all seven themes; Mobile and TV read/write the same saved rebel_theme preference.
- Mobile theme application updates native system bars, shell, toolbar, navigation, progress indicator, favourites control, rebuilt home palette and active WebView theme integration.
- Android TV remote MENU now includes Theme Studio; selection persists, rebuilds the dashboard and updates hero, cards and D-pad focus surfaces.
- Mobile discovery rails load catalogue artwork from the same TMDB image CDN sources already used by the website, asynchronously with gradient fallback. Cards gain elevation and touch-depth animation.
- Android TV now has a dedicated horizontal live-poster rail using the existing movie catalogue artwork; cards gain stronger focus scale, elevation and perspective while retaining remote navigation.
- Existing browser, player, downloads, favourites and destinations are retained. No scraping, proxying or DRM bypass.
- Status: development branch only; CI, PR, release, deployment and physical phone/TV verification pending. Existing releases remain immutable.

## 2026-12-07 — Android v3.3.2 immersive streaming shell correction

- Corrected the mobile app shell so the redesigned home screen is truly edge-to-edge: legacy top toolbar and bottom navigation are hidden while the native streaming home is visible.
- Restores the app toolbar and bottom navigation only when opening a web destination, preserving browser/page controls without stacking them over the home dashboard.
- Reapplies immersive system-bar flags when returning home; the existing fullscreen player path remains unchanged.
- Bumped Android versionCode to 11 / versionName 3.3.2; updater metadata and both universal APK download cards now target the immutable app-v3.3.2 release URL.
- This is a corrective build candidate. CI, release publication and physical mobile/TV validation are pending. Existing v3.3.0 and v3.3.1 releases remain untouched.
- Fresh install is expected while permanent production signing secrets remain unconfigured.

## 2026-12-07 — Android v3.3.1 release candidate

- Prepared immutable release candidate `app-v3.3.1` with Android versionCode 10 / versionName 3.3.1; existing v3.3.0 release remains untouched.
- Includes the merged full-screen, borderless Netflix-inspired mobile home and matching cinematic Android TV dashboard from PR #135, plus previously released V11 browser and TV remote features.
- Updated `app-update.json` and both mobile/TV download cards to the new versioned GitHub Release asset URL.
- Release is not published yet. Main-branch Android CI must pass and the unique release tag must be available before publication.
- Permanent signing secrets remain unconfigured; expected install mode is fresh-install, requiring uninstall of an older signed build. Physical mobile/TV testing remains pending.

## 2026-12-07 — Android app Netflix-inspired borderless UI redesign

- Replaced the mobile native home screen's boxed dashboard with an edge-to-edge, dark cinematic streaming-style experience: large gradient hero, clear primary actions, horizontal poster rails and minimal utility navigation.
- Removed decorative borders/outlines from home content cards; poster tiles use full-bleed color treatments and restrained corner radii.
- Enabled immersive mobile system-bar hiding while keeping the app's own navigation controls accessible. Fullscreen media behavior remains handled by the existing WebChromeClient path.
- Updated Android TV dashboard spacing and hero treatment to match the same cinematic direction; D-pad focus uses a filled contrast highlight rather than a permanent outline, retaining visible focus for remote users.
- Existing destinations, browser, player, favourites, settings and navigation callbacks are preserved.
- Build and device verification are pending. This change is not part of published v3.3.0; do not ask the user to reinstall until the redesigned build passes CI and is released.

## 2026-12-07 — V11 verification and immutable Android release finalization

- Verified V11 merge PR #133 at commit `5df3b97838b180e8ebb33fe26fe3e7749b0cfd99`; Android build run `47749104155` and site quality run `47749104184` passed.
- Verified GitHub Pages deployment run `47749259082` passed for main commit `d8700abb18d848c0fd8f8578e5b05c09b63272cd`.
- Confirmed that physical Android phone and Android TV/Google TV remote tests remain pending; CI results are not device certification.
- Found that the updater requires a greater versionCode and a GitHub Releases download URL. Prepared V11 release finalization as app version 3.3.0 / versionCode 9, with updater metadata pointing to the versioned release asset.
- Updated the Android workflow to publish a unique `app-vX.Y.Z` release per version and refuse reuse of an existing tag; existing releases/assets are no longer overwritten by the fresh-install path.
- Release branch: `release/v11-finalize-v3.3.0`. The permanent v3.3.0 APK release is pending PR merge and successful main-branch workflow.
- Permanent signing secrets remain unconfigured; this release is fresh-install-only and requires uninstalling an older build. Do not claim seamless in-place updates until the same production keystore is preserved.

## 2026-12-07 — Android TV section-first navigation v3

- Upgraded TV remote navigation to v3 with D-pad movement prioritising the current semantic region and crossing to another page section only when no same-region target exists in the requested direction.
- Added explicit Search & Filters entry on REBEL SERIES ZONE. Search, platform, genre, language and category controls are removed from normal remote focus until the user opens this control; Back closes the filter panel and returns focus to its toggle.
- Theme Studio floating launcher/panel remain excluded from ordinary page navigation; the panel is reachable only through its explicit launcher when selected by the user.
- Enter activates the focused link/button; Back/Escape closes the top active layer before page navigation. Form-field arrow keys retain native editing/selection behavior.
- Updated shared TV focus styling, app-shell asset URL and PWA shell cache to `rebel-official-v62-tv-section-navigation`.
- Automated validation and physical Android TV testing remain pending. Remote key mapping varies by TV vendor/browser; do not claim hardware certification until tested.

## 2026-12-07 — Android TV remote navigation v2

- Replaced the global spatial focus scan with section/landmark-scoped D-pad navigation; it prefers controls in the current section and only moves to another section when no same-section target exists in that direction.
- Excluded floating Theme Studio launcher and hidden theme panel from normal remote navigation. Theme controls become navigable only while the Theme panel is explicitly opened.
- Removed the load-time focus jump into the page body; initial focus is limited to the header navigation. Search fields, filters and genre controls are never auto-activated.
- Added explicit focus visibility/scroll tracking and Back/Escape handling for the topmost open layer.
- Bumped the PWA shell to `rebel-official-v61-tv-focus-navigation` and refreshed the cached remote-navigation script.
- Physical Android TV testing remains NOT RUN; browser/vendor key mapping and real remote behavior must be verified on a TV before claiming full compatibility.

## 2026-12-07 — REBEL V11 all-phases batch started

- Arcade library search now matches game names case-insensitively, including mixed-case catalogue metadata.
- Confirmed the Arcade 3D pointer layer retains its existing reduced-motion guard; added a shared reduced-motion baseline across themed pages.
- Music favourites/recent-history reads now recover safely from malformed local storage, and the shuffle preference persists on the device.
- Refreshed Arcade/Music script versions, updated the shared layout accessibility baseline and advanced the PWA shell cache to V60.
- Created `docs/REBEL_V11_ALL_PHASES_PLAN.md` as the integrated scope and acceptance checklist for Entertainment, Gaming, Music and Premium UI.
- Started branch `feature/rebel-v11-all-phases` from current `main`; all workstreams are coordinated in one batch.
- Fixed Search's published Creator Studio feed integration: published quotes/Shayari/music are now indexed from `content/rebel-content.json`; missing or malformed feed remains non-fatal.
- Bumped the Search asset version as part of the V60 PWA shell refresh so installed PWAs can receive the updated script.
- **Status:** Batch in progress. Remaining Arcade, Music, cross-theme accessibility/responsive audit, automated validation, PR review and deployment are pending. No manual device tests claimed.

## 2026-12-07 — REBEL Series Zone v1 (development branch)

- Added a dedicated free/legal web-series discovery page with search, platform and genre filters.
- Added official channel episode-finder links and curated TVF Season 1 episode guides plus official MX Player by Prime Video full-episode playlist collections.
- Added Series navigation to Entertainment Home and homepage, sitemap entry and PWA shell cache.
- Documented provider availability, regional/account restrictions, playlist count caveats and legal-source-only policy.
- No paid API, backend, media hosting, scraping, DRM bypass or third-party media rehosting.
- Branch: `feature/rebel-series-zone-v1`. Validation, PR review, merge, deployment and physical-device testing pending.

## 2026-12-06 — Unified My Entertainment Library v1 (development branch)

- Rebuilt the existing My List page into a unified local-first library with All Saved, Movies, Anime, Music, Live TV and Recent views, search, sorting, counts and per-view clear controls.
- Reads existing movie list, music favourites/recent, Live TV favourites/recent, Search recent terms and Entertainment Home recent sections without changing their original storage formats.
- Added Anime save/unsave and recently opened history; added recently opened Cinema title history.
- Unsave/remove actions update their original local storage collection. No account, cloud sync, paid API, new media source or playback promise is introduced.
- Added My Library navigation links, responsive/keyboard/reduced-motion styling, PWA cache v57 and AI-readable documentation/validator coverage.
- Branch: `feature/unified-my-library-v1`. CI, merge, deployment and physical-device testing pending.

## 2026-12-06 — Unified Entertainment Search v2 (development branch)

- Upgraded the existing Search page rather than creating a duplicate search destination.
- Added category filters for Movies, Anime, Live TV, Music, Gaming, Pages and Creator content.
- Search indexes real catalogue cards from the existing Movies, Anime and Arcade pages, plus official live destinations from REBEL LIVE; it retains the existing music catalogue and published Creator feed.
- Added year/genre refinements only where actual catalogue metadata exists, plus up to eight device-local recent searches and a clear-history action.
- Added responsive refinements and bumped search asset/PWA cache versions. Provider links and playback behavior remain unchanged; no streams or availability are fabricated.
- Branch: `feature/unified-entertainment-search-v2`. CI, merge, deployment and physical-device checks pending.

## 2026-12-06 — REBEL Entertainment Home v1 (development branch)

- Added `entertainment.html` as a central Movies, Anime, Live TV and Music landing page with a cinematic hero and responsive category cards.
- Added device-local Recently Opened history for hub category shortcuts, including a clear-history action; no account or sync backend is used.
- Linked Entertainment from the homepage navigation and quick links; added the page and assets to the PWA shell and sitemap.
- Reused existing feature pages and playback/provider flows. No media catalogue, stream, or availability claim was fabricated.
- Branch: `feature/entertainment-home-v1`. Automated CI, deployment and physical-device checks remain pending.

## 2026-12-06 — AdSense preparation and REBEL original editorial hub

- Added `rebel-journal.html` with three original practical guides on gaming setup planning, mobile cinematic reels and motorcycle pre-ride checks.
- Added visitor-facing `privacy.html` and `terms.html` pages and linked the editorial hub from the homepage.
- Added a guarded `adsense.js` loader and a blank `SITE.adsenseClientId` setting. It makes no ad request until the owner supplies a valid publisher ID.
- Added the new pages to `sitemap.xml`. No fake publisher ID or placeholder ads.txt seller line was added.
- **Pending owner action:** add the site in AdSense, provide the public publisher ID (ca-pub-...), then connect the account's exact snippet/configuration and create the exact ads.txt line. Google review and approval are not guaranteed.
- Automated CI and live Pages deployment status pending; no browser/device QA claimed.

## 2026-12-06 — REBEL LIVE iptv-org Hindi IPTV

- Switched Hindi channel loading to iptv-org's Hindi-language playlist. Added a link to the user's supplied master M3U index.
- Parses/deduplicates HLS and YouTube entries; HLS uses the existing REBEL player, YouTube opens on its official site. Non-supported links are skipped.
- Updated Live TV asset version, PWA cache v47, validator, and project guide. Documented that public playlist presence does not guarantee stream availability or rights.

## 2026-12-06 — REBEL LIVE Hindi IPTV directory

- Added a GitHub playlist importer to Live TV that fetches Free-TV/IPTV's India M3U and filters a curated Hindi channel allowlist.
- HLS sources play through the existing player; YouTube live links open on YouTube. Added source link and availability/rights messaging.
- Advanced PWA cache to v46 and updated the site validator and AI-readable guide.

## 2026-12-06 — REBEL CINEMA source-to-player handoff

- Added a dedicated Play in REBEL Player action to the movie details panel. It opens the existing native player for the selected catalogue title and resolves authorized sources by movie ID from movie-sources.json.
- Preserved the existing MP4/HLS, subtitles, resume, fullscreen and external-provider fallback behavior. No authorized streams were bundled; the source manifest remains empty until the owner adds permitted direct media URLs.
- Advanced the PWA shell cache to v45, updated the validator, and documented the workflow.

## 2026-12-06 — NetMirror iframe compatibility refresh

- Removed extra iframe sandbox restrictions and enabled eager loading with a strict-origin referrer policy to avoid REBEL-imposed restrictions that can interfere with provider scripts.
- Advanced PWA cache to v44 and updated the site validator and AI-readable guide.
- NetMirror server-side frame restrictions remain outside REBEL's control; direct-site fallback remains available.

## 2026-12-06 — REBEL CINEMA discovery filters

- Added responsive genre, release-year, language-metadata and sorting controls to the featured movie collection.
- Search, filters, live result count, clear action and no-results state work together; language filtering activates only when real `data-language` metadata is present.
- Added filter CSS/JS to the PWA shell and advanced cache to v43; updated the AI-readable guide.

## 2026-12-06 — NetMirror portal shortcut and embed compatibility test

- Added `netmirror.html` with a normal sandboxed iframe attempt for `https://netmirror.gold/`, reload control and direct-site fallback.
- Added shortcuts in REBEL MOVIES and Explore > Entertainment, registered the page in the sitemap and PWA shell, and advanced cache to v42.
- Embedded video works only if the third-party provider permits framing and playback; no scraping, stream extraction, DRM bypass or re-hosting was added.
- Updated the AI-readable website guide.

## 2026-12-06 — Repair stale PWA validation expectations

- Updated the site validator to check the active V41 service-worker cache and current theme-layout v3 assets instead of an obsolete V36 cache identifier.
- Kept the Goldmines asset checks focused on the current `goldmines.css?v=4` and `goldmines.js?v=9` entries already present in the PWA shell.
- No runtime player, catalogue or playback-source behavior changed.

## 2026-12-06 — REBEL CINEMA in-page player source workflow

- Clarified the built-in native video player requirements: direct HTTPS MP4/HLS streams that REBEL is authorized to play, with optional WebVTT subtitles.
- Added an in-player shortcut to Source Studio and clearer messaging when a title has no configured authorized stream.
- Added Source Studio and the smart-player helper to the PWA shell; advanced cache to `rebel-official-v41-rebel-player-source-ux`.
- The checked-in `movie-sources.json` remains empty, so no movie stream is claimed to be available. Bingr/other provider embeds remain subject to their own iframe, login, ads and DRM policies.
- Updated the AI-readable website guide. No third-party catalogue streams were copied or scraped.

## 2026-12-06 — REBEL CINEMA My List page

- Added `my-list.html`, a responsive saved-title library with poster tiles, metadata, open-provider links, per-title removal, clear-list action and newest/oldest sorting.
- Reused the existing `rebel-my-list-v1` localStorage format; older records without poster URLs show a title fallback rather than breaking.
- Movie details now include the poster URL in newly saved records.
- Added My List shortcuts to Movies navigation and Explore Entertainment; added the page to the PWA shell and advanced cache to `rebel-official-v40-my-list-v1`.
- Updated the AI-readable website guide. Data remains local to the browser/device; no account sync is implied.

## 2026-12-06 — V10 seven distinct Theme Studio layouts merged and deployed

- Merged PR #96 to `main` at commit `f9cd0b8412be09093914623d1453bafb74e3084d`.
- Each of the seven Theme Studio choices now maps to its own page-composition profile:
  - REBEL RED → Cinematic
  - ROYAL GOLD → Luxury Editorial
  - CYBER NEON → Gaming HUD
  - MIDNIGHT → Monochrome Editorial
  - PURE LIGHT → Minimal
  - EMERALD → Organic Forest
  - LIQUID GLASS → Translucent Glass
- Added dedicated Midnight, Emerald and Glass layout CSS profiles.
- Updated layout CSS to v3, Theme Studio JS to v10, and PWA cache to `rebel-official-v27-seven-distinct-layouts`.
- Refreshed Theme Studio JS cache versions on all 33 theme-enabled pages.
- Expanded automated validation to require seven IDs, seven one-to-one mappings, seven layout selectors, page asset versions and PWA cache alignment.
- Site quality workflow `47653221360` passed; GitHub Pages build/deploy workflow `47653220283` passed.
- Generated final V10 source snapshot artifact `15989416186`; inner ZIP SHA-256: `338d16b85142160cda5dc4d0b4cbba13c6114ab93e818a7745f19077bc84b762`.
- Manual phone/desktop visual review and Android physical-device tests remain NOT RUN.

## 2026-12-06 — Seven unique Theme Studio compositions (V10 refinement)

- Changed the seven Theme Studio choices to map one-to-one to seven page-composition profiles.
- Added dedicated Midnight Monochrome, Emerald Organic and Liquid Glass compositions instead of mapping those themes back to Cinematic.
- Updated layout stylesheet to v3, Theme Studio script query to v10, and PWA cache to `rebel-official-v27-seven-distinct-layouts`.
- Updated all 33 theme-enabled pages and expanded validator to require all seven unique profiles.
- **Status:** Development branch; CI and deployment pending.

## 2026-12-06 — V10 Theme Studio global layout v2 merged and deployed

- Merged PR #95 to `main` at commit `8a4d87110905fc9a7d0a264d4f906251299d00cf`.
- Updated Theme Studio stylesheet loading to `theme-layouts.css?v=2`, with explicit ready/error markers.
- Expanded the Luxury Editorial, Cinematic, Gaming HUD and Minimal layout profiles across shared site structures.
- Refreshed Theme Studio CSS/JS cache versions across 33 theme-enabled pages.
- Updated PWA cache to `rebel-official-v26-theme-layouts-v2`.
- Added CI checks for seven theme IDs, four layout profiles, all 33 page asset versions and service-worker cache alignment.
- Site quality workflow `47652663067` passed; GitHub Pages build/deploy workflow `47652662045` passed.
- Created V10 source ZIP artifact `15989130768`; inner ZIP SHA-256: `9e7a2b188d2b65f41f693b7b7f4bbea0c699c0d48e7caa6685252693de801e69`.
- Manual visual checks on real phones/desktops, per-theme page-by-page review and Android physical-device tests remain NOT RUN. Do not mark them as passed.

## 2026-12-06 — Theme Studio global layout v2 (V10 development)

- Fixed the Theme Studio layout stylesheet loader to request `theme-layouts.css?v=2` and expose explicit ready/error markers for diagnosis.
- Expanded the four design profiles so they affect shared page structure, generic content cards, section rhythm, headings, buttons and responsive behavior beyond the cinema-specific components.
- Refreshed the Theme Studio asset query versions on Homepage, Gaming, Arcade, Realms, Movies, Music, Quotes, Creator Studio, Reels and REBEL Browser.
- Bumped the PWA cache to `rebel-official-v26-theme-layouts-v2` and precached the matching stylesheet/script versions.
- Added theme-system checks to `scripts/validate-site.mjs` for seven theme IDs, four layout profiles, key page asset versions and PWA cache alignment.
- **Status:** Development branch only. Automated CI and real-device visual checks are pending; do not call this production-deployed until those gates pass.

## 2026-12-06 — Batch integration: REBEL MOVIES UX and PWA shortcuts

- Added the REBEL MOVIES player UX module with persistent speed and volume preferences, keyboard controls, and buffering/error status feedback.
- Added the Music Zone home-screen shortcut to the PWA manifest.
- Added the new player UX script to the PWA shell and bumped the cache to `rebel-official-v23-batch-release`.
- Confirmed the installed-PWA update dialog and network-only `app-update.json` fetch already exist in main; the pending update-prompt PR is functionally superseded by current main code.
- Confirmed Creator Studio/offline content-feed assets are already in the current PWA shell; only the missing Music shortcut was needed from the older media-studio PR.
- Native Android updater is already implemented in `MainActivity.kt`; APK update remains fresh-install while release signing-key continuity is not guaranteed.
- Android physical-device tests and production deployment checks remain separate release gates.

## 2026-12-06 — REBEL Cinema Goldmines Edition

- Added dedicated `goldmines.html` page with responsive black/red/gold cinema styling, verified Goldmines catalogue cards, title/star search, genre filters and in-page YouTube playback.
- Seeded four verified official uploads: Mersal, Sarrainodu, Magadheera and Yevadu. Posters use YouTube thumbnails; playback uses the privacy-enhanced official embed host.
- Added a Goldmines Cinema entry point from `movies.html`, sitemap entry and project documentation.
- Playback restrictions, ads, authentication, regional availability and DRM remain controlled by YouTube; no downloading or bypassing is implemented.
- Feature implementation is committed on `rebel-cinema-goldmines-edition`; merge and Pages deployment remain pending review and QA.

# Changelog — THE REBEL OFFICIAL

This log records repository/documentation changes. Feature completion and deployment status must be verified separately.

## 2026-12-06 — Backup verification and workflow audit

- Downloaded latest available Pages artifact ID `15976474073` from run `47625075486`, commit `cb590bc116f806ae0e0db36dcd1bbb4131512884`.
- Created refreshed source snapshot v2: `THE-REBEL-OFFICIAL-source-snapshot-2026-12-06-v2.zip`, 1,845,993 bytes, SHA-256 `3b5ff7f9c56bdb0f33a82e1049484aa582b3a019669149db62fc130157c7353f`; 223 entries; ZIP integrity passed.
- Validated v2 snapshot: 51 JavaScript files, 5 JSON files, local references in 69 HTML pages — PASSED.
- Inspected workflow run `47624877596`: Pages build, artifact upload and deployment jobs all succeeded for commit `e641b147ba89cd1a0d144e9f4cbf403d129804bd`.
- Inspected later Pages run `47625075486`: cancelled after artifact creation; do not claim that exact commit was deployed.
- Inspected Android run `47623814759`: build job succeeded; permanent-signed release build skipped and one-run fresh-install signing key path succeeded. Physical install remains untested.
- Three legacy ZIP files were integrity-checked and SHA-256 checksums recorded in `docs/BACKUP_MANIFEST_2026-12-06.md`.
- Updated AI handoff with test evidence, current release/signing caution and remaining deployment/device checks.
- Binary upload to a permanent GitHub Release is not exposed by the available integration; the ZIP is available as a conversation attachment and its checksum/provenance is committed in Git.

## 2026-12-06 — Repository knowledge-base audit

- Inspected the GitHub repository tree on branch `main`.
- Confirmed static multi-page website source and supporting CSS/JS modules are tracked.
- Confirmed Android source exists under `android-app/`; app README and Gradle configuration identify package `com.therebelofficial.app`, version 3.1.0 / versionCode 7.
- Confirmed three historical ZIP files are tracked at repository root.
- Confirmed `app-update.json`, Android build workflow, site validation workflow, Wrangler config and Supabase/Cloudflare integration source are present.
- Added architecture, website, Android, build/release, deployment, testing and project-inventory guides.
- Inspected the `app-latest` GitHub Release: `REBEL-OFFICIAL.apk` is present (720,805 bytes; GitHub SHA-256 `5042475f3971bd0f8e2ae996c85fc841e2c59fbcadcbb13fa70cae371d7ced0d`); manifest version 3.1.0 / versionCode 7 points to it.
- Release metadata states the current APK is fresh-install only because its signing key is rotated; uninstalling the old app is required.

## Earlier releases

Earlier version notes are present in root files `V5_1_FIX_NOTES.txt`, `V5_2_NOTES.txt`, `V5_3_NOTES.txt`, `V5_4_NOTES.txt`, `V5_5_NOTES.txt` and in `android-app/RELEASE_NOTES_V3.md`. Read the original notes for their claims; do not treat them as independent test evidence.

## 2026-12-06 — V4 Big Update foundation (development branch)

- Created development branch `release/big-update-v4`; production `main` remains unchanged.
- Added `docs/BIG_UPDATE_V4_MASTER_PLAN.md` as the single source of truth for the Website + Android V4 scope, acceptance criteria, delivery sequence and release gates.
- Improved Android updater to read a validated `installMode` from `app-update.json`: `fresh-install` keeps the uninstall warning; `in-place` opens Android's package installer and handles the per-source install permission flow.
- Added `installMode: fresh-install` and official release page metadata to the current update manifest. This preserves the current release's verified signing-key limitation; it does not claim seamless updating.
- Added visible keyboard-focus styling and reduced-motion support to the shared Theme Studio stylesheet used by the main visitor-facing page set.
- Android CI run `47625851713` completed successfully for commit `e42ed34236d3996c351018ab6510d72a06217262`; APK artifact `15977881174` was downloaded and ZIP integrity checked. Extracted APK size: 721,241 bytes; SHA-256: `96a5d9c9276828cfa2889c2d9a76ff68aa2555ec283c4fdae8ffee2cf0424527`.
- CI used the fresh-install signing path on the feature branch; the permanent-signed release step was skipped. This is a CI build artifact, not a public release.
- **Verification status:** Android CI build PASSED; physical-device install/update and accessibility checks remain pending. Website changes are not deployed.

- Added a validated `POST /api/content/publish` route to the existing Cloudflare Worker; it validates published quotes/Shayari/music entries, backs up the prior feed, and updates `content/rebel-content.json` through the server-side GitHub token.
- Added secure-publish controls to Creator Studio. The Worker URL may be saved locally; the admin password is sent only over HTTPS for the request and is not persisted. Manual JSON backup/export remains available.
- **Deployment status:** Worker source and UI are committed on the V4 branch only. Cloudflare Worker deployment and secret configuration have not been performed; cross-device publishing is not yet live.

- Site quality workflow run `47626295501` passed for PR head `aca44f5172c15cca906fc1d7140a6f58c411db91`; repository JavaScript syntax, JSON and local page references validated successfully, including the new Creator Studio client and Worker code.

- Added internal REBEL Search across key website destinations, music discovery, gaming and the published Creator Studio feed; added homepage navigation, sitemap entry and PWA shell caching.
- Routed the Android app's search dialog to the same internal REBEL Search page instead of sending users to an external Google results page.
- Search implementation is on the V4 branch; PR CI and device/browser regression checks remain required. Not deployed.

- Hardened Android release workflow on the V4 branch: added pull-request build trigger and blocked public `app-latest` publishing when permanent signing secrets are absent. Temporary-key builds remain CI artifacts only, preventing accidental replacement of the public APK with an incompatible signature.

- Added installed-PWA update prompts: standalone users see Update Now / Later when a replacement service worker is waiting; Update Now activates the new worker and reloads the app. First install remains automatic, and `app-update.json` bypasses the service-worker cache.

- Expanded REBEL Music's in-page player with seven additional official YouTube video embeds for tracks that were previously marked unavailable; other tracks retain official provider links. Updated Music page messaging and PWA cache entries for the hub/library assets.

- Added PWA home-screen shortcuts for Search and Creator Studio, and expanded the internal search index with the remaining artist names and current featured song titles.

- Connected published Creator Studio feed items to the public Quotes/Shayari and REBEL Music pages so authenticated publishing has visible website destinations.

- Expanded REBEL ARCADE from 19 to 21 browser games with playable Target Strike (Shooting) and Penalty Shootout (Sports), added game detail profiles and search entries, and added their pages/assets to the PWA shell.

- Added the PWA registration/update client to the main visitor-facing pages so installed users continue to receive update prompts while navigating Music, Quotes, Arcade, Creator Studio, Search and media pages.

- Final V4 website quality run `47627336575` passed for PR head `968a9076cdacb0cbf1d44f4f2fbbde9fc5fc5155`, including the new Arcade games, Search index and PWA visitor-page integrations.

- Upgraded REBEL Music player with previous/next playback, shuffle, upcoming queue preview, favourites and recently-played filtering/history.

- Latest V4 Android CI run `47627536630` passed; temporary-key APK artifact `15978067630` passed ZIP integrity. Extracted APK: 721,185 bytes, SHA-256 `888ef27fec0f8fbdb05ad917c9ee97b36ac5e5ffee38ec6f23c676d67a047094`. It is a feature-branch CI artifact, not a public release APK.
- Latest website quality run `47627536631` passed for the Search, Music queue, Arcade and PWA updates.


## 2026-12-06 — REBEL CINEMA catalogue expansion
- Expanded Goldmines poster-first catalogue to 17 full-movie entries.
- Added K.G.F: Chapter 1, Dear Comrade, DJ, Bheeshma, Arya 2, Fidaa and Sivaji: The Boss using official Goldmines uploads.
- Removed Mersal promo ID from the movie catalogue because it resolves to a short promotional clip, not the complete film.
- Kept one-tap poster/title playback in the embedded YouTube player.
- Updated `REBEL-CINEMA-GOLDMINES.md` with sources and verification rules.


## 2026-12-06 — REBEL MUSIC Mini Browser

- Added an in-page REBEL MINI BROWSER panel targeting the official YouTube Music website, with back/forward history, reload, home, search and an official-site fallback link.
- Navigation is restricted to HTTPS YouTube/YouTube Music hosts. Added responsive browser styling and PWA shell assets; third-party content is not cached.
- **Compatibility note:** YouTube may block its full website from being embedded through browser security headers or app policies. The OPEN link is provided as a compliant fallback; no restriction is bypassed.
- **Status:** Source committed to a clean branch from current main. CI, Android iframe compatibility testing and deployment remain pending.


## 2026-12-06 — Full website theme layout profiles (development branch)

- Added `theme-layouts.css` with four distinct composition profiles: Luxury Editorial, Cinematic, Gaming HUD and Minimal.
- Connected existing Theme Studio choices to layout profiles through `data-rebel-layout`; Royal Gold maps to Luxury, Cyber Neon to Gaming, Pure Light to Minimal, and the remaining dark/immersive themes to Cinematic.
- Theme Studio now loads the layout stylesheet dynamically so pages that already load the theme script can receive the full layout system without duplicating stylesheet tags.
- Updated the PWA shell cache name to v25 and added the new stylesheet to the shell cache.
- Existing page content, media/player code and Creator Studio were not intentionally changed.
- **Status:** Development branch only. CI, cross-page visual regression, mobile testing, merge and Pages deployment remain pending. This does not yet establish that every page has been visually verified.


## 2026-12-06 — V11 REBEL MUSIC mini-browser integration (development)

- Connected the Music Zone quick search to the existing in-page REBEL Mini Browser using an internal event, so a search is sent to the official YouTube Music page inside the embedded frame when the provider permits embedding.
- Added a per-song **YT MUSIC** action that searches the selected track in the in-page mini browser; tracks with configured official YouTube video IDs retain the existing privacy-enhanced embedded player and Play Here controls.
- Kept Spotify, JioSaavn and Gaana as clearly identified external provider links. No third-party stream extraction, downloads, DRM bypass or unauthorized audio hosting was added.
- Fixed literal escaped newline characters in `music.html`, refreshed music/browser asset versions and advanced the PWA shell cache to `rebel-official-v28-music-mini-browser-v11`.
- Added automated validation for the music-search event wiring and current PWA asset versions.
- **Status:** implementation on `v11-music-mini-browser-upgrade-20261206`; CI, review, merge, Pages deployment and real-device/browser playback checks pending. YouTube may refuse iframe embedding; official OPEN links remain the fallback.


## 2026-12-06 — V11 Music mini-browser deployed

- Merged PR #97 to `main` at commit `30fcdc83c38c23b55a580cd5f3a41e8dea5c735f`.
- Music Zone quick search and per-song YouTube Music actions now route into the in-page REBEL Mini Browser; existing official YouTube embedded playback remains available for configured video IDs.
- Site quality workflow `47654756030` passed. GitHub Pages build and deployment workflow `47654755279` passed.
- YouTube Music may restrict iframe embedding; the official OPEN ↗ fallback remains necessary. Real-device playback checks are still pending.


## 2026-12-06 — V11 Goldmines Cinema catalogue UX (development)

- Added a working movie/actor/year/genre search field and dynamic genre filters to the existing Goldmines Cinema page; the prior page's catalogue script expected a search input that was not present in its HTML.
- Rebuilt movie cards with accessible keyboard activation, poster fallback, movie metadata and the existing official YouTube privacy-enhanced in-page player.
- Updated Goldmines CSS/JS versions and PWA cache to `rebel-official-v29-goldmines-catalogue-v11`.
- Added CI checks for Goldmines controls, event wiring and PWA asset versions.
- **Status:** development branch; CI, review, merge and deployment pending. Existing video IDs remain subject to YouTube availability/embedding restrictions; this change does not independently re-verify film completeness or ownership for each catalogue item.


## 2026-12-06 — V11 Goldmines front-page shortcut (development)

- Added a compact **WATCH GOLDMINES MOVIES** shortcut directly below the REBEL MOVIES page header, above the category navigation and featured catalogue. It links to the existing `goldmines.html` page; no duplicate catalogue or player was created.
- Styled the shortcut as a compact dark-blue/gold responsive strip with clear title, description and arrow; it remains visible on mobile without taking over the hero.
- Updated the PWA service-worker cache to `rebel-official-v30-goldmines-front-shortcut-v11` so installed visitors can receive the revised Movies page.
- Files changed: `movies.html`, `sw.js`, `docs/CHANGELOG.md`, `docs/AI_HANDOFF.md`.
- **Status:** implementation on `v11-goldmines-front-shortcut-20261206`; CI, PR review/merge and Pages deployment pending. Manual Android/desktop visual checks remain outstanding.


## 2026-12-06 — V11 verified free-movie expansion (development)

- Added three additional full-length movie entries from verified rights-holder channels: **Bhuj: The Pride of India** and **The Vaccine War** from verified Shemaroo Movies, and **Nadiya Ke Paar** from verified Rajshri. Each card displays its source studio; YouTube remains the streaming host.
- Confirmed source ownership and full-movie listing from the studio/rights-holder channel results before adding. Titles and video IDs are recorded in `goldmines.js`.
- Kept the existing 17 entries unchanged; they were not re-verified during this expansion and must not be described as newly verified.
- Updated player iframe title to generic official studio movie, added partner source attribution, bumped `goldmines.css/js` to v4, PWA shell to `rebel-official-v31-verified-free-movie-expansion-v11`, and aligned CI expectations.
- Files changed: `goldmines.js`, `goldmines.css`, `goldmines.html`, `sw.js`, `scripts/validate-site.mjs`, `docs/CHANGELOG.md`, `docs/AI_HANDOFF.md`.
- YouTube can block embedding or restrict availability by region/account; the existing official YouTube fallback remains. No video files are downloaded or rehosted.
- Status: development branch only; CI, merge, deployment and manual Android/desktop playback checks pending.


## 2026-12-06 — V11 REBEL CINEMA verified studio-partner expansion
- Added five additional full-length films from verified official channels: Musafir (Gulu Gulu), Oh My Love Guru (Oh My Kadavule), and Aranmanai 3 from Goldmines Telefilms; Raja Hindustani and Singham Returns from Shemaroo Movies.
- Added explicit source-studio attribution to every new card; kept the existing catalogue and in-page official YouTube playback flow.
- Bumped `goldmines.js` to v5 and PWA shell to `rebel-official-v32-cinema-partner-catalogue-v11`; updated automated validator expectations.
- No video files are downloaded or rehosted. YouTube controls playback, ads, embed eligibility, account gates and regional availability.
- Status: branch implementation; CI, merge, Pages deployment and manual Android/desktop checks pending.


## 2026-12-06 — V11 REBEL CINEMA expansion 2
- Added three additional verified full-movie uploads from Shemaroo rights-holder channels: Khiladi 786 (2012), Dhol (2007), and Deewane Huye Paagal (2005).
- Recorded correct release years, principal cast and source-studio attribution for each new card; preserved all existing catalogue entries.
- Refreshed Goldmines JS to v6 and PWA shell to v33; aligned the automated validator.
- No film files are downloaded or rehosted; playback remains through official YouTube embeds and official-watch fallback.
- Status: implementation branch; CI, merge, Pages deployment and manual device checks pending.


## 2026-12-06 — REBEL CINEMA catalogue provenance audit
- Added a catalogue audit document separating studio-attributed entries from legacy records that still need individual rights-holder verification.
- Preserved all 28 existing movie entries; no unsupported rights claims or unverified metadata corrections were introduced.
- Added a legal-source verification checklist and explicitly recorded that physical Android/desktop playback QA remains pending.


## 2026-12-06 — REBEL CINEMA verified bulk expansion
- Added official Goldmines entries for Thalaivaa (2013), Dashing Detective (2017) and Theri (2016), preserving official YouTube player/fallback behavior.
- Reconciled nine existing catalogue records against the verified Goldmines channel and added source attribution: Sembi, My Dear Bhootham, Raja The Great, RDX Love, Uppena, Do Khiladi, U Turn 2, Bheeshma and Dear Comrade.
- Catalogue grows from 28 to 31 entries; eight legacy entries remain un-attributed and are not labelled verified.
- Bumped Goldmines JS to v7 and PWA cache to v34; aligned the validator.
- Manual Android/desktop playback remains pending.


## 2026-12-06 — Goldmines channel bulk expansion
- Added Speedunnodu, Aruvi and Chandramukhi from verified Goldmines uploads, Naayak from Goldmines World, and Main Hoon Lucky The Racer from Goldmines Cineplex.
- Catalogue now contains 36 unique video IDs; 28 entries have publisher attribution and eight legacy entries remain flagged for individual verification.
- Excluded clips, songs, trailers and shorts; playback continues through official YouTube embeds and watch-page fallback.
- Bumped Goldmines JS to v8 and PWA cache to v35; aligned validator and catalogue audit.
- Physical Android/desktop playback remains pending.


## 2026-12-06 — Goldmines channel bulk expansion round 2
- Added Shikaar (K13), RCB: Rowdy Chakravarthy Bhai, Krishna The Warrior (Krishnashtami), Rowdy Gentlemen (Darvinte Parinamam) and Ek Jwalamukhi (Desamuduru) from Goldmines full-movie uploads.
- Corrected original release years and added source attribution for Sarrainodu, Magadheera and Yevadu.
- Catalogue now has 41 unique video IDs; 36 source-attributed entries and five legacy entries still pending verification.
- Bumped Goldmines JS to v9 and PWA cache to v36; aligned automated validator and audit documentation.
- No videos are downloaded or rehosted; playback stays on the official YouTube player/fallback. Device playback remains pending.


## 2026-12-06 — Website information architecture

- Added `explore.html` as a four-category directory: Entertainment, Gaming, Music & Creator, and REBEL & Community.
- Simplified homepage primary navigation and quick links to reduce duplication and visual clutter.
- Added Explore to the XML sitemap. Existing page URLs and feature destinations remain unchanged.


## 2026-12-06 — Premium OTT design layer

- Added shared premium OTT visual styling to the homepage and Movies hub: cinematic dark palette, glass navigation, horizontal poster shelves, depth/hover transitions and responsive layouts.
- Added optional 3D tilt, subtle hero parallax and scroll reveal with reduced-motion accessibility support.
- Updated service-worker cache version and shell assets for the new CSS/JS and Explore hub.


## 2026-12-06 — REBEL CINEMA OTT shelves and featured carousel

- Upgraded the REBEL Movies spotlight into a manually navigable featured carousel using existing editorial title metadata and poster artwork; includes accessible controls and touch swipe.
- Added Continue Watching shelf driven only by saved local playback positions, plus dynamic Action & Adventure, Sci-Fi & Fantasy, and Thriller & Horror poster rails from the existing featured catalogue.
- Shelf cards route through the existing movie-card handler; no new stream sources, scraping, downloads or DRM bypass added.
- Added responsive shelf/carousel styling and included both assets in the PWA shell; cache advanced to v38.
- Automated CI, GitHub Pages deployment and real-device visual/playback checks have not yet been verified for this commit.


## 2026-12-06 — REBEL CINEMA premium title details

- Added cinematic title-detail panel inside the existing movie/player modal with poster backdrop, title, year, genre, catalogue description and provider action.
- Added device-local My List add/remove storage and related-title shortcuts based on available genre metadata.
- Preserved the authorised REBEL Player source flow and existing provider links; no unverified cast, ratings or stream sources are fabricated.
- Added responsive detail styling and PWA cache assets; cache advanced to v39.
- CI and live browser/device rendering checks are pending for this commit.


## 2026-12-06 — REBEL LIVE India playlist and M3U parser fix

- Replaced the default Hindi-only source with iptv-org's India country playlist (`countries/in.m3u`), as requested.
- Fixed the newline parser so actual M3U entries are separated correctly; the previous escaped regex could cause zero channels to load.
- Updated Live TV labels/source link, site validator and PWA cache to `rebel-official-v48-iptv-org-india`.
- HLS playback remains dependent on stream availability, CORS, browser/device support and broadcaster restrictions; unsupported formats are skipped.


## 2026-12-06 — REBEL LIVE playlist fallback and fetch diagnostics

- India country playlist stays primary; Hindi language playlist is now a fallback when the India file yields no supported entries.
- Hardened browser fetch options and made HTTP/network/CORS failures visible. Added safe local M3U download/import guidance instead of silently showing an empty channel list.
- Removed duplicate IPTV CSS rules and updated validation/docs.


## 2026-12-06 — REBEL LIVE player visibility and playlist fallback

- Fixed the video element CSS rule that unintentionally hid HLS.js playback when the media source was attached without a `src` attribute.
- Added sequential playlist fetch fallbacks through GitHub Pages, raw GitHub, jsDelivr and the Hindi playlist; improved M3U parsing for HLS, DASH and common direct video files.
- Added DASH.js playback support, improved channel type labels and bumped Live TV asset references and PWA cache to v49.
- Stream availability and broadcaster-side restrictions remain outside REBEL's control.


## 2026-12-06 — REBEL LIVE instant channel search
- Added a responsive channel search box to REBEL LIVE. Search filters the loaded playlist instantly by channel name or M3U group/category and shows matching/total counts.
- Added a helpful empty result state; existing playlist loading, imports and stream playback behavior remain intact.
- Bumped live.css to v4, live.js to v6 and PWA cache to rebel-official-v50-live-channel-search; updated automated site validation and website guide.
- Search operates on channels already loaded/imported; it does not scrape or discover new streams.


## 2026-12-06 — REBEL LIVE premium channel hub
- Added M3U channel logos with HTTPS-only lazy loading and initials fallback.
- Added dynamic group-title category chips and All / Favourites / Recent views; existing channel search works with the filters.
- Added device-local favourites and up to 30 recently selected channels. Recent selection is not a guarantee of successful playback; no account sync is implied.
- Bumped live.css to v5, live.js to v7 and PWA cache to rebel-official-v51-live-channel-hub; updated validator and website guide.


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


## 2026-12-06 — AdSense publisher ID configured

- Added the owner-supplied public publisher ID `ca-pub-1172629988143668` to `config.js`; the existing guarded loader is now enabled on pages that include `adsense.js`.
- Added `ads.txt` with `google.com, pub-1172629988143668, DIRECT, f08c47fec0942fa0`.
- No ad slot IDs were supplied, so manual ad units were not invented. Site/account verification, Auto ads setup, ads.txt crawl and approval remain pending.


### AdSense verification follow-up — 2026-12-06

- Fixed script execution order on the homepage: the supplied AdSense verification snippet is now directly in the document `<head>`. Previously `adsense.js` ran before `config.js` defined `window.SITE`, so its guarded loader exited without loading the AdSense script.
- The AdSense snippet now uses publisher ID `ca-pub-1172629988143668` exactly as supplied by the site owner.
- Important hosting limitation: this is a GitHub Pages project site at `/ -rebel-official/` (without the space: `/-rebel-official/`). Its `ads.txt` is published under that project path, not guaranteed at the host root `https://rebelbihta.github.io/ads.txt`. AdSense's site property and verification crawler must match the actual hosted property; if Google requires root-level `ads.txt` or a top-level domain, GitHub Pages subdomain/path hosting may not satisfy that requirement.
- Wait for GitHub Pages deployment, then retry AdSense verification. Do not claim approval or ad serving until AdSense confirms it.

## 2026-12-06 — Android, PC and Android TV optimization (development branch)
- Added a shared device-optimization layer loaded by the core app shell: responsive touch targets and layout refinements for Android, tablet breakpoints and wide desktop sizing.
- Added Android TV / Google TV detection, larger readable typography, remote-friendly focus states and directional D-pad navigation using visible spatial targets; Enter activates focused links/buttons and Escape/Back closes dialogs or the open mobile menu.
- Added the new assets to the PWA shell cache and bumped its cache key to `rebel-official-v54-device-optimization`.
- Restored the guarded AdSense loader script reference on the homepage after config.js; updated the loader to avoid duplicate loading when the verification snippet is already present.
- Existing pages, content and features are preserved. Automated checks and real-device visual testing are pending; Android TV hardware/browser compatibility must be verified on a physical TV.


## 2026-12-07 — REBEL TV Home (development)
- Added a dedicated `tv-home.html` big-screen hub with remote-friendly shelves for Entertainment, Gaming Worlds, Music & Live, plus My Library and Creator Studio shortcuts.
- Added clear focusable cards and a large-screen layout; the shared Android TV D-pad layer remains responsible for directional focus and OK/Enter activation.
- Added TV Home to the main navigation and homepage quick strip, included its assets in the PWA shell and advanced the cache key to `rebel-official-v63-rebel-tv-home`.
- Scope excludes Web Series content changes; the existing Web Series work remains paused.
- **Status:** development branch only. Automated validation and physical Android TV / Google TV remote testing are pending; no merge or deployment is claimed.


## 2026-12-07 — REBEL TV Player Controls (development)
- Added TV-only remote-control overlays to the standalone REBEL Media Player and REBEL Movies native video player.
- Remote mode offers play/pause, ±10-second seek, volume down/up, mute, fullscreen and return to native controls.
- Controls activate explicitly; non-TV browser/player behavior is unchanged. Escape/Back exits remote-control mode before the page-level Back handler can close the player.
- Added high-visibility focus styling and PWA precache entries.
- **Status:** development branch; automated checks pending and physical TV hardware testing required.

- PWA cache advanced to `rebel-official-v64-tv-player-controls` so updated TV player assets are picked up by installed site users.


## 2026-12-07 — REBEL TV Player reliability pass (development)
- Hardened fullscreen requests and exits for browsers that do not return a Promise or do not support the Fullscreen API; fullscreen button label follows fullscreen state.
- Back now exits fullscreen first, then restores native player controls on the next Back press. Focus returns to the remote-controls launcher.
- Added hardware media-key support where exposed by the browser, clearer stalled/error states, safer seek bounds and larger touch/remote targets.
- Updated Movies and standalone Player asset versions, PWA cache to `rebel-official-v65-tv-player-robustness`, and automated source validation.
- **Status:** code-level development update only; real Android TV / Google TV remote and browser testing remains pending.


## 2026-12-07 — REBEL Android built-in browser navigation (development)
- Updated Android phone/tablet and Android TV WebView navigation so all top-level HTTPS destinations, including custom links and redirect chains, stay inside the app.
- Back navigation uses the existing WebView history and returns to REBEL Home when history is exhausted.
- HTTP destinations are blocked for transport security; tel/mailto/sms/geo links can open their matching Android apps. Unsupported schemes remain blocked.
- Updated Android README/handoff/inventory. No production APK or release was published; Android CI and physical-device testing are pending.


## 2026-12-07 — REBEL TV built-in browser UI
- Added a visible BROWSER shortcut on the Android TV home dashboard and a Browser / Open URL option in the TV remote MENU.
- URL entry dialog supports remote text input, accepts bare domains by adding HTTPS, validates the HTTPS host, and provides Open/Reload actions. The existing WebView handles the page and redirect chain in-app.
- D-pad behavior relies on native Android focus/dialog controls; test on physical Android TV / Google TV remotes before release.


## 2026-12-07 — Android built-in browser video fullscreen orientation (v3.3.3 candidate)
- In the mobile app's embedded WebView, entering a website video fullscreen requests sensor-landscape orientation so the device rotates horizontally for playback.
- Exiting video fullscreen or using the app Back action restores the exact previous requested orientation and the app's immersive system UI.
- Scope is the mobile built-in browser only; Android TV's dedicated landscape activity is unchanged. Sites that do not expose HTML5/WebView fullscreen controls cannot trigger this behavior.
- Version candidate: Android versionCode 12 / versionName 3.3.3. CI and physical-device verification are pending; no release is published by this change alone.


## 2026-12-07 — Website REBEL Browser v2 (development)
- REBEL Browser accepts a validated `?url=` destination so custom URLs and redirect links can open inside the site's inbuilt browser.
- Added a shared bridge: use `data-rebel-browser`, `data-rebel-redirect`, or `target="_rebel_browser"` on a link; scripts can call `REBEL.openInBrowser(url)` or `REBEL.browserUrl(url)`.
- Main Browser and embedded Music mini-browser controls are compact and translucent to preserve viewing space.
- Fullscreen attempts landscape orientation lock and restores the prior orientation on exit where the browser/device supports the Screen Orientation API. Cross-origin embedded pages may restrict fullscreen/orientation events.
- Embedding restrictions, DRM, login walls and provider policies are not bypassed. External fallback remains available.
- **Status:** implementation branch; automated checks, deployment and real-device validation pending.


## 2026-12-07 — Movie Box provider shortcut: Zoryva (development)
- Added `https://zoryva.me/` as a fifth provider card in the existing Movie Box shelf on `movies.html`.
- Selecting ZORYVA routes through `rebel-browser.html?url=...`, opening the destination in the website's REBEL inbuilt browser rather than a separate tab.
- Preserved all four existing Movie Box provider links and the existing redirect/browser flow. Updated the script cache version to v2.
- This is a navigation shortcut only; Zoryva controls its own content, playback, availability, login, ads and embedding restrictions. No scraping, proxying or access-control bypass was added.
- **Status:** source change on a development branch; automated validation, PR review, merge and live deployment remain pending.


## 2026-12-07 — REBEL MOVIE HUB branding and independent Zoryva section (development)
- Standardized the Movies landing page title and social metadata to **REBEL MOVIE HUB**.
- Movie Box now contains exactly the four user-provided Movie Box domains; Zoryva is not listed as a Movie Box provider.
- Added a separately branded **ZORYVA STREAM** section linking to `https://zoryva.me/`.
- Both Movie Box and Zoryva shortcuts use the existing `rebel-browser.html?url=` route to open in the REBEL inbuilt browser.
- Kept existing movie, series, anime, trailers, Goldmines, Hindi cinema, library and other catalogue features intact.
- External providers retain control over playback, content availability, ads, login and embed policies.
- **Status:** development branch only; source-level review complete, automated CI and live deployment/device validation pending.


## V3.5.0 — theme-aware launcher identity (development)
- Adds seven original vector launcher icons and seven matching Android TV banners matching REBEL RED, ROYAL GOLD, CYBER NEON, MIDNIGHT, PURE LIGHT, EMERALD and LIQUID GLASS.
- Adds separate phone and Android TV launcher aliases; changing the shared Theme Studio selection switches both launcher entries while preserving the same application ID and user data.
- The selected theme is restored on startup on both phone and TV. Android launchers may need a short refresh to replace a cached icon.
- Retains the v3.4.0 cinematic native layouts, catalogue artwork rails, built-in HTTPS browser, Movie Box / Zoryva Stream navigation and website-hosted trailer playback.
- VersionCode 14 / versionName 3.5.0. CI and physical-device verification pending.


## 2026-12-07 — Always-latest Android APK website delivery
- Updated `download.html` on `main` so both Android Mobile and Android TV buttons use the stable GitHub Releases URL `https://github.com/RebelBihta/-rebel-official/releases/latest/download/REBEL-OFFICIAL.apk` instead of a hard-coded version tag.
- The download page reads the latest published GitHub release metadata and displays its version on both download cards. It also derives the install/update warning from the release notes, distinguishing one-release fresh-install signing from permanent signing.
- The existing `.github/workflows/android-app.yml` already builds APKs and, on pushes to `main`, publishes a uniquely versioned immutable `app-v<versionName>` release and marks it latest. Therefore the stable website URL automatically serves the newest published APK; historical versioned releases remain available and are not overwritten.
- Current latest published release at implementation time: `app-v3.6.0`. The v3.6.1 build from PR #155 is only a CI artifact at this point, not a published main-branch release; it must not be presented as the public website download until merged and released.
- Website source commit: `b203eb398faf07f0bce8e2612742d96ae342dcde`. Live GitHub Pages propagation still needs verification. The latest-release link and version metadata will follow future published releases automatically.

## 2026-12-07 — REBEL CONNECT PeerJS rebuild (development)

- Replaced the Firebase OTP + Supabase prototype with PeerJS 1.5.4 cloud signalling and WebRTC peer connections.
- Added public mobile-number PeerJS identity, contacts/search, local contact storage, best-effort presence, temporary text chat, voice/video calling, incoming-call accept/reject, generic notifications and media cleanup.
- No OTP, Firebase, Supabase, custom application backend, message database, chat archive or offline delivery. Phone number is visible in the public PeerJS ID; ownership is not verified and impersonation is possible.
- Website + Android phone app only; Android TV excluded. Android WebView camera/mic permissions are limited to the trusted HTTPS website origin.
- PWA cache advanced to v68. PeerJS default public STUN/TURN is used; restrictive NATs may still fail. CI, APK build and two-device tests remain pending.

## REBEL CONNECT — inbound abuse-reduction hardening (development)
- Incoming PeerJS data channels and voice/video calls are accepted only from numbers already saved in the recipient's local contacts; unknown callers are rejected and are no longer silently added.
- A pending incoming call is closed before a new one is presented, avoiding multiple overlapping incoming-call prompts.
- This allowlist is not authentication: public phone-number PeerJS IDs can still be impersonated. OTP/ownership verification and an audited cryptographic identity protocol remain out of scope.
- Updated service-worker cache version and connect.js asset version. Two-device functional testing remains required.


## 2026-12-07 — REBEL CONNECT account/device security phase (development)
- Added D1 migration 0002 linking passkey credentials to device records.
- Added authenticated passkey listing, additional passkey registration, safe passkey removal (last passkey protected).
- Added ten one-time recovery codes with hashed storage and atomic single-use recovery flow.
- Added device and session listing/revocation; passkey removal revokes linked device sessions.
- Device labels are coarse platform labels; raw User-Agent values are not persisted.
- Added migration and Worker smoke-test coverage for the new account/device routes.
- No production deployment, UI cutover or APK changes. Real device ceremonies and full security tests remain pending.


### Account-security implementation follow-up
- Added session-bound, IP-bound five-minute passkey step-up authentication for sensitive account changes.
- Bound initial registration challenges to the originating IP; add-passkey challenges are bound to the active user session and IP.
- Added migration 0003 for session reauthentication timestamps.
- Expanded automated schema checks for migration 0003, one-time recovery-code consumption/replay rejection and last-passkey protection.
- Latest completed backend CI on the preceding source revision passed production dependency audit, strict typecheck, all three local D1 migrations and Worker smoke tests; final small challenge-binding hardening is queued for its own CI run.


## 2026-12-07 — REBEL CONNECT usability pass
- Added one-tap copy of the active Connect ID and Android/browser native share-sheet support.
- Added a manual PeerJS signalling reconnect action alongside the existing automatic reconnect.
- Added responsive account action controls and an explicit phone-number identity sharing warning.
- Bumped connect CSS/JS cache versions. Existing PeerJS messaging and calling protocol remain unchanged.


## V14 — all-page structural audit (2026-12-07)
- Added an all-HTML-page audit to Site Quality CI for responsive metadata, SEO metadata, duplicate CSS/JS includes, image alt attributes, and local references.
- Moved the REBEL TV player recovery/Back-handling validation before the validator's final pass/fail gate so failures are enforced.
- No website feature, native Android source, REBEL CONNECT behavior, or historical release backup was intentionally changed.


## 2026-12-07 — REBEL V15 premium mobile experience (merged + deployed)

- PR #174 merged at `b30fafa37d0adda68b4e39d96e4b517fe9d570c9`.
- Site Quality run 47878984952 and Pages deployment run 47878983054 passed.
- V15 source snapshot artifact uploaded: `THE-REBEL-OFFICIAL-V15-source-2026-12-07`.


- Adds consistent mobile navigation overflow handling, horizontal rail touch scrolling, minimum navigation touch targets and safe-area-aware dock spacing.
- Improves Movie Hub action wrapping and Series filter sizing on narrow screens.
- Updates the shared device CSS version and PWA shell cache to `rebel-official-v79-mobile-premium`.
- Preserves page-specific design, content, navigation destinations, Android TV behavior and reduced-motion support. Physical device/browser visual QA remains outstanding.

## 2026-12-09 — REBEL Browser YouTube Search
- Added a dedicated in-app YouTube search panel powered by the existing Cloudflare Worker YouTube Data API route; avoids loading YouTube search HTML inside a blocked iframe.
- Added result thumbnails, video titles/channels and official embedded playback; provider embedding restrictions remain respected.
- Website-only update; Android APK/version/signing identity unchanged.


## 2026-12-09 — Android FEATURED INTEL → REBEL Browser YouTube search
- FEATURED INTEL posters in the native Android home screen now route directly to REBEL Browser with their curated trailer query.
- Browser opens its YouTube search panel automatically and searches via the existing Worker API; no YouTube search iframe is loaded.
- Browser JavaScript cache bumped to v2 and PWA shell cache to `rebel-official-v83-featured-intel-youtube`.
- Playback remains subject to YouTube's video-owner, regional and embedding restrictions. Android CI build, new signed release and device test remain pending.


## 2026-12-09 — REBEL WALLPAPERS V2 source discovery
- Expanded the wallpaper category filter to include Anime, Space and City alongside the existing collections.
- External source links now adapt to the selected category and open searches on Pexels and Pixabay, with Zedge available as an outbound browse destination.
- Third-party images remain hosted and downloaded by their original providers; this site does not scrape, mirror, hotlink into its local gallery, or redistribute their image files.
- Existing eight locally curated entries are preserved. Category-aware external discovery supplements the small local collection; it does not falsely inflate local wallpaper counts or claim verified 4K resolution.
- Website-only change; no Android APK, signing configuration, or historical release backup changed. Original REBEL-exclusive artwork is a separate future asset batch and is not represented as completed in this update.
