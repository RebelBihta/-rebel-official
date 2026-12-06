# Changelog — THE REBEL OFFICIAL

This log records repository/documentation changes. Feature completion and deployment status must be verified separately.

## 2026-12-06 — Repository knowledge-base audit

- Inspected the GitHub repository tree on branch `main`.
- Confirmed static multi-page website source and supporting CSS/JS modules are tracked.
- Confirmed Android source exists under `android-app/`; app README and Gradle configuration identify package `com.therebelofficial.app`, version 3.1.0 / versionCode 7.
- Confirmed three historical ZIP files are tracked at repository root: `the_rebel_official_vip5.zip`, `the_rebel_official_vv6.zip`, `the_rebel_official_vvs.zip`.
- Confirmed `app-update.json`, Android build workflow, site validation workflow, Wrangler config and Supabase/Cloudflare integration source are present.
- Added architecture, website, Android, build/release, deployment, testing and project-inventory guides.
- Inspected the `app-latest` GitHub Release: `REBEL-OFFICIAL.apk` is present (720,805 bytes; GitHub SHA-256 `5042475f3971bd0f8e2ae996c85fc841e2c59fbcadcbb13fa70cae371d7ced0d`); manifest version 3.1.0 / versionCode 7 points to it.
- Release metadata states the current APK is fresh-install only because its signing key is rotated; uninstalling the old app is required.
- Historical ZIP archive contents/checksums, latest workflow run results, physical-device tests and live deployment state remain to be verified.

## Earlier releases

Earlier version notes are present in root files `V5_1_FIX_NOTES.txt`, `V5_2_NOTES.txt`, `V5_3_NOTES.txt`, `V5_4_NOTES.txt`, `V5_5_NOTES.txt` and in `android-app/RELEASE_NOTES_V3.md`. Read the original notes for their claims; do not treat them as independent test evidence.
