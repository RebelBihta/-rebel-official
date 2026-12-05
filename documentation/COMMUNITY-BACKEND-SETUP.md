# REBEL COMMUNITY backend setup

The repository now includes a basic Community frontend (community.html) for email magic-link sign-in, public room membership, profiles and realtime room messages. It remains offline until a Supabase project is configured and the schema is applied.

## Included schema
- User profiles and protected member/moderator/admin roles
- Seed rooms: Global, Gaming, PC Gaming, Android Gaming, Realm Worlds and Help Desk
- Room membership and realtime messages
- Direct-message conversations and messages
- User blocks and moderation reports
- WebRTC signaling metadata for a future voice-room client
- Row Level Security policies and Realtime publication for room/DM messages

## Setup
1. Create a Supabase project on the free tier.
2. Run supabase/community.sql in the SQL Editor.
3. In Authentication > Providers, enable Email (magic link/OTP is recommended). Configure redirect URLs for the GitHub Pages domain.
4. In Database > Replication/Realtime, verify messages, dm_messages and voice_signals are enabled.
5. Create a private Storage bucket named rebel-community for user attachments. Use authenticated upload paths prefixed by the user's auth UUID; deliver downloads with short-lived signed URLs only after checking room/DM membership.
6. Do not put the service-role key in browser JavaScript. Use only the Supabase anon/publishable key with RLS, or a server/Edge Function for privileged operations.
7. Assign moderator/admin roles only through trusted server administration; ordinary profile updates cannot change roles.
8. Build and test the frontend authentication, room subscriptions, DMs, moderation queue and attachment flow before announcing Community as live.

## Voice rooms
The SQL includes only signaling records. A real voice room still needs a WebRTC client, TURN/STUN configuration, permissions, reconnect handling and abuse controls. Audio streams are peer-to-peer; never store raw voice media in the messages table.

## Security / testing checklist
- Test every table as anon, authenticated member, room member, blocked user and moderator.
- Verify private room membership cannot be self-assigned.
- Verify DMs are readable only by conversation participants.
- Verify a member cannot update their role.
- Validate attachment MIME type, size and ownership before creating signed URLs.
- Add moderation retention/report-handling policy and rate limits before public launch.
