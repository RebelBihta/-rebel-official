# V10 Final Batch Build — Scope and Release Gates

Date: 2026-12-06
Development branch: `v10-final-build-20261206`
Production baseline: `main` at `879f98967cf046c5cce36ef28ae5c2800f26098f`

## Working rules

- Preserve all existing website pages, feature code, content, SEO metadata, app source and historical ZIP archives.
- Do not represent unsupported media embeds, third-party services, online multiplayer, or external-site iframe playback as guaranteed.
- Do not publish an APK or claim an in-place update unless signing continuity and a successful device install are verified.
- Keep the canonical repository as the source of truth and document each implementation change.

## Current batch: Theme Studio global layout v2

- Seven existing visitor themes remain: REBEL RED, ROYAL GOLD, CYBER NEON, MIDNIGHT, PURE LIGHT, EMERALD and LIQUID GLASS.
- Four composition profiles are mapped to those themes: Luxury Editorial, Gaming HUD, Minimal and Cinematic.
- The layout stylesheet is dynamically loaded with cache version 2 and reports ready/error state on the document root.
- The shared layout CSS covers common site structures and cards in addition to existing cinema/arcade components.
- Theme Studio cache-busting URLs refreshed across 33 theme-enabled site pages, including creator, entertainment, gaming, realms, search, player and offline pages. Standalone mini-games and Goldmines are intentionally not force-wrapped in the shared theme shell.
- PWA cache bumped to `rebel-official-v26-theme-layouts-v2`.

## Full release scope

1. Audit all 51 HTML pages and their local asset references.
2. Validate seven theme choices across all pages where Theme Studio is installed.
3. Audit REBEL ARCADE, REALMS, games, REBEL CITY and Android touch controls without replacing real launch targets with mock actions.
4. Audit Music Hub and its provider playback constraints; do not promise playback inside the site where YouTube Music or another provider blocks embedding.
5. Audit REBEL Movies, Goldmines catalogue and player integrations; preserve official source links and provider restrictions.
6. Audit REBEL Browser iframe limitations and keep the external-open fallback.
7. Audit Android update manifest, notification flow, APK URL and signing/install mode.
8. Run website quality checks and Android CI; record real workflow IDs and results.
9. Update documentation, changelog, inventory, testing evidence and backup manifest.
10. Produce a final versioned source archive from the full GitHub Actions checkout after validation; publish it as a 30-day workflow artifact with a SHA-256 sidecar; never overwrite existing archives.

## Release gates

- Automated site validator passes.
- GitHub Pages build/deployment succeeds for the exact release commit.
- Android CI build succeeds; physical-device installation remains a separate check.
- Phone and desktop visual smoke tests are recorded, including theme persistence and page navigation.
- No broken local asset references or syntax/JSON errors.
- Manual/provider-dependent features are clearly labeled if they cannot be verified.

## Current status

Theme Studio v2 implementation is on the development branch. CI, production merge/deployment, complete page-by-page visual review, Android physical-device testing and final ZIP generation are **pending**. A branch or pull request is not a production release.


## Seven distinct theme layouts — final refinement

- The seven Theme Studio choices now map one-to-one to seven composition profiles: REBEL RED → Cinematic; ROYAL GOLD → Luxury Editorial; CYBER NEON → Gaming HUD; MIDNIGHT → Monochrome Editorial; PURE LIGHT → Minimal; EMERALD → Organic Forest; LIQUID GLASS → Translucent Glass.
- Added dedicated Midnight, Emerald and Glass layouts rather than reusing the Cinematic profile for those themes.
- Theme stylesheet URL: `theme-layouts.css?v=3`; Theme Studio script cache version: `v=10`; PWA cache: `rebel-official-v27-seven-distinct-layouts`.
- All 33 theme-enabled pages receive the new script cache version. Automated validation now expects seven distinct layout profiles.
- This refinement is on branch `v10-seven-distinct-themes-20261206`; CI, merge, Pages deployment and archive generation are pending.


## Final status — seven unique layouts

- PR #96 merged to main at `f9cd0b8412be09093914623d1453bafb74e3084d`.
- All seven Theme Studio choices now map to seven unique composition profiles.
- Site quality checks and GitHub Pages build/deployment passed (runs `47653221360` and `47653220283`).
- Final V10 source snapshot artifact ID `15989416186`; SHA-256 of inner ZIP: `338d16b85142160cda5dc4d0b4cbba13c6114ab93e818a7745f19077bc84b762`.
- Real-device and manual page-by-page visual review remain outstanding and must not be marked passed.

