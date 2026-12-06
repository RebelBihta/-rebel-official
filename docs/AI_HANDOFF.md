# AI Handoff — THE REBEL OFFICIAL

> Read this file before making changes. This is the cross-AI handoff document and must be maintained as the project evolves.

## 1. Project identity

- Project name: **THE REBEL OFFICIAL**
- Website title: **The Rebel Official | Gaming Creator, Music and Visuals**
- Repository: https://github.com/RebelBihta/-rebel-official
- Default/production branch: `main`
- Live website URL: https://rebelbihta.github.io/-rebel-official/
- Owner/creator's preferred project identity: **REBEL**
- Budget constraint repeatedly stated by the owner: prefer free solutions; do not introduce paid services or subscriptions without explicit approval.
- Primary working device context: Android phone; keep instructions practical for mobile workflows where possible.

## 2. Mission

Build and maintain a premium-feeling creator website and companion Android app under The Rebel Official brand. The site includes creator identity and social presence, gaming, music, visual content and interactive sections. Preserve existing working features and visual identity when adding features.

## 3. Known website requirements and history

The following are requirements or previously reported project decisions. They are not all independently verified against the current source tree; inspect the code before changing them.

### Brand, SEO and deployment
- Homepage title: `The Rebel Official | Gaming Creator, Music and Visuals`.
- Previously used meta description: `Official website of The Rebel Official: gaming, bikes, photography, music, travel and collaborations. Not made to follow.`
- Previously reported SEO work: canonical URLs and Open Graph URLs on 10 pages; sitemap.xml and robots.txt; Google site verification; structured data; profile image at `https://rebelbihta.github.io/-rebel-official/profile.jpg`.
- Search Console ownership was reported verified, sitemap submitted, and URL inspection reported the homepage URL as on Google. Search visibility by brand name remained a separate concern.
- GitHub Pages live URL is listed above. A Cloudflare Pages connection/automatic deployment was discussed as a plan, not verified as active.
- VERIFY current hosting workflow, domain settings, canonical URLs, sitemap, robots and SEO metadata against the current repository and live site.

### Website sections and features requested
- Premium creator homepage and social links.
- Gaming and arcade area; upgrade the existing `arcade.html` into a premium REBEL ARCADE experience.
- Arcade requirements previously specified: top navigation, prominent REALMS shortcut, PC Gaming and Android Gaming sections, featured game banner, game cards, categories/search, gameplay previews, game detail pages and Play Now launching real games.
- Game Library filters requested: Racing, Action, Adventure, Horror, Survival, Shooting and Sports.
- Anime area, including live anime trailers and artwork; a reference site was shared at https://hindi-anime.com/.
- Movies section was developed through a pull request previously reported as merged.
- Arcade/Racing section was developed through a pull request previously reported as merged.
- Music area branded **REBEL MUSIC**. Owner wants a streaming-service-style experience similar in usability to JioSaavn/Gaana/Spotify, with playback on this website itself. Do not assume the owner owns commercial music rights. Use only properly licensed, public-domain, user-owned or otherwise authorized audio and artwork.
- Music artist/genre discovery requests included Arijit Singh, Pawan Singh, Shubh, Sidhu Moose Wala, Emraan Hashmi-related tracks, Himesh Reshammiya and more. These are discovery preferences, not proof that tracks are licensed or available.
- Quotes, attitude Shayari and music/content upload management were discussed as future capabilities. Confirm whether these are implemented before describing them as live.

### Themes and UI
- Owner requested 5–6 selectable premium themes for both the website and Android app.
- **Liquid Glass** is a requested theme direction.
- Changing a theme should update the full website UI, not just a small color accent; each theme should have a coherent, distinct UI treatment.
- Premium/luxury visual quality is a key design requirement.
- VERIFY exact theme names, theme tokens, persistence mechanism and current implementation from source.

## 4. Android companion app and update-system requirements

An Android app is part of the broader project. The latest Android source/build configuration and package identity must be verified from the authoritative project files before building.

Previously discussed requirements:
- App should check the website for a newer APK/version.
- When a new version is published, show an in-app popup/notification with version details and What's New.
- An Update Now action should download the APK from the official website and guide the user through Android's install flow.
- Show current/latest version and download progress where supported.
- Verify downloaded APK integrity using a published checksum/signature where feasible.
- Android may require the user to approve installation; do not promise silent installation or one-tap installation without confirming platform permissions and signing continuity.
- Owner has discussed uninstalling the old app and installing a new APK as a possible release process. Prefer a signed in-place update when package name and signing key remain consistent; document when a clean reinstall is actually required.
- Keep the update manifest/version metadata on the website in sync with each published APK.
- No update popup, APK download, or automatic update should be marked complete until tested on a real Android device.

## 5. GitHub repository structure target

Maintain a clear structure similar to this (adapt to the real source layout; do not move working files blindly):

```text
/
├── README.md
├── docs/
│   ├── AI_HANDOFF.md
│   ├── ARCHITECTURE.md
│   ├── WEBSITE_GUIDE.md
│   ├── ANDROID_APP_GUIDE.md
│   ├── BUILD_AND_RELEASE.md
│   ├── DEPLOYMENT.md
│   ├── TESTING.md
│   ├── CHANGELOG.md
│   └── decisions/
├── backups/
│   └── README.md
├── releases/
│   └── README.md
└── [existing website and Android source directories]
```

This is a target documentation layout, not a claim that all listed files/directories already exist.

## 6. Backup and release policy

- Keep the complete editable source code in Git, not only compiled ZIP/APK files.
- Before a substantial upgrade, preserve a clean snapshot of the last known-good source.
- Use immutable versioned archive names, e.g. `website-vX.Y-YYYY-MM-DD.zip` and `android-vX.Y-YYYY-MM-DD.zip`. Never reuse a filename for different contents.
- Store release ZIP/APK binaries in GitHub Releases when large; keep checksums, release notes, source commit SHA and download links in the repository.
- If binaries are small enough for repository storage, use a clearly versioned archive folder. Avoid committing generated build caches, temporary files or duplicate node_modules/build folders.
- Keep a `SHA256SUMS.txt` or equivalent checksum record for each release archive.
- A backup is not valid until its upload is verified by downloading/checking the artifact or otherwise confirming the stored object.
- Keep at least the latest release and previous known-good release easy to identify.
- Do not store secrets, keystores, signing passwords, API keys, private tokens or user personal data in public Git history. If any secret was committed, rotate it; deleting the file alone is not enough.

## 7. Required documentation for every future change

For each feature/change, record:
1. What changed and why.
2. Exact files/folders changed.
3. Dependencies and configuration changes.
4. How to build/run it.
5. How it was tested, on which device/browser and with what result.
6. Whether it is implemented, tested, merged and deployed (these are separate statuses).
7. Screenshots or a short demo link where useful.
8. Release version, date, commit SHA and rollback instructions.

Update the changelog and the relevant feature guide in the same PR/commit as the code change.

## 8. Current known Git history notes

- Production branch was reported as `main`.
- PR #71 (Movies) and PR #72 (Arcade/Racing) were previously reported as merged into `main`. Verify their current GitHub status if relying on this.
- Earlier PRs #67, #68 and #13 were reported closed/replaced.
- Do not assume a PR being merged proves the feature is fully tested or deployed.

## 9. Current state and verification checklist

The current source tree has not yet been audited as part of creating this handoff file. The latest authoritative V5.3/V10 ZIP/source snapshot was not available in the earlier project context. Therefore, treat these as **VERIFY / NOT YET ARCHIVED** until checked:

- [ ] Inventory all website source files and explain every page/major module.
- [ ] Inventory Android app source, package ID, app version, Gradle/AGP/Kotlin/JDK/SDK requirements.
- [ ] Identify all APIs, external services, environment variables and data sources; document names and safe setup steps, never secret values.
- [ ] Record actual theme names and implementation.
- [ ] Record actual music playback/storage/licensing approach.
- [ ] Record current APK update mechanism and test status.
- [ ] Record current GitHub Pages deployment workflow and production URL health.
- [ ] Import the latest verified complete source ZIP into the repository and tag its source version.
- [ ] Add verified historical ZIP/APK release backups and checksums.
- [ ] Create architecture, build, deployment, testing and changelog documents from the actual code.
- [ ] Run a clean build and browser/device smoke tests; record exact results.

## 10. Instructions to any future AI/developer

1. Read this file and the repository README first.
2. Inspect the actual source tree, Git history, open PRs and release artifacts. Do not trust undocumented assumptions.
3. Preserve the current working implementation; make a backup/branch before risky refactors.
4. Do not fabricate files, test results, deployment status, APIs, music catalog rights or feature completion.
5. Ask only for missing source files or access that cannot be recovered from the repository.
6. Prefer free/open solutions and explain any unavoidable cost before introducing it.
7. Make changes in small, reviewable commits/PRs. Do not force-push or delete historical backups.
8. Update this handoff and related docs whenever project facts change.

**Last documentation update:** 2026-12-06  
**Status:** Initial AI handoff created; full source/archive inventory still required.
