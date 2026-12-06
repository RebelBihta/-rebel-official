# THE REBEL OFFICIAL

**Project:** The Rebel Official — Gaming Creator, Music and Visuals  
**Repository:** https://github.com/RebelBihta/-rebel-official  
**Production branch:** `main`  
**Website:** https://rebelbihta.github.io/-rebel-official/

This repository is the canonical source of truth for the website and its companion Android app. It is also the long-term, AI-readable project knowledge base. A new AI assistant or developer should be able to understand the project from these files without relying on private chat history.

## Start here — required reading

1. [AI Handoff](docs/AI_HANDOFF.md) — project mission, history, rules and current status.
2. [Project Inventory](docs/PROJECT_INVENTORY.md) — source tree, Android configuration and existing ZIP archives.
3. [Architecture](docs/ARCHITECTURE.md) — how the website, Android app and backend areas fit together.
4. [Website Guide](docs/WEBSITE_GUIDE.md) — pages, content, themes and testing.
5. [Android App Guide](docs/ANDROID_APP_GUIDE.md) — package, version, build, themes and update flow.
6. [Build and Release](docs/BUILD_AND_RELEASE.md) — CI, signing, APK publishing and backup process.
7. [Deployment](docs/DEPLOYMENT.md) and [Testing](docs/TESTING.md).
8. [Changelog](docs/CHANGELOG.md) and [Backup Policy](backups/README.md).

## Repository rules

- Never overwrite or delete an older release backup. Use versioned, dated names.
- Keep complete editable website and Android source in Git.
- Store larger ZIP/APK artifacts in GitHub Releases with checksums and source commit references.
- Never commit API keys, signing keys, passwords, tokens, private certificates or private user data.
- Label features accurately as planned, implemented, tested and deployed. These statuses are different.
- Every accepted change must update the relevant docs and changelog.
- Prefer free solutions; get explicit approval before introducing paid services.

## Current verified repository snapshot

- Static multi-page website source and supporting CSS/JS are present at repository root.
- Android project exists under `android-app/`.
- Android package: `com.therebelofficial.app`; source Gradle version: `3.1.0` / versionCode `7`.
- Three historical ZIPs are already tracked at repository root. Their exact release contents and SHA-256 checksums remain to be inspected.
- Android update manifest: `app-update.json`.
- GitHub Actions includes website validation and Android build workflows.

See [Project Inventory](docs/PROJECT_INVENTORY.md) for exact filenames and outstanding verification tasks.
