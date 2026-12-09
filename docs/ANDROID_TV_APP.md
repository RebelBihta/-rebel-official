## REBEL NEXUS V4 update — 2026-12-09

- The TV dashboard now shares the NEXUS ambient motion background and cinematic hero treatment with the phone app.
- Larger premium content rails and a brighter theme-aware D-pad focus outline improve couch-distance readability and remote selection.
- Seven shared themes, launcher aliases, live poster/tile feeds, TV browser, MENU shortcuts, fullscreen media and hardware Play/Pause behavior remain supported.
- Android CI compilation and signed release build passed for v3.8.0; physical Google TV/Android TV remote and display testing remains mandatory.

# Android TV / Google TV App

## Goal
A dedicated 10-foot native TV experience. This is a separate launcher entry point and does not replace the existing phone app or website.

## TV-first experience
- Landscape dashboard with large readable typography, generous spacing and horizontal content rails.
- High-contrast REBEL dark theme with a clear red focus ring and focus scaling.
- Direct destinations: Cinema, Music, Gaming, Arcade, Anime, Trailers, Live, Goldmines, Reels, My List, Realms, Community, Quotes and Photography.
- TV search dialog and MENU shortcuts.
- Native cards and controls support standard D-pad focus and OK/Enter activation.
- Back returns through WebView history, then to TV home; Escape is treated as Back.
- Media Play/Pause keys toggle the first active HTML5 video/audio element.
- Fullscreen HTML5 media views are supported.
- Official website pages stay in-app; external top-level links are handed to Android.

## Device registration
- Dedicated LEANBACK_LAUNCHER activity, separate from the phone LAUNCHER activity.
- Touchscreen is optional so TV devices are not filtered out.
- TV launcher banner: android-app/app/src/main/res/drawable/rebel_tv_banner.xml.

## Build and release
The existing Android CI workflow builds the same package with both phone and TV entry points. Increment versionCode before publishing a public APK. Keep the existing signing certificate; never rotate the production key for an in-place update.

## Remote mapping
| Remote input | Action |
|---|---|
| D-pad directions | Move focus / scroll |
| OK / Enter | Activate focused tile |
| Back / Escape | Previous web page, then TV home |
| Menu | TV shortcuts dialog |
| Media Play/Pause | Toggle active HTML5 media |

## Validation required
Physical Android TV and Google TV testing is still required for manufacturer-specific remotes, focus traversal, launcher presentation, media providers and screen density. This is an initial native TV shell, not a claim of Android TV certification. Third-party providers may restrict embedding; no DRM or provider restrictions are bypassed.
