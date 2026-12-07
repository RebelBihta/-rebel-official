# Android App Guide — THE REBEL OFFICIAL

Last repository inspection: 2026-12-07.

## Verified project configuration

- Gradle project: `android-app/`
- Application ID and namespace: `com.therebelofficial.app`
- Source candidate in `android-app/app/build.gradle`: `3.7.0` (versionCode 20; not published until PR merge and successful main-branch release)
- Minimum SDK: 26 (Android 8.0)
- Target SDK: 34
- Compile SDK: 35
- Android Gradle Plugin: 8.7.3
- Kotlin Android plugin: 2.0.21
- CI Gradle: 8.9
- CI JDK: Java 17
- Main sources: `app/src/main/java/com/therebelofficial/app/MainActivity.kt` and `RebelHomeView.kt`

## App design and behavior documented in the app README

The app provides a native dashboard and bottom navigation, theme selection, favourites, recent activity, Continue Watching, search shortcuts, settings and a WebView for the official site. HTML5 audio/video, fullscreen media, file picker, downloads, cached-page loading and media resume are described in `android-app/README.md`. Validate these behaviors on a physical device after relevant changes.

Seven native theme labels listed by the app README:
1. REBEL RED
2. ROYAL GOLD
3. CYBER NEON
4. MIDNIGHT
5. PURE LIGHT
6. EMERALD
7. LIQUID GLASS

## Update flow and current published release

- Website manifest: root `app-update.json`
- Current published release: versionCode 19 / versionName 3.6.1.
- Manifest APK URL: https://github.com/RebelBihta/-rebel-official/releases/download/app-v3.6.1/REBEL-OFFICIAL.apk
- GitHub Release: https://github.com/RebelBihta/-rebel-official/releases/tag/app-v3.6.1
- v3.6.0 APK size: 751,325 bytes; digest `sha256:f7f7507fb6a33b82c0e3b48a75482283da958569b7d4f6b974e2c432561a736a`.
- Release notes explicitly state fresh-install only: uninstall the previous app first because the signing key is rotated.
- App README describes checking the manifest on open/resume (no more than once every six hours), showing an in-app popup and downloading through Android Download Manager.
- The update manifest supports `installMode`: `fresh-install` (safe default; requires uninstall only when signing differs) or `in-place` (opens Android's package installer and requests per-source install permission when needed). Never publish `in-place` unless the APK uses the same package ID and permanent signing certificate as the installed release.
- Android requires user confirmation to install; do not promise silent installation.

### Signing continuity is critical

The CI workflow requires all four GitHub Actions secrets: `REBEL_KEYSTORE_BASE64`, `REBEL_KEYSTORE_PASSWORD`, `REBEL_KEY_ALIAS`, and `REBEL_KEY_PASSWORD`, plus the repository variable `REBEL_CERT_SHA256`. The release workflow verifies the APK certificate against that fingerprint before publishing. Main-branch release builds fail closed if signing configuration is missing or mismatched. Pull requests without signing secrets build a debug-only artifact; CI never generates a temporary release key. A certificate mismatch prevents normal in-place updates.

Never commit a keystore or signing password to Git. Preserve the permanent keystore securely outside the public repository. Do not change package ID or signing identity casually.

## Latest crash-resilience patch — 2026-12-07

- PR #145 merged to main; launcher alias updates are best-effort and isolated for phone/TV. Package-manager/OEM failures are logged rather than allowed to interrupt Activity startup.
- Main-branch Android CI published v3.5.1. The release uses a one-release key; permanent signing remains unavailable.
- This is defensive hardening, not proof of the reported device crash root cause. Capture Logcat if the app still crashes; physical phone and TV tests remain required. Movie Hub website PR #146 is now merged and deployed; it did not modify Android source.

## v3.5.2 native theme palette correction — published

- Fixes the hard-coded red selected state in the mobile bottom navigation. The toolbar brand mark/text, toolbar buttons and selected navigation surface now derive from the selected `RebelThemePalette`.
- The launcher, status/navigation bars, progress indicator, favourites control, home palette and WebView theme integration remain connected to the same theme preference.
- Published as `app-v3.5.2`; versionCode 16. APK digest: `sha256:253a16518c17b088350bde505221b4175608314f204115bf892e4c3ede26e45e`. Fresh-install only while permanent signing is unavailable.

## v3.5.3 shared poster loader — published

- Adds `RebelPosterLoader.kt`, shared by mobile and TV dashboards. It restricts remote artwork to HTTPS, uses a bounded three-thread executor, 10% memory LRU cache, sampled RGB_565 decoding, response/content-type/size checks, timeouts and safe themed placeholders on failure.
- Replaces one-thread-per-poster downloads in `RebelHomeView` and `TvMainActivity`; versionCode 17 / versionName 3.5.3.
- Main Android workflow 47797452948, site-quality workflow 47797452734 and Pages deployment 47797449970 passed for merge commit `8e9e8101e84f5a9f5accf10f11a6e8448dd9b13a`. Release `app-v3.5.3` is published; APK SHA-256: `147cb63470dd377b595598109d200ef4be69e79b78f977e5bbf711f7f54fea2d`. Physical device validation remains pending.

## v3.6.0 remote featured catalogue — published

- Adds `content/featured-posters.json` as a remote-managed shared poster/trailer metadata feed for mobile, Android TV and Trailer Studio.
- Native apps show fallback cards immediately, then load a validated HTTPS catalogue and cache the last valid JSON for offline use. Trailer Studio fetches the same JSON; the PWA uses network-first with cached fallback.
- Remote updates change curated poster metadata without another APK. This is not a live TMDB API and trailer actions remain official YouTube search routing.
- PR #153 merged at `48be7e33e435b56fbad3d62f815f0d7593335697`. PR Android run 47799547736 and site-quality run 47799547683 passed; main Android run 47799753219, site-quality run 47799753197 and Pages deployment run 47799752703 passed. Release `app-v3.6.0` is published. Physical phone/TV validation remains pending.

## v3.7.0 release candidate — signing and update safety

- Source version: versionCode 20 / versionName 3.7.0. This is a candidate only; it is not the public release until the PR is reviewed, merged and the main-branch workflow succeeds.
- Removes automatic one-run keystore generation and fresh-install release publication from Android CI.
- Requires permanent signing secrets and checks the resulting APK certificate SHA-256 against `REBEL_CERT_SHA256` before a release can be published.
- Keeps the native WebView marker `REBELAndroidApp/` and appends `RebelApp/3.7.0` for version-aware site behavior.
- The public `app-update.json` intentionally remains on the last published v3.6.1 release until the v3.7.0 APK asset is published and verified. Do not point users at a release candidate or a missing asset.
- This repository-side check does not prove that an already installed APK has the same certificate. Compare the installed production APK certificate before changing the manifest to `installMode: in-place`.

## Build

From the repository root:
```sh
cd android-app
gradle --no-daemon assembleDebug
```
CI is the known reproducible build environment: GitHub Actions, Temurin Java 17, Android platform 35/build tools 35.0.0 and Gradle 8.9. See `.github/workflows/android-app.yml`.

Expected debug output:
`android-app/app/build/outputs/apk/debug/app-debug.apk`

## Release procedure

1. Confirm source changes and versionCode/versionName.
2. Confirm permanent signing secrets are configured and refer to the same production keystore, or explicitly label the release as fresh-install only.
3. Build and inspect the APK.
4. Test install/update on a real Android device.
5. Publish the APK under a new immutable, versioned GitHub Release tag (for example, `app-v3.5.2`); never overwrite an older release asset.
6. Update root `app-update.json` to exactly match the published APK version and URL.
7. Record checksum, release URL, commit SHA, test results and rollback notes in release documentation.
8. Never claim an update is live until manifest and release asset have been checked.

## Known caution

The current published APK is a fresh-install release, not a verified seamless in-place update. Before a future release, configure and verify permanent signing continuity against the currently installed production APK. Never assume a new APK can update an older install unless Android accepts the matching signing certificate.
