# REBEL KART RACING — Integration Plan

## Decision
- Product location: existing THE REBEL OFFICIAL Gaming Zone and REBEL ARCADE.
- Companion Android app: the existing Android app loads the same HTTPS website through its WebView. The new kart-racing route therefore appears in both surfaces without a second game-specific APK activity.
- Working branch: feature/rebel-kart-racing-integration.

## Current integration scaffold
- Native Android dashboard: the Live Modules rail now has a dedicated KART RACING tile routed to `kart-racing.html` inside the existing trusted WebView. The remote tile feed and native destination allow-list are updated together.
- Android candidate version: 3.8.8 / versionCode 31. Latest site-quality and Android release-build workflows passed on PR head `8ff3d0759c0c8796ef659ea1c75dd4400563f237`; permanent signing verification passed and signed APK artifact was uploaded (Actions run 48327366994). Physical-device install/gameplay QA is still pending. Keep `app-update.json` and public releases unchanged until device QA and review pass.
- kart-racing.html is the branded landing/launch page.
- kart-racing.css supplies responsive REBEL styling.
- The embedded player points to an experimental third-party browser build of SuperTuxKart 1.5 at Source Quest. It is not self-hosted and is not a REBEL-operated multiplayer service.
- A direct official download link is provided as fallback.
- First browser launch may download about 350 MB; WebGL 2, WebAssembly threads and hardware acceleration are required by the host's current description.
- Game code is GPL-3.0-or-later; asset licenses vary. Preserve COPYING and each asset's license/attribution.

## Remaining work before calling it a REBEL-developed game
1. Build and test a REBEL-branded WebAssembly distribution from a license-audited source tree.
2. Host versioned game binaries/data packs on an appropriate release/CDN host; do not put multi-hundred-megabyte binaries into ordinary Git commits.
3. Replace the third-party launch URL with the verified first-party build.
4. Create REBEL kart skins, UI artwork, track branding and sound identity without removing upstream notices.
5. Test Chrome/Firefox Android, desktop Chrome/Edge/Firefox, touch, keyboard, controller, fullscreen, storage/cache and low-memory behavior.
6. Android native dashboard shortcut and full-screen in-app game testing remain a later native polish step. Current integration is through the app's existing WebView site route.
7. Multiplayer: do not advertise REBEL online multiplayer until a REBEL-controlled compatible server and security/abuse controls are configured and tested.

## Status
- Source repository inspected and integration branch created.
- Website and Android app route integration scaffold prepared in this branch.
- No game engine rebuilt, no browser binary self-hosted, no APK rebuilt, no physical-device QA, and no production deployment claimed.
