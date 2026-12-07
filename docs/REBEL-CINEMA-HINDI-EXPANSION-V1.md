# REBEL CINEMA — Hindi Movie Expansion V1.1

Date: 2026-12-07
Branch: `feature/rebel-cinema-hindi-movies-v1-2026-12-07`

## What changed
- Added a dedicated HINDI FREE CINEMA shelf to the existing `movies.html` page.
- Added 39 catalogue entries (36 existing-audit entries plus 3 newly verified official Goldmines uploads) based on the repository's existing `docs/REBEL-CINEMA-CATALOGUE-AUDIT.md` rights-holder verification list.
- Includes Hindi originals and officially Hindi-dubbed films from Shemaroo, Rajshri and Goldmines-owned channels.
- Added three additional official Goldmines Hindi-dubbed full-movie uploads: Mersal (2026), Policewala Gunda / Gabbar Singh (2012), and Maayajaal / Sowkarpettai (2016). Their source video IDs were checked against Goldmines' verified channel metadata and official upload descriptions.
- Added title/genre/studio search, Hindi vs Hindi-dubbed filters, poster thumbnails, and an in-page YouTube privacy-enhanced player.
- Player supports fullscreen and requests landscape orientation where the browser allows it.
- Existing movie catalogue, movie-source JSON, cards, and player are preserved. This is an additive feature.

## Playback and rights
- Videos are embedded from their recorded official publisher YouTube video IDs. REBEL does not download, rehost, proxy, or bypass YouTube playback.
- The YouTube player remains responsible for ads, availability, embed permissions, account requirements, regional restrictions and removal.
- A visible YouTube fallback link is provided if a publisher disables embedding.
- This catalogue reflects the source-attribution audit; it is not a guarantee that every upload remains playable in every country or on every device.
- Do not add third-party mirrors or unauthorised direct media URLs.

## Newly added source references
- Mersal (Hindi): https://www.youtube.com/watch?v=0DLIN6uYdLA
- Policewala Gunda / Gabbar Singh (Hindi): https://www.youtube.com/watch?v=9A1NMXDT1ss
- Maayajaal / Sowkarpettai (Hindi): https://www.youtube.com/watch?v=-B9pqcjPYVk

## QA still required
- Verify every video ID manually in the live India YouTube app/browser.
- Test embeds on Android Chrome, Android WebView/app, desktop and Android TV.
- Confirm orientation/fullscreen behavior on target devices.
- Confirm existing movie cards, search, details modal, source studio and current player still work.
- Run repository CI and review the PR before merging.

## Rollback
Remove the `rebel-hindi-movies.js` script reference from `movies.html` and delete the added JS file. Existing movie content is untouched.
