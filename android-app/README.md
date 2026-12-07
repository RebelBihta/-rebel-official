## Android signing and release safety (2026-12-07)

- Production releases require the four existing GitHub Actions secrets documented in `docs/BUILD_AND_RELEASE.md`.
- The workflow validates and uses the supplied keystore; it never generates a replacement or temporary production signing key.
- If signing secrets are incomplete, CI produces only a debug test APK artifact. No public GitHub Release or APK asset is created.
- A production APK may be labelled as an in-place update only after its signing certificate SHA-256 fingerprint is verified against the currently distributed app.
- Existing release tags and APK assets must remain immutable.
- See `docs/ANDROID_SIGNING_SAFETY.md` and `docs/BUILD_AND_RELEASE.md`.

## REBEL native update checker — current release

- The native app reads the shared root `app-update.json` manifest (not a second version file), compares `versionCode` with the installed APK and checks on Activity creation/resume, throttled to once every six hours.
- Current manifest target: v3.6.1 / versionCode 19. The published APK uses a one-release signing key, so the correct install mode is `fresh-install`; back up important local data and uninstall the older app before installing.
- Future `in-place` updates are permitted only after configuring and using the original permanent production signing certificate. Never mark a release in-place based only on version numbers.
- See `docs/REBEL_UPDATE_SYSTEM.md` for the website browser prompt, shared metadata contract and release checklist.


## V3.4.0 — published
- VersionCode 13 / versionName 3.4.0. Includes cinematic poster rails for Mobile and Android TV, animated 3D touch/focus surfaces and unified seven-theme native Theme Studio.
- Android TV Theme Studio is available from remote MENU. Mobile and TV persist the same theme selection.
- Published APK uses a one-release key; fresh installation is required until permanent production signing is configured.
## V3.4.0 — cinematic 3D surfaces and unified native themes (development)
- Mobile and Android TV share one persisted seven-theme palette.
- Theme selection updates native home, app chrome, controls, system bars and in-app website theme integration.
- Android TV remote MENU includes Theme Studio; TV home refreshes immediately after selection.
- Mobile discovery rails display catalogue poster artwork using the website's existing TMDB image CDN sources, with asynchronous loading and fallback artwork.
- Mobile poster cards animate on touch; Android TV adds a featured poster rail with the same catalogue artwork and uses scale, elevation and perspective on D-pad focus.
- Build/release publication is pending; prior release assets are not overwritten.

# THE REBEL OFFICIAL — Android App

Premium Android shell for the official REBEL website.

- Package: `com.therebelofficial.app`
- Version: 3.1.0 (versionCode 7)
- Minimum Android: 8.0 (API 26); target SDK 34.
- Redesigned premium native dashboard with a compact brand header, cinematic hero, four quick-access tiles, curated discovery rails, Continue Watching and account shortcuts.
- Refined app chrome with a branded top bar, compact action buttons and a five-item icon-and-label bottom navigation.
- Seven-theme native home palettes remain supported; the layout adapts to narrow Android screens.
- Native bottom navigation, favourites, recent activity, Continue Watching, app search shortcut and app settings.
- Native downloads manager shortcut and recent page history.
- Seven native home themes: REBEL RED, ROYAL GOLD, CYBER NEON, MIDNIGHT, PURE LIGHT, EMERALD and LIQUID GLASS.
- WebView keeps official website pages and permitted embedded media inside the app. Top-level external links open the appropriate external app/browser; HTTPS media iframes remain embedded.
- HTML5 audio/video playback uses the site's existing player. Fullscreen video, file picker, downloads, cached-page loading and media-position resume support are included.
- Downloads use Android Download Manager and appear in the system Downloads/notifications UI.
- Website content and third-party playback still require internet and provider embedding permission. This app does not bypass provider restrictions or DRM.

## V3.2.0 interface refresh
- Rebuilt the native home screen with a cleaner information hierarchy, consistent card geometry, better spacing and typography, and a restrained cinematic accent palette.
- Replaced the old text-only bottom bar with a compact icon-and-label navigation surface.
- Updated the top app bar and retained search, favourites, back navigation, themes, media playback and update handling.

## In-app updates
The app checks `app-update.json` on the REBEL website when opened/resumed (at most once every six hours). When a newer `versionCode` is published, it shows an in-app update popup with a direct DOWNLOAD APK action. Android Download Manager downloads the official APK and then offers an OPEN DOWNLOADS action. This repository currently publishes fresh-install APKs with a rotated signing key, so the user must uninstall the old app before installing the downloaded APK. Android controls the final installation confirmation.

## Build and test
GitHub Actions workflow: **Build REBEL Android App**. A push affecting `android-app/**` runs a Java 17 / Gradle 8.9 debug build. Download artifact **REBEL-OFFICIAL-Android-APK** after the workflow succeeds.

A debug APK is for direct installation. A signed release APK requires a private signing key. Cloud build success confirms compilation; real-device playback, downloads, fullscreen and offline-cache behavior still need device testing.


## V3.3.0 — Built-in in-app browser navigation
- Normal HTTPS links, custom URLs and HTTPS redirect chains now remain inside the app's existing native WebView instead of launching Chrome or another external browser.
- Android TV uses the same in-app navigation policy; the Back button walks WebView history before returning to the REBEL home screen.
- Insecure HTTP pages and unsupported schemes are blocked. Phone, email, SMS and map links may hand off to their matching Android apps.
- This is an embedded WebView browser surface, not a separate Chromium browser engine. Some sites may block WebView embedding, require sign-in or restrict playback; provider restrictions and DRM are not bypassed.


## Android TV Browser — remote-friendly launcher
- Added a dedicated BROWSER button to the TV dashboard and a Browser / Open URL item in the remote MENU.
- The URL dialog supports D-pad navigation, remote text entry, HTTPS normalization for bare domains, Open and Reload actions. Browsing and HTTPS redirects remain inside the TV app WebView.
- Back follows page history and returns to TV Home when history is exhausted. Physical remote/keyboard verification remains pending.


## REBEL CONNECT WebRTC permissions (development)

- REBEL CONNECT is available only through the website page loaded in the Android phone app WebView; Android TV is not in scope.
- The manifest declares optional camera and microphone capabilities. `MainActivity` grants WebView capture only for HTTPS `rebelbihta.github.io` and requests Android runtime CAMERA / RECORD_AUDIO permissions when the browser requests them.
- PeerJS cloud signalling is external. No custom app backend, OTP, chat database or offline message delivery is used. Physical-device call testing is still required.
