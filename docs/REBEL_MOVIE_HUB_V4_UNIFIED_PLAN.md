# REBEL MOVIE HUB v4.0 — Unified Upgrade Plan

**Repository:** https://github.com/RebelBihta/-rebel-official  
**Merged to main:** PR #146, merge commit `75dc1887f91dd1d4e7b5c8d672dea71cce596611`  
**Baseline:** main after v3.5.1 crash-resilience merge  
**Rule:** preserve all working features and immutable release assets; prefer free services; do not claim live data or device verification without evidence.

## Product scope

1. **Stability:** crash triage with Logcat, startup and lifecycle hardening, WebView navigation, download/update flows, memory/performance checks, and Android 13–16 compatibility.
2. **Cinematic discovery:** curated/verified poster artwork, trailer discovery, search, categories, detail pages and official provider playback. A poster catalogue is not described as a live API feed unless connected to and tested against a real API.
3. **3D interface:** mobile touch-depth cards, TV D-pad focus depth, cinematic hero surfaces, loading/error states and reduced-motion support.
4. **Seven-theme system:** REBEL RED, ROYAL GOLD, CYBER NEON, MIDNIGHT, PURE LIGHT, EMERALD and LIQUID GLASS. Theme selection must persist and update website pages, native Android chrome, TV dashboard and launcher identity where supported.
5. **Browser and Movie Box:** compact translucent browser controls, HTTPS-only custom URL routing, redirects, back/forward/reload, safe error handling and compliant provider fallbacks.
6. **Android TV:** large-screen layout, remote navigation, focus restoration, media controls, browser and theme menu.
7. **Website parity:** responsive phone/tablet/desktop pages, matching movie/trailer/theme features, SEO, PWA cache and accessible navigation.
8. **Content and operations:** Creator Studio drafts/import/export, authenticated publishing only after backend secrets and permissions are verified, privacy/terms, monetization compliance, release notes and backups.
9. **Release quality:** JS/JSON/HTML validation, Android release build, immutable APK/source snapshots, checksums, signing continuity and rollback instructions.

## Work already confirmed

- v3.5.1 crash-resilience PR #145 merged to main at `26d6daf305e7925d71a37e92a32c0dea89ce0479`.
- Android CI fresh-install APK build and site-quality checks passed on PR head. Permanent signing/public release steps were skipped; check the main-branch workflow and release before installation.
- Launcher alias updates are best-effort and isolated for phone/TV. This is defensive hardening, not a confirmed root-cause fix for a device crash.
- Trailer Studio v2 is implemented on this branch: curated poster grid, category filters, search, official YouTube trailer discovery, internal browser bridge, theme-aware controls, image fallback and PWA cache v66.
- Existing seven native themes, 3D mobile/TV cards, Movie Box/Zoryva routing and browser foundations are present in main and must be regression-tested rather than recreated.

## Release gates

- [ ] Identify reported crash root cause from device Logcat and reproduce/fix it. (Requires physical device / Logcat.)
- [x] Confirm main-branch v3.5.1 APK asset, checksum and fresh-install mode; details are in `docs/ANDROID_APP_GUIDE.md`.
- [x] Run integrated branch website quality: PR head passed in run 47794472790.
- [x] Run main-branch website quality: run 47794552242 passed.
Note: this website-only batch did not modify Android source; Android CI is required for future native Android changes.
- [ ] Verify trailer poster URLs and single-action browser routing.
- [ ] Test all seven themes on mobile and TV; confirm launcher icon/banner update and persistence.
- [ ] Test browser redirects, custom HTTPS URLs, downloads, fullscreen media and Back behavior.
- [ ] Test website at 360/390/430 px, tablet, 1280 px and 1920 px.
- [ ] Verify provider links and game launches; no fake playback, player counts or live data.
- [ ] Confirm Cloudflare/Supabase backend configuration before enabling publishing or cloud sync.
- [ ] Verify permanent Android signing certificate before any in-place update; otherwise clearly mark fresh-install and preserve user data guidance.
- [ ] Generate versioned source backup, APK artifact checksum, changelog and rollback note.
- [x] Merge and deploy website batch after site-quality CI passed; main Pages build/deploy run 47794551023 succeeded.
- [ ] Complete physical-device and browser smoke tests before declaring the full multi-platform v4.0 scope complete.

## Known limits

- Remote posters are external artwork URLs and can fail or change.
- Official trailer actions route to YouTube search results; provider availability, ads, region and embed permissions remain controlled by YouTube/rightsholders.
- Android phone/TV physical testing cannot be performed by GitHub CI.
- Cloudflare preview failures must be investigated separately from the repository's site-quality workflow.
- Do not merge the old `release/big-update-v4` branch directly: it is divergent and significantly behind current main.
