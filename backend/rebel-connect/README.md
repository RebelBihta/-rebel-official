# REBEL CONNECT backend foundation

This directory contains the Cloudflare Worker/D1 backend foundation. It is not deployed and must not be connected to the live website until authentication, authorization, E2EE integration and release gates in docs/REBEL_CONNECT_BACKEND_ARCHITECTURE.md pass.

## Contents

- migrations/0001_core.sql — initial relational schema.
- The Worker source, Wrangler bindings, WebAuthn ceremony implementation and API tests will be added in Phase 1.

## Local migration validation

Requires Node.js and Wrangler/D1 local tooling. From the repository root:

1. Install the pinned Wrangler development dependency once package configuration is added.
2. Create a local D1 database using the local-only Wrangler environment.
3. Run npm run validate:migration to execute the migration against an in-memory SQLite database and check expected tables, foreign keys and cascade behavior.
4. The first Wrangler migration attempt exposed a restricted PRAGMA in the initial schema. After removing it, CI successfully applied migration 0001 to local D1. CI also runs an independent in-memory SQLite schema/constraint check. This does not prove a remote D1 database has been provisioned or migrated.
5. Never run a remote migration until a backup/restore drill and explicit deployment review have passed.

The existing root wrangler.jsonc deploys the static site and is intentionally unchanged. The Connect API will have its own Wrangler configuration in this directory so it cannot accidentally publish the website root or alter Pages behavior.

## Security invariant

The messages table accepts opaque ciphertext envelopes only. Do not build a route that inserts plaintext text into payload_ciphertext. A crypto_version is mandatory so clients cannot silently downgrade to an unencrypted format. This schema is a data-model foundation, not proof that an E2EE protocol has been implemented.


## Passkey foundation status

The initial Worker routes implement account registration and login with discoverable WebAuthn passkeys, single-use five-minute challenges held in a Durable Object, IP-based attempt throttles, hashed bearer-session tokens, session introspection and logout. The token is returned to the client and must remain in JavaScript memory only; do not persist it in localStorage or IndexedDB. A page reload requires passkey authentication again. This deliberately avoids relying on third-party cookies from the GitHub Pages origin. Add a same-site API domain before considering a persistent HttpOnly-cookie session.

The API is a foundation only. It does not yet implement chat, media, push, E2EE, device management, account recovery or production abuse controls. Do not deploy until a D1 database is created, the migration is applied locally, TypeScript and integration tests pass, the expected RP ID/origin are verified on real devices, and security review is complete.


## Deployment safety

The deploy command is intentionally fail-closed. Do not enable remote deploy or remote migrations until the owner has configured the Cloudflare account, D1 ID, production origins, free-tier spending protections and reviewed all release gates. Local-only validation is the current target.


## Account and device management API (development)
- `GET /v1/account/passkeys`: list the authenticated user's public passkey metadata.
- `POST /v1/account/passkeys/register/options` and `/verify`: add another passkey to the authenticated account using a user-bound, one-time WebAuthn challenge.
- `DELETE /v1/account/passkeys/:credentialId`: remove a passkey only when another passkey remains; linked device sessions are revoked.
- `POST /v1/account/recovery-codes`: generate ten high-entropy one-time recovery codes. Only SHA-256 hashes are stored; plaintext codes are returned once. Regeneration invalidates prior codes.
- `POST /v1/auth/recovery/verify`: consume one code atomically and issue a new session; rate-limited and returns generic invalid-credential errors.
- `GET /v1/devices`, `DELETE /v1/devices/:id`: list/revoke devices and their active sessions.
- `GET /v1/sessions`, `DELETE /v1/sessions/:id`: list/revoke individual sessions.
- Sensitive account changes require a fresh passkey step-up ceremony bound to the active session and IP, valid for five minutes. A recovery-code-created session is treated as freshly authenticated.
- Device labels are coarse platform labels derived from User-Agent; raw User-Agent strings are not stored.
- Device/passkey associations are added by migration 0002. Recovery codes are not an email/SMS reset channel; users must keep them offline.
- Current backend returns bearer session tokens in JSON; the client must hold them in memory only. Do not persist them to localStorage, IndexedDB, or cookies from JavaScript.
