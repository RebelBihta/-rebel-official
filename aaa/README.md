# REBEL AAA — dual-platform game development

This work is isolated from the existing website and REBEL REALMS. The current branch is `feature/rebel-aaa-driving`; merge only after review and testing.

## Platform targets

### Browser edition
- Entry point: `/aaa/`
- Three.js / WebGL prototype, playable on Android and desktop browsers.
- Touch throttle, brake and steering; keyboard controls on desktop.
- Current prototype: procedural highway scene, simple chase camera, speed display and basic acceleration/steering.
- Next milestones: vehicle physics and suspension, wheel rotation, traffic AI, collision, garage, multiple vehicles, sound, checkpoints/races, world streaming and quality presets.

### Standalone Windows edition
- Separate native game project; do not pretend the browser build is a native PC executable.
- Recommended production path: Unreal Engine 5, Windows target, scalable quality settings, keyboard/controller input.
- Keep gameplay rules, vehicle tuning data and progression specifications portable between editions where practical.
- Native project packaging, assets and binaries require a Windows/Unreal build environment; GitHub Pages cannot host or execute a Windows game.

## Game pillars
1. REBEL CITY — open-world driving/exploration and mission framework.
2. REBEL MOST WANTED — street racing, pursuits, rivals and car tuning.
3. REBEL HORIZON — scenic open-road events, dynamic weather and festival races.
4. REBEL OFFROAD — 4x4 handling, terrain and trail challenges.

These are original REBEL game concepts inspired by broad genre conventions, not copies of GTA, Need for Speed or Forza assets, maps, brands or code.

## Quality and honesty gates
- Never label a prototype as AAA/4K production quality.
- Browser quality must adapt to device capability; 4K rendering is not guaranteed on mobile browsers.
- Do not add fake multiplayer, online leaderboards or nonfunctional download buttons.
- Preserve all existing site pages, game files, SEO metadata and REBEL REALMS.
- Test touch, keyboard, resize, WebGL failure messaging and low-power mobile performance before release.

## Current status
- Browser driving prototype 0.1 added at `aaa/index.html`.
- Windows native project has not yet been generated or packaged; it requires an Unreal Engine 5 Windows development/build environment.
