# THE REBEL OFFICIAL — Entertainment-First Roadmap

**Decision recorded:** 2026-12-06  
**Status:** P1 Entertainment Home merged and deployed; P1 Unified Entertainment Search merged to main; P1 My Entertainment Library active on a review branch.  
**Budget:** Strictly ₹0 / free-only.

## 1. Owner decisions

- Product direction: **Entertainment-first**. Prioritize discovery and consumption of entertainment across movies, anime, live TV, music and related experiences.
- Budget ceiling: **₹0**. Use only free/open-source tools, existing GitHub Pages hosting, browser-native capabilities and genuinely free tiers that do not require paid upgrades.
- Do not introduce subscriptions, paid APIs, paid hosting, paid media catalogues, paid SDKs or paid automation.
- If a proposed feature cannot be delivered reliably within ₹0, mark it as deferred or unavailable; do not quietly add a cost or promise a fake capability.
- **Creator Tools:** skipped as a new roadmap initiative. Preserve existing Creator Studio and its data/features; do not expand it unless the owner later asks.
- **New Security & Reliability feature initiative:** skipped. Do not create a separate feature workstream; preserve existing essential protections and routine project quality checks.
- **AdSense / monetization:** skipped for this planning direction; do not spend roadmap effort on ad integration or monetization unless the owner changes this decision.
- Preserve existing pages, working player behavior, local user data, app package identity, release backups and historical project records.

## 2. Product direction

Build an entertainment-first REBEL experience across the existing website and companion Android app, with responsive support for Android mobile, PC and Android TV / Google TV. Start with the user journey and navigation, not a large rewrite.

## 3. Proposed feature roadmap

These are proposals, not commitments or implementation claims. Audit the current main branch and relevant development branches before coding. Reuse existing functionality rather than duplicating it.

### P1 — REBEL Entertainment Home
- One entertainment landing page with clear Movies, Anime, Live TV and Music entry points.
- Featured / recently added shelves using only real catalogue entries.
- Continue Watching / Resume shelf only where actual local playback progress is available.
- Clear unavailable, external-provider and embed-restricted states; no fake play availability.

### P1 — Unified Entertainment Search
- Search movies, anime, live channels, music and entertainment pages from one interface.
- Filters by content type, genre, language and year only where real metadata exists.
- Recent searches stored locally with a clear-history option.
- Keyboard, touch and Android TV remote / D-pad operation.

### P1 — My Entertainment Library
- A single place for saved movies/shows, anime favourites, music favourites and recently opened items.
- Continue Watching / Resume based only on real saved progress.
- Local-first storage; explain that data is device/browser-specific.
- Cross-device sync is deferred unless a secure, genuinely free solution is verified and approved.

### P1 — REBEL TV / Android TV Experience
- TV-first dashboard with large readable cards, focus indicators and predictable D-pad navigation.
- Direct sections for Movies, Anime, Live TV and Music.
- Remote Back / Home behavior and accessible focus order.
- Do not claim voice search or vendor-specific remote support until verified on real hardware.

### P2 — REBEL CINEMA & Anime Discovery
- Improve catalogue shelves, title details, genre/language filters and related-title discovery using verified metadata.
- Anime hub with series/season/episode organization only when accurate source data exists.
- Use official, authorized embeds or provider links; respect region, login, ads, iframe and DRM restrictions.
- No scraping, stream extraction, downloading or rehosting of third-party media.

### P2 — REBEL LIVE & Music polish
- Improve channel/track discovery, favourites, recent items and playback status using existing player foundations.
- Show EPG only when a real matching guide source is configured; never fabricate programme data.
- Music playback stays limited to user-owned, licensed, public-domain or provider-authorized media and embeds.

### P3 — Premium Entertainment UI
- Consistent cinematic visual language, subtle transitions and responsive shelves.
- Respect reduced-motion settings and keep performance suitable for lower-powered phones and TVs.
- No cosmetic rewrite that breaks existing navigation or player flows.

## 4. Suggested delivery order

1. Audit existing main and active branches against this roadmap; identify what already exists.
2. Map current entertainment pages and navigation; avoid duplicate hubs.
3. Design and implement Entertainment Home using existing components and real content.
4. Consolidate search across entertainment categories.
5. Unify local saved items / library without losing existing storage formats. (Active branch: `feature/unified-my-library-v1`.)
6. Improve Android TV navigation and entertainment dashboard.
7. Refine Cinema, Anime, Live TV and Music journeys in small reviewable batches.
8. Run available free CI checks; record browser/device tests separately. Do not claim physical TV or device QA unless actually performed.

## 5. Free-only implementation rules

- Prefer current GitHub Pages, existing repository workflows, browser APIs and local storage.
- Check free-tier limits, account requirements, usage caps, CORS, API terms and media rights before depending on any external service.
- No paid API keys, paid hosting, premium plugins, subscriptions or paid assets.
- Do not treat a free trial as a free long-term dependency.
- Do not introduce an account/backend requirement for features that can work locally.
- Any proposal that needs paid infrastructure is out of scope unless the owner explicitly changes the budget decision.

## 6. Existing capabilities to audit before implementation

The project already documents or contains parts of:
- REBEL Movies / Cinema catalogue, shelves, title details and local My List.
- REBEL Live playlist loading, search, favourites/recent, sorting and optional EPG import.
- REBEL Music discovery, official provider links/embeds, queue, transport, favourites and recent history.
- Unified Search work on development branches.
- Android mobile and Android TV launcher / remote-navigation work.
- Theme Studio, PWA caching and offline shell behavior.

These are audit targets, not a guarantee that every item is merged, deployed or device-tested. Verify exact branch, CI, deployment and device status before extending them.

## 7. Explicitly out of scope for this roadmap

- New Creator Tools / Creator Studio expansion.
- A new Security & Reliability feature programme.
- AdSense, advertising or monetization work.
- Paid services or paid upgrades.
- Fabricated catalogues, fake playback, fake multiplayer, unauthorized media access or claims of unverified device compatibility.

## 8. Decision log

| Date | Decision |
|---|---|
| 2026-12-06 | Entertainment-first product direction selected. |
| 2026-12-06 | Strict ₹0 / free-only budget confirmed. |
| 2026-12-06 | Creator Tools skipped as a new initiative; preserve existing implementation. |
| 2026-12-06 | New Security & Reliability feature initiative skipped; preserve essential existing protections and routine quality checks. |
| 2026-12-06 | AdSense / monetization skipped for this roadmap. |

**Owner confirmation / delivery log:** REBEL Entertainment Home v1 was merged to `main` as `a82b5c01980cb6d588556e1fdd28a9df529a9cec`; main quality checks and GitHub Pages deployment passed. Unified Entertainment Search v2 was merged to `main` as `441bfbfb8291e89b3d7612c8475e3f2fbd16c920`; development CI passed, GitHub Pages deployment and physical-device testing were pending at last verification. Unified My Entertainment Library is being implemented as a complete one-pass upgrade on `feature/unified-my-library-v1`; CI, merge, deployment and physical-device testing are pending.
