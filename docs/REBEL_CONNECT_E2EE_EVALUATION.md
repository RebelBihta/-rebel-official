# REBEL CONNECT E2EE library evaluation — 2026-12-07

## Decision

**Do not enable persistent chat yet.** Keep the currently deployed PeerJS/WebRTC client as the live fallback. Evaluate an isolated encrypted-message prototype before any production cutover. This document is a technical screening, not an independent security audit.

## Current live transport

- REBEL CONNECT uses PeerJS for signalling and WebRTC data/media channels for direct peer transport.
- WebRTC data channels are protected by DTLS; media is protected by SRTP/SRTCP under the WebRTC security architecture.
- This protects the transport channel, but it does not establish a durable, verified user/device identity, an asynchronous prekey system, multi-device key management, encrypted server-side storage or message history recovery.
- Public PeerJS IDs are currently based on mobile numbers. Ownership is not verified; users must treat IDs as public and verify a contact out of band.

References:
- RFC 8827 WebRTC Security Architecture: https://www.rfc-editor.org/rfc/rfc8827.html
- PeerJS client: https://peerjs.com/

## Candidate review

### 1. Official Signal libsignal

Repository: https://github.com/signalapp/libsignal

- The official repository exposes Java, Swift and TypeScript APIs backed by Rust and implements the Signal Protocol including Double Ratchet.
- The repository explicitly says use outside Signal is unsupported and APIs/implementations may change without notice.
- The Node package uses native bindings and requires a current Rust/Node toolchain; the official package is not a drop-in browser/WebView bundle.
- This is a strong reference implementation, but it is not currently a ready-made shared browser + Android WebView client dependency for this static GitHub Pages architecture.

### 2. Legacy JavaScript/TypeScript Signal implementations

- `signalapp/libsignal-protocol-javascript` is no longer maintained and points new applications to the current libsignal TypeScript API: https://github.com/signalapp/libsignal-protocol-javascript
- `@privacyresearch/libsignal-protocol-typescript` is an older community implementation. Its repository is GPL-3.0 and the implementation uses older crypto dependencies; do not adopt it without a separate maintenance, license and security review: https://github.com/privacyresearchgroup/libsignal-protocol-typescript

### 3. OpenE2EE Signal Protocol SDK — prototype candidate only

- Project: https://github.com/open-e2ee/signal-protocol-js
- Docs: https://docs.open-e2ee.dev/
- Browser runtime guide: https://docs.open-e2ee.dev/start/browser
- Current package documentation advertises pure TypeScript browser, Expo/React Native and Node runtimes, PQXDH + Double Ratchet, multi-device state, safety numbers, and custom/self-hosted delivery adapters.
- The project explicitly states it is not affiliated with Signal Messenger and is not wire-compatible with Signal Messenger/libsignal. Do not market REBEL CONNECT as Signal Messenger-compatible.
- Package and docs are actively changing; pin an exact reviewed version rather than using `latest`.
- Its own browser guide warns that same-origin JavaScript can access browser-stored records and keys, and that malicious/compromised site JavaScript or XSS can use the key as a decryption/signing oracle. The website's script/dependency supply chain and Content Security Policy therefore become part of the E2EE threat model.
- The SDK documents browser key storage in OPFS/IndexedDB, not Android Keystore. A browser/WebView store is not equivalent to native hardware-backed key custody.
- Its browser storage docs require WebAssembly worker/CSP setup; GitHub Pages header limitations and the current website's third-party script surface must be assessed before integration.

Sources:
- SDK package: https://www.npmjs.com/package/@open-e2ee/signal-protocol-sdk
- Browser setup and threat model: https://docs.open-e2ee.dev/start/browser
- SDK overview and non-affiliation / non-interoperability statement: https://docs.open-e2ee.dev/

## Recommended implementation path

1. Build a throwaway two-identity browser prototype on a non-production branch with an exact pinned SDK version. Test ciphertext round-trip, safety-number changes, replay handling, storage persistence, tab concurrency and recovery behavior.
2. Test the same prototype inside the actual Android WebView and on Android Chrome. Record OPFS/IndexedDB support, app data clearing, app reinstall and device migration behavior.
3. Evaluate a native Android key-vault adapter backed by Android Keystore. Do not silently share browser IndexedDB key custody with native app claims.
4. Define account-to-device authorization and identity verification before publishing prekeys. Account passkey login alone does not prove a chat contact's cryptographic identity.
5. Keep private identity/session keys on devices. Worker/D1 may store public identity/prekey material, routing metadata and opaque ciphertext only. Validate every sender/recipient/device relationship on the server.
6. Define recovery explicitly: user-held recovery secret, device transfer, or no recovery. Never create server-side plaintext/key escrow without a separately approved change to the security model.
7. Add audited test vectors, two-device interop tests, negative/replay/tamper tests, dependency/license review, independent security review and rollback plan.
8. Only after all gates pass, enable encrypted persistent 1-to-1 messages behind a feature flag. Keep PeerJS temporary chat available until the owner accepts the migration.

## Explicit non-goals

- Do not invent a custom ratchet, key exchange, group encryption or key backup.
- Do not call WebRTC transport encryption "Signal Protocol" or "end-to-end encrypted chat history".
- Do not persist plaintext messages, call media, private keys or recovery secrets in D1/R2.
- Do not ship an unreviewed SDK upgrade automatically.
- Do not deploy the Worker or switch the live client as part of this evaluation.
