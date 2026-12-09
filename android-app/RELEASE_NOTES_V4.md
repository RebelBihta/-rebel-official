## REBEL NEXUS UI V4 — Android 3.8.0 (versionCode 23) — development
- Rebuilds the native phone home as a cinematic discovery dashboard with a layered hero, glass-like cards, featured poster rails, live destinations, quick access and a floating five-item dock.
- Adds a lightweight ambient motion layer with drifting particles and a slow light sweep. It runs only while the view is attached and visible and respects the system animator setting.
- Refines the native browser toolbar and bottom navigation with theme-aware glass surfaces, accent borders and selected states.
- Refreshes Android TV home with the shared ambient visual language, larger NEXUS hero, clearer content rails and higher-contrast D-pad focus rings.
- Keeps the existing seven themes and theme-aware launcher aliases, remote catalogue feeds and cached fallback, WebView navigation, search, downloads, favourites, media playback/fullscreen, playback resume and app updater.
- Version target: 3.8.0 / versionCode 23. The release workflow must reuse the existing permanent production signing certificate; release manifest must not be advanced until a signed APK is verified and published.
- Validation status: source/CI build and release checks pending; physical Android phone and Android TV testing remain required.

# THE REBEL OFFICIAL Android — V3.2.0

## Professional interface refresh
- Rebuilt the native home dashboard with a premium brand header, cinematic hero panel, clear primary actions and quick-access tiles for Movies, Music, Gaming and Arcade.
- Reorganised discovery into horizontally scrollable collections for Cinema, Anime, Trailers, Live, REBEL Stream, Reels, Photography and Community.
- Added a cleaner Continue Watching panel and dedicated Favourites / Settings actions.
- Replaced the plain text bottom row with a five-item icon-and-label navigation bar and clearer selected state.
- Refined the top app bar, spacing, typography, rounded surfaces and theme-aware colors.
- Preserved the existing seven native themes, WebView navigation, search, favourites, downloads, fullscreen media, file chooser, update checks and playback resume.

## Build and device validation
- Version: 3.2.0 (versionCode 8).
- GitHub Actions should build the debug/release APK artifact after this change.
- Physical Android validation is still required for screen-size fit, navigation touch targets, theme switching, media playback and fullscreen behavior.
- The website app-update manifest remains on the last published version until a verified APK is intentionally released. Do not point it at an unverified build.


