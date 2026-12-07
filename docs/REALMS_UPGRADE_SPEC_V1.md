# REBEL REALMS — Upgrade Specification V1

**Status:** Planning baseline locked for implementation  
**Repository:** `RebelBihta/-rebel-official`  
**Baseline branch:** `main`  
**Planning branch:** `docs/realms-upgrade-spec-v1`  
**Baseline commit inspected:** `fd30a2d804c10d8329a25102274847824d1a7672`  
**Scope:** Existing REALMS hub, realm detail pages, game discovery and current browser games.  
**Rule:** This document is a plan only. It does not change production website code or deploy anything.

---

## 1. Product vision

Turn REBEL REALMS into a premium browser-gaming universe: one cinematic gateway leading to six clearly differentiated worlds. Preserve the existing games and URLs while improving discovery, visual identity, mobile usability, loading performance and reliability.

The experience must remain usable on Android phones as well as desktop browsers. It must not depend on paid services or paid infrastructure.

## 2. Existing baseline

### Six realms and their current game catalogue

The current `realms.js` data defines 20 core playable destinations:

| Realm | Identity | Existing destinations |
|---|---|---:|
| Classic Arcade | Pixel Hall | 6 |
| Rebel City | Neon Streets | 4 |
| Norse Realm | Frostbound Kingdoms | 3 |
| Nightmare Zone | Fog Line | 3 |
| Dragon Empire | Ashen Throne | 2 |
| Galaxy X | Orbit Station | 2 |
| **Total** | **Six realms** | **20** |

The current core destinations are:

- **Classic Arcade:** Snake Challenge, Tic Tac Toe, 2048 Puzzle, Flappy Challenge, Reaction Test, Memory Match.
- **Rebel City:** REBEL CITY 3D DRIVE, Street Racer, Traffic Dodge, Police Escape.
- **Norse Realm:** Axe Throw, Rune Memory, Frost Survival.
- **Nightmare Zone:** Haunted Escape, Hidden Object, Midnight Survival.
- **Dragon Empire:** Ember Leap, Dragon Duel.
- **Galaxy X:** Gravity Drift, Meteor Shield.

Separate 3D/action experiences also exist in the repository, including Neon Drift and the Realm Operations experience. They must be audited and assigned deliberately to the correct destination or featured area before any catalogue count is changed. Do not advertise a larger total until every item is verified as playable and has one authoritative catalogue entry.

### Existing technical foundations

- `realms.html`, `realms.css`, `realms.js`: Realm hub.
- `realm.html`, `realms-v12.js`, `realms-v12.css`, `realms-v18.js`, `realms-v19.js`, `realms-v19.css`: Realm detail and visual/audio iterations; inspect actual page references before changing versions.
- `realm-game.html`, `realm-game.js`, `realm-game.css`: shared realm mini-game experience.
- `rebel-city-3d.html`, `rebel-city-3d.js`, `rebel-city-3d.css`: Three.js city driving game.
- `neon-drift.html`, `neon-drift.js`, `neon-drift.css`: Three.js racing game.
- `realm-ops.html`, `realm-ops.js`, `realm-ops.css`: 3D operations/action experience.
- `arcade.html` and arcade scripts: wider arcade entry point.
- Theme Studio and global site styles are shared dependencies.

Current code already includes six realm definitions, separate realm detail routing, per-realm particle effects, mouse card tilt, realm ambience controls, a low-effects preference and reduced-motion awareness. Some 3D pages dynamically import Three.js from a CDN and therefore need network/WebGL fallback handling.

## 3. Goals and non-goals

### Goals

1. Make the six-world hub feel like a cohesive premium game portal.
2. Give every realm a distinct visual identity and featured destination.
3. Make all game links, playable states and counts accurate.
4. Improve Android touch controls, performance and accessibility.
5. Keep existing progress/high scores and working URLs intact.
6. Preserve the wider website, Theme Studio, SEO and PWA behaviour.
7. Keep the solution compatible with a zero-cost hosting budget.

### Non-goals for this upgrade

- No fake online multiplayer, matchmaking, leaderboards or player counts.
- No paid APIs, paid hosting, subscriptions or external account requirement.
- No forced audio autoplay.
- No removal of existing games to make the redesign easier.
- No unrelated changes to the private admin panel or Instagram integrations.
- No full rewrite of the entire website or Android app.

## 4. Experience and design requirements

### A. Cinematic hub

- Retain the six existing realm names and their order unless a later approved design explicitly changes it.
- Create six unmistakably different realm scenes/cards: pixel arcade, neon city, frozen Norse world, horror fog world, volcanic dragon world and outer space.
- Use a premium dark base with restrained REBEL-red accents; each realm keeps its own accent colour.
- Add depth through layered artwork, lighting, atmospheric particles and restrained motion. Avoid heavy always-running 3D on the hub.
- Add clear title, short world description, game count and one obvious Enter action for each realm.
- Support keyboard focus, touch scrolling and mouse interaction without making hover essential.
- Respect `prefers-reduced-motion`; provide a low-effects mode.

### B. Individual realm pages

- Give each realm a unique hero composition, world description, accent, ambience and featured game.
- Show only games that belong to that realm, plus an explicitly labelled global featured area when appropriate.
- Include game category, short description, control hints and truthful status.
- Keep navigation to previous realm, next realm, all realms and the main Arcade.
- Use unique page titles, descriptions, canonical URLs and social metadata where each page is intended to be indexable. Do not use query-string canonical patterns that collapse distinct pages unintentionally.

### C. Game catalogue and discovery

Create one authoritative catalogue data structure. Each game record should include:
- stable ID and display title;
- owning realm;
- destination URL;
- playable/development status;
- game type (2D/3D);
- short description and controls;
- optional thumbnail/preview;
- optional featured flag.

Derive realm totals and hub totals from this catalogue. A game must not be counted twice because it appears in both a realm list and a featured section. Search and filters must operate on the same catalogue.

### D. Game launch and play

- PLAY NOW must open a verified playable destination.
- COMING SOON must be visibly disabled and must not point to a fake game.
- Preserve existing local-storage score/progress keys and validate migrations before changing them.
- Add clear loading, pause, restart, game-over and error states where applicable.
- Keep mobile touch controls large, reachable and responsive.
- Do not claim cloud saves or cross-device progress without a real backend.

### E. Audio

- Sound remains OFF until a user gesture.
- Provide master volume and separate music/SFX levels only where the game actually supports them.
- Avoid creating multiple simultaneous AudioContexts or duplicate ambience loops.
- Stop/pause ambience when a page is hidden and clean up listeners/timers when leaving.
- Persist user preference locally and provide a visible mute control.

## 5. Technical architecture

1. **Catalogue first:** centralise realm/game metadata and derive counts, cards and filters from it.
2. **Progressive enhancement:** the hub must remain functional if WebGL, advanced effects or external fonts fail.
3. **Lazy-load:** load Three.js and game-only assets only after a visitor opens a 3D game.
4. **Performance tiers:** auto/low/high effects; low-end Android must not receive expensive particle counts or high device pixel ratios.
5. **Asset discipline:** use compressed WebP/AVIF where supported, responsive dimensions, explicit aspect ratios and lazy loading for below-the-fold images.
6. **Resilience:** provide CDN/WebGL failure messages and a useful route back to the Arcade.
7. **Safety of existing data:** preserve localStorage keys, page filenames and query parameters unless a tested migration is supplied.
8. **No framework migration:** retain the current static-site architecture unless a measured technical blocker justifies a separate proposal.
9. **No secrets in client code:** no API keys, passwords or private tokens in repository files.

## 6. Phased implementation order

### Phase 0 — Preflight and inventory
- Record current main commit and create a recoverable backup.
- Build a complete route/game inventory from the actual repository.
- Identify every script and stylesheet loaded by each REALMS page.
- Verify game destinations, score keys, audio controls and PWA cache references.
- Capture baseline screenshots at phone and desktop widths.
- Do not start visual changes until this inventory is complete.

**Exit criteria:** every existing REALMS route and game is accounted for; no uncertain game count is published.

### Phase 1 — Catalogue and navigation correctness
- Introduce the authoritative game catalogue.
- Derive counts and realm assignments.
- Fix duplicated/global featured game placement.
- Verify all Play Now and Coming Soon states.
- Preserve old routes and local progress.

**Exit criteria:** all 20 baseline catalogue destinations resolve correctly; any additional games are included only after verification; counts match the catalogue automatically.

### Phase 2 — Cinematic hub
- Redesign the six realm cards/portals.
- Add unique scene artwork, restrained depth and transitions.
- Add accessible Enter actions and responsive layout.
- Add low-effects/reduced-motion behaviour.

**Exit criteria:** six worlds are visually distinguishable; all six are usable on narrow Android screens and desktop; hub remains functional without WebGL.

### Phase 3 — Realm identity pages
- Upgrade six detail-page presentations.
- Add realm-specific featured games, game cards and instructions.
- Add unique metadata/canonical strategy.
- Correctly group the 3D experiences.

**Exit criteria:** each Realm page shows the correct games and metadata, and navigation works in both directions.

### Phase 4 — Game and 3D polish
- Improve loading/error/pause/restart flows.
- Audit touch controls and responsive HUDs.
- Tune graphics quality and memory use.
- Improve CDN/WebGL failure fallbacks.

**Exit criteria:** every featured game has a verified launch path and a tested fallback/error state.

### Phase 5 — Audio, accessibility and performance
- Unify sound controls and cleanup.
- Test keyboard, touch, reduced motion and contrast.
- Optimise image and script loading.
- Check page weight and runtime errors.

**Exit criteria:** no forced sound, no avoidable duplicate loops, and acceptable performance on the target Android device.

### Phase 6 — Regression, release and documentation
- Run automated site-quality validation.
- Run link and local-storage compatibility checks.
- Test all six realms at 360–430px phone widths and desktop widths.
- Test Chrome Android with low and normal graphics.
- Verify SEO, sitemap, robots, PWA cache and service-worker update behaviour.
- Update `docs/TESTING.md`, `docs/AI_HANDOFF.md`, `docs/WEBSITE_GUIDE.md` and release notes.
- Preserve all previous release backups.

**Exit criteria:** tests are recorded as PASS or NOT RUN with evidence; deploy only after critical checks pass.

## 7. Acceptance checklist

- [ ] Six original realms remain available.
- [ ] All 20 baseline games remain available.
- [ ] Additional experiences have been individually verified and correctly assigned.
- [ ] Hub and detail-page counts are generated from one catalogue.
- [ ] No duplicate game cards or misleading totals.
- [ ] Every Play Now destination works.
- [ ] Every Coming Soon card is non-clickable.
- [ ] Mobile touch controls are usable without a keyboard.
- [ ] Desktop keyboard controls and focus states work.
- [ ] Low-effects and reduced-motion modes work.
- [ ] Audio starts only after interaction and can be muted.
- [ ] 3D games fail gracefully without WebGL/CDN access.
- [ ] Existing scores/progress are preserved.
- [ ] Canonicals, titles, descriptions, sitemap and PWA caches are valid.
- [ ] Existing homepage, Arcade, themes and unrelated pages pass regression checks.
- [ ] Documentation and release backup are updated.

## 8. Release safety rules

- Work on a feature branch; do not edit `main` directly during development.
- Make small, reviewable commits by phase.
- Before replacing any existing file, fetch its current content and SHA.
- Never delete old release ZIPs or backups.
- Run the repository validator after each structural change.
- Do not claim manual device testing unless it was actually performed.
- Merge/deploy only after the user has reviewed the completed upgrade or explicitly authorised deployment.

## 9. Known verification limits at planning time

This specification is based on source inspection, not a live browser/device test. Visual quality, actual touch feel, runtime performance, all game endings, audio behaviour and current production deployment state still require manual verification. Automated source validation alone is not proof of gameplay correctness.

## 10. Recommended next action

Start Phase 0 on a separate implementation branch: complete the route and dependency inventory, inspect the current HTML/CSS/JS references, verify the full game catalogue and score keys, and create baseline phone/desktop screenshots. Do not begin replacing the hub until Phase 0 is complete.
