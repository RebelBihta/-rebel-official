# REBEL WEB GAMES — First-party browser game foundation

## Goal
Provide original games that run inside THE REBEL OFFICIAL website and its Android app WebView, without requiring a separate game APK. These are REBEL-owned browser-game implementations, not embedded commercial Android games.

## First game: REBEL STREET RACER 3D
- Route: `street-racer.html`; game engine/client: `street-racer-3d.js`.
- Uses Three.js 0.160.0 from jsDelivr and WebGL to render a real-time 3D neon-city driving scene.
- Gameplay: solo arcade traffic-dodging, three lives, 60-second run, increasing speed, Easy/Normal/Hard difficulty, local personal best, optional sound, pause/resume, keyboard steering, canvas touch/drag steering, and explicit Start Race / Race Again controls.
- Mobile touch buttons: LEFT and RIGHT. Desktop: Left/Right arrows or A/D. Tap/drag on the road also steers.
- The Arcade featured Street Racer destination and existing Game Details profile route lead to the game. The Gaming Zone browser-game library already includes the Street Racer profile route.
- Scores are saved locally through the existing `RebelArcade` client; this is not an online leaderboard or multiplayer service.

## Runtime requirements and limitations
- Requires a modern browser/WebView with WebGL support and network access to load the Three.js CDN script.
- Visual quality and frame rate depend on the phone GPU, browser/WebView version, thermal state and available memory. The game uses procedural primitive geometry; it is not a console/AAA asset production.
- No commercial Android game is streamed or redistributed.
- If WebGL or the score helper is unavailable, the page displays a clear startup error instead of silently showing an empty game area.

## QA status
- Source implementation and explicit start/mobile controls committed.
- GitHub Pages deployment, actual Android app WebView launch, touch-control behavior on physical phones, and performance profiling are still pending. Do not describe these as tested until verified on device.

## Next roadmap
1. Verify the first game on a real Android phone and the in-app WebView.
2. Tune mobile resolution and frame rate based on device tests.
3. Add a second original browser game only after the first game passes real-device QA.
4. Keep project archive, README and changelog aligned with every accepted change.
