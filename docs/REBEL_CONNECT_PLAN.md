# REBEL CONNECT — PeerJS implementation plan

Status: **PeerJS client implementation added on development branch; provider availability and physical-device testing remain pending. Not production-ready.** Updated 2026-12-07.

## Current product decisions (supersedes the original no-backend plan)
- Product: REBEL CONNECT.
- Platforms: website and Android phone app only. Android TV is excluded.
- Backend: owner-approved Cloudflare Workers + D1 + private R2 + SQLite-backed Durable Objects. Architecture and quota details are in docs/REBEL_CONNECT_BACKEND_ARCHITECTURE.md.
- Identity: WebAuthn passkeys are the approved primary account authentication. Phone numbers are optional and are not verified by the current backend foundation.
- Persistent message storage is allowed only for opaque encrypted payload envelopes after a reviewed end-to-end encryption protocol is integrated. Do not store plaintext messages.
- Legacy PeerJS remains the currently deployed client and fallback until the new Worker authentication, data, crypto and device tests pass.
- Initial call scope remains one-to-one WebRTC. Group calling/SFU and guaranteed TURN relay are deferred unless a sustainable free/approved budget is available.
- No paid SMS OTP, Firebase, Supabase, paid VPS, paid TURN/SFU or other paid provider is assumed. Do not enable paid overages or attach a billing plan without owner approval.

## Current deployed architecture during migration
- The live website currently uses PeerJS 1.5.4 for signalling and WebRTC for one-to-one chat/calls.
- Legacy identity uses a phone number in a public PeerJS ID. There is no phone ownership verification; impersonation is possible.
- Legacy contacts and chat history are stored locally in this browser on this device (bounded to 100 messages per contact and an approximate total storage cap). History is not synced, backed up, or delivered offline.
- The new backend foundation is in development only. The live website is not yet connected to it.
- Do not claim persistent history, offline delivery, secure verified accounts or end-to-end encryption until those capabilities are implemented and independently tested.

## Implemented client behavior
- Activate own number, detect PeerJS ID collision, add/search contacts, best-effort online pings, direct connect, temporary chat, generic notifications, incoming/outgoing voice/video call, accept/reject/end, and stop local media tracks on teardown.
- Message rendering uses textContent; payload size is limited; current DOM list is capped.
- Android app must grant WebView microphone/camera capture only on the trusted HTTPS website origin and request Android runtime permissions at call time.

## Not yet implemented in the live client (planned backend phases)
- The current PeerJS client does not yet provide passkey accounts, cloud-synced history, offline delivery, group chat, attachments, push delivery or E2EE. Local on-device chat history is available. These are planned backend phases; do not enable them or make security claims before implementation and testing. Android TV remains excluded.

## Release gates
1. Check PeerJS library availability and signalling server terms/availability.
2. Verify two distinct numbers can connect from two devices and reject self-connect.
3. Test chat, incoming/outgoing voice/video, permission denial, hangup, tab close, reconnect, duplicate Peer ID and network changes.
4. Test restrictive NATs; document TURN failure and optional relay plan.
5. Audit number exposure, notification behavior and local contact storage.
6. Run repository CI, Android CI/build and manual WebView permission tests.
7. Obtain an independent security/privacy review before inviting public users.

Never label this implementation production-ready or independently audited until those gates pass.

## Security hardening update
- Incoming data channels and calls are now restricted to numbers explicitly saved in the recipient's local contacts; unknown callers are rejected rather than silently added.
- This is an abuse-reduction allowlist only. It does not verify phone-number ownership or prevent a malicious peer from spoofing a saved number.
- Re-test inbound chat/call behavior on two devices after adding each other's numbers to contacts. Keep the public-number identity warning visible.


## Session inbox UX improvement (development)
- Incoming messages from a saved contact are retained in a bounded, in-memory per-contact session list when the user is viewing another conversation.
- Contact rows show a session-only unread count; opening that contact clears its unread count and displays the received messages.
- This does not add offline delivery, localStorage/IndexedDB persistence, a chat archive, or a server database. Messages remain in this browser across reloads and page closes. Users can clear a conversation locally; clearing browser/site data removes the stored history.
- Validate on two physical devices: receive a message while another contact is selected, switch to the sender, confirm message and unread badge, then reload and confirm the session inbox is cleared.


## WhatsApp-inspired interface refresh (development)
- Reworks REBEL CONNECT into a compact two-pane messenger workspace with responsive mobile chat navigation, contact search/list, account drawer, call controls and a chat composer.
- Adds session-only message timestamps and per-message Reply, Copy and Delete-for-me controls. Reply is sent as a visible quoted-text prefix; delete affects only the local in-memory view and cannot delete the other peer's copy.
- Adds an emoji picker and session-only last-message preview in the contact list.
- Keeps all message bodies in memory only. No persistent chat history, offline delivery, cloud sync, attachment storage, groups or account system is introduced by this UI-only release. The separately approved Cloudflare backend is now being developed.
- UI and browser behavior still require visual and two-device testing on Android Chrome and the installed Android WebView.


## Backend architecture approval — 2026-12-07

- Owner approved a full backend architecture upgrade. Selected Cloudflare Workers + D1 + private R2 + SQLite-backed Durable Objects as the zero-cost-first architecture; the existing PeerJS client remains a legacy fallback until backend release gates pass.
- Added docs/REBEL_CONNECT_BACKEND_ARCHITECTURE.md with current free-tier quotas, security/threat model, passkey identity, ciphertext-only persistence invariant, media controls, phased delivery, API contract and deployment boundary.
- Added backend/rebel-connect/migrations/0001_core.sql and backend/rebel-connect/README.md as the initial schema/foundation. This is not deployed and is not production-ready.
- Explicitly deferred group calls/SFU and TURN guarantees because a dependable hosted relay is not assumed free. SMS OTP and paid services are excluded by default.
- Added Worker + WebAuthn/session APIs, local D1 schema validation and Worker smoke-test coverage. The backend remains undeployed and disconnected from the live UI. Next: finish Worker runtime smoke tests, add device/account management and authorization tests, then integrate a reviewed E2EE protocol before any persistent messaging. No live credentials or secrets are committed.
