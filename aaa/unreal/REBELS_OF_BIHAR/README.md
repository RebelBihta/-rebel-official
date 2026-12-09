# REBELS OF BIHAR — Unreal Engine 5 edition

**Status: expanding offline vertical-slice source prototype; Unreal Editor compilation, runtime QA and packaging are still pending.**

This is a separate native Unreal project scaffold. The existing Three.js browser edition remains untouched.

## Open
1. Install a compatible Unreal Engine 5 release using Epic Games Launcher on Windows.
2. Right-click the project descriptor and generate Visual Studio project files.
3. Open the generated solution and build the Editor target, or open the project in Unreal Editor and allow C++ compilation.
4. Create a test map and set RebelGameMode as its GameMode override.
5. Add a PlayerStart and basic lighting/floor to the map. The C++ character provides a third-person spring-arm camera, movement, jump, hitscan fire, reload and a two-slot prototype switch.

## Controls
- WASD: move
- Mouse: look
- Space: jump
- Left mouse: fire
- R: reload
- Q: switch prototype weapon slot
- Left Shift: sprint
- Left Ctrl: crouch
- Right mouse: aim
- E: begin a 4-second revive on a nearby knocked allied bot (within 280 cm); the player must remain close to complete it.

## Current scope
Implemented as source scaffolding: project descriptor, C++ game module, third-person movement/camera, basic combat and two weapon slots, procedural Bihta island greybox, 39 offline AI bots, pickups, armor, shrinking safe zone, local match flow/HUD, and configurable Solo/Duo/Squad follower-team logic.

Not implemented yet: final character/weapon art and animations, NavMesh/advanced AI, vehicles, Android touch controls, online networking, matchmaking, authoritative ranked services, audio, packaged builds and QA.

The scaffold requires a real Unreal Engine 5 installation and compile test. GitHub text files alone cannot produce binary uasset content or verify a packaged game.


## First island environment milestone
- Enabled Unreal's ProceduralMeshComponent plugin.
- Added `ARebelIsland`, which builds a 100 x 100 grid terrain at construction time using layered Perlin height variation and collision.
- Added placeholder landmark blockouts for a town district, industrial area, heritage area and education/tech zone.
- GameMode now spawns the procedural island actor when play begins.
- This is a greybox terrain/blockout pass, not a finished realistic art environment. The current landmark meshes are placeholders; custom materials, foliage, roads, rail assets, buildings, water, sky and lighting still need an editor-authored art pass.
- The procedural actor source has not been compiled in Unreal Editor. Verify plugin availability and C++ build before treating it as runnable.


## Bihta Island blockout expansion
- Rebuilt the procedural terrain generation to clear the previous mesh section before regenerating.
- Added a road-cross network, railway rails/sleepers, platform and station hall blockout.
- Expanded named areas into grouped building blockouts: Bihta Town, Industrial Yard, Heritage Gate, Education & Tech Corridor and Station.
- Added small village house clusters and simple trunk/canopy vegetation blockouts.
- Generated components are tracked and cleared before reconstruction to avoid accumulating duplicates in the editor.
- These are functional greybox primitives, not realistic final art. Replace with authored modular meshes, Nanite-ready assets only where supported, proper materials, foliage instancing, landscape layers, lighting and audio after the first compile.
- **Not yet compiled or tested in Unreal Editor.** This source milestone must pass a real UE5 compile before use.


## Player controller/combat prototype milestone
- Added sprint (Left Shift), crouch toggle (Left Ctrl) and aim-down-sights (Right Mouse) movement states.
- Aim adjusts camera FOV and shoulder camera offset; sprint and crouch adjust movement speed.
- Added fire cadence cooldown and timed reload rather than instant reload.
- Two weapon slots now have separate magazine/reserve ammo tracking: prototype rifle (30-round magazine) and heavy sidearm (7-round magazine).
- Weapon slot switching preserves each weapon's magazine state. The current weapons are gameplay placeholders; no 3D weapon meshes, recoil animation, muzzle flash, sound, shell ejection or proper weapon attachment exists yet.
- Character still uses Unreal's default Character capsule with no skeletal mesh/animation asset assigned by this source scaffold. A real humanoid skeleton, locomotion blend space, aim offsets, reload/fire montages and retargeted licensed character model must be imported and configured in the Unreal Editor.
- Controls now include WASD, mouse, Space, LMB, R, Q, Left Shift, Left Ctrl and RMB.
- **Compile and play-test are still outstanding.** These source changes are not verified in an Unreal Editor build; test input mappings, movement, reload timers, traces and ammo switching after compiling.


## Offline combat AI milestone
- Added `ARebelBotCharacter` with a lightweight timer-driven combat loop.
- Bots look for the player character, detect within a configurable radius, approach using character movement input, and fire a simple visibility line trace inside attack range.
- Bot shots apply damage to the player's health; player hitscan damage can reduce bot health and eliminate bots.
- Added simple cube/sphere silhouette meshes so bot placeholders are visible before a real character skeletal mesh is imported.
- GameMode currently spawns 39 bots around the player, creating a 40-combatant **offline prototype** target (one player + 39 bots).
- This is not online multiplayer, matchmaking, or server-authoritative ranked play. Bot movement currently uses direct movement input and does not use navigation pathfinding; bots can get stuck on obstacles and do not yet use cover, loot, squad tactics, parachutes or advanced perception.
- No real bot/character animation, weapon meshes, audio or hit reactions exist yet.
- **Unreal compile and runtime testing are still outstanding.** After opening the project in UE5, verify that 39 bots spawn, move, detect, attack and take damage; then profile frame time and memory before increasing AI complexity.


## Loot, armor and pickup milestone
- Added an overlap-triggered pickup actor with Health, Armor, Rifle Ammo and Sidearm Ammo types.
- Player health can be restored up to 100; armor is capped at 100 and absorbs part of incoming damage before health is reduced.
- Ammo pickups add to capped reserve pools (rifle up to 240, sidearm up to 90).
- GameMode places a small spread of 12 prototype pickups around the island at match start.
- Pickups are collected automatically by walking into their trigger. A proper interaction prompt, pickup animation, rarity tiers, backpack capacity, loot containers and UI are not yet implemented.
- **Important:** Pickup visuals currently share a generic sphere placeholder; no final art/materials/audio are present.
- **Not compiled or runtime-tested in Unreal Editor.** Verify overlap collision, pickup collection, armor damage math and ammo caps after compiling.


## Shrinking safe-zone milestone
- Added a safe-zone actor centered at the island origin.
- The prototype zone shrinks from 5,000 cm to 450 cm over four minutes.
- Player and AI bots outside the current radius take five damage per second; player armor mitigation applies through the shared player damage function. Zone eliminations of bots are counted by match flow.
- The zone currently has no visible boundary ring, warning UI, staged pauses, map marker or network replication. Those require editor-authored UI/visuals and later server-authoritative match logic.
- The safe-zone actor is spawned by GameMode for the offline prototype.
- **Not compiled or play-tested in Unreal Editor.** Verify radius progression and outside-zone damage before treating the feature as working.


## Match flow, eliminations and HUD milestone
- Added match states: Waiting, In Progress, Victory and Defeat.
- Match starts with 40 combatants (player + 39 bots). Bot eliminations decrement the alive counter; eliminations credited to the player increment the kill counter.
- The prototype ends in Victory when only the player remains, or Defeat when the player health reaches zero.
- Added a C++ HUD showing health, armor, current magazine/reserve ammo, alive count and kills; a large result label appears after match end.
- HUD values are local prototype data. There is no persistent ranked score, placement reward, season system, squad/duo logic, server authority, replication or online anti-cheat.
- **Not compiled or tested in Unreal Editor.** Verify HUD rendering, controller ownership, damage attribution, match-state transitions and bot count in a real UE5 session.


## Offline ranked-scoring and placement prototype
- Added a local prototype match-points counter: +20 for a player-credited bot elimination, +1 for every 10 seconds survived, and +100 for a first-place win.
- Added survival time and final placement tracking. On defeat, placement is derived from the remaining-combatant count; on victory it is #1.
- HUD now displays match points, survival clock and final placement in the end-of-match result.
- Loot spawn positions are now offset from the player's spawn center rather than being fixed to world origin.
- **This is not a live ranked rating system.** Points are temporary local match values; no account persistence, season rating, placement database, matchmaking, anti-cheat or server-authoritative validation exists.
- **Not compiled or runtime-tested in Unreal Editor.** Confirm that the GameMode timer, HUD font/drawing calls, match-end transitions and kill attribution compile and behave correctly in the installed UE5 version.


## Safe-zone HUD status
- Exposed the current safe-zone radius and elapsed shrink time from the zone actor.
- Added the live safe-zone radius in meters to the prototype match HUD.
- The display is informational only; a world-space zone wall/ring, minimap circle, countdown warnings and staged shrink phases are still pending.


## Solo / Duo / Squad team foundation
- Added configurable match format: Solo (1), Duo (2), Squad (4). GameMode defaults to Solo and exposes TeamFormat for editor configuration.
- TeamSize is derived from the selected format.
- In the offline prototype, Duo spawns one allied bot and Squad spawns three allied bots; these allied bots follow the player rather than attacking them. The ALIVE counter now counts hostile bots plus the player's team as one competing unit, rather than counting each ally as a separate opponent. Allied bot eliminations (including safe-zone eliminations) do not decrement the hostile-opponent counter. Victory triggers when no hostile bot teams remain.
- Remaining bots remain hostile to the player. Team identity is a lightweight local prototype field, not a complete team combat system.
- HUD displays the selected format and team size.
- Still missing: teammate health/name markers, revive/knock system, friendly-fire rules for all damage sources, bot-vs-bot combat, team placement scoring, squad matchmaking, online replication and server authority.
- **Source logic updated; not compiled or tested in Unreal Editor.** Verify TeamFormat selection in GameMode defaults, allied follower behavior, hostile ALIVE count and victory transition in the actual UE5 project.

 
## Teammate knock and revive source milestone
- Allied bots (TeamId 0) enter a knocked-down state at zero health instead of being immediately eliminated; their movement AI stops and their placeholder body lowers to the ground.
- Press E within 280 cm to begin a four-second revive. The player is temporarily held in place; revive completes only if the player remains alive and within 320 cm. The ally returns with 45 health.
- A further hit while knocked eliminates the ally. Hostile bot elimination and ALIVE counting remain separate from allied knock/revive.
- This is an offline prototype mechanic. No player knock state, bleed-out timer, revive animation, progress bar, audio, network replication or server authority is implemented. Compile and test in Unreal Editor before treating it as verified.


## AI navigation improvement — 2026-12-09
- Bot movement now asks its AIController to use Unreal navigation pathfinding toward the player or follow target.
- If no usable navigation path is available, the bot falls back to direct movement input.
- Bots stop active path requests when close enough to follow or attack.
- Editor setup: add a Nav Mesh Bounds Volume covering the playable island and press P to confirm green navigation coverage. Without a NavMesh, bots use direct movement fallback and may still get stuck.
- Offline AI only; bot-vs-bot faction combat, cover tactics and advanced perception remain unimplemented. Compile and play-test in UE5 before treating navigation as verified.

- Follow-up AI tuning: repeated MoveToLocation requests are throttled to avoid resetting active paths every 0.35-second think cycle; bots stop moving when the player is outside detection range or a follower reaches its follow distance. This is source-level tuning and still needs in-editor profiling.


## Tactical enemy cover behaviour — 2026-12-09
- Hostile bots at or below 40 health now scan eight nearby directions for candidate positions where world geometry blocks the line trace toward the player.
- A bot with a candidate cover point attempts to pathfind there; once close, it stops and only fires when its shot trace has a clear line to the player.
- Cover checks are throttled to avoid repeated expensive scans. If no cover point is found, the bot continues its normal combat behaviour.
- This is a lightweight prototype heuristic, not a full tactical cover system: no cover-slot reservations, peeking animations, squad coordination or editor-authored cover nodes exist. Map obstacles must block the Visibility channel. Compile and test in Unreal Editor; no build/runtime verification has been performed.


## Batch AI and squad-combat update — 2026-12-09
- The 39 offline bots are now assigned to hostile four-member factions (the final faction may contain fewer bots); player allies remain TeamId 0. Match ALIVE/placement counts hostile squads, not individual hostile bots.
- Hostile bots can select and fight nearby bots from other factions as well as the player. Same-team bots are ignored as targets. Allied bots follow the player when no enemy is nearby and can engage hostile bots to defend the team.
- Bot weapon traces can damage either the player character or another bot. A hostile squad is removed from the alive count only when its last living bot is eliminated; player kills of hostile bots still award local prototype kill points.
- Allied bots now have a 25-second bleed-out timer after being knocked. Reviving clears that timer; another hit while down still eliminates them.
- Existing navigation, low-health cover-seeking and cooldown behaviour are retained. This remains offline prototype AI, not networked squad matchmaking or server-authoritative combat.
- **Not compiled or runtime-tested in Unreal Editor.** Test Solo/Duo/Squad faction counts, bot-vs-bot damage, squad-wipe placement, allied defence, revive/bleed-out timing, and AI performance with 39 bots. Ensure the test map has NavMesh coverage for pathfinding; otherwise the direct-movement fallback applies.


## Drop, parachute and interactable loot update — 2026-12-09
- Match entry places the player above the island for a high-altitude drop. A three-second Waiting phase precedes the In Progress match timer; player input is temporarily locked during countdown.
- A basic parachute canopy placeholder is attached to the player. During the fall it auto-deploys at high downward speed; P can manually toggle it while airborne. Gravity and air control are reduced while deployed, and it retracts on landing.
- E prioritizes reviving a nearby downed ally; otherwise it interacts with the nearest pickup within range. Loot is no longer collected automatically on overlap.
- Added rifle and sidearm weapon pickup types. Interacting equips that weapon slot and replenishes its basic magazine/reserve ammo. The two-slot limit remains.
- Expanded the world loot set with weapon pickups. Visuals remain placeholders; no cloth/cord animation, loot prompt, rarity, crate inventory or polished landing camera sequence exists.
- Not compiled or runtime-tested in Unreal Editor. Verify spawn height, parachute deployment, countdown lock, E interaction priority, weapon slot state and pickup range.


## Android touch controls — 2026-12-09
- Added a responsive Android HUD control cluster: left virtual movement stick; right-side camera drag; hold Fire, ADS and Sprint; Jump, Crouch, Reload, Weapon Switch, Interact/Revive and Parachute touch zones.
- Touch is polled for up to five simultaneous fingers so movement, camera look and a combat button can be used together. Mouse/keyboard bindings remain for PC.
- Mobile HUD is drawn only on Android builds; existing PC HUD remains unchanged. Touch input is enabled in DefaultInput.ini.
- Control positions are normalized to viewport dimensions and scale with the smaller screen dimension. This is an original layout inspired by common mobile battle-royale conventions, not a copied BGMI UI asset.
- **Not compiled or device-tested.** Validate Android multi-touch support, safe-area/insets, tablet and phone aspect ratios, thumb ergonomics, camera sensitivity, joystick dead-zone, touch button overlap, and performance on the target device. Android packaging still requires the UE Android toolchain/SDK/NDK and project platform setup.


## Mobile aim, gyro and graphics controls — 2026-12-09
- Added configurable touch camera sensitivity and joystick dead-zone properties, plus five runtime touch-look sensitivity presets.
- Added optional gyro aiming using Unreal PlayerController motion input (rotation-rate sensor data), gyro sensitivity/dead-zone settings, and aim-only mode by default. Gyro is OFF by default and can be toggled from the on-screen GYRO button. Device-axis mapping and sensor availability must be calibrated on physical Android devices.
- Added on-screen SENS cycling control and live sensitivity indicator. Sensitivity and gyro properties can also be tuned in a derived character Blueprint.
- Enabled Unreal motion controls in project input settings.
- Added a conservative Android scalability baseline: reduced shadows/post-process/foliage and moderate texture/resolution settings, intended as a starting point rather than a guaranteed FPS profile.
- These runtime touch presets currently reset when the player character is recreated; a persistent settings menu/save profile is still pending.
- **Not compiled or tested on a phone.** Verify exact UE version API compatibility, gyroscope axis orientation/sign, sensor availability, multi-touch, safe areas, landscape aspect ratios, and GPU/thermal performance before treating this as device-ready.


## Persistent Android settings and graphics presets — 2026-12-09
- Added a dedicated Unreal SaveGame class and slot `RebelMobileSettings`.
- Gyro enabled state, gyro aim-only setting, gyro sensitivity/dead-zone, touch-look sensitivity, joystick dead-zone, sensitivity preset index, and graphics preset are loaded at character start and saved when settings are changed.
- Added an in-game GFX LOW / GFX MID / GFX HIGH cycle control. It applies Unreal overall scalability levels 0/1/2 and saves engine user settings.
- There is not yet a separate pause/settings modal; these controls remain on the in-game HUD.
- Graphics profiles map to Unreal scalability groups, not guaranteed device-specific presets. Resolution scaling, thermal throttling, GPU frame-time and memory still require profiling.
- **Not compiled or device-tested.** Validate UHT, SaveGame persistence, Android save path, and scalability changes on target hardware.

## In-game pause/settings and mobile HUD controls — 2026-12-09
- Added a native C++ pause/settings overlay for Android (MENU/BACK touch target). Menu options resume play, cycle LOW/MID/HIGH scalability, toggle gyro, cycle touch-look sensitivity, change joystick dead-zone, and cycle HUD size presets.
- HUD size presets are 80%, 100%, and 120%; the virtual joystick, touch-button visuals, joystick radius and touch hit zones scale together. The selected size is stored in the existing `RebelMobileSettings` SaveGame slot.
- Existing SaveGame settings now also persist HUD scale alongside gyro, touch sensitivity, joystick dead-zone and graphics preset.
- Added a lightweight HUD diagnostic line for average FPS and available physical RAM. This is not a GPU profiler and does not report GPU frame time, thermal throttling or network latency.
- When the menu is open, movement/look input is ignored and fire/reload/switch/interact actions are guarded. The overlay is a simple Canvas-drawn prototype, not a final UMG settings screen.
- Current HUD customization is size presets only; drag-to-reposition, individual button opacity/size, safe-area editing and layout profiles are not implemented.
- **Not compiled or device-tested.** Verify C++ build, Escape/touch menu toggling, all menu hit targets, save/load persistence, Android landscape safe areas, multitouch, FPS/RAM display and pause/resume behaviour in UE5 on PC and Android.
## Advanced Android HUD editor and layout profiles — 2026-12-09
- Added a touch HUD editor launched from the Android pause/settings overlay. Tap `EDIT HUD`, drag any gameplay control or the virtual joystick to reposition it, then tap `DONE`.
- The thirteen editable controls are Fire, ADS, Jump, Crouch, Reload, Weapon Switch, Interact/Use, Parachute, Sprint, the left movement joystick, sensitivity, graphics preset, and gyro toggle. The fixed MENU/DONE control remains anchored so the editor can always be closed. Positions are normalized to the viewport and clamped inside conservative screen margins (X 4–96%, Y 8–92%).
- While the HUD editor is open: drag to move; tap a control without moving to cycle its size (80%, 100%, 120%); press and hold without moving to cycle its background opacity (45%, 70%, 100%). The same gestures apply to the joystick, sensitivity, graphics and gyro controls.
- Added three layout presets: Default, Left-handed (mirrored free-look region and joystick side), and Compact. Selecting a preset applies its starting positions; Compact also reduces control sizes. The Default preset can be selected again to restore the default layout.
- Custom positions, per-control scale/opacity, overall HUD scale, and selected layout profile are stored in `RebelMobileSettings` SaveGame data and loaded on character start. Existing saves without the new arrays retain constructor defaults.
- This is a Canvas-drawn C++ prototype editor. A polished UMG screen, per-device Android cutout/inset API calibration, draggable health/ammo/score panels, cloud sync, and multiple user-named custom profiles are not implemented.
- **Not compiled or Android device-tested.** Validate UHT/reflection for the SaveGame arrays, five-finger touch polling, drag/tap/hold gestures, profile switching, save/load persistence, left-handed camera side, screen safe margins and overlapping controls on actual phones/tablets.