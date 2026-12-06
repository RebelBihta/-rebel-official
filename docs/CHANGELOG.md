# Changelog — THE REBEL OFFICIAL

This log records repository/documentation changes. Feature completion and deployment status must be verified separately.

## 2026-12-06 — Backup verification phase

- Downloaded the latest GitHub Pages workflow artifact (ID `15977202339`) from source commit `e641b147ba89cd1a0d144e9f4cbf403d129804bd`.
- Extracted 221 files from the Pages artifact, including the website, documentation, assets, content, scripts, Android project source subset and the three legacy ZIP archives.
- Ran `node scripts/validate-site.mjs`: PASSED — 51 JavaScript files, 5 JSON files and local references in 68 HTML pages.
- Inspected all three legacy ZIPs; all passed `unzip -t`. Calculated and recorded their SHA-256 checksums in `docs/BACKUP_MANIFEST_2026-12-06.md`.
- Created `THE-REBEL-OFFICIAL-source-snapshot-2026-12-06.zip` (3,582,886 bytes; SHA-256 `df94645024e592691eb526745b9e260942916b9b974987961c31c53f416743ec`); archive integrity check passed.
- Downloaded Android APK workflow artifact ID `15976802337` and recorded its ZIP and extracted APK hashes in the backup manifest.
- Committed the backup manifest and updated inventory/readme/handoff references.
- Important limitation: the source ZIP is a verified Pages/deployment snapshot, not a byte-for-byte repository clone; it excludes `.git` and `.github/workflows/`. Binary upload to a permanent GitHub Release is not exposed by the available GitHub integration, so the ZIP remains available as a local conversation file and its checksum is committed in Git.
- Physical-device tests, Android build from canonical source, latest workflow result inspection and live deployment verification remain pending.

## 2026-12-06 — Repository knowledge-base audit

- Inspected the GitHub repository tree on branch `main`.
- Confirmed static multi-page website source and supporting CSS/JS modules are tracked.
- Confirmed Android source exists under `android-app/`; app README and Gradle configuration identify package `com.therebelofficial.app`, version 3.1.0 / versionCode 7.
- Confirmed three historical ZIP files are tracked at repository root.
- Confirmed `app-update.json`, Android build workflow, site validation workflow, Wrangler config and Supabase/Cloudflare integration source are present.
- Added architecture, website, Android, build/release, deployment, testing and project-inventory guides.
- Inspected the `app-latest` GitHub Release: `REBEL-OFFICIAL.apk` is present (720,805 bytes; GitHub SHA-256 `5042475f3971bd0f8e2ae996c85fc841e2c59fbcadcbb13fa70cae371d7ced0d`); manifest version 3.1.0 / versionCode 7 points to it.
- Release metadata states the current APK is fresh-install only because its signing key is rotated; uninstalling the old app is required.
- Latest workflow run results, physical-device tests and live deployment state remain to be verified.

## Earlier releases

Earlier version notes are present in root files `V5_1_FIX_NOTES.txt`, `V5_2_NOTES.txt`, `V5_3_NOTES.txt`, `V5_4_NOTES.txt`, `V5_5_NOTES.txt` and in `android-app/RELEASE_NOTES_V3.md`. Read the original notes for their claims; do not treat them as independent test evidence.
