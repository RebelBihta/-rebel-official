# REBEL Creator Studio — phone-first content workflow

## What it does
- Create and edit Quote, Attitude Shayari and Music entries.
- Add language, tags, artist, optional HTTP(S) links and cover image URL.
- Keep Draft or Ready to publish status.
- Search/filter and delete local entries.
- Export/import JSON backups.
- Works in a mobile browser without a paid service or account token.

## Publishing limitation
GitHub Pages is static hosting. This Creator Studio intentionally does not collect GitHub passwords or personal access tokens and does not claim to publish directly. Entries are stored in browser local storage until exported.

## Android publishing flow
1. Open creator-studio.html on the website.
2. Create content and tap Export JSON.
3. In GitHub, upload/replace the file at content/rebel-content.json.
4. Commit the change.
5. Public Quotes/Music pages still need a feed-rendering integration before exported entries appear publicly. Do not describe export as live publishing until that integration is completed and tested.

## Data format
The export is an object with schema rebel-content-v1, metadata and an items array. Each item has id, type, title, body, language, status, optional artist, link, image, tags, and timestamps.

## Privacy
Drafts are stored in the current browser/device local storage. They are not synced between devices. Export backups regularly. Never enter access tokens or passwords into this page.
