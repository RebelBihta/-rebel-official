# Backup Manifest — 2026-12-06

## Fresh source/deployment snapshot

- Archive: `THE-REBEL-OFFICIAL-source-snapshot-2026-12-06.zip`
- Local archive SHA-256: `df94645024e592691eb526745b9e260942916b9b974987961c31c53f416743ec`
- Archive size: 3,582,886 bytes
- Entries: 222 (221 artifact files plus this embedded manifest)
- Source branch: `main`
- Source commit: `e641b147ba89cd1a0d144e9f4cbf403d129804bd`
- GitHub Pages artifact ID: `15977202339`
- Workflow run ID: `47624877596`
- Original artifact ZIP SHA-256: `679f0a53ba9bc4787321a644d2420d2430ddef84cec8de3c9e6245a9bee3156c`
- Archive integrity: `unzip -t` passed.
- Site validator: PASSED — 51 JavaScript files, 5 JSON files, local references in 68 HTML pages (Node v22.16.0).

**Scope warning:** This is a verified GitHub Pages deployment/source snapshot. It includes website files, content, assets, documentation, scripts, the Android project source subset, and all three historical ZIPs. It is not a byte-for-byte Git repository clone: `.git` metadata and `.github/workflows/` are not included. GitHub main remains the canonical complete editable source. The ZIP was created in the working environment and has not been uploaded as a binary GitHub Release asset because the available GitHub integration does not expose release-asset upload.

## Existing historical ZIPs — inspected

All three archives passed `unzip -t`. They were preserved unchanged.

| Archive | ZIP entries | Uncompressed bytes | SHA-256 |
|---|---:|---:|---|
| `the_rebel_official_vip5.zip` | 24 | 398,431 | `0198f8432a44609be8b35014ee402288cbb1bf25f6d37249413ebd7a69fb51e8` |
| `the_rebel_official_vv6.zip` | 21 | 191,855 | `38c97665ad9d927bc6c361d0fbe4054cdf3108fd0978855e3317ede6c280875e` |
| `the_rebel_official_vvs.zip` | 27 | 604,282 | `78ddd585bdadd059db99c8541984a25a76c6b151b156051c48d18cdbeb95bf49` |

These archives contain older static website source snapshots (HTML, CSS, JavaScript, configuration and image assets). Their filenames alone do not prove precise release dates or semantic version numbers. Keep them as historical snapshots; do not designate any as the current complete source without a content-level comparison.

## Android APK artifact

- GitHub Actions artifact: `REBEL-OFFICIAL-Android-APK`
- Artifact ID: `15976802337`
- Workflow run ID: `47623814759`
- Branch: `fix/native-apk-update-popup`
- Source commit: `29135de95489399ea2f0d7dd3060873e6a7dab03`
- Artifact ZIP SHA-256: `ae0c52b0c2cb9dc359c2601d3c85cbbc3bff6e9d10101e403e1b76f1920c94ff`
- Contained APK: `REBEL-OFFICIAL.apk`, 720,805 bytes
- Extracted APK SHA-256: `f2f8ec3ada639580cc408f12501c3f83bd09f4502ccf14b1936d1249b3fc23d1`
- Artifact expiry shown by GitHub: 2027-01-05T07:38:57Z.

The APK is a workflow artifact from a feature branch, not the same binary as the public `app-latest` release APK. The public release APK has GitHub-reported SHA-256 `5042475f3971bd0f8e2ae996c85fc841e2c59fbcadcbb13fa70cae371d7ced0d` and is explicitly fresh-install-only because its signing key was rotated. Do not substitute one binary for the other.

## Latest refreshed snapshot — 2026-12-06

- Archive: `THE-REBEL-OFFICIAL-source-snapshot-2026-12-06-v2.zip`
- Size: 1,845,993 bytes; entries: 223; SHA-256: `3b5ff7f9c56bdb0f33a82e1049484aa582b3a019669149db62fc130157c7353f`
- Pages artifact ID: `15976474073`; workflow run: `47625075486`; source commit: `cb590bc116f806ae0e0db36dcd1bbb4131512884`.
- Pages artifact SHA-256: `ea7e73d8a5c8e4b63c5e5a885984fda7519c87fd6c9594805555206119bcde0d`.
- Contains 223 files including the committed backup manifest; the archive passed ZIP integrity testing.
- Validation passed: 51 JavaScript files, 5 JSON files and local references in 69 HTML pages.
- Important: workflow run `47625075486` was cancelled after artifact creation. This v2 ZIP is a source/build snapshot, not evidence that this exact commit was deployed to production. The previous Pages run `47624877596` at commit `e641b147ba89cd1a0d144e9f4cbf403d129804bd` completed successfully and deployed.
- Scope remains a Pages source snapshot, not a full Git clone: `.git` and `.github/workflows/` are excluded. GitHub main is the canonical complete source.

## Verified workflow status

- Pages build/deploy run `47624877596` at commit `e641b147ba89cd1a0d144e9f4cbf403d129804bd`: **success**, including build, artifact upload and deploy jobs.
- Later Pages run `47625075486` at commit `cb590bc116f806ae0e0db36dcd1bbb4131512884`: **cancelled**; its artifact was nevertheless available for local snapshot validation.
- Android build run `47623814759` at commit `29135de95489399ea2f0d7dd3060873e6a7dab03`: **success**. Permanent-signed release build was skipped; a one-release fresh-install signing key was generated and the APK artifact uploaded. Physical-device installation remains untested.

## Still outstanding

- [ ] Upload the new dated source ZIP to a permanent GitHub Release or another durable repository artifact store.
- [x] Inspect representative GitHub Actions runs; successful and cancelled runs are recorded above.
- [ ] Verify permanent Android signing-key continuity before any future in-place update promise.
- [ ] Build and test the Android APK on a physical device.
- [ ] Verify live website deployment and external Cloudflare/Supabase services.
- [ ] Create a separate Android source-only archive if a standalone app-source ZIP is needed.
