# Android signing safety — THE REBEL OFFICIAL

Last updated: 2026-12-07.

## Non-negotiable rules

1. Never generate a replacement, temporary, one-run, or emergency production keystore.
2. Never commit, upload to the repository, print, or expose keystore bytes, passwords, aliases, or private signing material.
3. Use only the owner's existing production keystore supplied through the four GitHub Actions secrets:
   - `REBEL_KEYSTORE_BASE64`
   - `REBEL_KEYSTORE_PASSWORD`
   - `REBEL_KEY_ALIAS`
   - `REBEL_KEY_PASSWORD`
4. Decode the existing keystore only into the ephemeral CI runner workspace. Validate that the file and requested alias can be opened before building.
5. If any required secret is absent or invalid, build a debug test APK only. Do not sign a release APK with a generated key and do not publish any GitHub Release.
6. Never overwrite or delete an existing release tag, APK asset, historical source archive, or backup.
7. Do not claim in-place update compatibility until the APK certificate SHA-256 fingerprint matches the currently distributed production app certificate.

## Current repository implementation

The workflow `.github/workflows/android-app.yml` follows a fail-closed release policy:
- Complete valid permanent signing secrets: build the release variant and publish a versioned release only from `main`, after checking that its tag does not already exist.
- Missing signing secrets: build `assembleDebug` and upload a clearly named 30-day test artifact. No release tag or public release is created.
- No step generates a keystore.

The workflow cannot independently prove that the configured keystore is the historically correct production certificate. The owner must verify the certificate fingerprint before enabling public production distribution or declaring an update in-place.

## Owner verification commands

After obtaining the APK from a trusted build, inspect its signing certificate with Android Build Tools:

```sh
apksigner verify --print-certs REBEL-OFFICIAL.apk
```

Compare the reported signer certificate SHA-256 digest with a trusted record from the currently distributed production APK. Do not paste keystore passwords or private key material into chat, issues, commits, logs, or public documentation.

## Release and updater coordination

- Increment `versionCode` for every new public APK.
- Keep the release tag unique and immutable: `app-vX.Y.Z`.
- Update root `app-update.json` only when the corresponding versioned APK has actually been built, verified, and published.
- Use `installMode: in-place` only after certificate continuity is confirmed. If a different signing certificate is intentionally used, use `fresh-install` and clearly explain that uninstalling the old app may be required.
- Keep older releases available as rollback/history; never replace their APK assets.
