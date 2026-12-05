# REBEL AAA — dual-platform game development

The browser game and native Windows edition are separate targets. Existing website pages and REBEL REALMS remain untouched.

## Browser edition — /aaa/
Built with Three.js/WebGL for Android and desktop browsers.

### Playable systems in build 0.2
- Responsive chase driving with keyboard and touch throttle, brake and steering.
- Traffic vehicles with lane placement and collision impact / speed-loss response.
- Five checkpoint run, distance counter and elapsed race timer.
- Three camera views: chase, close chase and hood; press **C** or tap the camera control.
- Pause/resume; press **P** or tap the pause control.
- Automatic run reset after completion.
- Android long-press text-selection suppression on the game viewport and controls.

### Controls
- Mobile: hold left/right, throttle and brake controls.
- Desktop: WASD or arrow keys; Space brakes; C changes camera; P pauses.

### Next browser milestones
1. Curved multi-sector roads, road boundaries and proper off-road handling.
2. More detailed vehicle meshes, wheel steering/suspension and improved handling.
3. Race opponents, start/finish gates, lap timing and event selection.
4. Garage, selectable vehicles, tuning and persistent local settings.
5. Audio, weather/time-of-day, environment variety and device quality presets.
6. Accessibility, performance profiling and Android touch-device testing.

## Standalone Windows edition
A separate Unreal Engine 5 project is required for a native Windows game. GitHub Pages cannot build or host a Windows executable. The native project and packaged EXE have **not** been created or tested yet; they require a Windows/UE5 build environment and original production assets.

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
