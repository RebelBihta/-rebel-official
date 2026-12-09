# REBEL Ultimate Ecosystem — Repository Audit and Integrated Upgrade Plan

**Audit date:** 2026-12-09  
**Repository:** `RebelBihta/-rebel-official`  
**Audited base:** `main` at `49164f7d8b3d54efa733ab689f07648dab04e5f4`  
**Working branch:** `feature/rebel-ultimate-ecosystem-2026-12-09`  
**Production branch:** `main` (not modified by this audit)

## Executive summary

The repository is already a substantial multi-page website plus native Android companion app. The correct strategy is to upgrade and connect the existing modules, not rebuild them or add duplicate versions. This audit records what source files prove, what still depends on external configuration, and what must be tested on real devices. It does not claim that unconfigured services are live.

## Verified existing foundation

| Area | Repository evidence | Verified status |
|---|---|---|
| Website | Root-level multi-page HTML/CSS/JS, GitHub Pages URL in README | Source exists; production hosting settings/live behavior are separate checks |
| REBEL REALMS | `realms.html`, `realms.js`, V18/V19/V20 styles and six realm registry entries | V20 source is on main |
| REBEL ARCADE | `arcade.html`, game pages, library scripts and realm game routes | Existing game catalogue; each launch target must be checked individually |
| Music and Quotes | `music.html`, `quotes.html`, `content-feed.js`, `content-feed.css` | Pages and shared public feed renderer exist |
| Creator Studio | `creator-studio.html/js` | Local-device drafts, edit/duplicate/delete, image cover, JSON export/import and live-feed load exist |
| Private Admin | `admin.html`, `cloudflare-worker/rebel-admin.js`, `wrangler.jsonc` | UI and Worker source exist; OAuth + four-hour signed sessions are implemented in source |
| Shared publishing feed | `content/rebel-content.json` | Valid schema, currently has an empty `items` array |
| Homepage live showcase | `content/live-tiles.json`, `content/featured-posters.json`, showcase assets | Curated feed-driven tiles/posters exist |
| Android app | `android-app/` Gradle/Kotlin project | Native project exists; source version is 3.7.1 / versionCode 22 |
| Android update manifest | `app-update.json` | Points to v3.7.1, versionCode 22; `forceUpdate: true` |
| Community / leaderboard | `supabase/community.sql`, `supabase/leaderboard.sql`, Edge Function source | Schema and function starter code exist; live Supabase project/configuration is not proven |
| PWA | Manifest, service worker, offline page and update logic | Source exists; install/offline/update behavior needs device verification |

## Confirmed gaps and inconsistencies

1. **Content is not yet populated:** `content/rebel-content.json` has no published entries. Creator Studio drafts are device-local until securely published.
2. **Publishing is externally configured:** the Worker source requires GitHub token, GitHub OAuth client ID/secret, session secret, an allowlisted GitHub login and a KV binding. The existence of `wrangler.jsonc` does not prove that the Worker is deployed or that secrets/bindings are configured.
3. **Admin login is not a simple password form today:** the current UI explicitly uses allowlisted GitHub OAuth. Do not silently replace this with a weak client-side password. Any requested password-only flow must be implemented and reviewed server-side with secure password hashing, rate limiting, session handling and recovery considerations.
4. **Android documentation is stale:** `android-app/app/build.gradle` and `app-update.json` identify v3.7.1 / code 22, while parts of `android-app/README.md` and `docs/ANDROID_APP_GUIDE.md` still describe v3.6.2 or v3.7.0 candidate state.
5. **Forced update is configured:** the current update manifest has `forceUpdate: true`. Verify this is intentional against the published APK and signing identity before changing the manifest.
6. **Backend readiness is unknown:** Supabase SQL/Edge Function files are setup assets, not evidence of a provisioned project, deployed function, Auth settings, Realtime, Storage or production secrets.
7. **Physical-device QA is still required:** Android phone/TV navigation, media playback, update install, WebView permissions, offline/PWA, touch/controller behavior and REBEL CONNECT two-device behavior cannot be certified from source inspection alone.
8. **No real-time account/leaderboard sync claim:** client-local favourites/history/scores must remain labelled local unless the corresponding backend is deployed and tested.

## Integrated upgrade workstreams

### A. Shared platform and navigation
- Keep the existing multi-page architecture and shared design system.
- Ensure all current modules are discoverable through consistent navigation and global search.
- Improve cross-links and empty/loading/error/offline states without creating duplicate hubs.

### B. REALMS and ARCADE
- Preserve the six existing realms, 20 core catalogue destinations and separate standalone experiences.
- Audit every game route, Play Now target, category filter and score key.
- Preserve existing localStorage score keys and never label a prototype as online multiplayer.
- Add controller/touch/keyboard and mobile-landscape QA gates.

### C. Creator Studio, Quotes and Music
- Preserve local drafts and the existing `rebel-content-v1` feed schema.
- Improve publishing feedback, backup/export/import and feed validation.
- Keep official-provider links/embeds only; do not imply that an external link is a playable in-site stream.
- Populate the feed only with user-approved content; do not invent songs, ownership or rights.

### D. Admin and secure publishing
- Verify Worker deployment, route, KV binding, CORS origin, OAuth callback and all required secrets.
- Keep GitHub credentials server-side; never put a token in browser code or commit secrets.
- Confirm the owner allowlist and logout/session expiry behavior.
- If the owner still requires password-only login, design a server-side secure flow as a separately reviewed change; no browser-only password gate.

### E. Android app and PWA
- Bring Android docs into sync with v3.7.1 / code 22.
- Preserve the permanent signing key and in-place update compatibility.
- Verify forced-update behavior before any manifest change.
- Test PWA install, service-worker updates, offline fallback and native WebView behavior on actual Android devices.

### F. Community, profiles and leaderboards
- Treat Supabase integration as pending until project URL/anon key, Auth, RLS migrations, Edge Functions and Realtime are deployed and tested.
- Never expose service-role keys in website or Android source.
- Use real authenticated profiles and server-validated score submissions; no fake global leaderboard.

### G. Quality, backup and release
- Keep every change on this feature branch until CI and review pass.
- Preserve historical ZIP/APK backups; create a new dated source snapshot for each accepted release.
- Update README, AI handoff, inventory, architecture, testing and changelog together.
- Distinguish implemented, automated-tested, manually-tested, merged and deployed states.

## Current CI evidence

- The audited main commit has a successful Site Quality workflow run: **47915405373**.
- The Site Quality workflow runs `scripts/validate-site.mjs` and `scripts/audit-pages.mjs`, and produces a versioned source artifact.
- No Android workflow run was returned for this website-only main commit; do not infer an Android build from the website CI result.
- A successful source validator is not a substitute for live deployment or physical-device testing.

## Immediate next implementation gates

1. Reconcile Android release documentation with the actual v3.7.1 / code 22 manifest and Gradle version.
2. Inspect and validate Worker routes/configuration against the deployed Cloudflare environment; do not expose or request secrets in chat.
3. Add a safe content publishing QA checklist and a non-empty feed only after owner-approved content is supplied.
4. Run route/filter/accessibility checks for REALMS and ARCADE and preserve saved-score keys.
5. Verify Supabase deployment status before enabling community/profile/global leaderboard UI.
6. Run Android and PWA physical-device test matrix before declaring the full ecosystem released.

## Scope and safety

This audit creates no production deployment, does not alter `main`, does not publish content, does not change authentication, does not rotate signing keys, and does not claim external services are operational. The feature branch is the isolated workspace for the next implementation batch.
