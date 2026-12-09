# REBEL AAA — dual-platform game development

The browser game is the primary target and runs directly in Android/desktop browsers using WebGL. No EXE or installation is required. Existing website pages and REBEL REALMS remain untouched.

## REBELS OF BIHAR — Battle Royale browser prototype

- Route: `battle-royale.html`; listed in `universe.html`.
- Current milestone: Solo offline simulation with 39 AI bots (40 combatants total), TPP follow camera, shrinking zone, loot, medkits, ammo, two main weapon slots, reload and local test scoring.
- Bihta-inspired landmark pass: railway corridor/platform, town road cross, Education & Tech campus, industrial yard, heritage gateway, village compounds and tree belts.
- Added player/AI arm and leg meshes with simple movement animation, a visible player weapon mesh, a tactical minimap, named Bihta landmark markers, nearest-POI distance indicator, centered reticle and hit feedback.
- Added an early enterable off-road vehicle with procedural body/cabin/wheels/headlights, faster driving movement, follow camera and enter/exit control; throttle, reverse, steering, wheel rotation and a speed readout are included. Basic collision/cover blocking now applies to buildings, village structures, trees and major landmarks for the player, AI and vehicle; advanced physics and destructible cover remain future work. AI bots now check line of sight, detect the player within a defined range, pursue, strafe, manage engagement distance and fire at range when visibility is clear; bots now seek nearby line-of-sight-breaking cover briefly after taking a hit. Bullet paths are tested against world obstacles for both player and AI shots; full 3D ballistics, destructible cover and squad tactics remain future work.
- Added hold-to-fire for touch/keyboard with rate-limited firing and weapon recoil recovery.
- Corrected the pre-deploy HUD count to 40.
- Local points are practice-only. This is not online Ranked matchmaking; Duo and four-player Squad are not yet implemented.
- Physical Android / desktop QA and 40-combatant performance profiling remain pending.
- Full requirements and roadmap: `docs/REBELS_OF_BIHAR_BATTLE_ROYALE.md`.

## Browser edition — /aaa/
Built with Three.js/WebGL for Android and desktop browsers.

### Playable systems in build 0.4
- Responsive chase driving with keyboard and touch throttle, brake and steering.
- Procedurally generated city district with multi-storey buildings, windows, street lamps, sidewalks, trees and cross streets.
- Streamed urban scenery that recycles around the player for continuous driving.
- Wider steering range to reach the parallel city streets and explore beyond the main boulevard.
- Third-person on-foot exploration with a simple animated character; press **E** or tap **ON FOOT / ENTER CAR** to switch between walking and driving (return near the vehicle to enter it).
- ACES filmic tone mapping plus selectable Low / High / Ultra render-resolution presets.
- Day / Sunset / Night lighting presets with matching sky, fog, sun and building-window glow.
- Traffic vehicles with lane placement and collision impact / speed-loss response.
- Five checkpoint run, distance counter and elapsed race timer.
- Three camera views: chase, close chase and hood; press **C** or tap the camera control.
- Pause/resume; press **P** or tap the pause control.
- Automatic run reset after completion.
- Android long-press text-selection suppression on the game viewport and controls.

### Controls
- Mobile: hold left/right, throttle and brake controls.
- Desktop: WASD or arrow keys; Space brakes; C changes camera; P pauses; E toggles on-foot / vehicle mode.
- On foot: WASD / arrow keys to walk; move close to the parked car and press E to re-enter.

### Next browser milestones
1. Free-roam navigation with a minimap, landmarks and world-sector streaming.
2. Third-person on-foot character mode and enter/exit vehicle flow.
3. Better vehicle meshes, wheel steering/suspension, handling and off-road physics.
4. Mission system, race events, police/rival encounters and save progress.
5. Weather, day/night cycle, ambient audio and graphics quality presets.
6. Asset pipeline for optimized high-detail models, textures and LODs; Android/PC performance profiling.

## REBELS OF BIHAR — Battle Royale status\n- Browser Solo simulation: 40 combatants (player + 39 AI bots), third-person camera, Bihta-inspired POIs, shrinking zone and two weapon slots.\n- Enemy AI includes obstacle-aware line-of-sight checks, alert pursuit, strafing, distance-based firing and short suppression-triggered cover-seeking. Player and AI bullets collide with world obstacles instead of passing through cover.\n- Loot crates require the PICKUP control within reach. Weighted crate drops include ammo, medkits and rare weapon mods. Rifle extended-mag mod adds 10 magazine capacity and damage; shotgun choke mod adds damage. Each mod is applied once per match and resets on restart. One medkit is granted at match start; medkits stack up to five and restore up to 45 health.\n- This remains an offline prototype. Duo/Squad matchmaking, real server-authoritative ranked progression and online services are not implemented.\n\n## Standalone Windows edition
The browser edition is **not** an Unreal Engine 5 build. It uses Three.js/WebGL to target an open-world driving experience with device-scaled graphics. UE5 Nanite/Lumen features are not available as a direct browser runtime promise.

## Game pillars
- REBEL CITY — open-world driving and mission framework.
- REBEL MOST WANTED — street racing, pursuits, rivals and tuning.
- REBEL HORIZON — scenic road events, weather and festival races.
- REBEL OFFROAD — 4x4 handling, terrain and trail challenges.

## Quality gates
- Do not describe this evolving browser build as finished AAA/4K.
- Browser rendering quality is device-dependent; mobile 4K is not guaranteed.
- No fake multiplayer, online leaderboards or nonfunctional download links.
- Preserve all website pages, SEO metadata, existing game files and REBEL REALMS.
- Test on real Android Chrome and desktop browsers before claiming controls are verified.


## Battle Royale testing phase
- Run `node scripts/validate-battle-royale.mjs`; this static pre-test gate also runs in GitHub Actions.
- Follow `tests/BATTLE_ROYALE_TEST_PLAN.md` for Android Chrome and desktop Chrome manual testing.
- CI passing does not equal device QA passing. The current game remains an offline Solo prototype, not live multiplayer.


## Unreal Engine 5 edition
A separate native UE5 rebuild is now the planned high-fidelity direction for REBELS OF BIHAR. The existing Three.js browser prototype is preserved and remains a separate edition; it is not an Unreal build. The UE5 project has not yet been generated, compiled or packaged. See `docs/UNREAL_ENGINE_5_MIGRATION_PLAN.md` for the hardware-aware phased plan and honest status.
