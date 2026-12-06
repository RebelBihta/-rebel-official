# Website Guide — THE REBEL OFFICIAL

Last repository inspection: 2026-12-06.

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

- `search.html`, `search.css` and `search.js` provide the internal search experience for pages, music discovery, games and published Creator Studio feed entries.
- Homepage navigation links to Search; the Android app's native search dialog opens this same internal page.
- `sitemap.xml` and the PWA service-worker shell include the search page and its assets.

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


## REBEL MUSIC search and playback

- The Music page searches using the official YouTube Data API v3 and plays selected public, embeddable videos inside the page using YouTube's privacy-enhanced embed player.
- Configure `window.SITE.youtubeApiKey` in `config.js` with a Google Cloud API key that has YouTube Data API v3 enabled. Restrict the key to HTTP referrers for `https://rebelbihta.github.io/*` and restrict its API access to YouTube Data API v3. Never commit a private server credential.
- Without a configured key, the page displays a setup message and search is unavailable. API quota, video owner embed settings, region restrictions, account requirements and ads remain controlled by YouTube.
- Videos that the API identifies as private or non-embeddable are filtered out. Some playback restrictions may only become visible after the official iframe loads.
- Test with a restricted key on Android Chrome and desktop before merging/deploying. The static catalogue is intentionally removed so unverified tracks are not advertised as playable.
