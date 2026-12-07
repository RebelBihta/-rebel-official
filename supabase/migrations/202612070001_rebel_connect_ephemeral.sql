-- REBEL CONNECT: short-lived session metadata only. Never store message bodies here.
create table if not exists public.connect_invites (
  id uuid primary key,
  code_hash text unique not null,
  created_by text not null,
  expires_at timestamptz not null
);
create table if not exists public.connect_sessions (
  id uuid primary key,
  user_a text not null,
  user_b text not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  constraint connect_sessions_distinct_users check (user_a <> user_b)
);
create index if not exists connect_invites_expiry_idx on public.connect_invites(expires_at);
create index if not exists connect_sessions_expiry_idx on public.connect_sessions(expires_at);

alter table public.connect_invites enable row level security;
alter table public.connect_sessions enable row level security;
revoke all on public.connect_invites, public.connect_sessions from anon, authenticated;
grant all on public.connect_invites, public.connect_sessions to service_role;

create or replace function public.connect_accept_invite(p_code_hash text, p_user_id text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_invite public.connect_invites%rowtype;
begin
  delete from public.connect_invites where expires_at <= now();
  delete from public.connect_sessions where expires_at <= now();
  select * into v_invite from public.connect_invites
    where code_hash = p_code_hash and expires_at > now()
    for update;
  if not found then raise exception 'Invite is invalid or expired'; end if;
  if v_invite.created_by = p_user_id then raise exception 'You cannot accept your own invite'; end if;
  insert into public.connect_sessions(id, user_a, user_b, expires_at)
    values (v_invite.id, v_invite.created_by, p_user_id, now() + interval '12 hours');
  delete from public.connect_invites where id = v_invite.id;
  return v_invite.id;
end;
$$;
revoke all on function public.connect_accept_invite(text,text) from public, anon, authenticated;
grant execute on function public.connect_accept_invite(text,text) to service_role;

-- RLS helper runs as the table owner so clients do not need direct SELECT access
-- to session metadata. Identity always comes from the signed Realtime JWT claim.
create or replace function public.connect_session_member(p_session_id text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $
  select exists (
    select 1 from public.connect_sessions s
    where s.id::text = p_session_id
      and s.expires_at > now()
      and (
        s.user_a = (select auth.jwt() ->> 'firebase_uid')
        or s.user_b = (select auth.jwt() ->> 'firebase_uid')
      )
  );
$;
revoke all on function public.connect_session_member(text) from public, anon;
grant execute on function public.connect_session_member(text) to authenticated;

-- Private Realtime Broadcast is authorized only for the two authenticated Firebase identities
-- named in an unexpired session. No message table or broadcast persistence is created.
drop policy if exists "connect session members receive private broadcasts" on realtime.messages;
create policy "connect session members receive private broadcasts"
on realtime.messages for select to authenticated
using (
  extension = 'broadcast'
  and public.connect_session_member(split_part(realtime.topic(), ':', 2))
);
drop policy if exists "connect session members send private broadcasts" on realtime.messages;
create policy "connect session members send private broadcasts"
on realtime.messages for insert to authenticated
with check (
  extension = 'broadcast'
  and public.connect_session_member(split_part(realtime.topic(), ':', 2))
);
