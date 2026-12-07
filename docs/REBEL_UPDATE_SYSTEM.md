# REBEL Dual Update Notification System

## Status
Implemented in branch `feature/rebel-dual-update-notifier-v1`; pending PR checks, merge and deployment. No new APK build is required for this website-only update-notice feature.

## One source of truth
- Canonical metadata: root `app-update.json` (kept as the existing contract used by native Android).
- Current published release: Android versionCode 19 / versionName 3.6.1.
- APK: `https://github.com/RebelBihta/-rebel-official/releases/download/app-v3.6.1/REBEL-OFFICIAL.apk`.
- Release page: `https://github.com/RebelBihta/-rebel-official/releases/tag/app-v3.6.1`.
- Install mode: `fresh-install`. This release uses a one-release signing key; users must back up important local data, uninstall the older app, then install the new APK. Do not imply an in-place update is possible.

## Website browser prompt
- `rebel-update.js` fetches `app-update.json` with a cache-busting query and `cache: no-store`.
- The shared `app.js` shell loads the script.
- A premium black/red dialog shows the latest Android version and release notes, with **UPDATE NOW** routing to `download.html#android-mobile` and **MAYBE LATER`.
- Dismissal is stored per versionCode in localStorage, so the same release does not repeatedly interrupt a visitor. A later versionCode can show a new notice.
- The browser prompt is not an APK installer; Android still controls downloading and installation.
- The website prompt suppresses itself inside the native REBEL Android WebView (user-agent marker `REBELAndroidApp/`) to avoid stacking a web dialog over the native Android update dialog.

## Native Android prompt
- Existing `MainActivity.checkForAppUpdate()` already fetches `app-update.json`, compares its versionCode with `BuildConfig.VERSION_CODE`, and displays a native update dialog.
- The checker runs on Activity creation and resume, with a six-hour throttle and a no-cache request.
- Download uses Android Download Manager. Fresh-install mode clearly instructs users to back up, uninstall the old app and install the downloaded APK. In-place mode remains available only for future releases signed with the same permanent production key.
- Android requires user approval; no silent installation is attempted.

## PWA / cache
- `sw.js` cache key is `rebel-official-v70-dual-update-notifier`.
- `rebel-update.js?v=1` is precached.
- `app-update.json` requests bypass the service-worker cache and are fetched network-first/no-store so old metadata cannot hide a new release.

## Signing and future release procedure
1. Build the Android APK with the same permanent production signing certificate as the installed release if in-place updates are desired.
2. Publish a new immutable GitHub Release tag and APK asset; never overwrite an existing release.
3. Update `app-update.json` only after the release asset is published and verified. Set versionCode/versionName, exact APK URL, release URL, notes and installMode accurately.
4. Use `installMode: "in-place"` only after verifying the APK is signed with the same production key as installed users. Otherwise use `fresh-install`.
5. Run website validation and Android CI; deploy GitHub Pages and verify the live manifest and download destination.

## Validation limits
Automated source validation checks manifest version/release URL, JS syntax, prompt wiring and PWA cache integration. It cannot verify a real Android installer, device WebView user agent, popup appearance on every browser, or signature compatibility. Physical phone testing remains required.
