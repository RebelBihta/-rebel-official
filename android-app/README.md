# THE REBEL OFFICIAL — Android App

This native Android shell loads the live GitHub Pages website and its built-in REBEL Media Player.

- Package: `com.therebelofficial.app`
- Minimum Android: 8.0 (API 26)
- Target SDK: 34
- WebView: JavaScript + DOM storage enabled; file system access disabled.
- Supports Android file picker for selecting multiple audio/video files, external links, browser downloads, system back navigation and cached PWA pages.
- Media playback uses the website's HTML5 audio/video player. Background and lock-screen media controls depend on Android System WebView support and media-session implementation.

## Build APK
GitHub Actions workflow: **Build REBEL Android App**. Run it from Actions → Build REBEL Android App → Run workflow. Download artifact **REBEL-OFFICIAL-Android-APK** when the workflow succeeds. This is a debug APK for direct installation; a signed release APK requires a private signing key.
