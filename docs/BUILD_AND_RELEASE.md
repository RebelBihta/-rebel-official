# Build and Release Guide

Last inspected: 2026-12-09. Current published Android release: v3.8.0 / versionCode 23 (REBEL NEXUS UI V4). Signed APK and signer fingerprint were verified in CI; app-update.json now targets app-v3.8.0. Physical phone/TV QA remains required.

## Website

The website is a static multi-page project. The repository includes a GitHub Pages production URL and a Cloudflare Wrangler configuration file. Confirm which deployment target is currently active before releasing; a config file alone does not prove a production deployment.

Quality check:
```sh
node scripts/validate-site.mjs
```
Use Node.js 20, matching `.github/workflows/site-quality.yml`.

## Android debug build

CI environment:
- Ubuntu latest
- Temurin JDK 17
- Android SDK platform 35 and build-tools 35.0.0
- Gradle 8.9
- Android Gradle Plugin 8.7.3
- Kotlin plugin 2.0.21

Commands:
```sh
cd android-app
gradle --no-daemon assembleDebug
```

Output: `app/build/outputs/apk/debug/app-debug.apk`.

The debug APK is a test build signed with Android's debug key. It is not a production update and must not be distributed as the official release APK.

## Android production release signing

The workflow `.github/workflows/android-app.yml` requires all four existing production signing secrets:
- `REBEL_KEYSTORE_BASE64`
- `REBEL_KEYSTORE_PASSWORD`
- `REBEL_KEY_ALIAS`
- `REBEL_KEY_PASSWORD`

The workflow decodes the supplied keystore only into the ephemeral GitHub Actions runner workspace, validates the file and alias, and uses it for the signed release build. After building, it compares the APK's signer SHA-256 digest with the configured keystore alias certificate and fails if they differ. It does not generate, replace, upload, or commit a keystore.

If any required secret is missing, CI builds and uploads only a debug test APK. It does not create a release tag, publish a GitHub Release, or replace any public APK. Debug artifacts expire after 30 days.

**Signing continuity requirement:** v3.6.1 used a one-release certificate. v3.6.2 is the one-time transition to the existing permanent production certificate and must remain `fresh-install`. Users moving from v3.6.1 must back up app data, uninstall the old app and install v3.6.2. Future releases must reuse the exact same permanent keystore and alias; do not rotate the GitHub signing secrets. CI verifies each built APK against that configured keystore. After v3.6.2 is installed, later APKs signed with the same certificate can use `in-place`, subject to physical-device validation and Android's install confirmation.

## Release checklist

- [ ] Increment Android versionCode for every public APK.
- [ ] Set versionName and root `app-update.json` consistently.
- [ ] Confirm the configured keystore is the original production key.
- [ ] Verify the signed APK certificate fingerprint matches the configured permanent keystore alias (CI now enforces this). For a transition release, explicitly document whether existing installations need a fresh install.
- [ ] Confirm no release tag already exists; release tags and assets are immutable.
- [ ] Build succeeds in GitHub Actions.
- [ ] Install and smoke-test APK on physical Android device.
- [ ] Confirm release asset URL works.
- [ ] Confirm app-update.json points to the exact release asset and version.
- [ ] Compute SHA-256 checksum for APK and archives using a trusted local environment.
- [ ] Add release notes, source commit SHA, test results and rollback instructions.
- [ ] Update docs and changelog in the same release commit.

## Backups

Do not overwrite the historical ZIP files or existing APK release assets. Keep new backups versioned and immutable. Large binaries should generally be attached to GitHub Releases; source files and manifests remain in Git. Never add build caches, secrets or private signing material.

## Release safety rules

- The signed/debug APK workflow artifact is uploaded before the immutable-tag check. If the version tag already exists, the workflow keeps the artifact and skips GitHub Release publication with a warning; it does not fail solely because the tag exists.

- Pull requests and pushes affecting Android source or this workflow run CI.
- Missing permanent signing secrets means debug-only test output; never fall back to an ephemeral release key.
- Only a build signed with the verified permanent production certificate may be published as a production APK.
- Existing release tags and assets are never overwritten.
- Keep v3.6.2 `app-update.json` at `installMode: fresh-install` because v3.6.1 has a different certificate. For v3.6.3 and later, use `in-place` only if the same permanent keystore remains configured and the installed baseline is v3.6.2 or newer.


## Android v3.7.0 — premium native UI and live home content

- Native mobile poster cards receive larger artwork and improved proportions while preserving all seven themes and existing navigation.
- Android phone and TV load `content/live-tiles.json` over HTTPS. The loader validates the feed schema, tile text, safe local destination allow-list and HTTPS-only optional artwork, then caches the last valid feed in app preferences.
- Featured poster metadata continues to use `content/featured-posters.json`. Both feeds can be changed without a new APK. The app fetches them when the home dashboard is created; this is refresh-based, not push/instant delivery.
- Bump source version to 3.7.0 / versionCode 21. Keep `app-update.json` unchanged until the signed release asset exists and the signing certificate has been verified.
- Build CI does not generate replacement signing keys. If permanent signing secrets are unavailable, only a debug test artifact may be produced; do not call it a production update.
