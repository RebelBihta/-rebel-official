# THE REBEL OFFICIAL — V11 release notes
## What changed
- Added a site-wide REBEL HUB command palette. Use the floating REBEL HUB launcher or Ctrl/⌘ + K to find core pages.
- Added a slim reading-progress indicator and responsive, keyboard-accessible navigation overlay.
- Refreshed the PWA cache shell to V11, including key pages, player assets, content feed and the new command hub. Audio/video streams and third-party sites are deliberately excluded from cache.
- Preserved the existing Movies, REALMS, Arcade, REBEL STREAM, media player, Creator Studio and Community implementations.
- Kept Creator Studio local-first. Its exported JSON can be published at content/rebel-content.json; GitHub Pages has no private server-side admin runtime.
## Important setup boundary
The Community UI already supports Supabase email sign-in, rooms and realtime messages, but it remains disabled until the owner configures community-config.js and applies supabase/community.sql. Never put a Supabase service-role key or GitHub personal access token in public client files.
## Publish workflow
1. Merge the V11 pull request.
2. Wait for GitHub Pages deployment.
3. Open the site in Chrome and refresh once. If an older shell remains, clear the site's cached data or unregister the old service worker and reload.
4. Test the REBEL HUB button, keyboard shortcut, Creator Studio export/import, player and mobile navigation.
