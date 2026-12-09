## Android v3.8.9 / versionCode 32 — REBEL Universe native home refresh (2026-12-09)

- Adds an eight-destination native quick-launch grid for Movies, Songs, Cinema, Live TV, Gaming, Arcade, Realms and More, directly below the cinematic hero.
- Adds a native header search shortcut and makes the LIVE status chip open the live destination.
- Retains the existing remote featured-poster catalogue, live-module feed, Continue Watching, favourites, settings, themes, WebView routes and Android TV implementation.
- Version bumped from 3.8.8 / versionCode 31 so this UI update can be delivered as a proper in-place APK update with the same permanent signing certificate.
- Published as `app-v3.8.9`; GitHub Actions release build and permanent signing-certificate verification passed. The root `app-update.json` now advertises versionCode 32 / versionName 3.8.9 with `in-place` install mode.
- Physical phone and Android TV checks remain outstanding.

## Android v3.8.8 / versionCode 31 — REBEL KART RACING native shortcut (candidate)
- Adds a dedicated KART RACING destination to the native Android home dashboard's Live Modules rail.
- The remote live-tile feed and strict destination allow-list both include `kart-racing.html`; the shortcut opens the branded website route inside the existing trusted WebView.
- This is a navigation shortcut only. The browser game remains a third-party experimental SuperTuxKart WebAssembly build; no custom engine, self-hosted game binary or REBEL multiplayer backend is included.
- Candidate build only. Do not update `app-update.json` or publish a release until Android CI, signing continuity and device checks are verified.

## Android v3.8.6 / versionCode 29 — Always Listen permission polish
- Requests microphone and notification permissions before enabling Hey REBEL on Android 13+; mic permission is checked by its named index in the permission callback.
- Includes the v3.8.5 opt-in wake phrase foreground service and Hindi command handoff.
- Physical-device QA is still required for continuous recognition, background and battery behavior.

## Android v3.8.5 / versionCode 28 — REBEL AI Always Listen candidate
- Adds an opt-in Hey REBEL wake phrase foreground service, Hindi wake response, voice command handoff, persistent notification and STOP control.
- Requires microphone permission and explicit activation from the AI page. Recognition provider, offline behavior and background reliability require physical-device validation.
- Existing permanent signing key must remain unchanged for in-place updates. Publish only after Android CI and signer verification pass.

## REBEL NEXUS UI V4 — Android 3.8.0 published (2026-12-09)

- Native Android phone and Android TV dashboard redesign: cinematic NEXUS hero, ambient particle/light motion, premium glass-like surfaces, improved poster/live rails, floating phone navigation and clearer TV focus states.
- Motion is lightweight, attached/visible-only, and respects the device's system animation setting.
- Existing seven themes, launcher icon aliases, playback, WebView routes, downloads, favourites, updater, remote catalogue feeds and signing continuity are preserved.
- Published release: versionName 3.8.0 / versionCode 23. Signed APK and configured permanent signing certificate verified by CI. `app-update.json` now points to app-v3.8.0.
- APK: https://github.com/RebelBihta/-rebel-official/releases/download/app-v3.8.0/REBEL-OFFICIAL.apk
- Physical phone and Android TV/Google TV validation remains outstanding.

## Android signing and release safety — v3.7.0 candidate (2026-12-07)

- Production releases require the four existing GitHub Actions secrets documented in `docs/BUILD_AND_RELEASE.md`.
- The workflow validates and uses the supplied keystore; it never generates a replacement or temporary production signing key.
- If signing secrets are incomplete, CI produces only a debug test APK artifact. No public GitHub Release or APK asset is created.
- CI checks every release APK's SHA-256 signing-certificate digest against the configured permanent keystore alias.
- v3.7.0 / versionCode 21 is the one-time transition from v3.6.1's different certificate. Keep it in fresh-install mode; users must back up data, uninstall v3.6.1 and install v3.6.2.
- Preserve the exact permanent keystore and GitHub Actions secrets for every future release. Releases after v3.6.2 can use in-place updates from v3.6.2 installations when signed with the same certificate.
- Existing release tags and APK assets must remain immutable.
- See `docs/ANDROID_SIGNING_SAFETY.md` and `docs/BUILD_AND_RELEASE.md`.

## REBEL native update checker — v3.6.2 transition

- The native app reads the shared root `app-update.json` manifest (not a second version file), compares `versionCode` with the installed APK and checks on Activity creation/resume, throttled to once every six hours.
- Manifest target: v3.6.2 / versionCode 20. It uses the permanent signing key but remains `fresh-install` because v3.6.1 used a different certificate; back up important local data and uninstall the older app before installing.
- From an installed v3.6.2 onward, future releases may use `in-place` only when the same permanent production signing certificate is reused. Never rotate the keystore or its GitHub secrets.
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

## V3.7.0 premium native UI + live content (release candidate)
- Refines native mobile poster rails with larger artwork surfaces, improved card proportions and theme-aware presentation.
- Adds a remotely managed home-destination tile feed shared by Android phone and Android TV. The feed is fetched over HTTPS, schema-checked, destination-allow-listed and cached in app preferences for offline fallback.
- The existing `content/featured-posters.json` remains the source for curated live poster metadata. Updating posters or tiles does not require a new APK; a new APK is required only for native-code/layout changes.
- Live feed failure falls back to the last valid cached feed and then built-in cards. Updates are fetched on home creation; this is not guaranteed push delivery.
- Version candidate: 3.7.0 / versionCode 21. `app-update.json` must remain on the last verified public release until a signed v3.7.0 APK is actually published. Physical phone/TV checks remain required.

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
The app checks `app-update.json` on the REBEL website when opened/resumed (at most once every six hours). When a newer `versionCode` is published, it shows an in-app update popup with a direct DOWNLOAD APK action. Android Download Manager downloads the official APK and then offers an OPEN DOWNLOADS action. v3.6.2 is the one-time fresh-install transition from v3.6.1 to the permanent production certificate. From v3.6.2 onward, keep using the exact same permanent key so later releases can install in-place. Android controls the final installation confirmation.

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


## V3.8.1 — REBEL CINEMA Iron HUD (release candidate)
- Refreshes the native mobile home dashboard with an original Pure Sci-Fi / Iron HUD design: dark graphite/navy, crimson REBEL identity, cyan telemetry, radar scanner and cinematic poster rails.
- Preserves the latest main-branch WebView/update improvements, seven themes, catalogue/live feeds, playback, downloads, favourites and existing Android TV code.
- Candidate version 3.8.1 / versionCode 24. Public `app-update.json` must be updated only after signed APK release v3.8.1 is published and verified.
- Reuses the permanent production signing certificate. Physical-device validation remains required before treating this as fully tested.


## REBEL AI V1 — Android 3.8.4 release (2026-12-09)

- Adds REBEL AI to the Explore / More menu, opening the shared Hindi-first AI assistant hosted on the official website.
- Adds native Android Hindi speech recognition and TextToSpeech. A Hindi voice with a female-identifying installed voice name is preferred when available; otherwise the device's default Hindi voice is used.
- Native JavaScript bridge methods are restricted to the official ai.html page and trusted site host; other embedded pages cannot invoke the voice bridge.
- Version 3.8.4 / versionCode 27. Permanent signing certificate remains unchanged; in-place update from v3.8.3.
- Physical phone voice testing remains recommended after installing the release.
