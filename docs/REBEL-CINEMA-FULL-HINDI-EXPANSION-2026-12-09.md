# REBEL CINEMA — Full Hindi-First Expansion

Date: 2026-12-09  
Branch: `feature/rebel-cinema-full-expansion-2026-12-09`  
Base: existing REBEL CINEMA implementation on `main`

## Scope
This is an additive expansion of the existing Movies Hub, not a rebuild. It preserves the current featured catalogue, Hindi Free Cinema records, Movie Box and Zoryva links, official YouTube player, MP4/HLS Source Studio, current My Library page and Android WebView route.

## Added in this batch
- Promotes the existing Hindi Free Cinema shelf ahead of general featured discovery.
- Adds a Hindi Cinema genre filter and title/year sorting.
- Adds per-title My List save controls and a local-only My List view using `localStorage`.
- Adds a direct HINDI FREE CINEMA navigation shortcut.
- Keeps existing title search and Hindi/Hindi-Dubbed filters.
- Android app already routes EXPLORE to `movies.html`; this update is therefore shared by website and Android WebView without a second native catalogue.

## Playback and catalogue rules
- Existing Hindi movie records and IDs are preserved.
- Official rights-holder YouTube uploads continue to play through YouTube's privacy-enhanced embed and official watch-page fallback.
- The native REBEL Player accepts only direct HTTPS MP4/HLS sources that the owner is authorized to stream. `movie-sources.json` is currently empty, so direct-stream playback is not available until authorized URLs are added in Source Studio.
- A catalogue/watch-page URL is never treated as a direct video stream.
- No scraping, mirroring, DRM bypass, subscription bypass or unauthorized download links.

## Existing features preserved
- Existing featured Movie Hub cards and filters.
- Existing 39-record Hindi Free Cinema dataset and its official publisher IDs.
- Existing Movie Box / Bingr and Zoryva discovery integrations.
- Existing details modal, My List for featured cards, player controls, subtitles selector, fullscreen controls and resume hooks.
- Android app EXPLORE route and Android TV app structure.

## QA gates
- Run Site Quality workflow and review the diff.
- Verify search, language chips, genre filter, sorting, My List save/show-all, and empty states on mobile and desktop.
- Verify all official YouTube IDs in India; provider availability and embedding can change.
- Verify Android WebView navigation, fullscreen and orientation on a physical phone.
- Do not claim native Android build, live deployment or device QA until the corresponding workflow/device test succeeds.

## Known limitations
- Hindi movie metadata currently supplies title/year/genre/language/publisher, not a complete cast/director dataset. Actor/director filters are not fabricated.
- Hindi YouTube embed progress is controlled cross-origin by YouTube; reliable timestamp resume is available only for sources where the app owns the media playback events.
- Hindi My List in this batch is local to the current browser/WebView storage and is not cross-device account sync.
