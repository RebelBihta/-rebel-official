# THE REBEL OFFICIAL — Android App

Premium Android shell for the official REBEL website.

- Package: `com.therebelofficial.app`
- Version: 2.2.0
- Minimum Android: 8.0 (API 26); target SDK 34.
- Native black/red dashboard with shortcuts for Movies, REBEL STREAM, Music, Arcade, Gaming, Realms, Photography, Quotes and Community.
- Native bottom navigation, favourites, last-page Continue Watching shortcut and app settings.
- WebView keeps official website pages and permitted embedded media inside the app. Top-level external links open the appropriate external app/browser; HTTPS media iframes remain embedded.
- HTML5 audio/video playback uses the site's existing player. Fullscreen video, file picker, downloads, cached-page loading and media-position resume support are included.
- Downloads use Android Download Manager and appear in the system Downloads/notifications UI.
- Website content and third-party playback still require internet and provider embedding permission. This app does not bypass provider restrictions or DRM.

## Build and test
GitHub Actions workflow: **Build REBEL Android App**. A push affecting `android-app/**` runs a Java 17 / Gradle 8.9 debug build. Download artifact **REBEL-OFFICIAL-Android-APK** after the workflow succeeds.

A debug APK is for direct installation. A signed release APK requires a private signing key. Cloud build success confirms compilation; real-device playback, downloads, fullscreen and offline-cache behavior still need device testing.
