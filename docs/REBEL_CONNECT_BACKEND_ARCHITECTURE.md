# REBEL CONNECT — backend architecture and zero-cost launch plan

Status: **Architecture approved; foundation implementation in progress. Not deployed and not production-ready.**
Date: 2026-12-07

## 1. Product direction

Upgrade the existing website + Android-phone REBEL CONNECT from temporary PeerJS sessions into an account-based messenger with persistent encrypted-message storage, multi-device sessions, media, groups, status, and notifications. Android TV remains out of scope.

The current PeerJS client must remain available as a legacy fallback during migration. Do not silently switch users to an incomplete backend. Keep the current 1-to-1 WebRTC call path until a new authenticated signalling path passes two-device tests.

## 2. Selected architecture

Use Cloudflare's free-tier developer platform as the initial hosting target:

- **Cloudflare Workers**: HTTPS API, passkey ceremonies, session validation, authorization, validation, rate limits, signed upload/download authorization.
- **D1 (SQLite)**: users, passkey credentials, sessions, devices, conversations, memberships, message envelopes, reactions, receipts, status metadata, blocks/reports, media metadata.
- **R2 Standard private bucket**: encrypted media objects. No public bucket; access only through authenticated Worker routes or short-lived signed URLs.
- **Durable Objects (SQLite-backed)**: ephemeral online presence, WebSocket fan-out, typing indicators, live delivery coordination and one-time authentication challenges. Do not use them as the only durable message store.
- **WebRTC peer-to-peer**: 1-to-1 audio/video initially. TURN relay is not promised on the free budget; restrictive NATs can fail. Group calls/SFU are deferred because reliable hosted SFU capacity is not assumed free.
- **GitHub Pages**: existing website shell remains hosted where it is. The Android app continues to load the trusted HTTPS website origin.

Do not add Firebase, Supabase, a paid VPS, paid SMS, paid email, Cloudflare Stream, or paid TURN/SFU by default.

## 3. Free-tier budget and hard limits

Verified against Cloudflare documentation on 2026-12-07; limits and terms can change:

| Service | Current free allowance relevant to this design | Consequence |
| --- | --- | --- |
| Workers | 100,000 requests/day; 10 ms CPU/request | API must be lightweight, indexed and rate-limited. |
| D1 | 5 million rows read/day; 100,000 rows written/day; 5 GB total account storage; 500 MB max per free database | Quotas are hard stops, not a guarantee of uninterrupted service. Prune/compact and index queries. |
| R2 Standard | 10 GB-month storage; 1 million Class A and 10 million Class B operations/month; egress free | Enforce upload quotas, object expiry and per-user limits. |
| Durable Objects SQLite | 100,000 requests/day; 13,000 GB-seconds/day; 5 GB total storage | Keep presence ephemeral, hibernate WebSockets and avoid per-keystroke writes. |

**Zero-cost means best-effort within published free allowances, not unlimited capacity or a contractual guarantee.** Cloudflare may change quotas. Free-tier limits can cause requests to fail after exhaustion. No deployment is allowed to enable paid overages: configure spending/billing safeguards where available and do not attach a paid plan/card merely to make a feature work. Before enabling any product that requires billing activation, stop and ask the owner.

## 4. Identity and account security

- Use WebAuthn/passkeys as the primary passwordless authentication method; no SMS OTP dependency.
- A user may register multiple passkeys/devices. Store credential IDs, public keys, signature counters and transports; never store authenticator private keys.
- Use server-generated, single-use, short-lived WebAuthn challenges bound to the expected origin and RP ID. Validate challenge, origin, RP ID hash, user-presence/user-verification flags and signature before issuing a session.
- Generate high-entropy opaque session tokens. Store only a cryptographic hash of each token in D1; deliver tokens only in Secure, HttpOnly, SameSite cookies. Rotate on authentication and privilege changes; revoke on logout/device removal.
- Use a cryptographically random opaque user ID. Phone number is optional profile/contact data and is never treated as proof of identity unless separately verified in a future explicitly approved flow.
- Username changes are rate-limited. Enforce uniqueness server-side.
- Add per-IP and per-account rate limits, signup throttling, abuse reporting, blocking, device/session listing and revocation.
- Recovery uses user-held one-time codes with 128 bits of random entropy; store only cryptographic hashes, consume atomically once, and rate-limit attempts, or use an already authenticated device. No insecure support/admin password reset.

## 5. Message privacy and cryptography

- HTTPS/TLS for all API calls and WebSocket upgrades.
- Persist only opaque message payload envelopes. The API must reject legacy plaintext message bodies once backend messaging is enabled.
- **Do not claim end-to-end encryption in the first backend milestone.** A sound multi-device E2EE design needs reviewed key establishment, identity verification, device linking, key rotation, group sender keys, attachment encryption and recovery semantics. Do not invent a home-grown protocol or label AES-GCM alone as Signal-grade security.
- Before storing message content, integrate a maintained, independently reviewed protocol/library with a supported browser and Android-WebView implementation. If that cannot be integrated safely within the zero-cost budget, pause persistent messaging rather than store plaintext.
- Server-side metadata (account IDs, routing, timestamps, delivery state, IP/security logs) is still visible to the service. Explain metadata collection clearly.
- No call recording or server-side media capture.

## 6. Media handling

- R2 bucket is private; no public object listing or predictable public object URLs.
- Upload authorization is created by Worker after authenticating the user and checking conversation membership.
- Allowlist MIME types, inspect file signatures, generate random object keys, cap upload size and per-user storage, and bind each object to owner/conversation/message metadata.
- Serve downloads only after membership/authorization checks, with short-lived signed URLs or authenticated streaming.
- Initial launch: image and voice-note uploads only, strict size limits. Video, arbitrary documents, thumbnails/transcoding and large files remain deferred until quota and abuse controls are proven.
- Since free malware scanning is not assumed, do not allow executable/archive uploads in the first release.

## 7. Data model and retention

The initial D1 migration is in backend/rebel-connect/migrations/0001_core.sql. It creates users, passkeys, sessions, devices, conversations, members, opaque messages, receipts, reactions, blocks, reports, media metadata, statuses and push subscriptions.

- Messages are retained until user deletion/retention policy; delete operations must propagate to message and attachment records.
- Add account export/delete workflows before public launch.
- Define a documented retention window for security logs and expired statuses.
- Backups and disaster recovery must be tested; free-tier Time Travel is limited. Never imply R2/D1 free tier is a complete backup strategy.
- Existing contact localStorage is legacy data. Migration must be opt-in and must not upload a user's contacts without explicit consent.

## 8. Delivery and feature phases

### Phase 0 — foundation (implemented in development branch)
1. Architecture, quota and threat model documentation.
2. D1 schema migrations 0001–0002 with strict constraints and indexes.
3. Worker/API contract and environment template.
4. Local migration validation and CI checks.
5. No production secrets, account data or live service deployment.

### Phase 1 — secure identity and sessions (partially implemented; not release-ready)
1. Worker project and D1 binding, passkey registration/login challenge endpoints.
2. Hashed opaque sessions, strict origin checks, rate limits and private profile route.
3. Multiple passkey listing/addition/removal; last passkey cannot be removed.
4. Ten one-time recovery codes with hashed storage, atomic one-use consumption and recovery rate limits.
5. Device and session listing/revocation; linked sessions are revoked when a passkey is removed.
6. Remaining gates: real WebAuthn ceremony, wrong-origin/RP ID, replay, expiry, recovery-code replay, session theft, authorization bypass and two-device browser/WebView tests.

### Phase 2 — private 1-to-1 messaging
1. Integrate reviewed E2EE protocol and device identity/key lifecycle first.
2. Authenticated conversations and membership checks.
3. Persist opaque ciphertext envelopes and delivery/read receipts.
4. Durable Object WebSocket delivery plus D1 durable queue/history.
5. Multi-device synchronization, pagination and deletion semantics.

### Phase 3 — media and voice notes
1. Private R2 upload/download authorization.
2. Encrypted image/audio client pipeline.
3. MIME sniffing, size quotas, abuse controls and expiry.
4. Android WebView and browser permission tests.

### Phase 4 — groups, reactions and status
1. Group membership/roles, invites, moderation and group message fan-out.
2. Reviewed group E2EE sender-key design before encrypted group content is released.
3. Reactions, replies, edit/delete semantics.
4. 24-hour status with privacy audiences and automatic expiry.

### Phase 5 — notifications and calls
1. Web Push where supported; Android WebView/PWA support must be verified on physical devices.
2. Keep 1-to-1 WebRTC P2P calls; authenticated short-lived signalling.
3. Group calls only after an affordable, explicitly approved SFU/relay budget exists.

## 9. API surface (planned)

- POST /v1/auth/passkey/register/options
- POST /v1/auth/passkey/register/verify
- POST /v1/auth/passkey/login/options
- POST /v1/auth/passkey/login/verify
- POST /v1/auth/recovery/verify
- POST /v1/auth/logout
- GET /v1/me
- GET /v1/account/passkeys, POST /v1/account/passkeys/register/options, POST /v1/account/passkeys/register/verify, DELETE /v1/account/passkeys/:credentialId
- POST /v1/account/recovery-codes
- GET /v1/devices, DELETE /v1/devices/:id
- GET /v1/sessions, DELETE /v1/sessions/:id
- GET/POST /v1/conversations, GET /v1/conversations/:id/messages
- POST /v1/conversations/:id/messages (opaque encrypted envelope only)
- POST /v1/media/upload-authorizations, GET /v1/media/:id
- POST /v1/push-subscriptions
- WebSocket /v1/realtime (authenticated, membership-scoped)

Every endpoint must validate input size/schema, authenticate, authorize object membership, rate-limit, set no-store for private responses and return generic errors that do not leak account existence.

## 10. Threat model and release gates

Threats include account takeover, passkey challenge replay, session theft, cross-origin requests, IDOR across conversations/media, spam, enumeration, malicious uploads, quota exhaustion, WebSocket hijacking, metadata leakage, XSS, compromised dependencies and device loss.

Release gates:
- Unit/integration tests for authentication, authorization and all data access boundaries.
- Static dependency audit and pinned dependencies.
- No secrets in Git, browser bundles, logs or PR artifacts.
- CORS allowlist only; CSRF token/origin validation for cookie-authenticated mutations.
- Content Security Policy and output escaping; never render untrusted messages as HTML.
- Two-device browser + installed Android WebView tests.
- Independent security review before public launch.
- Owner review of privacy policy, retention, account deletion and free-tier spending safeguards.
- CI success is not a substitute for real deployment/device/security verification.

## 11. Deployment boundary

This repository change can prepare source, schema and tests. It cannot create or configure the owner's Cloudflare account, accept terms, create R2 billing activation, set secrets, or deploy on the owner's behalf unless explicit connected access exists. Never commit API tokens, passkey secrets, private keys or credentials. Do not point the live Connect UI to an unconfigured backend. The legacy PeerJS path stays intact until Phase 1–2 release gates pass.

## Official references checked 2026-12-07

- Workers limits: https://developers.cloudflare.com/workers/platform/limits/
- D1 limits: https://developers.cloudflare.com/d1/platform/limits/
- D1 pricing: https://developers.cloudflare.com/d1/platform/pricing/
- Durable Objects pricing: https://developers.cloudflare.com/durable-objects/platform/pricing/
- Durable Objects limits: https://developers.cloudflare.com/durable-objects/platform/limits/
- R2 pricing: https://developers.cloudflare.com/r2/pricing/
- WebAuthn Level 3: https://www.w3.org/TR/webauthn-3/


## E2EE implementation decision — 2026-12-07
- Recorded a library evaluation in `docs/REBEL_CONNECT_E2EE_EVALUATION.md`.
- Official Signal `libsignal` is the reference candidate but its own repository says use outside Signal is unsupported; the Node package is not a drop-in browser/WebView dependency.
- Legacy JS Signal libraries are not selected.
- OpenE2EE Signal Protocol SDK is a browser/Expo-capable prototype candidate only. It is not affiliated or wire-compatible with Signal Messenger. Its own browser threat model states same-origin JavaScript/XSS can access or invoke browser-stored keys; browser storage is not Android Keystore.
- No E2EE library has been adopted and no persistent messages are enabled. The next step is a pinned, isolated two-browser prototype plus real Android WebView testing, storage/recovery threat-model review, and independent security review.
