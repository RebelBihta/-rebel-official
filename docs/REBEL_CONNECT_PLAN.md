# REBEL CONNECT — implementation and security plan

Status: **backend bootstrap code added; provider projects not configured; peer chat/calls not yet implemented; not production-ready**. Updated 2026-12-07.

## Locked product decisions
- Product name: REBEL CONNECT.
- Phone-number sign-in with OTP. Limited free-tier quota accepted; unlimited free SMS is not promised.
- Chat history: none. No server archive, cloud backup or client-side persistent message history.
- Offline delivery: intentionally unsupported. Both peers must be online.
- Platforms: website and Android phone first. Android TV is not a calling target for the first release.
- Cost target: ₹0 where possible; quotas and relay costs must be disclosed.

## What this branch adds
- `connect.html`, `connect.css`, `connect.js`: responsive interface foundation.
- `REBEL_CONNECT_PRIVACY.html`: intended privacy/retention model.
- UI fails closed: OTP, chat composer, voice call and video call controls are disabled. It does not generate fake messages, presence or calls.
- Added Firebase ID-token verification Edge Function, one-time invite lifecycle, ephemeral session metadata schema, private Realtime topic RLS, and public client config template. Provider credentials are not included.\n- Firebase OTP and invite/session bootstrap are coded but not tested against a configured Firebase/Supabase project. Message transport and WebRTC calling remain disabled.

## Proposed architecture
1. **Identity:** Firebase Authentication Phone provider, limited free quota subject to country, anti-abuse limits and current pricing. Enable app verification/reCAPTCHA, allowed domains, SMS region policy and rate limits. Phone/account metadata remains with the authentication provider.
2. **Realtime relay:** Supabase Realtime Broadcast + Presence, private channels only. Do not create a persistent messages table. Configure a trusted edge function to verify Firebase ID tokens and mint short-lived, narrowly scoped Supabase Realtime JWTs. Never expose service-role credentials in browser or APK.
3. **Encryption:** use a maintained, independently reviewed E2EE protocol/library with identity keys and session establishment. Do not implement custom cryptography. Until the library and key verification model are integrated and reviewed, do not label messages E2EE.
4. **Calls:** WebRTC for 1:1 voice/video; short-lived signalling over authenticated private realtime channels. Use a vetted STUN/TURN provider or self-hosted TURN. TURN relay bandwidth may incur cost. DTLS-SRTP protects WebRTC transport but is not automatically application-level E2EE through a relay/SFU.
5. **Groups:** defer until 1:1 MVP is tested. Group calls require an SFU (for example, self-hosted LiveKit/Jitsi) and a separate group-E2EE design; self-hosting is not automatically free.
6. **Attachments:** defer from MVP. If added, use encrypted peer-to-peer transfer while both peers are online; no public object storage URLs or permanent upload bucket.
7. **Notifications:** optional later. Push providers and device tokens create metadata. Never include message text in push payloads.

## Ephemeral data policy
- Do not persist message bodies, attachments, call recordings or message history in database, object storage, logs, analytics, crash reports or backups.
- Realtime broadcast payloads are transient; do not use database-backed broadcast persistence.
- Presence and call signalling are short-lived and must expire on disconnect/timeout.
- No offline message queue; offline recipients receive no message later.
- Avoid collecting address-book contacts. Use username/QR/invite discovery initially; phone number is for verification, not automatic contact uploading.
- Authentication records, security/rate-limit records and provider network metadata are exceptions and must be disclosed. A truly zero-data service is incompatible with phone OTP and abuse prevention.
- Users can still screenshot, copy, photograph screens, or expose previews through OS notifications.

## Implemented backend bootstrap (code only)\n- `supabase/functions/connect-auth/index.ts` verifies Firebase ID tokens against Google's secure-token JWKS and issues short-lived Supabase Realtime JWTs.\n- `supabase/migrations/202612070001_rebel_connect_ephemeral.sql` stores only invite hashes and participant/session metadata with 5-minute invite and 12-hour session expiry; no messages table is created.\n- Private Realtime Broadcast RLS restricts the topic to the two Firebase UIDs in the unexpired session.\n- `connect.js` supports Firebase phone OTP (in-memory auth persistence), one-time invite creation/redemption, private relay join and in-memory token refresh.\n- Setup instructions: `docs/REBEL_CONNECT_SETUP.md`.\n- Current boundary: no chat payload, WebRTC voice/video, TURN service, fingerprint verification, attachments or push notifications are implemented. Do not enable composer or call controls.\n\n## Required setup before enabling live controls
- Follow `docs/REBEL_CONNECT_SETUP.md` to create/configure Firebase Phone Authentication and Supabase; verify quota/pricing and allowed SMS regions.
- Create Supabase project; enable Realtime; configure private-channel authorization.
- Implement and deploy Firebase-token verification + scoped realtime-token minting edge function.
- Add reviewed E2EE library and security/key-verification flow.
- Configure TURN with quota/budget guardrails and monitor egress.
- Add server-side rate limiting, OTP abuse protection, block/report, user deletion and privacy disclosures.
- Add CI tests for no persistent message writes, token expiry, channel isolation, TTL cleanup, reconnect behavior and no message content in logs.
- Test 1:1 calls on Wi-Fi/mobile networks, restrictive NAT, app background/foreground, permission denial and reconnect.
- Only then enable OTP/chat/call controls and publish Android update.

## Cost reality
Firebase OTP may have limited free quota, but SMS is not unlimited or guaranteed free. Supabase free tier has resource, concurrency and inactivity limits. TURN traffic and group SFU bandwidth can cost money. Enforce hard usage caps and keep costly features disabled until a budget is explicitly approved.

## Acceptance checklist
- [ ] OTP is delivered to supported test numbers and abuse limits work.
- [ ] Firebase token is verified server-side; private realtime access cannot be forged.
- [ ] Two independent devices exchange encrypted messages in real time.
- [ ] No message body appears in persistent database, logs, analytics, storage or backups.
- [ ] Disconnect/expiry clears presence and signalling state.
- [ ] Offline delivery is absent by design.
- [ ] WebRTC voice/video works across distinct networks with camera/mic permissions.
- [ ] No call is presented as connected until peer connection succeeds.
- [ ] Block/report and account deletion work.
- [ ] Android and web pass physical-device tests.
- [ ] Privacy notice accurately lists authentication provider, relay/TURN metadata and retention exceptions.

## Project integration
- Website route: `connect.html`.
- Android app: opens this same-origin page through existing WebView; no new native permissions are needed for the disabled foundation. When real WebRTC is implemented, request camera/microphone permissions only at call time and handle WebChromeClient grants narrowly.
- PWA: cache the static shell only; never cache messages, auth responses, signalling or media.
- Android TV: not in initial calling scope.
