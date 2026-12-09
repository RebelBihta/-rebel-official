# REBELS OF BIHAR — Battle Royale

## Product direction
- Original REBEL third-person survival battle royale inspired by the pacing and presentation quality of BGMI, without copying protected maps, characters, UI artwork, sounds or assets.
- Hybrid realistic + Bihar-inspired futuristic world.
- ₹0 development budget: prioritize open-source tools, original procedural assets and free hosting tiers. Never assume free tiers provide reliable production multiplayer capacity.
- Browser prototype is playable from the existing AAA Universe route at `aaa/battle-royale.html`; it loads inside the website and existing Android WebView route without a separate game APK.

## Locked gameplay requirements
- **Modes:** Ranked only. Do not add Unranked, Casual or a separate practice queue as a public competitive mode.
- **Team formats:** Solo (1), Duo (2), Squad (4). Four players per squad.
- **Perspective:** Third-person (TPP).
- **Match target:** 40 combatants for the first performance target.
- **Loadout:** Maximum two main weapons carried at once; keep weapon switching explicit.
- **World:** Bihta / Bihar-inspired island including railway, town, villages, industrial areas, heritage grounds and an Education & Tech Corridor inspired by major institutes. Bihta PIN reference: 801103.
- Ranked points, placement, kills and assists must be server-authoritative in a real online release. Never present client-side local points as competitive rank.

## Current browser prototype — 2026-12-09
- Route: `aaa/battle-royale.html`; linked from `aaa/universe.html`.
- Three.js WebGL third-person camera and player movement.
- Player and AI combatants now have separate arm/leg geometry with simple procedural run cycles; the player has a visible weapon mesh that changes scale by weapon slot.
- Added a centered aiming reticle, hit confirmation flash, held-fire for touch and keyboard, and a short weapon recoil/recovery response.
- Added a tactical minimap showing the player, nearby AI opponents, map grid/roads, named point-of-interest markers and the current safe-zone boundary.
- Added world-space landmark nameplates and a nearest-POI distance indicator for Bihta Town, Bihta Station, Education & Tech Corridor, Industrial Yard and Heritage Gate.
- Added a basic enterable off-road vehicle prototype with a procedural body, cabin, wheels, headlights, faster driving movement, follow camera and enter/exit control. The vehicle now has throttle acceleration, reverse, steering based on speed, rolling wheel animation, and a speed HUD. It remains an early arcade prototype rather than final simulation-grade vehicle physics.
- Added basic world collision/cover blocking for major structures, campus buildings, industrial sheds, village compounds, heritage pillars, trees and generated block buildings. Player and AI movement now slides along obstacle edges; vehicle movement uses a larger collision radius and slows on impact.
- Upgraded bot behavior with line-of-sight checks against collision geometry, 58 m awareness, alert-state pursuit, tactical distance control, strafing and ranged fire when visible. When hit, bots become suppressed and attempt to move behind a nearby obstacle that blocks the player's line of sight.
- Projectile movement now checks the segment travelled against world collision geometry, so player and AI bullets are stopped by buildings/cover instead of passing through them. This is a simple horizontal obstacle test, not full 3D ballistics or destructible cover.
- Fixed the initial HUD count so the pre-deploy display correctly shows 40 rather than 15.
- Solo offline simulation with 39 AI bots (40 total combatants), shrinking safe zone, health, loot crates, medkits, ammo, rifle and shotgun slots, reload, pause and local test score.
- Bihta-inspired visual landmarks added: railway corridor/platform, town road cross, Education & Tech campus blocks, industrial sheds/chimneys, heritage gateway, village compounds and tree belts.
- Added the missing Reload control that the game script previously attempted to bind despite no matching button existing. This prevented later input setup from running; the control now exists.
- Universe card now accurately describes the 40-combatant offline simulation and clearly says it is not online Ranked.

## Honest limitations
- The 39 opponents are local AI bots, not human players.
- Test points are saved only in the browser on that device. They are not ranked points and cannot be used for a public leaderboard.
- Duo and 4-player Squad are not implemented yet.
- No online matchmaking, authoritative game server, anti-cheat, account-linked rank, voice chat or season system is currently active.
- The browser prototype is a lightweight geometry-based milestone, not BGMI-level production graphics. Higher fidelity requires original optimized character, weapon, vehicle, environment and animation assets plus profiling on target phones.
- Real device QA and gameplay validation remain pending; do not claim tested until verified on physical Android and desktop browsers.

## Next development sequence
1. Validate startup, Reload, weapon switching, explicit loot pickup, medkit use, movement, firing, zone damage, vehicle enter/exit, pause/resume and match-end behavior on Android Chrome and the Android app WebView.
2. Profile the 40-combatant simulation on low/mid-range Android devices; tune draw calls, geometry reuse, resolution and AI update cadence.
3. Replace generic placeholder meshes with original low-poly-to-high-detail modular assets, materials, character rig/animations, weapon models and sound; add LODs and texture budgets.
4. Expand the inventory with distinct ammo types, attachment slots, equipment UI and more detailed loot interactions; add item feedback and a tested interaction prompt.
5. Implement Duo and four-player Squad local/team logic, then network replication only after a real backend is available.
6. Add secure server-authoritative Ranked matchmaking, results validation, points, tiers and season resets. Keep these disabled until load, abuse and persistence tests pass.
7. Evaluate a Godot 4 + Blender standalone pipeline for a richer Android/Windows client; preserve the browser prototype as the instant-play website edition unless a tested replacement is ready.

## Release and archive rules
- Keep the website and Android app routes working; no unrelated files or game releases should be overwritten.
- Preserve every prior release backup and update this document with each material gameplay change.
- Do not call the game online, multiplayer, ranked-live, BGMI-quality or finished until the corresponding implementation and tests exist.


## Testing phase readiness
- Added a dedicated GitHub Actions pre-test gate checking inline Three.js module syntax, required HUD/control elements, gameplay-system presence, mobile input hooks and explicit offline Solo disclosure.
- Added the manual Android/desktop test plan at `tests/BATTLE_ROYALE_TEST_PLAN.md`. Automated checks are static; real-device gameplay, performance and browser-console testing remain required.


## Unreal Engine 5 migration decision — 2026-12-09
- The current browser edition is a Three.js/WebGL prototype, not an Unreal Engine game. Visual fidelity cannot be upgraded to UE5 simply by editing the browser game.
- A separate native UE5 project is the chosen path for the higher-fidelity edition. Preserve the browser prototype and all existing site routes/backups while the UE5 edition is developed and tested independently.
- First target is a Windows Third Person vertical slice; Android packaging is a later milestone after PC gameplay and performance are stable.
- No Unreal project has yet been generated, compiled or packaged. See `docs/UNREAL_ENGINE_5_MIGRATION_PLAN.md` for the complete phases, constraints and known laptop hardware limits.


## UE5 vertical-slice source progress — 2026-12-09
- Separate native UE5 project source is maintained on branch `unreal/vertical-slice` under `aaa/unreal/REBELS_OF_BIHAR/`.
- Current source milestones include Bihta island greybox, player movement/combat, 39 offline bots, pickups/armor, shrinking safe zone, HUD/match flow and Solo/Duo/Squad allied follower logic.
- Team match accounting was corrected: ALIVE counts hostile opponents plus the player's team as one unit; allied deaths do not count as enemy eliminations; victory requires no hostile bots remaining.
- This is not online multiplayer or live ranked play. Unreal Editor compilation, runtime QA and packaging remain unverified.
