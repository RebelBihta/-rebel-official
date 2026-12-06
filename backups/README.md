# Backups and Release Archives

This folder is reserved for immutable, versioned project source snapshots and backup manifests.

## Existing historical ZIPs (preserve unchanged)

The repository root currently contains these legacy ZIP files:
- `the_rebel_official_vip5.zip` — 335,920 bytes
- `the_rebel_official_vv6.zip` — 131,125 bytes
- `the_rebel_official_vvs.zip` — 541,399 bytes

All three archives were downloaded from the current Pages artifact, inspected, passed `unzip -t`, and had SHA-256 checksums calculated. See [the dated backup manifest](../docs/BACKUP_MANIFEST_2026-12-06.md) for exact checksums, entry counts and uncompressed sizes. Their names alone do not establish exact release dates/versions. Keep them unchanged.

## New snapshot policy

- Never overwrite or delete an older backup.
- Use unique names with project, version and date, e.g. `THE-REBEL-OFFICIAL-source-snapshot-YYYY-MM-DD.zip`.
- Include archive filename, byte size, SHA-256 checksum, source branch and commit SHA, release/date, included/excluded contents and build/test status.
- Prefer GitHub Releases for larger ZIP/APK binaries to avoid repository bloat. Keep manifests, checksums, release notes and source references in Git.
- Keep editable source code in Git even when a ZIP backup exists.
- Never include secrets, API keys, signing keystores/passwords, tokens or private user data.
- Verify every uploaded archive by retrieving it and checking its checksum before marking it backed up.

## 2026-12-06 backup status

- [x] Three legacy ZIP files present, integrity-checked and SHA-256 recorded.
- [x] Fresh dated deployment/source snapshot created locally; archive integrity verified.
- [x] Site validation passed on the snapshot.
- [x] Android APK workflow artifact downloaded and checksummed.
- [x] Manifest committed in `docs/BACKUP_MANIFEST_2026-12-06.md`.
- [ ] Upload fresh ZIP to a permanent GitHub Release asset (binary upload is not exposed by the currently available GitHub integration).
- [ ] Create standalone Android source ZIP if needed.
- [ ] Verify physical-device install and permanent signing continuity.

The canonical complete source remains the GitHub repository. The dated ZIP is a Pages/deployment snapshot with Android source subset; it excludes `.git` and `.github/workflows/`.
