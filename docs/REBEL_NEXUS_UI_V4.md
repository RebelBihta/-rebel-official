# REBEL NEXUS UI V4 — Android design and implementation record

## Release target
- App: THE REBEL OFFICIAL (com.therebelofficial.app)
- Source target: 3.8.0 / versionCode 23
- Previous published baseline: 3.7.1 / versionCode 22
- Published release: 3.8.0 / versionCode 23; tag app-v3.8.0; signed APK CI verified against the permanent production key.
- Target form factors: Android phone, Android TV and Google TV.
- Visual direction: Hybrid cinematic + futuristic, branded as REBEL NEXUS.

## Design system
- Deep, theme-aware backgrounds with layered radial glow and low-density drifting particles.
- Cinematic hero with poster artwork, gradient scrim, NEXUS online indicator and primary Explore / My List actions.
- Glass-like rounded cards, thin theme-accent borders, premium poster rails and consistent section hierarchy.
- Floating five-destination mobile dock: Home, Explore, Music, Arcade and More.
- Theme-aware native browser chrome and selected navigation states.
- TV uses the same ambient visual language, larger hero and stronger focus ring, scale and elevation for D-pad selection.

## Motion and performance
- RebelAmbientView is a custom Canvas view; 22 deterministic low-alpha particles, radial glow and a slow diagonal sweep.
- Animation starts only when attached and visible, stops when detached/hidden, and is disabled when Android system animations are disabled.
- Card press motion uses short scale/elevation feedback; no always-running per-card animations.
- No new network endpoints, third-party libraries, permissions or backend dependencies were added.
- Existing remote catalogue feeds remain HTTPS-only, validated and cached with local fallbacks.

## Preserved functionality
- Seven native themes and theme-aware launcher icon/banner aliases.
- Android TV D-pad, MENU shortcuts, Back behavior and media Play/Pause keys.
- Existing WebView website destinations and theme injection.
- Search, favourites, recent activity, downloads, file picker, fullscreen HTML5 audio/video, playback resume and app update flow.
- Existing live poster/tile feeds and offline cache fallback.
- Existing production signing identity, historical APK releases and source archives.

## Release safety
- Incremented target to 3.8.0 / versionCode 23.
- v3.8.0 was built, signer-verified and published as app-v3.8.0; root app-update.json now points to this release.
- The release workflow must use the exact existing permanent keystore and verify its SHA-256 signer fingerprint.
- v3.8.0 is intended for in-place upgrades from v3.6.2+ only if certificate verification succeeds. v3.6.1 users must follow the documented one-time fresh-install transition.
- Never generate/replace a production keystore or overwrite an existing release tag or APK.

## Validation checklist
- [x] Android CI compile and APK build pass.
- [x] CI confirms production APK certificate matches the configured permanent key.
- [ ] Install and smoke-test on physical Android phone at compact and large display sizes.
- [ ] Test all seven themes and launcher icon switching.
- [ ] Test search, favourites, recent pages, downloads, upload/file chooser, HTML5 audio/video and fullscreen.
- [ ] Test offline home fallback and live poster/tile refresh.
- [ ] Test Android TV / Google TV remote focus, D-pad traversal, MENU, Back and media keys.
- [ ] Publish versioned release and only then advance app-update.json.
