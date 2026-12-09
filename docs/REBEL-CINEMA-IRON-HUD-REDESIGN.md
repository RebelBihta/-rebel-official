# REBEL CINEMA — Iron HUD native redesign

Date: 2026-12-09
Branch: `feature/rebel-cinema-iron-hud-v2`
Base: latest `main` (includes the published v3.8.0 / versionCode 23 release).

## Visual direction
- Original REBEL Pure Sci-Fi / Iron HUD visual language.
- Near-black graphite/navy surfaces, crimson REBEL identity and cyan telemetry accents.
- Compact status header, animated scanner/radar, technical hero typography, framed action controls, telemetry module tiles and cinematic poster rails.
- Motion is lightweight and scoped to the visible native home screen.

## Preserved behavior
- Starts from latest main so current v3.8.0 app/update code, Android TV improvements, seven themes, WebView, playback, downloads, favourites and update checker remain intact.
- Retains `RebelFeaturedCatalogue` and `RebelLiveTiles` feeds and offline fallback, navigation callbacks, Continue Watching, My List and Settings.

## Release safety
- Candidate version: 3.8.1 / versionCode 24 (v3.8.0 / code 23 is already published; never reuse its version code or tag).
- Update root `app-update.json` only after the v3.8.1 APK is built, signer-verified and published.
- Reuse the permanent production signing identity; never generate or rotate keys.
- Never overwrite or delete historical APK releases, ZIP archives or backup branches.
- CI must pass. Physical Android testing remains required for layout, touch, playback, downloads and fullscreen/rotation.
