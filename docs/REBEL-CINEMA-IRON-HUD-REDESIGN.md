# REBEL CINEMA — Iron HUD native redesign

Date: 2026-12-09
Branch: `feature/rebel-cinema-iron-hud-v1`
Base: `main` (protected by existing backup branch `backup/android-before-rebel-cinema-hud-2026-12-09`)

## Visual direction
- Pure Sci-Fi / Iron Man-inspired HUD language, with original REBEL branding.
- Near-black graphite/navy surfaces, REBEL crimson identity and cyan telemetry accents.
- Compact system-status header, scanner/radar animation, technical hero typography, framed action controls, telemetry module tiles and cinematic poster rails.
- Motion is intentionally lightweight and scoped to the visible native home screen.

## Preserved behavior
- Existing `RebelFeaturedCatalogue` and `RebelLiveTiles` remote data sources and offline fallback.
- Existing navigation destinations, Continue Watching callback, My List/Favourites and Settings callbacks.
- Existing native Activity, WebView, media playback, downloads, fullscreen, update checks, seven theme preferences and Android TV implementation are not replaced by this dashboard change.

## Release safety
- Candidate version: 3.7.2 / versionCode 23.
- Do not update root `app-update.json` until a release APK has been built, signer-verified and published.
- Reuse only the existing permanent production signing identity. No new keystore is generated.
- Never overwrite or delete previous APK releases, ZIP archives or backup branches.
- PR CI must build the candidate. Physical Android checks remain required for layout, touch, playback, downloads and rotation/fullscreen.
