# Backups and Release Archives

This folder is reserved for immutable, versioned project source snapshots and backup manifests.

## Existing historical ZIPs (preserve unchanged)

The repository root currently contains these legacy ZIP files:
- `the_rebel_official_vip5.zip` — 335,920 bytes
- `the_rebel_official_vv6.zip` — 131,125 bytes
- `the_rebel_official_vvs.zip` — 541,399 bytes

Their Git blob IDs are recorded in `docs/PROJECT_INVENTORY.md`. Git blob IDs are not SHA-256 checksums. The archives have not yet been downloaded, unpacked, checked for completeness or mapped to exact release versions. Do not rename, overwrite or delete them during this audit.

## Rules for new archives

- Never overwrite or delete an older backup.
- Use unique names with project, version and date, e.g. `the-rebel-official-website-vX.Y-YYYY-MM-DD.zip` and `the-rebel-official-android-vX.Y-YYYY-MM-DD.zip`.
- Include a manifest with archive filename, byte size, SHA-256 checksum, source branch and commit SHA, release/version/date, included/excluded contents and build/test status.
- Prefer GitHub Releases for larger ZIP/APK binaries to avoid repository bloat. Keep manifests, checksums, release notes and source references in Git.
- Keep editable source code in Git even when a ZIP backup exists.
- Never include secrets, API keys, signing keystores/passwords, tokens or private user data.
- Verify every uploaded archive by retrieving it and checking its checksum before marking it backed up.

## Current archive status — 2026-12-06

- [x] Three legacy ZIP files are present in the Git tree.
- [ ] Download and inspect their contents.
- [ ] Calculate SHA-256 checksums.
- [ ] Identify the latest authoritative complete website source ZIP.
- [ ] Create a fresh dated backup from the verified source tree.
- [ ] Confirm Android APK release asset and preserve a known-good APK in GitHub Releases.
- [ ] Add a release manifest linking archive, checksum, commit and test evidence.
