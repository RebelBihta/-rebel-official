# THE REBEL OFFICIAL

**Project:** The Rebel Official — Gaming Creator, Music and Visuals  
**Repository:** https://github.com/RebelBihta/-rebel-official  
**Production branch:** `main`  
**Live website:** https://rebelbihta.github.io/-rebel-official/

This repository is the canonical source of truth for the website and its companion Android app. Keep source code, release artifacts, technical documentation and project history here so a new developer or AI assistant can continue work without relying on chat history.

## Start here

1. Read [AI handoff and project guide](docs/AI_HANDOFF.md) before changing anything.
2. Read the release and backup rules in [backups/README.md](backups/README.md).
3. Review the current code and Git history before planning changes.
4. Update documentation and the changelog with every accepted change.

## Core rules

- Never overwrite or delete an older release backup. Use versioned, dated names.
- Keep website source and Android app source in the repository, with clear separation if they are separate projects.
- Store release ZIPs and APKs as versioned artifacts when repository size and GitHub limits permit; use GitHub Releases for larger binaries.
- Never commit API keys, signing keys, passwords, tokens, private certificates or other secrets. Use documented placeholders and environment variables.
- Mark every feature accurately as **planned**, **implemented**, **tested**, or **deployed**. Do not claim a feature works until verified.
- Every future change must update the relevant docs, release notes and changelog.

## Documentation status

The AI handoff document captures the project facts currently known. Items marked **VERIFY** require inspection of the actual source/build/deployment before they can be treated as confirmed. The full source snapshot and historical ZIPs must be added from the authoritative latest project files; this documentation commit does not fabricate or replace those artifacts.
