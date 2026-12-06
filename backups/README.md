# Backups and Release Archives

This folder is reserved for immutable, versioned project source snapshots and backup manifests.

## Rules

- Never overwrite or delete an older backup.
- Use unique names with project, version and date, for example:
  - `the-rebel-official-website-vX.Y-YYYY-MM-DD.zip`
  - `the-rebel-official-android-vX.Y-YYYY-MM-DD.zip`
- Include a manifest for every archive containing:
  - archive filename and size
  - SHA-256 checksum
  - source branch and commit SHA
  - release/version and date
  - what is included/excluded
  - build/test status
- Prefer GitHub Releases for large ZIP/APK binaries to avoid repository bloat. Keep release metadata and checksums in this repository.
- Keep editable source code in Git even when a ZIP backup exists.
- Never include secrets, API keys, signing keystores/passwords, tokens or private user data.
- Verify every uploaded archive and checksum before marking it backed up.

## Current status — 2026-12-06

No complete authoritative current website/Android source archive was attached to the repository by this documentation-only setup. The latest V5.3/V10 ZIP/source must be obtained and audited before it can be archived. Do not treat this README as evidence that source ZIP/APK backups already exist.
