# Build and Release Guide

Last inspected: 2026-12-07.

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

The workflow decodes the supplied keystore only into the ephemeral GitHub Actions runner workspace, validates the file and alias, and uses it for the signed release build. It does not generate, replace, upload, or commit a keystore.

If any required secret is missing, CI builds and uploads only a debug test APK. It does not create a release tag, publish a GitHub Release, or replace any public APK. Debug artifacts expire after 30 days.

**Signing continuity requirement:** before publishing an update intended to install over an existing production app, compare the new APK signing certificate SHA-256 fingerprint with the certificate on the installed production APK/app. Matching package name and version progression are not sufficient. Never claim in-place update compatibility until certificate continuity is verified.

## Release checklist

- [ ] Increment Android versionCode for every public APK.
- [ ] Set versionName and root `app-update.json` consistently.
- [ ] Confirm the configured keystore is the original production key.
- [ ] Verify the signed APK certificate fingerprint matches the currently distributed production certificate.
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
- Keep `app-update.json` set to `installMode: in-place` only after certificate continuity is verified. Use `fresh-install` when a different certificate is intentionally used.
