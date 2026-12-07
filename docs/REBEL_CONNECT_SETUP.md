# REBEL CONNECT — setup and testing

The currently deployed version uses PeerJS 1.5.4 from a public CDN and the PeerJS cloud signalling service. The owner-approved Cloudflare backend is under development in backend/rebel-connect and is not live or connected to the website yet.

## Use
1. Open the website over HTTPS: \`https://rebelbihta.github.io/-rebel-official/connect.html\`.
2. On device A, enter the mobile number in international format (for India, \`+91XXXXXXXXXX\`) and activate it.
3. On device B, activate a different number.
4. Add the other person's number as a contact and connect.
5. Test text chat, voice call and video call. Both devices must remain online.
6. Disconnect to clear the active in-memory chat. Closing/reloading the page also clears it.

## Important
- The number is part of the public PeerJS ID; the signalling provider and connected peer can see it.
- No OTP means anyone can claim another person's number. PeerJS ID collision is not identity verification.
- PeerJS public cloud is still a third-party signalling server. The currently deployed PeerJS client has no custom application backend, but the separate Cloudflare backend is being built.
- PeerJS applies its default public STUN/TURN ICE configuration. Some restrictive carrier/Wi-Fi NATs may still fail. TURN relays can see connection metadata and carry encrypted traffic; do not promise universal connectivity.
- Contacts may persist locally; message bodies do not. No offline delivery.
- Serve only over HTTPS or localhost; browsers require secure context for microphone/camera.
- On Android, allow camera and microphone only when prompted by the official app/WebView.

## Repository validation
Run \`node scripts/validate-site.mjs\` and the Android CI/build workflow. Then test with two physical devices and two different phone numbers. CI success does not prove real PeerJS signalling or call connectivity.

## Troubleshooting
- \`unavailable-id\`: the same PeerJS ID is already active. Disconnect the other session or use a different identity.
- \`peer-unavailable\`: the other device is offline, has not activated its ID, or cannot be reached.
- No audio/video: verify browser and Android app permissions; test with another network.
- Some networks require TURN. The currently deployed PeerJS client has no separately managed TURN credentials, so failure on those networks is expected.
- PeerJS CDN/signalling outage: the app cannot connect until the external service is available.

Do not add Firebase/Supabase credentials or claim verified phone ownership.

## Incoming contact allowlist
Before testing incoming chats or calls, each device must manually add the other person's full international phone number to its local contacts. Unknown incoming numbers are rejected. This is a local spam-reduction measure, not identity verification; confirm identity out-of-band before sharing private information.


## Backend migration status

The existing live PeerJS client remains the active implementation while the Cloudflare backend is built and tested. The approved architecture and free-tier/security limits are documented in docs/REBEL_CONNECT_BACKEND_ARCHITECTURE.md. Do not enter production credentials into the repository, do not switch the live client to an unconfigured API, and do not treat schema creation as a deployed backend. Passkey authentication, authorization tests and a reviewed E2EE protocol are mandatory before persistent messages are enabled.


## Quick usability updates
- After activating your PeerJS ID, use **Copy My Connect ID** to copy the phone-number ID, or **Share My ID** to open the Android/browser share sheet with the Connect page link and ID.
- **Reconnect Signal** becomes available if PeerJS signalling disconnects; automatic retry remains enabled as well.
- These actions are optional and user-triggered. The ID is still your full international phone number; share only with trusted people. No phone ownership verification is added.
- These controls do not add offline delivery, persistent history or a new backend. The current live transport remains PeerJS/WebRTC.
