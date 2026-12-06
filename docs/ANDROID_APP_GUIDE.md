# Android App Guide — THE REBEL OFFICIAL

Last repository inspection: 2026-12-06.

## Verified project configuration

- Gradle project: `android-app/`
- Application ID and namespace: `com.therebelofficial.app`
- Version in `android-app/app/build.gradle`: `3.1.0` (versionCode 7)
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

## Update flow

- Website manifest: root `app-update.json`
- Manifest currently declares versionCode 7 / versionName 3.1.0.
- APK URL currently points to the GitHub Release asset `app-latest/REBEL-OFFICIAL.apk`.
- App README describes checking the update manifest on open/resume (no more than once per six hours), showing an in-app update popup, and downloading through Android Download Manager.
- Android still requires user approval for installation; a normal sideloaded app cannot silently install itself.

### Signing continuity is critical

The CI workflow supports permanent signing only when all four GitHub Actions secrets are configured: `REBEL_KEYSTORE_BASE64`, `REBEL_KEYSTORE_PASSWORD`, `REBEL_KEY_ALIAS`, and `REBEL_KEY_PASSWORD`. Without them, CI generates a one-run signing key. Such an APK is a fresh-install build and the previous app must be uninstalled first. A rotated signing key prevents normal in-place updates.

Never commit a keystore or signing password to Git. Preserve the permanent keystore securely outside the public repository. Do not change package ID or signing identity casually.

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
5. Publish the APK as the `app-latest` GitHub Release asset.
6. Update root `app-update.json` to exactly match the published APK version and URL.
7. Record checksum, release URL, commit SHA, test results and rollback notes in release documentation.
8. Never claim an update is live until manifest and release asset have been checked.

## Known caution

The repository's current update workflow has a conditional signing path. Do not promise seamless in-place update until permanent signing continuity is verified against the currently installed public APK.
