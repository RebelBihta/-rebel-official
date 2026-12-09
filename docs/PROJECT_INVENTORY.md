## 2026-12-09 — REBEL KART RACING integration scaffold (development)
- Follow-up Android integration: native dashboard Live Modules rail includes KART RACING, backed by the validated `kart-racing.html` destination in `RebelLiveTiles.kt` and `content/live-tiles.json`.
- Android candidate 3.8.8 / versionCode 31; release metadata intentionally unchanged pending CI, signing and device verification.

- Branch: feature/rebel-kart-racing-integration.
- New files: kart-racing.html, kart-racing.css, docs/REBEL_KART_RACING_PLAN.md.
- Added a Kart Racing promo section to gaming.html and a Racing game card plus navigation link in arcade.html.
- Android access includes a native KART RACING Live Modules shortcut routed through the existing WebView; candidate APK 3.8.8 / versionCode 31 awaits CI, signing and device verification.
- Launch currently points to a third-party experimental SuperTuxKart 1.5 WebAssembly browser build; no game binaries are self-hosted by REBEL.
- No build, gameplay/device QA or production deployment claimed. See the plan document for next gates.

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

## REALMS live-source audit and first fix (2026-12-08)

- Working branch: `feature/realms-live-v1` (based on current `main`; production branch not changed).
- Audited the REALMS hub, six realm catalogue definitions, realm detail renderer, mini-game route registry, 3D experience entry pages, PWA shell and project inventory.
- Confirmed six realms and 20 core catalogue destinations. All 20 referenced HTML destinations exist in the repository: six Classic Arcade games, four Rebel City games, three Norse games, three Nightmare games, two Dragon Empire games and two Galaxy X games.
- Confirmed three additional standalone experiences exist: `neon-drift.html`, `realm-ops.html`, and `rebel-city-3d.html`; they are separate from the 20 core catalogue destinations and should not be silently double-counted.
- Found a heading renderer defect in `realms.js`: the first-word regex was over-escaped, so the intended accent span could fail to wrap the realm heading. Fixed it to use the whitespace matcher and bumped the script query version from v3 to v4 on both hub and detail pages.
- Existing score persistence uses per-game localStorage keys (`rebel_realm_best_<game-key>`), plus separate keys for 3D experiences. Preserve these keys during future upgrades.
- Existing standalone 3D pages load Three.js from jsDelivr at runtime; they require network access and WebGL. Their fallback messages exist, but physical Android and desktop checks are still required.
- Validation scope so far is repository/source-level only. No claim of live-device visual testing, gameplay QA, or production deployment is made. Next: verify the working-branch diff and run available site-quality checks before opening a review.

## REBEL v3.6.0 remote featured catalogue — published (2026-12-07)

- Branch: `feature/rebel-v3.6-remote-featured-catalogue`; versionCode 18 / versionName 3.6.0.
- Adds `content/featured-posters.json` as a shared remote-curated catalogue for Android mobile, Android TV and Trailer Studio.
- Adds `RebelFeaturedCatalogue.kt` with HTTPS-only fetch, validation, bounded JSON size, local destination allow-list, cached last-valid feed and fallback cards.
- Native poster rails refresh without another APK when catalogue JSON changes; Trailer Studio supports same feed and `?q=` query prefill.
- PWA cache v67 precaches the feed and uses network-first refresh with offline fallback.
- PR #153 merged at `48be7e33e435b56fbad3d62f815f0d7593335697`; PR Android run 47799547736 and site run 47799547683 passed. Main Android run 47799753219, site run 47799753197 and Pages deploy 47799752703 passed.
- Release: https://github.com/RebelBihta/-rebel-official/releases/tag/app-v3.6.0; APK size 751,325 bytes; SHA-256 `f7f7507fb6a33b82c0e3b48a75482283da958569b7d4f6b974e2c432561a736a`. Fresh-install only; physical phone/TV checks remain pending.

## Android v3.5.3 shared poster loader — published (2026-12-07)

- Branch: `perf/rebel-v3.5.3-shared-poster-cache`; versionCode 17 / versionName 3.5.3.
- Adds shared HTTPS-only `RebelPosterLoader.kt` for Android mobile and TV dashboards.
- Bounded three-thread executor, LRU bitmap cache, sampled RGB_565 decode, timeout/status/MIME/size checks, safe fallback surfaces and poster content descriptions.
- Replaces one-thread-per-image code in `RebelHomeView.kt` and `TvMainActivity.kt`.
- PR #150 merged at `8e9e8101e84f5a9f5accf10f11a6e8448dd9b13a`; Android run 47797452948, site-quality run 47797452734 and Pages deployment run 47797449970 passed.
- Release: https://github.com/RebelBihta/-rebel-official/releases/tag/app-v3.5.3; APK size 746,429 bytes; SHA-256 `147cb63470dd377b595598109d200ef4be69e79b78f977e5bbf711f7f54fea2d`.
- Fresh-install only; physical phone/TV poster and crash verification remain pending.

## Android v3.5.2 complete native theme palette — published (2026-12-07)

- PR #149 merged to main at `37583bb0aea7291262aba9246316872d2885c7da`.
- Android main workflow run 47795897575 and site-quality run 47795897519 passed.
- VersionCode 16 / versionName 3.5.2. Release: https://github.com/RebelBihta/-rebel-official/releases/tag/app-v3.5.2
- APK size 745,097 bytes; SHA-256 `253a16518c17b088350bde505221b4175608314f204115bf892e4c3ede26e45e`.
- Fresh-install only; physical phone/TV theme and crash checks remain pending.

## Android v3.5.2 complete native theme palette — development (2026-12-07)

- Branch: `fix/rebel-v3.5.2-complete-native-theme-palette`.
- VersionCode 16 / versionName 3.5.2.
- Fixes hard-coded red selected state in mobile bottom navigation; toolbar brand mark/text, action buttons and nav active/inactive colors now follow the shared seven-theme palette.
- Existing launcher alias, system bars, progress indicator, favourites control, home palette and WebView theme injection are preserved.
- CI, merge, release and physical device verification pending. v3.5.1 and older release assets remain immutable.

## Android v3.5.1 crash-resilience release — published (2026-12-07)

- PR #145 merged to main at `26d6daf305e7925d71a37e92a32c0dea89ce0479`.
- Android main-branch workflow run 47792121341 and site-quality run 47792121403 passed.
- VersionCode 15 / versionName 3.5.1. APK release: https://github.com/RebelBihta/-rebel-official/releases/tag/app-v3.5.1
- APK size 744,553 bytes; SHA-256 `d4d442c0c386fc8bb5697c73c0a04c04fd4b208a113167b5620d9c8170a7a094`.
- Fresh-install only because permanent signing secrets are not configured. Physical phone/TV crash reproduction and Logcat root-cause verification remain pending.

## Android v3.4.0 release — published (2026-12-07)

- Immutable release tag: app-v3.4.0; versionCode 13 / versionName 3.4.0.
- Includes shared seven-theme Mobile/TV native palette, mobile and TV poster rails using existing website catalogue artwork, animated touch cards and 3D D-pad focus surfaces.
- Android CI and website quality checks passed on merge commit 232984efced69e2186f41781f3be13716585517e.
- APK is fresh-install-only while permanent signing secrets are unavailable. Physical device verification remains pending.

## Android Mobile + Android TV cinematic refresh / unified themes — development (2026-12-07)

- Branch: feature/rebel-mobile-tv-3d-live-theme-v1.
- Shared native palette covers REBEL RED, ROYAL GOLD, CYBER NEON, MIDNIGHT, PURE LIGHT, EMERALD and LIQUID GLASS.
- Mobile selection updates native shell, system bars, controls, home palette and active website theme hook.
- TV MENU includes Theme Studio; TV dashboard reads and persists the same theme preference and updates hero/cards/focus treatment.
- Mobile discovery rails load existing catalogue poster artwork asynchronously from the website's TMDB image CDN sources, with gradient fallback and 3D touch response.
- TV dashboard also includes a featured live-poster rail using existing catalogue artwork; cards receive stronger D-pad focus depth and perspective.
- Status: development only; CI, PR, release, deployment and physical-device tests pending. Existing APK releases are unchanged.

## Website REBEL Browser v2 — development (2026-12-07)
- Added validated custom/redirect URL routing through `rebel-browser.html?url=<encoded-https-url>`.
- Shared bridge file: `rebel-browser-bridge.js`; links can opt in with `data-rebel-browser`, `data-rebel-redirect`, or `target="_rebel_browser"`. JavaScript API: `REBEL.openInBrowser(url)` / `REBEL.browserUrl(url)`.
- Main browser and Music mini-browser controls are smaller and translucent.
- Fullscreen orientation lock is best-effort using the Screen Orientation API; browser/device support and cross-origin iframe behavior vary. Existing external fallback remains.
- Status: development branch only; automated validation, Pages deployment and physical phone/TV testing pending.

## Android v3.3.3 built-in browser video landscape candidate (2026-12-07)

- Branch: `fix/v3.3.3-webview-video-landscape`; versionCode 12 / versionName 3.3.3.
- Mobile built-in WebView video fullscreen requests sensor-landscape orientation; exit/Back restores the exact previous requested orientation.
- Fullscreen immersive system UI is restored after exiting the video. Android TV's separate landscape activity is unchanged.
- Built-in browser top toolbar, action buttons, progress strip, bottom navigation and search dialog are compacted; toolbar/nav backgrounds use translucent dark surfaces so webpage/video content gets more visible space.
- CI, release publication and physical-device validation are pending. Existing releases remain immutable.

## Android v3.3.2 corrective release candidate (2026-12-07)

- Branch: fix/v3.3.2-immersive-streaming-shell; Android versionCode 11 / versionName 3.3.2.
- Corrects the native mobile shell: legacy toolbar and bottom navigation are hidden on the streaming home, restored for web destinations; immersive system bars are reapplied on home return.
- Existing mobile home content, WebView browser, player, favourites, settings and TV launcher behavior are retained.
- Updater and both Mobile/Android TV download cards point to app-v3.3.2; v3.3.0 and v3.3.1 releases are immutable and unchanged.
- Status: implementation branch; PR, CI, release publication and physical device tests pending. Fresh install expected until permanent signing is configured.

## Android v3.3.1 release candidate (2026-12-07)

- Release branch: `release/v3.3.1-borderless-ui`.
- Android versionCode 10 / versionName 3.3.1; unique release tag planned: `app-v3.3.1` (v3.3.0 remains immutable).
- Contains PR #135 full-screen borderless Netflix-inspired mobile UI and matching cinematic Android TV dashboard, plus the already merged V11 browser/remote features.
- `app-update.json` and Android Mobile / Android TV download cards now target the v3.3.1 GitHub Release asset.
- Status: release candidate only; PR review, main CI, release publication and physical device tests pending.
- Signing secrets are still not configured; install remains fresh-install only. Uninstall the previous build before installing this APK.

## Latest Android UI work in progress (2026-12-07)

- Mobile native home redesigned as a full-screen, borderless, Netflix-inspired streaming interface: immersive system bars, cinematic hero, horizontal poster rails and minimal utility navigation.
- Android TV dashboard shares the cinematic visual direction while retaining visible D-pad focus states.
- Implementation branch: `feature/netflix-inspired-borderless-ui`. Not yet merged or included in published v3.3.0; CI and physical device checks remain pending.
- Preserve existing navigation destinations and app features. Do not overwrite the immutable `app-v3.3.0` release asset.

# Project Inventory

Repository: https://github.com/RebelBihta/-rebel-official
Baseline inspected: `main` (2026-12-07); active integrated development branch: `release/rebel-movie-hub-v4.0-unified`
Inspection date: 2026-12-07
Git tree entries: 219 (recursive tree response, not truncated).

## Tracked source areas

- Static website pages and shared root-level CSS/JS.
- `android-app/` — native Android project and Kotlin source.
- `aaa/` — REBEL AAA/game realm pages and settings.
- `cloudflare-worker/` — worker source.
- `supabase/` — SQL schema/migrations and Edge Function source.
- `.github/workflows/` — Android build and website quality validation.
- `scripts/` — site validation script.
- `content/`, `documentation/`, `docs/`, `backups/` — content/docs/support material.

## Website pages found

The current Pages snapshot includes 68 HTML pages, including nested AAA, game, app and documentation pages. See the repository tree for the full list. The main top-level pages include `index.html`, `about.html`, `admin.html`, `anime.html`, `arcade.html`, `bike.html`, `community.html`, `contact.html`, `creator-studio.html`, `gaming.html`, `live.html`, `memory.html`, `movies.html`, `music.html`, `photography.html`, `profile.html`, `quotes.html`, `realms.html`, `rebel-player.html`, `rebel-stream.html`, `reels.html`, `social.html`, `source-studio.html`, `trailers.html`, and `travel.html`.

## Historical ZIP archives

The three root archives were inspected and passed ZIP integrity checks. Exact SHA-256 values, entry counts and uncompressed sizes are in [Backup Manifest](BACKUP_MANIFEST_2026-12-06.md). The files are older website snapshots; their filenames do not prove exact release dates. Preserve them unchanged.

## Android configuration found

- Application ID / namespace: `com.therebelofficial.app`
- Proposed V11 release version: `3.3.0`, versionCode `9` (release branch `release/v11-finalize-v3.3.0`; publication occurs after merge and successful main-branch CI).
- minSdk 26, targetSdk 34, compileSdk 35
- AGP 8.7.3, Kotlin plugin 2.0.21
- CI uses JDK 17 and Gradle 8.9
- Source files include `MainActivity.kt` and `RebelHomeView.kt`.

## Historical Android GitHub Release inspected

- Legacy release tag: `app-latest`; release page: https://github.com/RebelBihta/-rebel-official/releases/tag/app-latest
- Release date: 2026-12-06.
- Legacy asset: `REBEL-OFFICIAL.apk`, 720,805 bytes; GitHub SHA-256 `5042475f3971bd0f8e2ae996c85fc841e2c59fbcadcbb13fa70cae371d7ced0d`.
- Legacy direct asset URL: https://github.com/RebelBihta/-rebel-official/releases/download/app-latest/REBEL-OFFICIAL.apk
- The release body requires a fresh install because the signing key was rotated. This legacy release remains available and is not overwritten.
- At the time of the 2026-12-06 release audit, `app-update.json` declared versionCode 7 / versionName 3.1.0 and pointed to this asset.
- The V11 main build was versionCode 8 / versionName 3.2.0. Its APK artifact is recorded below; the website path was not a valid native-updater target because the updater accepts GitHub Releases download URLs only.
- The V11 finalization branch updates the app to versionCode 9 / versionName 3.3.0 and points both website download cards and the native updater to the immutable `app-v3.3.0` release asset. Publication is pending merge and successful main-branch CI.

The APK has not been installed/tested on a physical device in this audit.

## Verified workflow artifacts and fresh snapshot

See [Backup Manifest](BACKUP_MANIFEST_2026-12-06.md) for the full evidence, checksums and artifact IDs.

- Latest website Pages artifact ID `15977202339`, source commit `e641b147ba89cd1a0d144e9f4cbf403d129804bd`.
- Android APK workflow artifact ID `15976802337`, from feature branch `fix/native-apk-update-popup`; do not confuse it with the public release APK.
- Fresh ZIP `THE-REBEL-OFFICIAL-source-snapshot-2026-12-06.zip` created locally, 3,582,886 bytes, SHA-256 `df94645024e592691eb526745b9e260942916b9b974987961c31c53f416743ec`.
- The snapshot passed ZIP integrity testing.
- `node scripts/validate-site.mjs` passed: 51 JS files, 5 JSON files, local references in 68 HTML pages.

Scope note: the ZIP is a deployment/source snapshot, not a complete Git clone; it omits `.git` and `.github/workflows/`. The complete editable repository remains GitHub main. The binary ZIP is not yet uploaded to a permanent GitHub Release.

## 2026-12-07 integrated Movie Hub upgrade

- Crash-resilience PR #145 merged to main at `26d6daf305e7925d71a37e92a32c0dea89ce0479`; Android PR CI build and site validation passed. Device-level crash verification remains not run.
- New integrated branch: `release/rebel-movie-hub-v4.0-unified`. Trailer Studio v2 adds curated poster rails, category/search filters, official trailer search routing, theme-aware controls and PWA cache integration.
- The old `release/big-update-v4` branch is divergent and 270 commits behind main; do not merge directly.

PR #146 current status (2026-12-07): site-quality workflow run 47793931808 passed for head `ff490a4c937d7f27898f69392654b296ca2a5253`. Pages deployment runs only after merge.

## REBEL Movie Hub v4.0 unified website batch — merged and deployed (2026-12-07)

- PR #146 merged to main at `75dc1887f91dd1d4e7b5c8d672dea71cce596611`.
- Site-quality validation run `47794552242` passed; GitHub Pages build/deploy run `47794551023` passed.
- Trailer Studio v2, curated poster cards, category/search filters, official YouTube search routing, duplicate-submit fix, Movie Box/Zoryva/Hindi cinema PWA cache integration and Movie Hub markup corrections are deployed.
- This batch changes website files only; no Android APK was generated. Physical Android/TV and browser visual/playback verification remain pending.

## Follow-up audit

- [x] Inspect latest GitHub Actions workflow run results: V11 Android build and site-quality checks passed; Pages deployment passed.
- [x] Verify GitHub Pages deployment status for V11: successful Pages workflow run `47749259082`.
- [ ] Verify external Supabase integrations only if those features are activated; no Cloudflare deployment is required for V11.
- [x] Run Android build from the canonical source tree via GitHub Actions; physical install/testing remains pending.
- [ ] Test website and APK on real devices.
- [ ] Verify permanent Android signing-key continuity before future in-place update releases.

## V4 branch additions

- New global discovery page: `search.html`, `search.js`, `search.css`; homepage and Android native search route into it.
- New playable Arcade entries: Target Strike (Shooting) and Penalty Shootout (Sports); library count is now 21.
- Music player now includes queue transport, shuffle, favourites and recently-played history; several official in-page video embeds were added.
- Creator Studio has optional authenticated Worker publishing; deployment still requires Cloudflare secrets and is not live yet.
- PWA update prompt, Search/Music/Arcade cache assets and Search/Creator Studio home-screen shortcuts added.
- Android updater supports install modes; public release is still fresh-install only until permanent signing is configured.
- V4 CI evidence: website quality run `47627536631` passed; Android build run `47627536630` passed. Temporary-key APK artifact `15978067630` is not a public release.
- V4 implementation and remaining gates: [Big Update Master Plan](BIG_UPDATE_V4_MASTER_PLAN.md).


## V10 Theme Studio global layout v2

- Seven visitor-selectable themes remain available in Theme Studio.
- Four composition profiles: Luxury Editorial, Cinematic, Gaming HUD and Minimal.
- Theme layout system files: `theme-studio.js`, `theme-studio.css`, `theme-layouts.css`.
- 33 top-level theme-enabled pages have refreshed Theme Studio CSS/JS cache versions.
- PWA shell cache: `rebel-official-v26-theme-layouts-v2`.
- Merged PR #95, commit `8a4d87110905fc9a7d0a264d4f906251299d00cf`.
- Automated site checks and Pages build/deploy passed; manual visual/device checks remain pending.
- V10 source snapshot artifact ID `15989130768`; see [Backup Manifest](BACKUP_MANIFEST_2026-12-06.md) for checksum and provenance.



## V10 seven unique Theme Studio layouts

- Theme Studio has seven choices, each mapped to a unique layout: Cinematic, Luxury Editorial, Gaming HUD, Monochrome Editorial, Minimal, Organic Forest and Translucent Glass.
- Shared implementation: `theme-studio.js`, `theme-studio.css`, `theme-layouts.css`.
- Layout stylesheet version: v3; Theme Studio script cache version: v10.
- PWA cache: `rebel-official-v27-seven-distinct-layouts`.
- Thirty-three theme-enabled pages use refreshed Theme Studio script references.
- PR #96 merged at main commit `f9cd0b8412be09093914623d1453bafb74e3084d`.
- Site quality checks and GitHub Pages deployment passed. Manual phone/desktop review remains pending.
- Final V10 source artifact ID `15989416186`; see [Backup Manifest](BACKUP_MANIFEST_2026-12-06.md).



## Built-in browser navigation — development branch update (2026-12-07)
- Native Android phone/tablet and TV shells use the existing Android WebView as an in-app browser for HTTPS links and redirect chains.
- Back follows WebView history before returning to the native home surface.
- HTTP and unsupported schemes are blocked; telephone/email/SMS/map intents may hand off to Android apps.
- Implementation is on feature/rebel-v11-all-phases; no APK release or production deployment is implied.


## REBEL TV browser UI — development update (2026-12-07)
- Added BROWSER home shortcut and Browser / Open URL remote-menu action to TvMainActivity.
- Address dialog supports remote text entry, HTTPS normalization/validation, Open and Reload; destinations remain in the built-in WebView.
- Native D-pad focus is used; physical Android TV/Google TV remote testing is still required.


## V11 release and verification status — 2026-12-07

- V11 implementation merged to main via PR #133, merge commit `5df3b97838b180e8ebb33fe26fe3e7749b0cfd99`.
- Android build run `47749104155`: success. Artifact `REBEL-OFFICIAL-Android-APK`, ID `16028663208`, size 721,487 bytes, ZIP SHA-256 `8564989511c64207bcda063200060a4433345490a59cfebe545e1fca0acbe904`, expires 2027-01-06T04:26:08Z. This is a temporary Actions artifact, not the permanent release asset.
- Final V11 source snapshot artifact `THE-REBEL-OFFICIAL-V11-source-2026-12-06`, Actions artifact ID `16029653922`, run `47751371755`, PR head `ae2434ea87e7d24ca41c77692e7d8c6a825962b9`. Outer artifact size 2,687,072 bytes; artifact SHA-256 `d95ef13e7b29f28aa831a7626fb70120d2602a4a913ccab5c4556174c62d8f82`; expires 2027-01-06T04:44:36Z.
- Inner source archive `THE-REBEL-OFFICIAL-V11-source-2026-12-06.zip`: 2,727,457 bytes; 281 entries; 3,784,064 uncompressed bytes; SHA-256 `2f2ad1f326ef907f0756f98a75da262a1325c09f837e297b18a9c4ae122f98c7`. Downloaded and verified with `unzip -t`; archive integrity passed. The ZIP excludes `.git` and dependency/cache folders; GitHub remains the canonical repository history.
- Site quality run `47749104184`: success. GitHub Pages deployment run `47749259082`: success for main commit `d8700abb18d848c0fd8f8578e5b05c09b63272cd`.
- V11 browser: existing native WebView keeps supported HTTPS destinations and redirect chains inside the app on mobile and Android TV. TV adds a BROWSER home shortcut and remote-menu Browser / Open URL action with D-pad address entry. HTTP and unsupported schemes remain blocked; provider DRM and embedding restrictions are not bypassed.
- V11 release finalization branch `release/v11-finalize-v3.3.0` bumps app version to 3.3.0 / versionCode 9, fixes the updater to use a GitHub Releases asset URL, and changes the Android workflow to publish a unique immutable `app-v3.3.0` release. The old `app-latest` release is retained. Publication is pending PR merge and main CI.
- Permanent signing secrets were not available in the V11 build. The release uses a one-run signing key and requires uninstalling an older app before installation. Future in-place updates require the same permanent keystore on every release.
- Physical Android phone and Android TV/Google TV remote testing: NOT RUN. Automated CI does not certify physical remote behavior.
- A V11 source snapshot ZIP was generated and integrity-checked; artifact provenance and SHA-256 are recorded in [Backup Manifest](BACKUP_MANIFEST_2026-12-06.md). It is a source snapshot, not a Git clone. GitHub remains the canonical complete source; historical ZIPs are unchanged.


## Android v3.5.0 — dynamic launcher themes (development)
- Branch: `feature/rebel-v3.5-dynamic-launcher-live-cinema`.
- Adds seven theme-coloured vector launcher assets, seven matching Android TV banners, and independent Android phone / Android TV launcher aliases.
- `RebelLauncherTheme` persists launcher alias state from the shared `rebel_theme` preference; phone and TV theme selectors both invoke it.
- App version: 3.5.0 / versionCode 14. The v3.4.0 release remains immutable; no release asset or updater metadata is changed until the new build passes CI and release checks.
- Existing website-powered trailer catalogue and built-in WebView playback remain the source of live trailer content; the native trailer card opens that current catalogue rather than duplicating provider streams.
- Pending: Android CI build, manifest/package validation, phone launcher refresh, Android TV launcher verification, physical playback and remote testing.


## 2026-12-07 — Always-latest Android APK website delivery
- Updated `download.html` on `main` so both Android Mobile and Android TV buttons use the stable GitHub Releases URL `https://github.com/RebelBihta/-rebel-official/releases/latest/download/REBEL-OFFICIAL.apk` instead of a hard-coded version tag.
- The download page reads the latest published GitHub release metadata and displays its version on both download cards. It also derives the install/update warning from the release notes, distinguishing one-release fresh-install signing from permanent signing.
- The existing `.github/workflows/android-app.yml` already builds APKs and, on pushes to `main`, publishes a uniquely versioned immutable `app-v<versionName>` release and marks it latest. Therefore the stable website URL automatically serves the newest published APK; historical versioned releases remain available and are not overwritten.
- Current latest published release at implementation time: `app-v3.6.0`. The v3.6.1 build from PR #155 is only a CI artifact at this point, not a published main-branch release; it must not be presented as the public website download until merged and released.
- Website source commit: `b203eb398faf07f0bce8e2612742d96ae342dcde`. Live GitHub Pages propagation still needs verification. The latest-release link and version metadata will follow future published releases automatically.

## REBEL CONNECT — current PeerJS implementation (2026-12-07 development)

- Current architecture: PeerJS 1.5.4 cloud signalling + WebRTC data/media, with no Firebase, Supabase, OTP, custom application backend or message database.
- Platforms: website + Android phone app only; Android TV excluded.
- Mobile number is public in the PeerJS ID (`wapp-` + digits). No ownership verification; impersonation and number exposure are documented risks.
- Contacts may be stored locally; message bodies are memory-only. No offline delivery or chat archive.
- Features in the development client: contacts/search, best-effort presence, one-to-one chat, incoming/outgoing voice/video calls, generic notifications and cleanup.
- Android MainActivity restricts WebView camera/microphone grants to the trusted HTTPS origin; versionCode 19 / versionName 3.6.1 is a development bump only.
- PeerJS signalling availability and NAT traversal are external dependencies; PeerJS default public STUN/TURN is used; some NATs may still fail. CI, APK build and physical two-device tests remain pending.
- See `docs/REBEL_CONNECT_PLAN.md`, `docs/REBEL_CONNECT_SETUP.md` and `REBEL_CONNECT_PRIVACY.html`.

## Superseded REBEL CONNECT prototype notes

- Earlier Firebase OTP + Supabase invite/signalling and session-metadata prototype entries below have been superseded by the PeerJS-only architecture. The obsolete Connect Edge Function, SQL migration and `connect-config.js` were removed from this branch.
- Historical release/change records are retained for audit context; do not use them as current setup instructions.

## REBEL CONNECT inbound allowlist hardening (development)
- Incoming data connections and calls require the caller's number to be manually present in the local contact list; unknown callers are rejected.
- This is an abuse-reduction control only, not proof of phone-number ownership. Public PeerJS IDs remain spoofable without a trusted verification mechanism.
- `connect.js?v=6`; PWA shell cache `rebel-official-v69-rebel-connect-inbound-allowlist`. Physical two-device verification is pending.


## Android v3.7.0 — Premium Native UI + Live Home Tiles (candidate)

- Source branch: `feature/rebel-nexus-ui-live-content-v3.7.0`; source version 3.7.0 / versionCode 21.
- Mobile home poster cards have larger artwork surfaces; seven existing native themes and navigation remain.
- `content/featured-posters.json` remains the shared curated poster feed. New `content/live-tiles.json` feeds home destinations to Android phone and TV through `RebelLiveTiles.kt`.
- Live tile loader uses HTTPS, strict JSON schema and destination allow-list validation, bounded response size, last-valid-feed cache and built-in fallback. It is refresh-based, not push/instant delivery.
- Root `app-update.json` must remain on the last verified release until v3.7.0 is signed, published and checked. Old APK assets and backups remain immutable.
- Physical phone and TV checks remain required; see `docs/REBEL_V3_7_PREMIUM_NATIVE_UI.md`.


## 2026-12-07 — Android v3.7.0 released and in-app update enabled

- Published immutable GitHub release `app-v3.7.0` with `REBEL-OFFICIAL.apk`.
- Release workflow completed successfully: permanent production signing configuration, APK build, signer identity verification against the configured permanent key, immutable tag guard, and release publication all passed.
- Updated root `app-update.json` to versionCode 21 / versionName 3.7.0, using the verified v3.7.0 APK URL and in-place update mode. Existing v3.6.2 and older releases remain unchanged.
- Site/Pages deployment for the live tile feed and app-update manifest is now the final verification step. Physical Android phone and Android TV testing remains outstanding.

## REALMS cinematic upgrade V20 (2026-12-08)

- Branch: `feature/realms-cinematic-v2` (isolated from production until review/merge).
- Added `realms-v20.css`: distinct lightweight CSS art for all six realm portals, premium depth/lighting, stronger hierarchy, focus-visible states, touch feedback, mobile safe-area spacing and reduced-motion handling. No external image assets or paid dependencies.
- Added `realms-v20.js`: hub cards now hydrate from the existing `window.REBEL_REALMS` registry used by detail routing; names, descriptions, routes, accessible labels and per-realm game counts derive from that shared catalogue.
- Hub headline count is clarified as 24 total experiences: 20 core catalogue games plus Neon Drift and three Realm Ops experiences. Existing per-realm game route strings and localStorage score keys are unchanged.
- Loaded V20 assets on both `realms.html` and `realm.html`; all prior scripts remain in place.
- Validation pending: source syntax, link/route checks, CI and real-device visual/gameplay QA. No production deployment until checks pass.


## V21 UI refinement — 2026-12-09
- New shared stylesheet: `rebel-ui-v21.css`.
- Shared loader: `app.js` injects the stylesheet after parsing/theme assets on pages using the shared app shell.
- Scope: navigation, hero, homepage quick links, cards, section rhythm, buttons, forms, responsive/mobile behavior and focus states.
- No feature/data/backend changes. Pending CI and visual QA.


## REBEL MUSIC UNIVERSE V22 — multi-source in-page playback (development)

- Branch: `feature/rebel-music-universe-v22`; based on current main after V21.
- Adds a paste-a-link player to `music.html` with official embeds for YouTube videos, Spotify tracks/albums/playlists/artists/shows/episodes, SoundCloud tracks/playlists and Apple Music links.
- New resolver: `rebel-music-any.js`; styling appended to `music-hub.css`. Existing artist discovery, curated songs, favourites, recent history, queue, YouTube Music mini browser and all existing sections are preserved.
- Existing quick search can search arbitrary song/artist names in the YouTube Music mini browser. Provider playback/sign-in/ads/region restrictions remain controlled by each provider; unsupported or short links receive clear guidance rather than being scraped or proxied.
- Only HTTPS URLs are accepted. No copyrighted audio is downloaded, rehosted, DRM-bypassed or streamed from unauthorized mirrors. This does not create a universal unrestricted catalogue or guarantee every provider allows iframe playback.
- CI, live deployment and physical Android/browser playback checks are pending. Do not call production updated until PR merge and Pages deployment pass.



## V23 — Universal Music Search (development)
- New `rebel-music-search-v23.js` powers YouTube song search, result cards, embedded playback and previous/next queue controls.
- `music.html` adds the V23 search section; `music-hub.css` adds responsive result/player styling.
- `cloudflare-worker/rebel-admin.js` adds public GET `/api/music/search`, reading `YOUTUBE_API_KEY` only from Worker Secret storage.
- Required deployment config: Worker Secret `YOUTUBE_API_KEY`; existing `SITE_ORIGIN` must exactly match the live Pages origin `https://rebelbihta.github.io`. Deploy the updated Worker and Pages site before testing.
- V22 and existing Music Hub features are retained. Search uses YouTube Data API v3 and official YouTube IFrame playback; API quota and embed restrictions apply.


## REBEL AI V1 — development branch

- Feature branch: feature/rebel-ai-v1; safety branch: backup/pre-rebel-ai-2026-12-09; PR #198 targets main.
- Website: ai.html, rebel-ai.css, rebel-ai.js; homepage navigation and PWA shortcut are connected.
- Worker: /api/ai/status, /api/ai/chat, private /api/admin/ai/status and /api/admin/ai/toggle; Workers AI primary/fallback, optional Claude secondary, catalogue grounding, hashed-IP KV limits.
- Admin: private diagnostics and emergency pause/resume switch use the existing GitHub OAuth session.
- Android: More-menu entry plus host-guarded Hindi speech recognition and TextToSpeech; female-labelled Hindi voices are preferred when installed.
- Worker config: cloudflare-worker/wrangler.toml declares AI binding; deploy workflow includes REBEL AI chat smoke test.
- Release gate: Site Quality passed; Android build passed on the same Android source revision. Final latest-head CI and post-merge Worker deployment smoke test still need completion. Physical Android voice QA remains pending.


## Android REBEL AI release 3.8.4 candidate

- VersionName 3.8.4 / versionCode 27; app-update.json points to app-v3.8.4.
- Android More menu opens ai.html; native voice bridge is host- and ai.html-path-restricted.
- Existing permanent signing key retained; release CI and certificate verification required before publication.
