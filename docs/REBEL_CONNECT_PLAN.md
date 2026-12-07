# REBEL CONNECT — PeerJS implementation plan

Status: **PeerJS client implementation added on development branch; provider availability and physical-device testing remain pending. Not production-ready.** Updated 2026-12-07.

## Locked product decisions
- Product: REBEL CONNECT.
- Platforms: website and Android phone app only. Android TV is excluded.
- Identity: user enters a mobile number in international format; the number is used in the PeerJS ID with a fixed \`wapp-\` prefix.
- No OTP, Firebase, Supabase, custom application backend, message database or offline delivery.
- No chat history. Message bodies are held in memory/DOM only; contact names/numbers may be stored locally on the device.
- One-to-one chat, voice calls and video calls.

## Architecture
- PeerJS 1.5.4 browser client loaded from a public CDN.
- PeerJS cloud signalling coordinates peer discovery and WebRTC negotiation. Therefore this is **no custom backend**, not literally server-free.
- Text uses PeerJS data connections (WebRTC DataChannel); voice/video use PeerJS media calls (WebRTC).
- The phone number is public in the PeerJS ID and is visible to the signalling provider and the peer. There is no number ownership verification; impersonation is possible.
- No message content is intentionally persisted or sent to an application database. Contacts are stored in localStorage only.
- No offline queue. Both users must be online.
- PeerJS 1.5.4 supplies default public STUN and shared TURN endpoints. TURN may relay encrypted traffic and expose connection metadata to the relay operator; service availability and restrictive-network connectivity are not guaranteed. No separately managed TURN service is configured.

## Implemented client behavior
- Activate own number, detect PeerJS ID collision, add/search contacts, best-effort online pings, direct connect, temporary chat, generic notifications, incoming/outgoing voice/video call, accept/reject/end, and stop local media tracks on teardown.
- Message rendering uses textContent; payload size is limited; current DOM list is capped.
- Android app must grant WebView microphone/camera capture only on the trusted HTTPS website origin and request Android runtime permissions at call time.

## Explicit non-goals
- OTP or verified accounts, cloud sync, offline delivery, persistent chat history, group chat/calls, attachments, recording/transcription, push delivery, Android TV, custom backend, and Signal Protocol claims.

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
- This does not add offline delivery, localStorage/IndexedDB persistence, a chat archive, or a server database. Messages are lost on page reload/close, explicit logout, or that peer connection closing.
- Validate on two physical devices: receive a message while another contact is selected, switch to the sender, confirm message and unread badge, then reload and confirm the session inbox is cleared.


## WhatsApp-inspired interface refresh (development)
- Reworks REBEL CONNECT into a compact two-pane messenger workspace with responsive mobile chat navigation, contact search/list, account drawer, call controls and a chat composer.
- Adds session-only message timestamps and per-message Reply, Copy and Delete-for-me controls. Reply is sent as a visible quoted-text prefix; delete affects only the local in-memory view and cannot delete the other peer's copy.
- Adds an emoji picker and session-only last-message preview in the contact list.
- Keeps all message bodies in memory only. No persistent chat history, offline delivery, cloud sync, attachment storage, groups, OTP or custom backend is introduced.
- UI and browser behavior still require visual and two-device testing on Android Chrome and the installed Android WebView.


## Backend architecture approval — 2026-12-07

- Owner approved a full backend architecture upgrade. Selected Cloudflare Workers + D1 + private R2 + SQLite-backed Durable Objects as the zero-cost-first architecture; the existing PeerJS client remains a legacy fallback until backend release gates pass.
- Added docs/REBEL_CONNECT_BACKEND_ARCHITECTURE.md with current free-tier quotas, security/threat model, passkey identity, ciphertext-only persistence invariant, media controls, phased delivery, API contract and deployment boundary.
- Added backend/rebel-connect/migrations/0001_core.sql and backend/rebel-connect/README.md as the initial schema/foundation. This is not deployed and is not production-ready.
- Explicitly deferred group calls/SFU and TURN guarantees because a dependable hosted relay is not assumed free. SMS OTP and paid services are excluded by default.
- Next: implement Worker + WebAuthn/session APIs and tests, then crypto protocol integration before enabling persisted messages. No live credentials or secrets are committed.
