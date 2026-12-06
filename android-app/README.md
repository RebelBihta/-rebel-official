# THE REBEL OFFICIAL — Android App

Premium Android shell for the official REBEL website.

- Package: `com.therebelofficial.app`
- Version: 3.0.0 (versionCode 6)
- Minimum Android: 8.0 (API 26); target SDK 34.
- Native seven-theme dashboard with shortcuts for Movies, REBEL STREAM, Music, Arcade, Gaming, Realms, Photography, Quotes and Community.
- Native bottom navigation, favourites, recent activity, Continue Watching, app search shortcut and app settings.
- Native downloads manager shortcut and recent page history.
- Seven native home themes: REBEL RED, ROYAL GOLD, CYBER NEON, MIDNIGHT, PURE LIGHT, EMERALD and LIQUID GLASS.
- WebView keeps official website pages and permitted embedded media inside the app. Top-level external links open the appropriate external app/browser; HTTPS media iframes remain embedded.
- HTML5 audio/video playback uses the site's existing player. Fullscreen video, file picker, downloads, cached-page loading and media-position resume support are included.
- Downloads use Android Download Manager and appear in the system Downloads/notifications UI.
- Website content and third-party playback still require internet and provider embedding permission. This app does not bypass provider restrictions or DRM.

## In-app updates
The app checks `app-update.json` on the REBEL website every six hours while online. When a newer `versionCode` is published, it offers an in-app update dialog, downloads the official APK through Android Download Manager, and opens Android's package installer after the user grants the standard unknown-app install permission. The user always confirms the Android installation. A persistent signing key is required for seamless in-place updates; the current GitHub Actions debug build uses a temporary debug certificate, so install-over-existing-app compatibility must be confirmed before treating this as a production updater.

## Build and test
GitHub Actions workflow: **Build REBEL Android App**. A push affecting `android-app/**` runs a Java 17 / Gradle 8.9 debug build. Download artifact **REBEL-OFFICIAL-Android-APK** after the workflow succeeds.

A debug APK is for direct installation. A signed release APK requires a private signing key. Cloud build success confirms compilation; real-device playback, downloads, fullscreen and offline-cache behavior still need device testing.
