# REBEL Android v3.7.0 — Premium Native UI + Live Home Content

Date: 2026-12-07  
Status: implementation branch; Android CI and site-quality validation pending  
Target: Android versionName 3.7.0 / versionCode 21

## Scope

Deliver one coordinated native-app refresh for Android phone and Android TV. Preserve the existing package ID, seven themes, navigation, in-app browser, media playback, favorites, update flow, and release history.

## Premium UI changes

- Mobile home poster cards use larger artwork (104dp image area) and a taller 196dp card surface, with existing theme palette, touch feedback and local destination navigation retained.
- The existing curated featured poster catalogue remains the canonical poster feed at `content/featured-posters.json` and continues to load through `RebelFeaturedCatalogue`.
- Android TV keeps its cinematic featured poster rail and adds a remote-focusable live destination rail.
- Native WebView user agent keeps `REBELAndroidApp/` for compatibility and appends `RebelApp/3.7.0`.

## Live tile feed

Canonical file: `content/live-tiles.json`  
Schema: `rebel-live-tiles-v1`

Fields: required title (max 32 chars), subtitle (max 70 chars), allow-listed local destination; optional compact icon and HTTPS posterUrl.

`RebelLiveTiles.kt` fetches the feed over HTTPS with bounded timeouts and a 96 KiB response limit. It validates schema, entry count (max 12), text lengths, local destinations and HTTPS-only optional image URLs. The last valid JSON feed is cached in app preferences. On network failure, it uses the last valid cache; if no cache exists, built-in fallback tiles remain visible. Both phone and TV use the same feed.

Feed updates appear when the home dashboard is created/refreshed. This is not push delivery or a guaranteed instant refresh.

## Updating content without APK rebuild

1. Edit `content/featured-posters.json` to update curated poster metadata.
2. Edit `content/live-tiles.json` to add, remove, reorder or relabel home destinations.
3. Keep image URLs HTTPS and tile destinations in the allow-list.
4. Run `node scripts/validate-site.mjs`.
5. Publish the JSON through the normal repository workflow and wait for GitHub Pages deployment.

Native layout, loader or navigation changes still require a new APK.

## Release and signing safety

- Source candidate: 3.7.0 / versionCode 21 (v3.6.2 used code 20).
- Keep root `app-update.json` on the last verified public APK until v3.7.0 is actually published and its signature is verified.
- Never generate or replace a production keystore. If signing secrets are unavailable on a PR, a debug-only test artifact is acceptable, not a production release.
- Preserve all prior APK assets and source ZIP backups.
- CI success is not physical-device validation.

## Required checks

- [ ] Site validator checks live tile JSON and Android phone/TV integration.
- [ ] Android CI builds both activities and the new loader.
- [ ] Verify release certificate before publication.
- [ ] Test remote poster/tile refresh, invalid-feed rejection, cached/offline fallback and all seven themes on a physical phone.
- [ ] Test Android TV remote focus, tile selection, poster refresh and all seven themes on a physical TV.
- [ ] Advance `app-update.json` only after signed release publication and asset verification.
