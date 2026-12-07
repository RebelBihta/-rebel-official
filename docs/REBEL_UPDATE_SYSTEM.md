# REBEL Android Update System

## Current behavior
- The website does **not** show an Android APK update popup. The former browser-side release notice has been removed from the shared `app.js` shell.
- The website Download App page remains available and continues to link to the latest immutable GitHub Release APK.
- The Android app's native updater remains active and uses the root `app-update.json` manifest.
- The separate PWA service-worker update prompt remains active for installed website/PWA clients. It updates the website shell, not the Android APK.

## Android update source of truth
- Canonical metadata: root `app-update.json`.
- Current published release: Android versionCode 20 / versionName 3.6.2.
- APK: `https://github.com/RebelBihta/-rebel-official/releases/download/app-v3.6.2/REBEL-OFFICIAL.apk`.
- Release page: `https://github.com/RebelBihta/-rebel-official/releases/tag/app-v3.6.2`.
- Install mode: `fresh-install` for the one-time transition from v3.6.1, which used a different signing certificate. From v3.6.2 onward, future releases must use the same permanent production signing key for in-place updates.

## Native Android prompt
- The Android app fetches `app-update.json`, compares its versionCode with the installed version and shows its native update dialog when a newer version is available.
- The checker runs on Activity creation/resume with a six-hour throttle and a no-cache HTTPS request.
- Download uses Android Download Manager. Fresh-install mode requires backing up local data, uninstalling the older app and installing the downloaded APK. In-place mode is valid only when the APK uses the same permanent signing certificate.
- Android requires user approval; no silent installation is attempted.

## Website download page
- `download.html` links to GitHub's latest release download URL for Android Mobile and Android TV / Google TV.
- The page reads latest release metadata to show the current version and the appropriate fresh-install or in-place guidance.
- The APK update popup is intentionally disabled on the website; website visitors can open the Download App page whenever they want.

## PWA / cache
- Service-worker cache key: `rebel-official-v71-no-web-apk-update-popup`.
- The legacy `rebel-update.js` browser APK notice is no longer loaded or precached.
- `app-update.json` requests bypass the service-worker cache and use `cache: no-store` so the native Android updater receives current metadata.
- The separate PWA service-worker update prompt is retained for installed website/PWA clients.

## Future Android release procedure
1. Build the APK with the same permanent production signing certificate as the installed release if in-place updates are desired.
2. Publish a new immutable GitHub Release tag and APK asset; never overwrite an existing release.
3. Update `app-update.json` only after the release asset is published and verified. Set versionCode/versionName, exact APK URL, release URL, notes and installMode accurately.
4. Use `installMode: "in-place"` only after verifying the APK is signed with the same production key as installed users. Otherwise use `fresh-install`.
5. Run Android CI, website validation and Pages deployment; verify the live manifest and download destination.

## Validation limits
Automated checks can validate source wiring, manifest fields and APK signer consistency. They cannot verify every browser, WebView, or physical Android installer. Physical-device testing remains required for each new release workflow.
