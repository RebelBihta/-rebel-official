## REBEL KART RACING — integration scaffold (development)

- Gaming Zone / Arcade route: kart-racing.html; responsive REBEL landing page: kart-racing.css.
- Linked from gaming.html and added as a Racing entry in arcade.html.
- The current Launch button opens an experimental third-party SuperTuxKart 1.5 WebAssembly browser build at Source Quest; this is not self-hosted or operated by REBEL.
- The Android app now has a native KART RACING Live Modules shortcut that opens the same HTTPS route in its trusted WebView. Android candidate is 3.8.8 / versionCode 31; public release is pending CI, signing and device verification.
- First browser load is about 350 MB according to the host. Requires compatible WebGL 2 / WebAssembly threads and hardware acceleration.
- Attribution, asset licensing, limitations and remaining first-party build tasks: docs/REBEL_KART_RACING_PLAN.md.
- No custom engine build, APK rebuild, device QA or production deployment is claimed.

# THE REBEL OFFICIAL

**Project:** The Rebel Official — Gaming Creator, Music and Visuals  
**Repository:** https://github.com/RebelBihta/-rebel-official  
**Production branch:** `main`  
**Website:** https://rebelbihta.github.io/-rebel-official/

This repository is the canonical source of truth for the website and its companion Android app. It is also the long-term, AI-readable project knowledge base. A new AI assistant or developer should be able to understand the project from these files without relying on private chat history.

## REBEL CONNECT — PeerJS (development)

- Website page: `connect.html`; responsive interface: `connect.css`; PeerJS client: `connect.js`.
- Scope: website + Android phone app only; Android TV excluded.
- PeerJS 1.5.4 cloud signalling + WebRTC data/media connections; no Firebase, Supabase, OTP, custom application backend or message database.
- Phone number is the public PeerJS identity (prefixed `wapp-` for PeerJS ID compatibility). No phone ownership verification; number exposure and impersonation risks are documented in `REBEL_CONNECT_PRIVACY.html`.
- Contacts may persist locally; message bodies stay in memory only. No chat archive or offline delivery.
- Android MainActivity has restricted HTTPS-origin WebView camera/microphone permission handling; released in Android v3.6.1 / code 19. The Android WebView permission and two-device behavior still require physical-device validation.
- Architecture, test steps and release gates: `docs/REBEL_CONNECT_PLAN.md` and `docs/REBEL_CONNECT_SETUP.md`.

## Start here — required reading

1. [AI Handoff](docs/AI_HANDOFF.md) — project mission, history, rules and current status.
2. [Project Inventory](docs/PROJECT_INVENTORY.md) — source tree, Android configuration and existing ZIP archives.
3. [Architecture](docs/ARCHITECTURE.md) — how the website, Android app and backend areas fit together.
4. [Website Guide](docs/WEBSITE_GUIDE.md) — pages, content, themes and testing.
5. [Android App Guide](docs/ANDROID_APP_GUIDE.md) — package, version, build, themes and update flow.
6. [Build and Release](docs/BUILD_AND_RELEASE.md) — CI, signing, APK publishing and backup process.
7. [Deployment](docs/DEPLOYMENT.md) and [Testing](docs/TESTING.md).
8. [Backup Manifest](docs/BACKUP_MANIFEST_2026-12-06.md) — verified ZIP checksums and snapshot evidence.
9. [Changelog](docs/CHANGELOG.md) and [Backup Policy](backups/README.md).
10. [REBEL Movie Hub V4 Unified Plan](docs/REBEL_MOVIE_HUB_V4_UNIFIED_PLAN.md) — Android, Android TV, website, cinematic discovery, themes, browser and release gates.

## REBEL Cinema — Goldmines Edition

- Dedicated page: `goldmines.html` with responsive styling in `goldmines.css` and catalogue/player logic in `goldmines.js`.
- The initial verified catalogue includes Mersal, Sarrainodu, Magadheera and Yevadu from the official Goldmines Telefilms YouTube channel.
- Playback uses YouTube's official privacy-enhanced embed. Embedding restrictions, ads, login gates, DRM and availability are not bypassed.
- See `REBEL-CINEMA-GOLDMINES.md` for catalogue maintenance and QA.

## Repository rules

- Never overwrite or delete an older release backup. Use versioned, dated names.
- Keep complete editable website and Android source in Git.
- Store larger ZIP/APK artifacts in GitHub Releases with checksums and source commit references.
- Never commit API keys, signing keys, passwords, tokens, private certificates or private user data.
- Label features accurately as planned, implemented, tested and deployed. These statuses are different.
- Every accepted change must update the relevant docs and changelog.
- Prefer free solutions; get explicit approval before introducing paid services.

## REBEL v3.6.1 — CONNECT and update-system release (historical)

- Android versionCode 19 / versionName 3.6.1 remains an immutable historical release. It used a one-release signing key and cannot be updated in-place by the new permanent-key APK.

- Android versionCode 19 / versionName 3.6.1, published: https://github.com/RebelBihta/-rebel-official/releases/download/app-v3.6.1/REBEL-OFFICIAL.apk. Release notes specify fresh-install mode because this APK used a one-release signing key.
- Adds REBEL CONNECT website + Android mobile integration and saved-contact inbound controls; includes the shared remote-curated featured catalogue from v3.6.0.
- The next version, v3.6.2 / code 20, is the one-time fresh-install transition to the configured permanent production key. Users must back up local data, uninstall v3.6.1 and install v3.6.2.
- CI now verifies the APK signing certificate digest against the configured permanent keystore alias. Keep the exact keystore and signing secrets unchanged for every future release; later updates from v3.6.2 can use Android in-place installation.

## Current verified repository snapshot

- Static multi-page website source and supporting CSS/JS are present at repository root.
- Android project exists under `android-app/`.
- Android package: `com.therebelofficial.app`; transition source Gradle version: `3.6.2` / versionCode `20`.
- Three historical ZIPs are tracked at repository root, inspected and SHA-256 checksummed.
- Android update manifest: `app-update.json`.
- GitHub Actions includes website validation and Android build workflows.
- A fresh 2026-12-06 deployment/source snapshot was created and verified locally; see the backup manifest for scope and checksum. The ZIP itself is not yet stored as a GitHub Release asset.
- Android CI validates the existing permanent signing key, uploads build artifacts before the immutable-tag guard, and safely skips release publication if a version tag already exists. See `docs/BUILD_AND_RELEASE.md`.

See [Project Inventory](docs/PROJECT_INVENTORY.md) for exact filenames and outstanding verification tasks.

## Android v3.6.2 permanent-signing transition — preparation

- Bumps Android versionCode to 20 / versionName 3.6.2.
- Uses the existing permanent production keystore; no keystore is generated or replaced.
- CI verifies the signed APK certificate against the configured permanent keystore alias.
- Keeps updater mode at `fresh-install` for the v3.6.1 to v3.6.2 transition. Future releases from the v3.6.2 installation can use `in-place` if the exact same permanent certificate is preserved.
- Website `download.html` automatically resolves the latest immutable GitHub Release and displays fresh-install instructions based on the release notes.

## Latest batch integration — 2026-12-07

- Android crash-resilience PR #145 merged at `26d6daf305e7925d71a37e92a32c0dea89ce0479`; PR Android build and website validation passed. Physical device crash diagnosis is still pending.
- REBEL Movie Hub v4.0 website batch is merged to `main` at `75dc1887f91dd1d4e7b5c8d672dea71cce596611`; its plan is `docs/REBEL_MOVIE_HUB_V4_UNIFIED_PLAN.md`.
- Site-quality validation run `47794552242` and GitHub Pages build/deploy run `47794551023` passed. Trailer Studio v2, curated posters, filters/search, internal browser routing, and Movie Box/Zoryva PWA cache integration are deployed. Physical-device and browser playback checks remain pending.

## Android v3.5.2 theme palette correction — historical release

- The mobile native toolbar and bottom navigation selected states were made palette-driven across all seven themes.
- Published historically as versionCode 16 / versionName 3.5.2. See the Android release history; this is not the current release.

## Android v3.5.3 shared poster loader — historical release

- Replaced per-poster download threads on Android phone/TV with a shared HTTPS-only loader, bounded concurrency, LRU cache and sampled thumbnail decoding.
- Published historically as versionCode 17 / versionName 3.5.3; v3.6.1 is the previous immutable release; v3.6.2 is the permanent-signing transition target.

## Latest batch integration — 2026-12-06

- REBEL Cinema Goldmines catalogue is merged into `main` (17 curated entries; official YouTube embeds remain subject to owner/embed/region restrictions).
- REBEL MOVIES native player UX adds persistent speed (0.5×–2×), volume, keyboard controls and clearer buffering/error feedback in `rebel-player-ux-v2.js`.
- Installed PWA update prompt and network-only update metadata handling are already present in the current main-branch `pwa.js` / `sw.js`; do not duplicate them.
- Native Android app update checker/download/install guidance already exists in `android-app/.../MainActivity.kt`; current manifest uses fresh-install mode because the release signing key is not stable for in-place updates.
- PWA manifest includes a Music Zone home-screen shortcut; the service-worker shell caches the movie player UX script.
- Android update delivery is gated by a stable, permanent signing key. Do not publish a rotating-key APK as an in-place update.
