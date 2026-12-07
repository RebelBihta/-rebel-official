# Testing and Verification Log

Last repository inspection: 2026-12-07.

## Automated checks present

| Check | Workflow | Status from source inspection |
|---|---|---|
| Website JS/JSON/local page-reference validation | `.github/workflows/site-quality.yml` | PASS — run 47794552242 for main commit 75dc1887f91dd1d4e7b5c8d672dea71cce596611 |
| Android Gradle build | `.github/workflows/android-app.yml` | PASS — run 47792121341 for v3.5.1 merge commit 26d6daf305e7925d71a37e92a32c0dea89ce0479 |

## Manual website smoke tests required

- [ ] Homepage loads at production URL over HTTPS.
- [ ] Navigation links and all major pages load.
- [ ] Mobile layout checked at narrow phone width and desktop width.
- [ ] Theme selection and persistence work across page navigation.
- [ ] Music/media embeds obey provider restrictions and play as expected.
- [ ] Arcade/game launch and touch controls work on Android.
- [ ] PWA install, offline fallback and service-worker update behave correctly.
- [ ] Sitemap, robots, canonical and metadata are valid.

## Manual Android smoke tests required

- [ ] Clean install on supported Android device.
- [ ] Native navigation and all seven themes.
- [ ] WebView navigation, external links and file chooser.
- [ ] HTML5 audio/video, fullscreen and playback resume.
- [ ] Download Manager integration and notification.
- [ ] Offline cached-page behavior.
- [ ] Update manifest fetch and update popup.
- [ ] APK download and Android install confirmation.
- [ ] In-place update only if same signing certificate is verified.
- [ ] Fresh-install path if CI rotates signing key.

## Evidence policy

Do not mark a test as passed based only on source code or a successful CI configuration. Record the actual workflow run URL, device/browser, OS version, test date and outcome. Mark unexecuted checks as **NOT RUN**.


## Theme Studio v2 checks (automated)

- Validator checks seven theme IDs and four mapped layout profiles.
- Validator checks current theme stylesheet/script cache versions on the 33 theme-enabled pages.
- Validator checks PWA cache name and precached `theme-layouts.css?v=2`.
- Manual verification still required: choose each theme, navigate between pages, refresh, test storage persistence, and inspect at phone/desktop widths. The automated checks do not prove visual correctness or successful third-party playback.


## V10 Theme Studio v2 — automated evidence

- [x] Seven theme IDs and four layout profiles validated by `scripts/validate-site.mjs`.
- [x] Theme CSS/JS cache URLs validated on 33 theme-enabled pages.
- [x] PWA cache name and layout stylesheet version validated.
- [x] GitHub site quality workflow 47652663067 passed.
- [x] GitHub Pages build and deployment workflow 47652662045 passed for main commit 8a4d87110905fc9a7d0a264d4f906251299d00cf.

## Remaining manual checks — NOT RUN

- [ ] Test all seven themes on Android phone at narrow viewport.
- [ ] Test all seven themes on desktop viewport.
- [ ] Confirm theme persistence after navigation and refresh.
- [ ] Inspect page-specific CSS conflicts on all 33 theme-enabled pages.
- [ ] Verify service-worker update on an installed PWA.
- [ ] Test native Android app install/update on a physical device.



## Seven unique theme layouts — automated checks to verify

- [ ] Validator confirms all seven Theme Studio IDs and seven unique layout profiles.
- [ ] Validator confirms `theme-layouts.css?v=3`, `theme-studio.js?v=10` and PWA cache `rebel-official-v27-seven-distinct-layouts`.
- [ ] Confirm all 33 theme-enabled pages use the current Theme Studio script cache version.
- [ ] Manual review still required for every theme on phone and desktop; automated checks do not prove visual quality.


## V10 seven-unique-layout automated evidence

- [x] Seven Theme Studio IDs validated.
- [x] One-to-one theme-to-layout mapping validated.
- [x] Seven CSS layout selectors validated.
- [x] Theme CSS/JS cache versions validated across 33 pages.
- [x] PWA cache name and theme stylesheet version validated.
- [x] Site quality workflow 47653221360 passed.
- [x] GitHub Pages build and deployment workflow 47653220283 passed for main commit f9cd0b8412be09093914623d1453bafb74e3084d.

## Remaining manual checks — NOT RUN

- [ ] Test all seven themes on Android at narrow viewport.
- [ ] Test all seven themes on desktop.
- [ ] Confirm theme persistence after navigation and refresh.
- [ ] Review all 33 theme-enabled pages for visual conflicts.
- [ ] Verify service-worker update on an installed PWA.
- [ ] Test native Android install/update on a physical device.

## Android / PC / Android TV device optimization — 2026-12-06
- [ ] Android Chrome: 360px / 390px / 430px widths; touch targets, forms, horizontal shelves, playback and menus.
- [ ] Tablet: portrait and landscape; grid breakpoints and navigation.
- [ ] PC Chrome/Edge: 1280px and 1920px; keyboard tab order, hover, focus and large content rails.
- [ ] Android TV / Google TV: D-pad up/down/left/right, Enter, Back/Escape, focus visibility, remote scroll, text readability and media fullscreen.
- [ ] Test at least one actual TV model and record model, OS, browser and results. Emulator/source checks do not prove physical remote compatibility.
- Automated workflow evidence: pending for this branch.


## 2026-12-07 — crash patch CI evidence

- [x] Android PR build run 47790584341 passed for PR #145 head d7b21921e7ce6a4def714976c534300b3a6f0275; fresh-install APK build and artifact upload succeeded. Permanent signing and public release publishing were skipped.
- [x] Site-quality run 47790583966 passed for the same PR head.
- [x] Confirm main-branch v3.5.1 release asset `app-v3.5.1` exists; APK digest `sha256:d4d442c0c386fc8bb5697c73c0a04c04fd4b208a113167b5620d9c8170a7a094`.
- [ ] Reproduce reported crash on user's Android device and capture Logcat; source hardening/CI alone does not establish root cause.
- [ ] Test all seven themes on Android phone and TV, including launcher icon/banner changes.

## REBEL Trailer Studio v2 — integrated branch

- [x] Removes duplicate trailer search submit handler.
- [x] Adds poster grid, category filters, title/category/year search and official YouTube trailer routing.
- [x] Adds image-failure fallback, keyboard focus and reduced-motion handling.
- [x] Adds theme-aware poster/filter styling and PWA shell precache entry.
- [x] Site-quality CI run 47793931808 passed for the initial integrated branch head.
- [x] Final PR-head site-quality CI run 47794472790 passed.
- [x] Main-branch site-quality CI run 47794552242 passed.
- [x] GitHub Pages build/deploy run 47794551023 passed after PR #146 merge.
- [ ] Independently inspect production URL in Android Chrome and desktop browser; this was not verifiable from the browser tool during this run.
- [ ] Browser-level visual and navigation checks on real browsers.
- [ ] Verify every remote poster URL on phone and desktop; unavailable images should show the fallback.


- [x] Updated `scripts/validate-site.mjs` to expect the deliberate PWA shell cache v66 instead of stale v65; the prior hard-coded cache string caused several false "missing PWA assets" failures even though the assets were present.


## Movie Box / Zoryva regression checks — integrated branch

- [x] Confirmed the existing Movie Hub script builds four Movie Box cards for movibox.net, movieboxhd.net, themoviebox.xyz and movieboxonline.net.
- [x] Confirmed Zoryva is a separate card for zoryva.me and not listed as a Movie Box provider.
- [x] Confirmed cards route to rebel-browser.html?url= with encoded HTTPS destinations.
- [x] Fixed literal escaped newline markup in movies.html and added Movie Box/Zoryva plus Hindi cinema scripts to the PWA shell cache.
- [x] Added validator checks for the Movie Hub script and PWA precache entries.
- [ ] Verify external providers on physical Android/TV devices; iframe support and provider access remain external-site controlled.


## REBEL Movie Hub v4.0 deployment evidence — 2026-12-07

- [x] PR #146 merged to main: `75dc1887f91dd1d4e7b5c8d672dea71cce596611`.
- [x] Site-quality workflow passed: [run 47794552242](https://github.com/RebelBihta/-rebel-official/actions/runs/47794552242).
- [x] GitHub Pages build and deploy passed: [run 47794551023](https://github.com/RebelBihta/-rebel-official/actions/runs/47794551023).
- [x] PWA cache v66 and local Movie Hub asset references passed repository validation.
- [ ] Independently open production Movies/Trailers pages in Android Chrome and desktop browser; browser-based external verification was unavailable during this run.
- [ ] Verify remote poster image availability and trailer routing on a physical phone.
- [ ] Verify Android app inbuilt browser bridge and Android TV D-pad/remote behavior on devices.
- [ ] Reproduce original APK crash and capture Logcat if it persists; CI is not a physical crash test.


## Android v3.5.2 native theme palette — development

- [x] Static audit found mobile bottom navigation selected-state was hard-coded to REBEL red.
- [x] Updated toolbar brand mark/title/subtitle, action buttons and bottom navigation states to use the active native theme palette.
- [ ] Android CI release build and manifest validation.
- [ ] Test all seven themes on a physical Android phone; verify selected nav, toolbar, system bars, launcher icon and persistence.
- [ ] Test all seven themes on Android TV and verify D-pad focus colors and launcher banner.


## Android v3.5.2 release evidence — 2026-12-07

- [x] Main-branch Android workflow run 47795897575 passed.
- [x] Immutable release `app-v3.5.2` published with `REBEL-OFFICIAL.apk` (745,097 bytes).
- [x] GitHub asset SHA-256: `253a16518c17b088350bde505221b4175608314f204115bf892e4c3ede26e45e`.
- [x] Site-quality workflow run 47795897519 passed.
- [ ] Physical Android phone and TV theme verification; device crash reproduction and Logcat remain NOT RUN.

## Android v3.5.3 shared poster loader — development

- [x] Static review: replaced independent unbounded thread-per-poster loaders with a shared three-worker HTTPS-only loader and bounded LRU bitmap cache.
- [x] Added sampled RGB_565 decoding, response status/MIME/size checks, timeouts, safe redirect handling and themed fallback surfaces.
- [ ] Android CI release build and website quality validation.
- [ ] Test first-load, cache-hit, offline/failing-image fallback, scrolling and memory behavior on Android phone and Android TV.


## Android v3.5.3 shared poster loader release evidence — 2026-12-07

- [x] PR #150 Android build run 47797219407 passed.
- [x] PR #150 site-quality run 47797219374 passed.
- [x] PR #150 merged to main at `8e9e8101e84f5a9f5accf10f11a6e8448dd9b13a`.
- [x] Main Android release build run 47797452948 passed.
- [x] Main site-quality run 47797452734 passed.
- [x] GitHub Pages deployment run 47797449970 passed.
- [x] Immutable release `app-v3.5.3` published; APK size 746,429 bytes; SHA-256 `147cb63470dd377b595598109d200ef4be69e79b78f977e5bbf711f7f54fea2d`.
- [ ] Physical Android phone/TV cold poster load, warm cache, offline fallback, scrolling and memory checks.
- [ ] Reproduce original reported crash and capture Logcat; CI does not prove a device crash root cause is fixed.


## REBEL v3.6.0 remote featured catalogue — published

- [x] Added shared `content/featured-posters.json` with schema `rebel-featured-catalogue-v1` and 11 curated entries.
- [x] Added Android parser/fetcher with HTTPS-only feed, schema/field/destination validation, bounded response size and cached offline fallback.
- [x] Wired mobile and Android TV poster rails to render fallback cards immediately and refresh from the shared catalogue.
- [x] Wired Trailer Studio to load the same catalogue, preserve search/category filters and prefill title searches from `?q=`.
- [x] Added PWA v67 precache entry and network-first refresh for the catalogue with offline cache fallback.
- [x] PR Android build run 47799547736 and site-quality run 47799547683 passed; main Android build run 47799753219 and site-quality run 47799753197 passed.
- [ ] Verify remote refresh, invalid-feed rejection and offline cache on real Android phone/TV.
- [ ] Verify trailer query prefill, filters, image fallback, themes and D-pad focus on devices.
- [ ] Original APK crash reproduction/Logcat remains NOT RUN.


## REBEL v3.6.0 remote featured catalogue release evidence — 2026-12-07

- [x] PR #153 Android build run 47799547736 passed.
- [x] PR #153 site-quality run 47799547683 passed.
- [x] PR #153 merged to main at `48be7e33e435b56fbad3d62f815f0d7593335697`.
- [x] Main Android release build run 47799753219 passed.
- [x] Main site-quality run 47799753197 passed.
- [x] GitHub Pages deployment run 47799752703 passed.
- [x] Immutable release `app-v3.6.0` published; APK size 751,325 bytes; SHA-256 `f7f7507fb6a33b82c0e3b48a75482283da958569b7d4f6b974e2c432561a736a`.
- [ ] Physical Android phone/TV remote feed refresh, cache/offline fallback, poster loading and D-pad focus tests.
- [ ] Verify Trailer Studio query prefill and inbuilt browser routing on Android Chrome and app WebView.
- [ ] Reproduce original reported APK crash and capture Logcat if it persists.
