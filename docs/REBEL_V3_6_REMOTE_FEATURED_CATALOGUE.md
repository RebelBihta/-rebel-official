# REBEL v3.6 — Remote Featured Catalogue

Date: 2026-12-07  
Status: merged and published; physical-device validation pending  
Target Android release: versionName 3.6.0 / versionCode 18

## Goal

Create one remote-managed featured poster and official-trailer discovery source shared by the website, Android mobile app and Android TV app. Curated catalogue changes should appear after the JSON is updated, without requiring a new APK. This is a curated metadata feed, not a claim of live TMDB/YouTube API access or guaranteed trailer playback.

## Architecture

- Canonical feed: `content/featured-posters.json`.
- Schema: `rebel-featured-catalogue-v1`.
- Each entry has title, category, year, subtitle, HTTPS poster URL, allow-listed local destination and official trailer search query.
- Android fetcher: `RebelFeaturedCatalogue.kt`; validates schema, field lengths, HTTPS poster URLs, maximum item count and destination allow-list.
- Native dashboards render built-in fallback cards immediately, then replace them with the remote catalogue when valid data arrives. Last valid JSON is saved in app preferences for offline use.
- Shared image downloads continue through `RebelPosterLoader.kt`, including its bounded worker pool, LRU bitmap cache and themed failure surfaces.
- Trailer Studio v3 loads the same feed, preserves category/search filters and routes trailer queries through the REBEL inbuilt browser bridge.
- PWA shell cache v67 includes the feed and trailer script; the feed uses network-first with cached offline fallback.

## Files

- `content/featured-posters.json`
- `android-app/app/src/main/java/com/therebelofficial/app/RebelFeaturedCatalogue.kt`
- `android-app/app/src/main/java/com/therebelofficial/app/RebelHomeView.kt`
- `android-app/app/src/main/java/com/therebelofficial/app/TvMainActivity.kt`
- `rebel-trailer-studio.js`, `trailers.html`, `sw.js`
- `scripts/validate-site.mjs`
- Android version/updater/download files and project docs

## Safety and accuracy

- Never scrape or rehost third-party videos or bypass DRM, subscriptions, ads or provider restrictions.
- Poster URLs must be HTTPS; destinations are restricted to known local pages.
- Trailer buttons open official YouTube search results; do not label them as guaranteed embedded/live playback.
- Remote catalogue failures fall back to the last valid cached feed or built-in curated cards.
- Do not claim physical-device verification from CI alone.

## Release gates

- [x] Site-quality validator checks feed schema, HTTPS poster URLs, allowed destinations, trailer queries and PWA cache entries (PR run 47799547683; main run 47799753197).
- [x] Android release build passes for phone and TV package (PR run 47799547736; main run 47799753219).
- [x] Main-branch release workflow published immutable `app-v3.6.0` asset (751,325 bytes; SHA-256 `f7f7507fb6a33b82c0e3b48a75482283da958569b7d4f6b974e2c432561a736a`).
- [x] Main-branch Pages deployment run 47799752703 passed.
- [ ] Test remote feed refresh, invalid-feed rejection, cached/offline fallback and updated poster cards on Android phone and Android TV.
- [ ] Test Trailer Studio query prefill, categories, search, image fallback and inbuilt browser routing.
- [ ] Test all seven themes and D-pad focus after remote catalogue replacement.
- [ ] Reproduce the original APK crash on a physical device and capture Logcat if it persists.
- [ ] Preserve v3.5.3 and all previous release assets; v3.6.0 is fresh-install while permanent signing remains unavailable.
