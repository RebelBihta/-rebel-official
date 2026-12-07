# REBEL CINEMA — Movie Box Browser Redirect

## Change
- Added a dedicated MOVIE BOX shelf to `movies.html`.
- Added the four user-supplied website destinations: `movibox.net`, `movieboxhd.net`, `themoviebox.xyz`, and `movieboxonline.net`.
- Each card routes to the existing `rebel-browser.html?url=...` in-site browser.
- No scraping, streaming proxy, content rehosting, download extraction, or access-control bypass is added.
- Existing cinema catalogue and Hindi Free Cinema shelf remain untouched.

## Browser behavior and limits
- REBEL Browser loads the destination in its existing iframe-based web view.
- Some websites block iframe embedding through their own security headers or may require sign-in, region access, or additional redirects.
- The browser's OPEN control remains the fallback for sites that refuse embedded viewing.
- An iframe load event does not prove that the remote page rendered successfully; cross-origin restrictions prevent reliable automatic content verification. Therefore the shelf lists all four supplied destinations and does not claim that all are currently playable.

## QA
- Verify each card opens `rebel-browser.html` with the correct encoded URL.
- Test in Android app WebView, mobile browser, desktop browser, and Android TV.
- Check browser back/reload/address controls and the OPEN fallback.
- Confirm the existing Movies catalogue and Hindi Free Cinema shelf still render.

## Rollback
Remove the `rebel-moviebox-redirect.js` script reference from `movies.html` and delete `rebel-moviebox-redirect.js`. No existing movie data is modified.
