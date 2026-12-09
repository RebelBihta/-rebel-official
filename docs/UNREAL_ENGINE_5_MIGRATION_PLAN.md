# REBELS OF BIHAR — Unreal Engine 5 Migration Plan

## Decision
The current `aaa/battle-royale.html` is a Three.js/WebGL browser prototype. It is not an Unreal Engine game and cannot be converted into a UE5 build by changing a script or adding a graphics preset.

Build a separate native Unreal Engine 5 project. Keep the existing browser prototype and its website route intact as a playable legacy/demo edition until the UE build has passed testing.

## Target project
- Project name: `REBELS_OF_BIHAR`
- Planned repository path: `aaa/unreal/REBELS_OF_BIHAR/`
- Engine: current stable Unreal Engine 5 release installed through Epic Games Launcher.
- Initial template: Third Person.
- Primary first target: Windows desktop development and playable test build.
- Secondary target: Android only after the PC prototype is stable and mobile rendering/input budgets are proven.
- Implementation: Blueprints for rapid gameplay iteration; C++ for core systems when they need deterministic, maintainable behavior.
- Budget: ₹0. Use original assets, free tools and properly licensed free assets. No paid marketplace dependency.

## Locked game design (carry forward)
- Original Bihar-inspired third-person battle royale; do not copy BGMI maps, characters, UI art, sounds or proprietary assets.
- Bihta-inspired island and points of interest: town, railway/station, villages, industrial yard, heritage gateway and Education & Tech Corridor.
- Ranked Mode only as the intended public mode; no Unranked/Casual mode.
- Solo, Duo and four-player Squad are intended formats.
- First performance target: 40 combatants.
- Maximum two main weapons.
- Real online ranked points, kills, assists and placement must be server-authoritative. Do not simulate human multiplayer or label local bot scores as online rank.

## UE5 implementation phases
1. **Project foundation:** create Third Person project; configure Enhanced Input, game maps, player controller, game mode, HUD, source control and scalable rendering defaults.
2. **Vertical slice:** one polished Bihta-inspired playable district, one rigged character, one rifle, one bot, movement, aiming, firing, reload, health and a small safe zone.
3. **Combat foundation:** replicated-ready weapon interfaces, projectile/hitscan decision, damage, hit reactions, ammo, two-slot inventory and loot pickup.
4. **AI:** NavMesh navigation, AI Perception, behavior tree/state logic, cover selection and bot-vs-bot/player combat. Validate line of sight and collision.
5. **World build:** modular original buildings, railway, roads, villages, vegetation, terrain, lighting, atmosphere and POI landmarks. Use World Partition/PCG only where they improve scale and performance.
6. **Vehicles and match loop:** Chaos Vehicles after on-foot combat is stable; match start/end, shrinking zone, loot distribution and results.
7. **Team formats and networking:** Solo/Duo/Squad logic; then dedicated authoritative server, replication, matchmaking, persistence and anti-cheat design. These are not complete until a real backend is deployed and load/security tested.
8. **Optimization and QA:** profile packaged builds, test low/medium/high scalability, input, memory, frame pacing and Android thermal/performance behavior. Only claim device support after physical-device tests.

## Hardware-aware development settings
Known development laptop: Ryzen 5 5600H, RTX 3050 Laptop GPU with 4 GB VRAM, 16 GB RAM and 500 GB SSD.
- This is a workable starting point for a carefully scoped UE5 prototype, but it is below Epic's current recommended 32 GB system RAM and 8 GB graphics memory.
- Start with modest maps and textures; use Low/Medium scalability, conservative shadow quality, reduced editor viewport resolution and simple materials.
- Disable expensive features such as Lumen and Nanite initially if editor performance or VRAM is constrained; add features only after profiling.
- A 32 GB RAM upgrade and more SSD headroom would improve the workflow, but are not prerequisites to author this plan.
- Do not promise BGMI-level fidelity or stable 40-player performance on this laptop without measurement.

## Migration and preservation rules
- Do not delete, overwrite or rename the existing browser edition, game routes, docs or historical release backups.
- Do not claim that the UE project exists, compiles, packages or runs until those steps are performed in Unreal Editor on a suitable Windows machine.
- GitHub Actions static checks for the browser build do not validate Unreal C++/Blueprint assets or packaged builds.
- Every milestone must record engine version, changed systems, test evidence, known limitations and commit.
- Maintain a separate Unreal project README and keep this migration plan current.

## Current status — 2026-12-09
**Native UE5 source vertical-slice scaffold exists on GitHub branch `unreal/vertical-slice`.** The project descriptor, C++ module, procedural Bihta island greybox, player movement/combat, offline AI bots, loot/armor, shrinking safe zone, local match/HUD and Solo/Duo/Squad follower-team logic have been added as source.

No Unreal Editor compile, runtime play-test, asset import, package or physical-device test has been verified yet. GitHub source commits are not proof of a runnable game build.


## Unreal vertical-slice progress — Bihta environment blockout
- Added procedural road cross, railway corridor with rails and sleepers, station/platform blockout, clustered town/industrial/heritage/education buildings, village houses and basic tree blockouts to the separate UE5 branch `unreal/vertical-slice`.
- This is greybox geometry for layout validation. It is not finished realistic art or a complete map.
- Generated actor components are tracked and cleared during reconstruction to prevent duplicate component buildup.
- Unreal Editor compilation, visual inspection, collision validation and packaged build remain outstanding.


## Implemented source milestone — offline team match accounting
- Added a configurable Solo (1), Duo (2) and Squad (4) team size in the UE GameMode; Duo/Squad spawn one/three allied follower bots.
- Corrected the local ALIVE counter to count hostile bots plus the player's team as one competing unit. Allied follower eliminations, including safe-zone deaths, do not reduce the hostile-opponent count.
- Victory is triggered when no hostile bots remain; this is local prototype team logic only, not team matchmaking or network replication.
- Compile and runtime verification in Unreal Editor remain outstanding.
