## Current repository release — verified 2026-12-09

- Current Gradle source: versionName **3.7.1**, versionCode **22**, application ID `com.therebelofficial.app`.
- Current root update manifest: `app-update.json` also declares versionName **3.7.1**, versionCode **22**, install mode `in-place`, and `forceUpdate: true`.
- Published release URL: https://github.com/RebelBihta/-rebel-official/releases/tag/app-v3.7.1
- APK URL: https://github.com/RebelBihta/-rebel-official/releases/download/app-v3.7.1/REBEL-OFFICIAL.apk
- The release notes say this is the permanent production signing identity and support in-place updates from v3.6.2 onward. Users moving from v3.6.1 must follow the release's fresh-install transition instructions.
- **Important:** The older v3.6.2 transition details below are historical context, not the current update target. Confirm the installed version/signing certificate and the force-update policy before changing or installing an APK.
- Physical phone/TV testing and live update verification are not proven by repository source inspection alone.

# Android App Guide — THE REBEL OFFICIAL

Last repository inspection: 2026-12-07.

## Current verified state — v3.6.2 permanent-signing transition

- Planned source version: `3.6.2` / versionCode `20`; package: `com.therebelofficial.app`.
- v3.6.1 remains the existing published release and uses a different one-release certificate.
- v3.6.2 is configured to use the existing permanent production keystore in GitHub Actions. No new keystore is generated.
- The v3.6.2 transition must remain `fresh-install`: users moving from v3.6.1 must back up local data, uninstall the older app and install v3.6.2.
- CI verifies that the APK signer SHA-256 certificate digest matches the certificate for the configured keystore alias before retaining the artifact or publishing.
- Once v3.6.2 is installed, later releases built with this same permanent certificate can be delivered as `in-place` updates. Do not rotate or replace the permanent keystore or its GitHub secrets.
- Android still requires user confirmation for installation. Physical-device testing remains required.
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
- Transition target: versionCode 20 / versionName 3.6.2.
- Manifest APK URL: https://github.com/RebelBihta/-rebel-official/releases/download/app-v3.6.2/REBEL-OFFICIAL.apk
- GitHub Release: https://github.com/RebelBihta/-rebel-official/releases/tag/app-v3.6.2
- v3.6.2 uses the permanent production key but remains fresh-install from v3.6.1 because the old release certificate differs.
- App README describes checking the manifest on open/resume (no more than once every six hours), showing an in-app popup and downloading through Android Download Manager.
- The update manifest supports `installMode`: `fresh-install` (safe default; requires uninstall only when signing differs) or `in-place` (opens Android's package installer and requests per-source install permission when needed). Never publish `in-place` unless the APK uses the same package ID and permanent signing certificate as the installed release.
- Android requires user confirmation to install; do not promise silent installation.

### Signing continuity is critical

The CI workflow uses the existing permanent keystore only when all four GitHub Actions secrets are configured: `REBEL_KEYSTORE_BASE64`, `REBEL_KEYSTORE_PASSWORD`, `REBEL_KEY_ALIAS`, and `REBEL_KEY_PASSWORD`. If any are missing, CI builds a debug-only test APK; it does not generate a temporary production key or publish a release. The v3.6.1 public APK was signed with a one-release key. v3.6.2 is the one-time transition to the permanent certificate; later releases must reuse this exact keystore and alias.

Never commit a keystore or signing password to Git. Preserve the permanent keystore securely outside the public repository. Do not change package ID or signing identity casually.

## v3.6.2 permanent-signing transition — in preparation

- Bumps versionCode to 20 / versionName to 3.6.2.
- Uses only the existing permanent production keystore; CI checks the built APK certificate against the configured keystore alias.
- Keeps the manifest in `fresh-install` mode for the v3.6.1 to v3.6.2 signing transition.
- Website download page resolves the latest immutable GitHub Release; the release notes clearly explain the one-time uninstall/reinstall requirement.
- Future updates from an installed v3.6.2 can use `in-place` when signed with the same permanent certificate.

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
