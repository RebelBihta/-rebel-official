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

## Android release build

The workflow `.github/workflows/android-app.yml` runs on workflow_dispatch and pushes affecting `android-app/**` or the workflow itself.

Permanent signing secrets required:
- `REBEL_KEYSTORE_BASE64`
- `REBEL_KEYSTORE_PASSWORD`
- `REBEL_KEY_ALIAS`
- `REBEL_KEY_PASSWORD`

When all four permanent signing secrets are available, CI builds a release APK and verifies its SHA-256 signing-certificate fingerprint against the `REBEL_CERT_SHA256` repository variable. Main-branch release builds fail if signing secrets or the fingerprint variable are missing. Pull requests without signing secrets build a debug APK for compilation/testing only. CI never generates an ephemeral release key and never publishes a temporary-key release. The uploaded Actions artifact has a 30-day retention period.

## Release checklist

- [ ] Increment Android versionCode for every public APK.
- [ ] Set versionName and root `app-update.json` consistently.
- [ ] Confirm signing key continuity or clearly label fresh-install requirement.
- [ ] Build succeeds in GitHub Actions.
- [ ] Install and smoke-test APK on physical Android device.
- [ ] Confirm release asset URL works.
- [ ] Confirm app-update.json points to the exact release asset and version.
- [ ] Compute SHA-256 checksum for APK and archives using a trusted local environment.
- [ ] Add release notes, source commit SHA, test results and rollback instructions.
- [ ] Update docs and changelog in the same release commit.

## Backups

Do not overwrite the three historical ZIP files currently at repository root. Keep new backups versioned and immutable. Large binaries should generally be attached to GitHub Releases; source files and manifests remain in Git. Never add build caches, secrets or private signing material.

## V4 Android release safety

- The Android workflow runs on pull requests touching `android-app/**` or the workflow itself, and on matching pushes/manual dispatch.
- If permanent signing secrets are unavailable on a pull request, CI may build a debug-only APK artifact for compilation/testing. It must not generate a temporary release key or publish a release.
- Publish only with the permanent production keystore whose certificate matches the recorded `REBEL_CERT_SHA256` fingerprint. The workflow verifies this before publication. Set `app-update.json` to `installMode: in-place` only after additionally verifying that this fingerprint matches the certificate on the installed production APK. Keep `fresh-install` when a different key is used.
