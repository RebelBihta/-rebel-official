# REBEL CONNECT — provider setup (required before live OTP)

This guide configures the current backend foundation. It does **not** claim that the app is production-ready. The current implementation includes Firebase phone OTP, one-time invite redemption, short-lived private Realtime signalling, 1:1 WebRTC DataChannel chat and voice/video transport. It remains development-only until provider setup, two-device safety-code checks and physical-network tests pass.

## 1. Firebase Phone Authentication
1. Create a Firebase project and register a Web app.
2. In Authentication → Sign-in method, enable **Phone**.
3. In Authentication settings, add `rebelbihta.github.io` to authorized domains.
4. Set SMS region policy to the countries you intend to support; start with India only if appropriate.
5. Configure billing/quotas and abuse protection. Use Firebase test phone numbers during development.
6. Copy the Firebase web config values into `connect-config.js` (apiKey, authDomain, projectId, appId). These web config values are public identifiers, not admin credentials.

## 2. Supabase project
1. Create a Supabase project and enable Realtime.
2. Install Supabase CLI, authenticate, then link this repository to the project:
   `supabase login`
   `supabase link --project-ref YOUR_PROJECT_REF`
3. Apply the schema:
   `supabase db push`
4. Set server-only Edge Function secrets (never commit these):
   `supabase secrets set FIREBASE_PROJECT_ID=YOUR_FIREBASE_PROJECT_ID SUPABASE_JWT_SECRET=YOUR_PROJECT_JWT_SECRET CONNECT_ALLOWED_ORIGIN=https://rebelbihta.github.io`
   Supabase Edge Functions provide `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` automatically. If your project does not inject them, set them using the dashboard secrets UI.
5. Deploy the function:
   `supabase functions deploy connect-auth`
   The repository config sets `verify_jwt = false` because this endpoint verifies the Firebase ID token itself. Do not remove the Firebase token verification in the function.
6. Copy the project URL and **anon/public** key into `connect-config.js`, and set `connectFunctionUrl` to `https://YOUR_PROJECT_REF.supabase.co/functions/v1/connect-auth`.

## 3. Test OTP, invite and peer-to-peer transport
1. Serve the site over HTTPS (GitHub Pages qualifies) and open `connect.html`.
2. Use Firebase test numbers first; verify that reCAPTCHA and OTP verification succeed.
3. Sign in on device A and create an invite. It expires after five minutes and is single-use.
4. Sign in on device B and redeem the invite. The invite is consumed and a short-lived session row is created.
5. On device A, tap **CHECK INVITE / CONNECT** to request its private Realtime JWT. Both JWTs expire after ten minutes; the session metadata expires after twelve hours.
6. Confirm that an unrelated third account cannot join the private topic.\n7. When the peer connection forms, compare the displayed six-byte DTLS fingerprint code using a separate trusted channel. Both devices must confirm the same code before the chat composer and call controls unlock.\n8. Send a message and verify it appears only in the two live clients; reload either device and confirm the message is gone.\n9. Test voice and video calls on different Wi-Fi/mobile networks. Test both with TURN configured and with TURN disabled to document fallback limits.

## 4. Secrets and safety rules
- Never put `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET`, Firebase service-account JSON/private keys, or TURN shared secrets in `connect-config.js`, HTML, Android assets, GitHub source, chat messages or APKs.
- The Firebase web API key and Supabase anon key are public client identifiers; access is controlled by Firebase auth, Edge Function verification and Realtime RLS.
- Do not create a messages table or enable database-backed Broadcast persistence.
- Invite hashes and participant/session identifiers are temporary metadata, not chat history. Invite records expire after five minutes; session metadata expires after twelve hours and expired rows are opportunistically cleaned by the Edge Function.
- No message body, attachment or call recording is stored by this foundation. Text is sent directly over a WebRTC DataChannel protected by DTLS; media uses DTLS-SRTP. TURN relays encrypted packets but observes network metadata.
- Do not enable message/call controls until the WebRTC peer transport, DTLS fingerprint verification UX, TURN plan, rate limiting, abuse/report flow and physical-device tests are complete.

## 5. Free-tier and operational limits
Phone OTP SMS has country-specific quotas, anti-abuse limits and possible charges. Supabase free-tier limits apply. A reliable TURN relay usually requires a hosted service or VPS and can cost money. The project cannot promise unlimited OTP or unlimited calls for ₹0. Keep usage caps and budget alerts enabled.

## Current implementation boundary
- Implemented in this branch: Firebase ID-token verification, one-time invite code lifecycle, temporary session metadata, signed ten-minute Supabase Realtime JWTs and private topic RLS policies.
- Not yet implemented: message transport, voice/video WebRTC, TURN credentials, E2EE identity verification, attachments, push notifications, block/report and account deletion UI.
- OTP and invite bootstrap have not been tested against a real Firebase/Supabase project because no project credentials have been supplied/configured.
