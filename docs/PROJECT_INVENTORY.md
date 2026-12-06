# Project Inventory

Repository: https://github.com/RebelBihta/-rebel-official
Branch inspected: `main`
Inspection date: 2026-12-06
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

`2048.html`, `aaa/apocalypse.html`, `aaa/battle-royale.html`, `aaa/index.html`, `aaa/legends.html`, `aaa/motorsport.html`, `aaa/strike.html`, `aaa/universe.html`, `about.html`, `admin.html`, `anime.html`, `arcade.html`, `bike.html`, `community.html`, `contact.html`, `creator-studio.html`, `download.html`, `flappy.html`, `game-details.html`, `gaming.html`, `index.html`, `live.html`, `memory.html`, `movies.html`, `music.html`, `neon-drift.html`, `offline.html`, `photography.html`, `police-escape.html`, `profile.html`, `quotes.html`, `reaction.html`, `realm-game.html`, `realm-ops.html`, `realm.html`, `realms.html`, `rebel-browser.html`, `rebel-city-3d.html`, `rebel-player.html`, `rebel-stream.html`, `reels.html`, `snake.html`, `social.html`, `source-studio.html`, `street-racer.html`, `tic-tac-toe.html`, `traffic-dodge.html`, `trailers.html`, `travel.html`.

## Historical ZIP archives found at repository root

| Filename | GitHub-reported size (bytes) | Git blob SHA |
|---|---:|---|
| `the_rebel_official_vip5.zip` | 335,920 | `000d4f4a299acb3045e0c341abcd92a632c963f5` |
| `the_rebel_official_vv6.zip` | 131,125 | `87f8c9094e67002ea66f2ebecaf788bc4bed5961` |
| `the_rebel_official_vvs.zip` | 541,399 | `9ac9a42bdf130608d4b82afb1661fde083c50ad9` |

These are Git blob identifiers, **not SHA-256 checksums**. Archive contents, buildability and relationship to V5.3/V10 must be inspected before assigning release labels. Preserve all three files unchanged.

## Android configuration found

- Application ID / namespace: `com.therebelofficial.app`
- Version: `3.1.0`, versionCode `7`
- minSdk 26, targetSdk 34, compileSdk 35
- AGP 8.7.3, Kotlin plugin 2.0.21
- CI uses JDK 17 and Gradle 8.9
- Source files include `MainActivity.kt` and `RebelHomeView.kt`.

## Current Android GitHub Release inspected

- Release tag: `app-latest`
- Release page: https://github.com/RebelBihta/-rebel-official/releases/tag/app-latest
- Release date: 2026-12-06
- Asset referenced by `app-update.json`: `REBEL-OFFICIAL.apk`
- Asset size: 720,805 bytes
- GitHub asset digest: `sha256:5042475f3971bd0f8e2ae996c85fc841e2c59fbcadcbb13fa70cae371d7ced0d`
- Direct asset URL: https://github.com/RebelBihta/-rebel-official/releases/download/app-latest/REBEL-OFFICIAL.apk
- Release body explicitly says this is a fresh-install release and old app must be uninstalled first because the signing key is rotated.
- The same release also contains `app-debug.apk` (925,696 bytes); the website update manifest does not point to that debug asset.
- `app-update.json` currently declares versionCode 7 / versionName 3.1.0 and points to `REBEL-OFFICIAL.apk`.

The digest above is the GitHub Release asset SHA-256 reported by GitHub. The APK has not been installed/tested on a physical device in this audit.

## Follow-up audit

- [ ] Download and inspect each ZIP; record internal file list and SHA-256.
- [ ] Determine which archive is the authoritative website snapshot and whether any Android source/app package is included.
- [ ] Inspect all nested directories and assets to document exact page/module ownership.
- [ ] Inspect latest GitHub Actions runs.
- [ ] Verify GitHub Pages and Cloudflare deployment configuration.
- [ ] Run site validator and Android build.
- [ ] Test website and APK on real devices.
