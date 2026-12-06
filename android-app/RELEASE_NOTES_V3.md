# THE REBEL OFFICIAL Android — V3.0.0

## Native app improvements
- Updated native home screen to apply the selected REBEL Theme Studio theme.
- All seven themes now have dedicated native home palettes: REBEL RED, ROYAL GOLD, CYBER NEON, MIDNIGHT, PURE LIGHT, EMERALD and LIQUID GLASS.
- Added a toolbar search shortcut for searching indexed REBEL website content.
- Added Recent Activity with the last 30 visited REBEL pages and one-tap resume.
- Added a direct Android Downloads manager shortcut in app settings.
- Existing favourites, Continue Watching, fullscreen media, file chooser, WebView playback resume and legal provider restrictions are retained.

## Update safety
- App version: 3.0.0 (versionCode 6).
- Website update manifest now targets V3.0.0 / versionCode 6 and the official `app-latest/REBEL-OFFICIAL.apk` release asset.
- If permanent signing secrets are unavailable, CI creates a one-release signing key and publishes a non-debug release APK. The key is intentionally rotated, so users must uninstall the previous app before installing each new release.
- The app update flow still requires Android's standard user confirmation. Silent installation is not available to a normal sideloaded app.

## Validation still required before public release
- Confirm GitHub Actions build succeeds.
- Confirm the release signing secrets are configured and use the same keystore/certificate as the currently distributed production app.
- Install and test on a physical Android device: first install, in-place update, seven themes, WebView navigation, search, favourites, recent activity, downloads, fullscreen media and offline behavior.
- Only after those checks, update the website app-update.json to versionCode 6 and the verified signed APK release URL.
