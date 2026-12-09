# REBELS OF BIHAR — Battle Royale Test Plan

## Current build scope
- Browser-based offline Solo prototype: player + 39 local AI bots (40 combatants total).
- Third-person camera, touch/keyboard input, two weapon slots, ammo/reload, loot pickup, medkits, attachments, safe zone, minimap, vehicle prototype and local-only test score.
- This is not online multiplayer. Duo/Squad matchmaking, server-authoritative ranked progression, anti-cheat and public leaderboard are not enabled.

## Automated pre-test gate
GitHub Actions runs `node scripts/validate-battle-royale.mjs`. It checks inline Three.js module syntax, required HUD/control IDs, gameplay systems, mobile pointer hooks and offline-mode disclosure. This is a static check, not a browser/device simulation.

## Manual device test — required
Test the deployed build on Android Chrome and desktop Chrome.

### A. Launch and match lifecycle
- [ ] Page loads without blank screen or JavaScript console error.
- [ ] Start Match creates player + 39 bots; alive counter begins at 40.
- [ ] Pause freezes gameplay; Resume continues.
- [ ] Restart resets health, kills, ammo, loot, bots, attachments, zone and vehicle.
- [ ] Match ends on player elimination and when all bots are eliminated.

### B. Movement and controls
- [ ] Android movement pad works in four directions and diagonals.
- [ ] Fire supports hold-to-fire and stops on pointer release/cancel.
- [ ] Weapon switch, reload, pickup and medkit controls respond.
- [ ] Desktop WASD/arrows, Space, 1/2, R and P work.
- [ ] Losing window focus releases movement/fire inputs.
- [ ] Camera, minimap and HUD remain usable on phone; test resize/rotation.

### C. Combat, AI and collision
- [ ] Bots detect/pursue only within awareness and line of sight.
- [ ] Buildings/cover block player and bot bullets.
- [ ] Player shots damage bots; bot death and kill count update.
- [ ] Bots fire only with line of sight and seek cover after suppression.
- [ ] Player and bots cannot walk through solid structures.
- [ ] Safe-zone damage and zone indicator update.

### D. Inventory and vehicle
- [ ] Crates require proximity and explicit PICKUP.
- [ ] Ammo, medkits and both weapon mods apply correct changes.
- [ ] Duplicate mods/full medkit inventory reject pickup without consuming crate.
- [ ] Medkit heals only when usable and decrements inventory.
- [ ] Vehicle enter/exit, steering, reverse, speed and obstacle impact work.

### E. Performance and stability
- [ ] Play a full match for at least 10 minutes without crash/stuck controls.
- [ ] No persistent severe frame drops, overheating or runaway memory.
- [ ] Test low/medium Android device quality settings.
- [ ] Record device, browser version, approximate FPS, bugs and reproduction steps.

## Release decision
- **Pre-test:** static checks pass.
- **Device test:** manual checks completed on real devices.
- **Testing complete:** critical/blocker bugs fixed and fresh build retested.
- Do not call this production-ready or online ranked until backend, server-authoritative simulation, security and multiplayer QA are separately implemented.
