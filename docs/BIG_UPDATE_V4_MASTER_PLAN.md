# THE REBEL OFFICIAL — BIG UPDATE V4 MASTER PLAN

**Release codename:** THE ULTIMATE REBEL EXPERIENCE  
**Target:** Website + Android app + shared services  
**Status:** IN DEVELOPMENT — this document is the single source of truth for V4 scope.  
**Budget rule:** Prefer free/self-hosted/static options. No paid service or subscription without explicit approval.

## Release principles

1. Preserve the current production website, Android package ID, working pages, media flows, theme preferences and repository history.
2. Build on existing code; do not replace working systems merely to make the architecture look newer.
3. A feature is not complete because its UI exists. Completion requires implementation, automated checks where possible, manual/device testing where needed, and documentation.
4. Clearly distinguish **planned**, **implemented**, **CI-passed**, **device-tested**, and **deployed**.
5. Do not bundle copyrighted songs, films, artwork or protected streams without rights. Provider links/embeds must respect provider rules and DRM.
6. Do not commit API keys, signing keys, passwords, access tokens or private user data.
7. Preserve free-tier constraints and disclose any feature that needs an external service, account, quota or paid plan.

## V4 product areas

### A. Website 4.0 — premium creator and entertainment universe

- Rework the home experience into a cohesive cinematic landing page with featured content, quick navigation, recent additions and clear calls to action.
- Establish consistent shared navigation, footer, spacing, typography, accessible controls and responsive behavior across all visitor-facing pages.
- Keep seven theme identities: REBEL RED, ROYAL GOLD, CYBER NEON, MIDNIGHT, PURE LIGHT, EMERALD and LIQUID GLASS.
- Theme selection must affect the complete shared UI, be keyboard accessible, persist locally, and behave consistently across supported pages.
- Add a unified search/discovery experience for pages, music entries, games and creator content.
- Improve SEO metadata, canonical URLs, structured data, sitemap, robots rules, social previews and internal linking.
- Optimize image loading, fonts, scripts, caching and mobile layout; respect reduced-motion preferences.
- Keep PWA manifest, service worker cache lists, offline fallback and app deep links synchronized with page changes.

**Acceptance:** required pages load without broken local assets; all seven themes render legibly; core navigation works on mobile and desktop; SEO files agree with canonical URLs; automated site validation passes.

### B. REBEL MUSIC 2.0

- Artist discovery and genre/category filters.
- Search for artist, song and album.
- Song/album/artist detail cards with accurate metadata and artwork rights.
- Queue, mini-player, expanded player, play/pause/next/previous, shuffle, repeat, seek and volume.
- Favourites and recently played where storage is available.
- Lyrics only where licensed or otherwise permitted.
- Keep playback on the REBEL website only for user-owned, licensed, public-domain or directly playable media. Official provider links/embeds remain the route for third-party catalogue tracks.
- Handle unavailable, blocked, unsupported and offline media with useful status messages.

**Acceptance:** real authorized sample audio plays inside the site; transport controls work; queue state is coherent; provider-only tracks are clearly labelled and open official destinations; no protected stream is scraped or bypassed.

### C. REBEL ARCADE 2.0

- Premium Arcade landing page, featured game, PC/Android categories and game library.
- Search, filters and tags for Racing, Action, Adventure, Horror, Survival, Shooting and Sports.
- Game detail pages with real screenshots/previews, compatibility notes and genuine Play Now destinations.
- Recently played and favourites where feasible.
- REALMS shortcut and consistent visual design.
- No fake Play buttons, fabricated player counts or misleading multiplayer claims.

**Acceptance:** every listed game has a working, verified launch/download destination or is clearly marked unavailable; filters/search work; mobile touch controls and layout are tested.

### D. Creator Studio 2.0

- Compose and manage quotes, attitude Shayari, images, artwork, music metadata and video references.
- Draft/published states, edit, duplicate, delete, preview, tags, categories and language.
- Import/export with schema validation and downloadable backups.
- Image type/size validation and safe URL handling.
- Add a secure publishing backend only after choosing and verifying a free-tier service and its access model.
- Until backend authentication and write rules are tested, local storage/export is explicitly described as device-local; never expose a public write token or GitHub credential in browser code.
- Android-friendly layout and file selection.

**Acceptance:** local draft data survives reload; import/export round-trips; invalid data is rejected; published content reaches the public feed only through an authenticated, tested publishing route.

### E. Android App 4.0

- Retain application ID `com.therebelofficial.app` and existing native navigation.
- Improve Home, Explore, Music, Arcade, More and Settings consistency.
- Keep all seven themes; theme changes must apply to native chrome and website WebView.
- Improve search, favourites, recent activity, downloads and graceful offline/network states.
- Improve update discovery, release notes, APK download progress and install handoff.
- Maintain Android's user-confirmed install flow; no silent installation claims.
- Establish a permanent production signing key before publishing any in-place update. If the manifest says `installMode: in-place`, the APK must use the same package ID and signing certificate as the installed production app.
- Fresh-install builds must explicitly declare `installMode: fresh-install` and warn users to back up data and uninstall only when required.

**Acceptance:** CI builds the APK; manifest version and APK version match; update mode controls the correct instructions; Android package installer handoff works on a physical device; signing compatibility is verified before in-place release.

### F. REBEL Connect — shared platform

- Define a versioned content schema and documented read API.
- Keep website and app release metadata in one authoritative manifest.
- Shared content feed for quotes, music metadata and featured games.
- Optional user accounts/cloud sync only if a free, secure backend is available and tested.
- Admin-only publishing endpoints with authentication, authorization, rate limits and input validation.
- Offline-friendly read behavior and cache invalidation.
- No secrets in static website JavaScript or public repository files.

**Acceptance:** website and app consume the same validated public content contract; unauthorized writes fail; public reads work without exposing admin credentials; offline failures are handled gracefully.

### G. Reliability, security and operations

- Automated checks for JavaScript syntax, JSON, HTML references, sitemap consistency and required pages.
- Android CI build and artifact retention.
- Accessibility checks for labels, keyboard navigation, focus states and contrast.
- Performance checks for mobile loading, image sizes and unnecessary network requests.
- Dependency and secret review.
- Versioned source snapshots, release checksums, rollback instructions and backup manifest.
- Physical-device smoke tests for Android install, update, audio/video, downloads, fullscreen and offline behavior.

## Delivery order (single V4 release train)

This is an implementation sequence, not separate user-facing mini releases:

1. **Protect and audit:** preserve main, establish V4 branch, inspect source and workflows, record current baseline.
2. **Stabilize foundations:** updater correctness, theme coverage, navigation/accessibility, validation and release safety.
3. **Website experience:** home, global UI consistency, search/discovery and responsive polish.
4. **Music and Arcade:** complete working user journeys using authorized media and real game destinations.
5. **Creator Studio and Connect:** schema, secure backend decision, publishing flow, backup/import/export.
6. **Android integration:** native UI polish, shared content, update flow and permanent signing readiness.
7. **Verification:** automated CI, Android build, browser/mobile checks, physical-device checks, backup and release notes.
8. **Release:** merge only tested work; deploy website and publish APK only when signing and version checks pass.

## Current baseline and implementation notes

- Main production baseline: website is a static multi-page site; Android source is under `android-app/`.
- Website already contains a seven-theme Theme Studio and the repository's current Pages snapshot has 69 HTML pages. The main visitor-facing pages include theme CSS/JS; documentation/setup pages may intentionally omit it.
- Creator Studio currently uses device-local browser storage with JSON import/export and a published-feed reader. This is not yet authenticated cross-device publishing.
- REBEL Music currently includes artist discovery/provider links and a local media player foundation; third-party catalogue tracks must not be represented as directly hosted by REBEL without rights.
- Android update manifest is `app-update.json`. The currently published APK is recorded as fresh-install only due to signing-key rotation.
- A development branch `release/big-update-v4` is used for V4 work. Production `main` remains unchanged until reviewed and merged.

## Initial V4 implementation status (2026-12-06)

- [x] Create isolated `release/big-update-v4` branch and keep `main` unchanged.
- [x] Add this master plan and update the AI handoff, README, Android guide and changelog.
- [x] Implement install-mode-aware Android updater handling; current manifest remains `fresh-install`.
- [x] Add shared Theme Studio keyboard-focus and reduced-motion accessibility CSS.
- [x] Add unified REBEL search for pages, music discovery, games and published creator feed; link it from homepage and Android app; update sitemap and PWA cache.
- [x] Add validated Cloudflare Worker content-publish endpoint with timestamped backup.
- [x] Harden Android CI release gate: temporary-key APKs are artifacts only and cannot overwrite public `app-latest`.
- [x] Add Creator Studio secure-publish UI; Worker URL preference only is saved, admin password is request-only.
- [ ] Deploy/configure Cloudflare Worker and test authenticated publishing end to end.
- [x] Latest Android CI build passed (run `47627536630`); branch APK artifact `15978067630` ZIP integrity checked (temporary-key artifact only).
- [x] Latest website quality workflow passed (run `47627536631`).
- [x] Site-quality workflow passed for PR head `968a9076cdacb0cbf1d44f4f2fbbde9fc5fc5155` (run `47627336575`); validates JavaScript syntax, JSON and local page references across the latest Search, Music, Arcade and PWA updates.
- [ ] Physical Android device install/update test.
- [ ] Full website theme and responsive regression pass.
- [ ] Continue with Creator Studio backend, Music and Arcade integration.

## V4 change log policy

Every implementation commit must update `docs/CHANGELOG.md` and the relevant guide. Record test evidence, workflow run, source commit, APK checksum and deployment status. Never label a feature deployed until the live URL/release asset is checked.

## Open release gates

- [ ] Confirm a permanent production Android keystore exists and matches the installed production certificate; configure secrets securely.
- [ ] Run Android CI and install/update on a physical Android device.
- [ ] Choose/verify a free backend for authenticated Creator Studio publishing; otherwise retain clearly labelled local-only mode.
- [ ] Test music playback with user-owned/licensed sample audio and verify provider links.
- [ ] Verify every Arcade launch destination.
- [ ] Run site quality workflow and check all visitor-facing pages/themes on mobile.
- [ ] Verify website deployment and APK release metadata after merge.
- [ ] Create and checksum the final V4 source snapshot and release backup.
