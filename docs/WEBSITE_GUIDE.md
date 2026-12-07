## REBEL V17 homepage live showcase (deployed)

- `content/live-tiles.json` controls the homepage Live Tiles destinations; edit its `items` array to change title, subtitle, destination and icon.
- `content/featured-posters.json` controls the featured poster rail; each item uses an HTTPS `posterUrl`, a supported local destination and a trailer query field.
- `home-live-showcase.js` renders the feeds safely and leaves existing static fallback content in place if a feed cannot load.
- `home-live-showcase.css` owns responsive premium tile and poster presentation.
- Service-worker cache key is `rebel-official-v81-live-showcase`; feed JSON requests are network-first so published updates can appear without waiting for a cache-version change.
- PR #176 merged at `1a1ef058e5eff8d1c6ea77196e2a88c066576b1a`; Site Quality / all-page audit and Pages deployment passed. Physical Android visual checks remain pending.

## REBEL V17 homepage live showcase

- `content/live-tiles.json` controls the homepage Live Tiles destinations; edit its `items` array to change title, subtitle, destination and icon.
- `content/featured-posters.json` controls the featured poster rail; each item uses an HTTPS `posterUrl`, a supported local destination and an official-trailer search query field.
- `home-live-showcase.js` renders the feeds safely and leaves the existing static homepage fallback content in place if a feed cannot load.
- `home-live-showcase.css` owns the responsive premium tile and poster presentation.
- Service-worker cache key is `rebel-official-v81-live-showcase`; feed JSON requests are network-first so published updates can appear without waiting for a cache-version change.

## REBEL V16 shared premium surface system

- rebel-v16-premium.css?v=1 is loaded by the shared app.js shell on pages that use the common app shell, including nested paths.
- The layer refines shared cards, poster tiles, feature tiles, buttons and form controls while leaving page-specific structure and artwork intact.
- It adds keyboard focus visibility, touch-device hover safeguards and reduced-motion handling.
- PWA cache: rebel-official-v80-premium-surfaces; the stylesheet is precached.
- Automated checks and live Pages deployment must pass before describing this change as released. Visual checks on real Android devices remain separate.

## REBEL V13 homepage rendering notes (merged)

- The homepage no longer downloads the unused Three.js CDN bundle: the current homepage contains no `#hero3d` canvas, and the old loader returned immediately without using the library.
- The duplicate generic reveal script is not loaded on the homepage; the existing V17 reveal system remains.
- `banner.jpg` is preloaded as the hero background.
- `home-performance.css` applies native offscreen rendering to below-fold sections and reduces expensive transforms/backdrop effects on touch-sized screens while respecting reduced-motion preferences.
- PWA shell cache: `rebel-official-v78-home-rendering`.
- PR #171 is merged to `main` and Site Quality validation passed. Live Pages deployment and physical device performance remain to be verified.

## REBEL V12 shared asset loading notes (merged)

- Shared assets injected by `app.js` use absolute GitHub Pages project paths (for example `/-rebel-official/device-optimization.js`) so nested pages do not resolve them relative to their own folders.
- Theme Studio fallback loading runs after document parsing and first checks for page-authored CSS/JS includes. This prevents a second instance from being injected on pages such as the homepage that already load Theme Studio directly.
- Homepage no longer loads a second stale Browser bridge script; `app.js` loads the current shared v2 bridge.
- PR #170 is merged to `main` and Site Quality passed. These changes are a targeted loading correctness cleanup, not a claim that all pages have completed visual or device-level performance QA; Pages deployment and device-level checks remain unverified.

# Website Guide — THE REBEL OFFICIAL

Last repository inspection: 2026-12-07.

## Production identity

- Website title: The Rebel Official | Gaming Creator, Music and Visuals
- GitHub repository: https://github.com/RebelBihta/-rebel-official
- GitHub Pages URL: https://rebelbihta.github.io/-rebel-official/
- Main branch: `main`

## Source layout

This is a static multi-page site. Root-level HTML pages are supported by shared and feature-specific CSS/JS files. Do not migrate frameworks or rename pages without checking navigation, service-worker cache lists, sitemap, PWA shortcuts and Android deep links.

Key entry points:
- `index.html` — homepage
- `config.js` — site content and profile/social configuration; keep private values out of docs and commits
- `style.css` — base site styles
- `app.js` — shared site behavior
- `theme-studio.css` and `theme-studio.js` — theme system
- `manifest.webmanifest`, `sw.js`, `pwa.js`, `offline.html` — PWA/offline support
- `sitemap.xml`, `robots.txt` — search crawler configuration

## REBEL Arcade additions

- The 21-card browser game library includes the Shooting and Sports filters with playable Target Strike and Penalty Shootout mini-games.
- Both games use the shared canvas engine, support touch/mouse input, keep local personal bests and are linked through game detail pages.
- PWA shell includes Arcade, game-detail and realm-game pages plus their required local assets for offline opening after caching.

## REBEL Music playback

- `music-library.js` provides the searchable song list, favourites and in-page playback for entries with verified official YouTube video IDs using the YouTube privacy-enhanced embed host.
- The in-page player has previous/next transport, a shuffle toggle, an upcoming queue preview, favourites and a recently-played filter; recent history is stored locally on the device.
- Published Creator Studio quotes/Shayari render in quotes.html; published music entries render in the dedicated #music feed region on music.html.
- Tracks without an approved in-page video ID continue to offer official provider search links; never scrape/download protected tracks or claim every catalogue entry is hosted by REBEL.
- Service-worker shell caching includes the Music hub and library assets, but audio/video streams are not cached.

## Main content areas observed in repository

Creator/profile: About, Profile, Contact, Social, Photography, Bike, Travel and Quotes.

Entertainment/media: Movies, Trailers, Anime, Live, Reels, Music, REBEL Player and REBEL Stream.

Gaming: Gaming, Arcade, Game Details, Realms, AAA showcase and individual games including 2048, Flappy, Snake, Tic-Tac-Toe, Street Racer, Traffic Dodge, Police Escape, Neon Drift and other game pages.

Creator/admin: Creator Studio, Source Studio, Admin, Memory and Community.

This is a source-tree inventory, not a statement that every external feed, embedded title or backend feature is fully operational.

## Installed PWA updates

- `pwa.js` detects a waiting service worker in an installed standalone PWA and presents an Update Now / Later prompt.
- The PWA registration/update client is included on the main visitor pages (including Search, Music, Quotes, Arcade, Creator Studio, game details and media pages) so navigation does not drop the update prompt lifecycle.
- `sw.js` waits for the user's Update Now action before activating an existing app's replacement worker, then the PWA reloads under the new controller.
- The APK release manifest is fetched network-only by the service worker so update metadata is not stuck in an old cache.
- First install remains automatic; browser visitors are not shown the installed-app update dialog.

## Unified search

- `search.html`, `search.css` and `search.js` provide unified search for pages, movies, anime, official live destinations, music, games and published Creator Studio feed entries.
- Search dynamically indexes existing Movies, Anime, Arcade and Live pages via same-origin fetch + DOM parsing; it does not create duplicate catalogues or claim that a provider stream is playable.
- Movie results use the existing provider handoff, anime results use existing official-trailer/discovery links, games launch their existing game detail pages, and live results open existing official destinations.
- Search supports category filters, year/genre refinements only where real metadata exists, and up to eight device-local recent searches with a clear-history action. No account or cross-device sync is implied.
- Search uses standard keyboard, touch and Android TV D-pad focus/navigation; physical TV testing remains a separate QA task.
- Homepage navigation links to Search; the Android app's native search dialog opens this same internal page.
- `sitemap.xml` and the PWA service-worker shell include the search page and its assets.

## Unified My Entertainment Library

- `my-list.html`, `my-list.css` and `my-list.js` provide one local-first library for saved Movies, Anime, Music and Live TV items, plus a Recent view.
- The library reads the existing storage formats in place: `rebel-my-list-v1`, `rebelMusicFavouritesV1`, `rebelMusicRecentV1`, `rebel-live-favourites-v1` and `rebel-live-recent-v1`. Existing movie and music favourites are not migrated or overwritten.
- Anime now has local save/unsave and recently opened history. Cinema title detail views record recently opened titles. Search history and Entertainment Home recently opened sections also appear in the Recent view.
- Removing an item in the unified library updates its original local list. Clear Current View only clears the active category; all data remains browser/device-specific and is not cloud-synced.
- The page includes responsive phone/desktop layouts, keyboard focus styles, reduced-motion support and standard D-pad-compatible controls. Physical Android / PC / Android TV testing remains pending.
- PWA shell cache is `rebel-official-v57-unified-library` and includes `my-list.css?v=2` and `my-list.js?v=2`.

## Theme system

The repository contains `theme-studio.css` and `theme-studio.js`; the Android app guide documents seven native theme labels from the Android README. Verify the actual website theme names, persistence, per-page coverage and responsive behavior in code before altering or advertising exact theme parity. Liquid Glass is a requested/recorded design direction and is listed in the Android theme set.

## Content editing

- Start by reading comments and schema in `config.js`; it is intended as a central settings/content file.
- Images referenced by the site should be checked against actual tracked assets and paths.
- Do not add commercial songs, films or other copyrighted media files unless the project has rights. External links/embeds must respect provider restrictions and DRM.
- Keep SEO metadata, canonical URLs, sitemap and robots directives synchronized when adding/removing public pages.

## Local validation

Run the repository workflow check from the repository root with Node.js 20:
```sh
node scripts/validate-site.mjs
```
The GitHub Actions workflow `.github/workflows/site-quality.yml` runs this on pushes to `main`, pull requests and manual dispatch.

## Change checklist

- [ ] Check links and navigation on desktop and mobile.
- [ ] Check page-specific script/style dependencies.
- [ ] Update `sitemap.xml` and relevant SEO tags when needed.
- [ ] Update PWA manifest/service-worker cache references when needed.
- [ ] Test Android WebView compatibility for changed pages.
- [ ] Update this guide and `CHANGELOG.md`.

## REBEL Cinema — Goldmines Edition

- `goldmines.html` is the dedicated Goldmines Telefilms movie collection page, linked from `movies.html`.
- `goldmines.css` contains its responsive black/red/gold presentation; `goldmines.js` contains the searchable/filterable catalogue and in-page YouTube player.
- Add titles only after verifying that the video is an official upload from the Goldmines Telefilms channel. Update the `movies` array in `goldmines.js` with the video ID and metadata.
- The page embeds official YouTube playback; embedding restrictions, availability, ads, age gates and login requirements remain under YouTube's control. Never download/rehost copyrighted films or bypass platform controls.
- See `REBEL-CINEMA-GOLDMINES.md` for the initial catalogue and QA checklist.


## REBEL MOVIES player controls (batch integration)

- `rebel-player-ux-v2.js` adds persistent playback speed from 0.5× to 2× and volume for the native REBEL video element.
- Keyboard controls while the player modal is open: Space toggles play/pause, Left/Right seeks 10 seconds, M toggles mute. Inputs/selects/buttons retain normal keyboard behavior.
- Buffering, playing and media error states update the player status text. Only configured authorised HTTPS MP4/HLS sources are used; no source scraping or provider bypass is added.
- The PWA home-screen manifest includes a Music Zone shortcut. Service-worker cache version must be bumped when local shell assets change.


## Category architecture — 2026-12-06

- `explore.html` is the visitor-facing category directory and the single index for the main site areas.
- The four top-level categories are Entertainment (watch), Gaming (play), Music & Creator (listen/create), and REBEL & Community (connect).
- The homepage primary navigation is intentionally reduced to Home, Explore, Search, Movies, Gaming, Music, REALMS and Download App. Secondary destinations remain accessible from Explore.
- Keep feature pages in their existing paths; this is an information-architecture change, not a file migration. Do not rename pages or break deep links.


## Premium OTT visual layer — 2026-12-06

- Added `premium-ott.css` to the homepage and REBEL Movies page for a shared premium streaming-inspired visual language: dark cinematic surfaces, glass navigation, horizontal snap rails, poster depth, hover lift and responsive mobile shelves.
- Added `ott-motion.js` for restrained pointer-based 3D card tilt, hero parallax and reveal-on-scroll. It respects reduced-motion settings and does not autoplay audio/video.
- Updated the PWA shell cache to include the new assets and Explore category hub. Existing source pages, provider embeds and playback logic remain intact.
- This is an original REBEL visual implementation inspired by common OTT interaction patterns, not a copy of Netflix, JioHotstar or Prime Video branding/assets.


## REBEL CINEMA OTT homepage — 2026-12-06

- Added a featured-title carousel to the REBEL Movies spotlight with previous/next controls, accessible slide labels, and mobile swipe navigation. It uses existing editorial catalogue cards and poster artwork.
- Added responsive horizontal shelves for Continue Watching (only when this browser has saved playback progress), Action & Adventure, Sci-Fi & Fantasy, and Thriller & Horror.
- Shelf cards delegate to the existing movie-card click handler, preserving the existing REBEL Player/provider flow. Resume progress is read from the existing `rebel-watch-*` localStorage keys; no progress is fabricated or synced across devices.
- Added CSS/JS to the PWA shell. Existing external catalogue embeds and provider playback remain unchanged.


## Premium title details — 2026-12-06

- Added a cinematic detail panel to the existing REBEL Player modal, using the selected catalogue card's poster, title, year, genre and description. It does not invent cast/crew or ratings.
- Added a device-local My List using `rebel-my-list-v1` in localStorage, with add/remove toggle and storage-failure feedback.
- Added related-title shortcuts based on matching genre metadata. Existing player source selection and provider controls remain in place.
- Added responsive styling and PWA shell precache entries. My List is local to the current browser/device; no account sync is implied.


## REBEL CINEMA My List

- `my-list.html` displays titles saved from the movie details panel using the `rebel-my-list-v1` local-storage key.
- Saved records include the title ID, title, available catalogue metadata, provider URL, poster URL and save timestamp. Existing saved records without a poster remain readable with a title fallback tile.
- Visitors can remove individual titles, clear the local list, and switch between newest-first and oldest-first ordering.
- The list is browser/device-local and is not account-synced. Provider links open the saved provider URL; REBEL does not claim provider availability.
- Movies navigation, Explore Entertainment shortcuts and the PWA shell link to the new page. The detail script now stores poster URLs for newly saved titles.


## REBEL CINEMA in-page video playback

- `movies.html` includes the REBEL native HTML5 video player with MP4 and HLS (.m3u8) support, HLS.js where needed, subtitle tracks, fullscreen/landscape request, and device-local Continue Watching position.
- `movie-sources.json` maps catalogue movie IDs to direct HTTPS media URLs. The repository's current manifest is intentionally empty; therefore no catalogue movie is currently playable through the native player until an authorized source is supplied.
- `source-studio.html` is the phone-friendly local editor/exporter for this manifest. It accepts direct HTTPS MP4/HLS URLs and optional WebVTT subtitles, then exports JSON for a repository commit. A catalogue/watch-page URL is not a video source.
- Bingr's in-page iframe is a separate provider-owned embed attempt. Playback can be blocked by provider frame policy, login, ads or DRM; REBEL cannot bypass those controls. Do not copy streams from NetMirror or other unauthorized catalogues.
- Service worker cache v41 includes Source Studio and the REBEL smart-player helper; streamed media and third-party pages remain uncached.


## Quality-check maintenance — 2026-12-06

- `scripts/validate-site.mjs` checks the current service-worker cache identifier and current theme-layout and Goldmines asset versions. Do not pin the validator to an obsolete historical cache name; when `sw.js` advances, update the expected current cache identifier in the validator in the same change.
\n\n## NetMirror portal integration — 2026-12-06\n\n- Added `netmirror.html`, a REBEL-branded portal that attempts to display `https://netmirror.gold/` in a standard iframe without extra sandbox restrictions and provides a direct external fallback.\n- Added entry points from REBEL MOVIES and Explore > Entertainment; added the page to the sitemap and PWA shell (cache v44).\n- Latest compatibility pass removed the extra iframe sandbox and changed the referrer policy to a normal strict-origin policy; the PWA cache is v44 so browsers fetch the revised page.
- Embedded playback is only possible if NetMirror itself permits iframe loading and video playback in that context; server-side `X-Frame-Options` or CSP `frame-ancestors` restrictions cannot be overridden by the REBEL page. If it blocks framing, use the direct-site link; no frame restrictions, DRM, login gates or stream protections are bypassed.\n- The portal does not scrape, copy, proxy, download, or re-host third-party streams. No NetMirror movie stream is represented as a REBEL-hosted source.\n

## REBEL CINEMA discovery filters — 2026-12-06

- Added responsive combined search and filters for the featured REBEL movie collection: genre, release year, language metadata (when supplied), and sort by featured order/title/year.
- Genre and year options are generated from the existing card metadata. Language filtering is automatically enabled when `data-language` tags exist; current featured cards do not provide language tags, so the language control clearly reports that metadata is unavailable rather than guessing.
- Added a live result count, clear-filters control and a no-results state. The filters operate on the local featured collection; the full Bingr catalogue remains an external destination.
- Added `rebel-cinema-filters.css` and `rebel-cinema-filters.js`; advanced the service-worker shell to cache v43 and included both assets.


## REBEL CINEMA authorized source-to-player handoff — 2026-12-06

- The title details panel now has a dedicated **Play in REBEL Player** action. It opens the existing native player modal for that exact catalogue card and loads the matching movie ID from `movie-sources.json`.
- Source selection, MP4/HLS playback, subtitle tracks, resume position, fullscreen and provider fallback continue to use the existing player implementation; no second player or duplicate source store was introduced.
- The manifest remains intentionally empty until the owner adds direct HTTPS MP4/HLS URLs they own or are explicitly authorized to stream through Source Studio. A provider/watch-page URL is not accepted as a native media source.
- If no authorized source exists, the player clearly reports that none is configured and retains the external provider option. No third-party stream extraction, proxying, DRM bypass or re-hosting is performed.
- Updated the PWA shell and advanced its cache to v45; updated the site validator and this guide.


## REBEL LIVE Hindi IPTV directory — 2026-12-06

- Added a **Load Hindi Channels from GitHub** control to `live.html`. It fetches the public India M3U playlist from the Free-TV/IPTV GitHub repository and filters a curated allowlist of Hindi/India channels.
- Direct HTTPS HLS (.m3u8) entries are handed to the existing REBEL HLS player. Official YouTube live/channel URLs open on YouTube instead of being falsely treated as native HLS streams.
- Includes source-playlist link and explicit availability/rights notes. The upstream playlist is community-maintained, may change or contain unavailable streams, and is not a guarantee of playback or a rights endorsement by REBEL. Do not add paid channels or bypass DRM, login, geo-blocking or provider restrictions.
- Updated Live TV assets, PWA shell cache to v46, validator, and this guide.


## REBEL LIVE iptv-org Hindi IPTV — 2026-12-06

- The Hindi channel loader now uses iptv-org's public Hindi-language playlist at `https://iptv-org.github.io/iptv/languages/hin.m3u`, rather than the previous Free-TV India list. The user-supplied all-channel master playlist is linked as the source reference at `https://iptv-org.github.io/iptv/index.m3u`.
- Parses M3U entries, de-duplicates URLs, and sends direct HTTPS HLS streams to the existing HLS.js/native HLS player. Official YouTube live URLs open on YouTube. Non-HLS/non-YouTube entries are skipped.
- Playlist is community-maintained; streams may be offline, geo-restricted, CORS-blocked or unavailable. Inclusion in a public playlist is not a guarantee of broadcaster authorization or uninterrupted playback. REBEL does not bypass DRM, login, geo-blocks or provider controls; use only streams the viewer is entitled to access.
- Updated Live TV script references, PWA shell cache to v47, validator, and this guide.


## REBEL LIVE India IPTV playlist fix — 2026-12-06

- Switched the primary public playlist to iptv-org's India country playlist: `https://iptv-org.github.io/iptv/countries/in.m3u`; the Hindi-language playlist remains a documented alternative.
- Fixed the M3U parser's line splitting to handle actual CRLF/LF newlines. The previous escaped regular expression could leave the playlist as one line and produce an empty channel list.
- Updated the loader label, source link, validator and PWA shell cache to v48. Only HTTPS HLS `.m3u8` and YouTube entries are offered; unsupported formats are skipped.
- This does not guarantee stream availability or authorization. Browser CORS, broadcaster restrictions, offline sources and device codec support may still prevent playback.


## REBEL LIVE browser-fetch hardening — 2026-12-06

- The India country M3U remains primary; if it contains no supported HTTPS HLS/YouTube entries, the loader tries the Hindi-language M3U as a fallback.
- Fetch now explicitly uses CORS mode, omits credentials, requests M3U/plain text, and reports the actual HTTP/network/CORS failure class in the status line.
- If browser CORS blocks both public playlists, the UI directs the visitor to open/download the source M3U and import it locally. No third-party proxy or access-control bypass is used.
- Removed duplicated Live TV CSS rule block and corrected India/Hindi source labels.


## REBEL LIVE playback visibility and playlist fallback — 2026-12-06

- Fixed a CSS visibility bug that hid the HTML5 video element whenever HLS.js attached a MediaSource without setting a `src` attribute; the player is now visible for HLS playback.
- The channel loader now tries the official GitHub Pages playlist, GitHub raw mirror, jsDelivr mirror, and Hindi playlist mirrors in sequence to reduce dependence on a single cross-origin host.
- M3U parsing now retains supported HTTPS HLS, DASH, and common file streams, as well as official YouTube URLs. HLS uses HLS.js/native HLS; DASH uses dash.js; common file formats use the browser video element. Unsupported MPEG-TS entries are identified rather than misrepresented as playable.
- Updated Live TV assets and PWA cache to v49. Actual channel availability, stream CORS, DRM, geo/login restrictions and device codecs remain upstream-dependent and are not bypassed.


## REBEL LIVE channel search — 2026-12-06

- Added instant search above the loaded channel list. It filters current India/Hindi/imported M3U entries by channel name and M3U group/category as the user types.
- Added live match/total counts and a clear no-match message; channel selection and existing stream handling remain unchanged.
- Search is local to the playlist already loaded in the browser; it does not fetch a new catalogue or alter stream URLs.
- Updated Live TV asset versions, PWA shell cache and automated validation checks.


## REBEL LIVE channel hub — 2026-12-06

- Displays channel logos from M3U tvg-logo metadata with HTTPS-only lazy-loaded images and initials fallback.
- Adds category chips from M3U group-title metadata and All, Favourites and Recent views. Search combines with the selected view/category filters.
- Favourites and up to 30 recently selected channels are stored locally on the current browser/device; they are not synced. Recent records selection, not successful playback.
- Updated Live TV assets, PWA cache and automated validation. Stream rights and availability remain upstream-dependent; no scraping or access-control bypass is added.


## REBEL LIVE channel sorting — 2026-12-06

- Added a channel sort selector with Playlist order, Name A–Z, Name Z–A and Stream type options.
- Sorting applies to the currently loaded playlist and composes with search, category, favourites and recent filters; the default preserves source playlist order.
- Updated Live TV asset versions and PWA shell cache to `rebel-official-v52-live-channel-sorting`; extended automated validation and project documentation.
- No streams or channel records were added; availability and access rights remain dependent on each listed source.


## REBEL LIVE EPG, language and quality filters — 2026-12-06

- Added XMLTV EPG import by HTTPS URL. The browser parses programme entries and displays NOW / NEXT only when playlist `tvg-id` matches an XMLTV channel ID. No programme data is fabricated; unmatched channels show no guide listing.
- EPG requires a user-supplied authorised XMLTV endpoint with browser CORS access. Plain `.xml` feeds are supported; compressed `.xml.gz` feeds are not decompressed in-browser. iptv-org/epg provides guide-generation tools and source configuration, not a guaranteed single hosted India XMLTV URL.
- Added language filtering using explicit `tvg-language` metadata first, then conservative channel-name/group hints. Unknown language remains included under All languages.
- Added HD / SD / Unspecified filtering based on explicit resolution/quality hints; unlabelled channels are never guessed as HD or SD.
- Updated live.css v7, live.js v9, PWA cache `rebel-official-v53-live-epg-language-quality`, automated validation and project handoff notes. Source metadata and stream availability remain upstream-dependent.


## AdSense readiness and original editorial content — 2026-12-06

- `rebel-journal.html` is the original REBEL editorial hub. It currently contains three practical guides: choosing a balanced gaming setup, planning a cinematic mobile reel, and a general pre-ride motorcycle checklist.
- `privacy.html` and `terms.html` provide visitor-facing policy pages. Review the privacy text against the exact analytics, hosting, contact and advertising providers actually enabled before relying on it as legal compliance.
- `adsense.js` is a guarded AdSense loader. It loads Google's official AdSense script only when `window.SITE.adsenseClientId` in `config.js` contains a valid `ca-pub-XXXXXXXXXXXXXXXX` publisher ID. The current value is intentionally blank until the owner supplies their ID.
- The homepage and REBEL Journal load this guarded script. No ad requests are sent while the publisher ID is blank. No placeholder `ads.txt` line is published; create the file only with the exact seller line supplied by AdSense for the owner's account.
- To connect: add `https://rebelbihta.github.io/-rebel-official/` in AdSense Sites, copy the publisher ID from the account, add it to `config.js`, commit, then request review in AdSense after the code is live. Complete payments/profile tasks in the account.
- Google reviews the whole site; adding a script or articles does not guarantee approval. Before requesting review, audit third-party video/movie/TV/embed pages, remove misleading availability claims, and keep monetisation off pages with unlicensed or non-content material.
- Do not click own ads, ask others to click, buy traffic or use click-exchange/autosurf services. AdSense activation and ads.txt status must be checked in the owner's account.


## Google AdSense publisher integration — 2026-12-06

- Configured the owner-supplied public publisher ID `ca-pub-1172629988143668` in `config.js`; the existing guarded `adsense.js` loader now activates on pages that include it.
- Added root `ads.txt` with the matching Google seller authorization line: `google.com, pub-1172629988143668, DIRECT, f08c47fec0942fa0`.
- The homepage and REBEL Journal load the guarded AdSense loader. No ad-unit slot IDs were supplied, so no manual ad units were fabricated; enable Auto ads or create ad units in the AdSense account after the site is added and verified.
- GitHub Pages project-site path means the file is expected at `https://rebelbihta.github.io/-rebel-official/ads.txt`; confirm AdSense's requested domain/path and site verification for the exact property added in the account.
- Publisher code presence is not content originality or approval. AdSense review, ads.txt crawl, and actual ad serving remain pending.


### AdSense verification follow-up — 2026-12-06

- Fixed script execution order on the homepage: the supplied AdSense verification snippet is now directly in the document `<head>`. Previously `adsense.js` ran before `config.js` defined `window.SITE`, so its guarded loader exited without loading the AdSense script.
- The AdSense snippet now uses publisher ID `ca-pub-1172629988143668` exactly as supplied by the site owner.
- Important hosting limitation: this is a GitHub Pages project site at `/ -rebel-official/` (without the space: `/-rebel-official/`). Its `ads.txt` is published under that project path, not guaranteed at the host root `https://rebelbihta.github.io/ads.txt`. AdSense's site property and verification crawler must match the actual hosted property; if Google requires root-level `ads.txt` or a top-level domain, GitHub Pages subdomain/path hosting may not satisfy that requirement.
- Wait for GitHub Pages deployment, then retry AdSense verification. Do not claim approval or ad serving until AdSense confirms it.

## Device optimization layer — 2026-12-06 (development)
- Shared assets: `device-optimization.css?v=1` and `device-optimization.js?v=1`, injected by `app.js` for pages using the core app shell.
- Android: minimum 44px primary touch targets, 16px form controls to avoid mobile browser zoom, safe horizontal overflow and touch-friendly horizontal shelves.
- Tablet: intermediate grid breakpoints.
- PC: wider content container and desktop interaction sizing.
- Android TV / Google TV: user-agent class `rebel-tv`, larger typography and navigation, visible focus ring, spatial Arrow-key navigation, Enter activation, and Escape/Back handling for open dialogs/menu.
- PWA cache key: `rebel-official-v54-device-optimization`.
- This is progressive enhancement. Pages without `app.js` do not receive the shared device layer. Physical-device testing is still required; do not claim universal TV/browser compatibility based only on code.


## REBEL Entertainment Home — first entertainment-first implementation

- `entertainment.html` is the unified entertainment landing page for Movies, Anime, Live TV and Music. It is linked from the homepage primary navigation and PWA shell.
- `entertainment-home.css` provides a responsive cinematic hero and four category cards with keyboard-visible focus; the layout collapses for mobile and remains link-first for Android TV remote navigation.
- `entertainment-home.js` records the last category opened from this hub in `rebel-entertainment-recent-v1` localStorage and provides a clear-history action. This is device-local and is not cross-device sync.
- The page routes to existing media destinations; it does not claim to host content, invent catalogue entries, or guarantee provider playback.
- PWA cache key advanced to `rebel-official-v55-entertainment-home`; sitemap includes the new page.
- Automated checks and deployment are pending. Physical Android / PC / Android TV testing has not been performed.


## REBEL Series Zone

- `series.html` is the dedicated Web Series discovery hub linked from Entertainment Home and the main homepage.
- The initial catalogue indexes free/advertising-supported official releases from MX Player by Prime Video and TVF's verified YouTube channel.
- It includes verified official playlist collections (for example Case Toh Banta Hai, Crimes Aaj Kal, Love Adhura, Playground S4, Battleground S1, Hip Hop India S2 and Rise and Fall S1) plus complete TVF Season 1 episode guides for Aspirants and Kota Factory.
- Episode actions open publisher-channel search pages rather than hosting, scraping or re-uploading media. The catalogue must not imply that a search result is a direct episode URL or that every season is free.
- Free availability, regional access, account requirements and playlist contents can change. Verify official provider pages before expanding or refreshing counts. Never link pirated copies or bypass paid access.
- The initial data is static and does not require an API key, paid service or backend. Automated live catalogue synchronization is not implemented.


## 2026-12-07 — Movie Box provider shortcut: Zoryva (development)
- Added `https://zoryva.me/` as a fifth provider card in the existing Movie Box shelf on `movies.html`.
- Selecting ZORYVA routes through `rebel-browser.html?url=...`, opening the destination in the website's REBEL inbuilt browser rather than a separate tab.
- Preserved all four existing Movie Box provider links and the existing redirect/browser flow. Updated the script cache version to v2.
- This is a navigation shortcut only; Zoryva controls its own content, playback, availability, login, ads and embedding restrictions. No scraping, proxying or access-control bypass was added.
- **Status:** source change on a development branch; automated validation, PR review, merge and live deployment remain pending.


## REBEL MOVIE HUB — external provider shortcuts (2026-12-07)
- Movies page brand: **REBEL MOVIE HUB**.
- **Movie Box** shelf has exactly four links supplied by the owner: movibox.net, movieboxhd.net, themoviebox.xyz and movieboxonline.net.
- **ZORYVA STREAM** is an independent standalone shelf, separate from Movie Box, linking to zoryva.me.
- Provider cards open through the site's REBEL inbuilt browser using the validated `rebel-browser.html?url=` redirect route.
- These are navigation shortcuts only. Provider content, playback, ads, access, sign-in and iframe support are controlled by each external website.


## REBEL CONNECT foundation

- `connect.html` provides the responsive REBEL CONNECT entry page; `connect.css` supplies its dark cinematic interface and `connect.js` keeps unconfigured controls fail-closed.
- `REBEL_CONNECT_PRIVACY.html` explains intended retention boundaries; `docs/REBEL_CONNECT_PLAN.md` is the implementation/security source of truth.
- The page is linked from main navigation, listed in `sitemap.xml` and included in the PWA static shell.
- This is not yet a working messenger: OTP, chat and calling remain disabled until providers are provisioned and security acceptance tests pass.


## Homepage directory and REBEL Browser routing — 2026-12-07

- `index.html` now surfaces the major existing destinations in the REBEL Universe directory. The dedicated `explore.html` remains the full category directory.
- `rebel-v11-home.css?v=1` styles the responsive homepage cards.
- `rebel-browser-bridge.js?v=2` routes external HTTP(S) anchors through `rebel-browser.html?url=...` on shared app-shell pages. Same-origin navigation, downloads and native protocol links are excluded; use `data-no-rebel-browser` or `data-rebel-browser="off"` to opt out. Providers can block iframe embedding.
- PWA cache key is `rebel-official-v76-home-browser` and includes the Browser page, bridge and homepage CSS.


## V14 maintenance notes
The all-page audit is executed in GitHub Actions as part of Site Quality. It checks static HTML source and local file references; it does not emulate mobile browsers or replace manual checks on Android. Review warning output and remediate only confirmed defects, preserving page-specific designs and features.


## REBEL V15 mobile layer (merged + deployed)

PR #174 is merged to `main` at `b30fafa37d0adda68b4e39d96e4b517fe9d570c9`. Site Quality run 47878984952 and GitHub Pages deployment run 47878983054 passed. V15 source snapshot artifact is available from the Site Quality workflow run.

The shared `device-optimization.css?v=2` adds mobile navigation scroll containment, safe-area handling, horizontal rail ergonomics, and dock/content spacing. It is loaded through the shared `app.js` fallback and precached by the PWA shell under `rebel-official-v79-mobile-premium`. The Android TV navigation script and page-specific styles remain in place. This is a CSS-level responsive enhancement; it does not claim visual browser or physical-device testing.
