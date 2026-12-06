# AI Handoff — THE REBEL OFFICIAL

> **Mandatory:** Read this file, `README.md`, `docs/PROJECT_INVENTORY.md` and the relevant technical guide before making changes. This document is the cross-AI continuity record.

Last repository inspection/update: 2026-12-06.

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

## 3. Current repository facts inspected on 2026-12-06

- Git tree contains 219 entries (recursive tree response was not truncated).
- Website is a static multi-page HTML/CSS/JavaScript project, with 49 HTML pages including the `aaa/` subfolder pages.
- Main website areas: creator/profile, movies/trailers/anime/live/reels, music/player/stream, gaming/arcade/realms/AAA, quotes/photography/bike/travel, community and creator/admin tools.
- Shared site configuration is in `config.js`; do not copy its private settings into documentation, issues or public examples.
- Theme implementation files include `theme-studio.css` and `theme-studio.js`.
- PWA files include `manifest.webmanifest`, `sw.js`, `pwa.js` and `offline.html`.
- Cloudflare-related files: `wrangler.jsonc` and `cloudflare-worker/rebel-admin.js`.
- Supabase-related files: SQL files and `supabase/functions/leaderboard/index.ts`.
- CI workflows: `.github/workflows/site-quality.yml` and `.github/workflows/android-app.yml`.
- Android source is present under `android-app/`.
- Three historical ZIP archives are tracked at repository root. All three were inspected, passed ZIP integrity tests, and have SHA-256 checksums recorded in `docs/BACKUP_MANIFEST_2026-12-06.md`.
- No APK/AAB file is tracked in the recursive Git tree, but the `app-latest` GitHub Release was inspected: it contains `REBEL-OFFICIAL.apk` (720,805 bytes; GitHub SHA-256 `5042475f3971bd0f8e2ae996c85fc841e2c59fbcadcbb13fa70cae371d7ced0d`) and an `app-debug.apk` asset. The website manifest points to `REBEL-OFFICIAL.apk`; the release is explicitly fresh-install only because the signing key is rotated.

See `docs/PROJECT_INVENTORY.md` for file names, sizes, IDs and open audit tasks.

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
- Verify actual website theme names, parity, persistence and page coverage in source.

## 5. Android app — inspected configuration

- Project: `android-app/`
- Package/application ID and namespace: `com.therebelofficial.app`
- Version: `3.1.0`, versionCode `7`
- minSdk 26, targetSdk 34, compileSdk 35
- AGP 8.7.3; Kotlin Android plugin 2.0.21
- CI uses Java 17 and Gradle 8.9
- Kotlin sources include `MainActivity.kt` and `RebelHomeView.kt`.
- App README describes native dashboard/navigation, themes, favourites, recent activity, Continue Watching, WebView, HTML5 media, fullscreen, file chooser, downloads and offline cache. Treat these as documented features; physical-device tests remain separate.

### Update system
- Website manifest: `app-update.json`; currently declares versionCode 7 / versionName 3.1.0.
- APK URL in manifest: GitHub Release asset `app-latest/REBEL-OFFICIAL.apk`.
- App README describes checking manifest on open/resume at most every six hours, showing a popup and downloading through Android Download Manager.
- Android requires user confirmation to install; do not promise silent installation.
- CI supports permanent signing only when secrets `REBEL_KEYSTORE_BASE64`, `REBEL_KEYSTORE_PASSWORD`, `REBEL_KEY_ALIAS`, `REBEL_KEY_PASSWORD` are configured. Without them, CI creates an ephemeral key and the APK is fresh-install only; user must uninstall old app before installing it.
- Do not commit keystore/signing secrets. In-place updates require the same package and signing certificate as the installed app.

## 6. Backup and release facts

Historical ZIPs already present:
- `the_rebel_official_vip5.zip` — 335,920 bytes
- `the_rebel_official_vv6.zip` — 131,125 bytes
- `the_rebel_official_vvs.zip` — 541,399 bytes

Git blob SHAs are recorded in `docs/PROJECT_INVENTORY.md`; they are not SHA-256 checksums. Do not rename, overwrite or delete these archives. Download and inspect them, then calculate real SHA-256 values before assigning exact release identities.

For every new release:
1. Preserve previous source snapshot.
2. Use immutable, unique version/date filenames.
3. Keep complete editable source in Git.
4. Store large binaries in GitHub Releases with checksums and source commit.
5. Record included/excluded files, build/test status and rollback instructions.
6. Never commit secrets, keystores, tokens or private user data.

## 7. Backup audit completed on 2026-12-06

- Downloaded latest GitHub Pages artifact ID `15977202339` (run `47624877596`, source commit `e641b147ba89cd1a0d144e9f4cbf403d129804bd`).
- Extracted 221 artifact files; ran `node scripts/validate-site.mjs`: PASSED (51 JS, 5 JSON, local references in 68 HTML pages).
- All three historical ZIPs passed `unzip -t`; their SHA-256 checksums and contents are documented in `docs/BACKUP_MANIFEST_2026-12-06.md`.
- Created local archive `THE-REBEL-OFFICIAL-source-snapshot-2026-12-06.zip`, 3,582,886 bytes, SHA-256 `df94645024e592691eb526745b9e260942916b9b974987961c31c53f416743ec`. It is a Pages/deployment source snapshot, not a full Git clone: `.git` and `.github/workflows/` are excluded.
- Downloaded Android Actions artifact ID `15976802337` (feature branch `fix/native-apk-update-popup`); APK and archive checksums are in the backup manifest. Do not treat this as the public release APK.
- Binary upload of the new ZIP to a permanent GitHub Release is still pending; the available GitHub integration does not expose release asset upload. GitHub main remains the canonical full source.

## 8. Required change record

Every accepted change must record:
- What and why changed.
- Exact files/folders changed.
- Dependencies/configuration changes.
- Build/run instructions.
- Tests actually executed and results/device/browser.
- Separate implementation, test, merge and deployment statuses.
- Release version/date, commit SHA, artifact URL/checksum and rollback path.

Update relevant guide(s) and `docs/CHANGELOG.md` in the same PR/commit.

## 9. Known historical notes from project context

- PR #71 (Movies) and PR #72 (Arcade/Racing) were previously reported merged; verify current PR status if relying on that.
- Earlier PRs #67, #68 and #13 were reported closed/replaced.
- Prior website version notes exist in `V5_1_FIX_NOTES.txt`, `V5_2_NOTES.txt`, `V5_3_NOTES.txt`, `V5_4_NOTES.txt`, `V5_5_NOTES.txt`.
- Android release notes are in `android-app/RELEASE_NOTES_V3.md`.
- Historical notes are owner/project records, not proof of current test status.

## 10. Outstanding verification

- [x] Download and inspect the three existing ZIPs; calculate SHA-256 and record contents.
- [ ] Identify authoritative latest website source snapshot (owner previously referenced V5.3/V10; verify against archive contents and current tree).
- [ ] Inspect all website assets and nested directories, including images and content.
- [ ] Inspect latest GitHub Actions runs and confirm the release artifact against a physical-device install.
- [ ] Verify GitHub Pages configuration and current live deployment.
- [ ] Verify Cloudflare/Supabase deployments and required environment variable names without exposing secret values.
- [ ] Run `node scripts/validate-site.mjs`.
- [ ] Run Android CI build and record result.
- [ ] Test website and Android APK on real devices.
- [ ] Verify update popup/download/install path and signing continuity.
- [x] Add checksummed release archive manifest and preserve historical ZIPs.
- [ ] Upload the new dated source ZIP to a permanent GitHub Release asset.

## 11. Instructions to every future AI/developer

1. Read this handoff and linked guides first.
2. Inspect current source and Git history before planning.
3. Never assume a feature is complete because it was requested or documented.
4. Never fabricate tests, builds, deployments, APIs, media rights or release artifacts.
5. Preserve existing behavior and historical backups; branch before risky refactors.
6. Prefer free/open solutions and explain costs before adding them.
7. Make reviewable changes; do not force-push or delete history.
8. Keep this handoff, inventory, guides and changelog updated continuously.
