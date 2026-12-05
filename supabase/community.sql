-- REBEL COMMUNITY backend starter for Supabase
-- Apply in Supabase SQL Editor after creating a project.
-- This creates schema and RLS policies only; it does not create a live community until Auth/Realtime/Storage are configured.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'REBEL PLAYER' check (char_length(display_name) between 1 and 24),
  avatar_url text,
  role text not null default 'member' check (role in ('member','moderator','admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.rebel_profile_guard()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'UPDATE' and new.role is distinct from old.role and coalesce(auth.role(),'') <> 'service_role' then
    raise exception 'Only trusted server administration can change profile roles';
  end if;
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists rebel_profile_guard_trigger on public.profiles;
create trigger rebel_profile_guard_trigger before update on public.profiles
for each row execute function public.rebel_profile_guard();

create or replace function public.rebel_new_profile()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, display_name)
  values (new.id, coalesce(nullif(left(new.raw_user_meta_data->>'display_name',24),''),'REBEL PLAYER'))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists rebel_auth_profile_trigger on auth.users;
create trigger rebel_auth_profile_trigger after insert on auth.users
for each row execute function public.rebel_new_profile();

create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  visibility text not null default 'public' check (visibility in ('public','private')),
  created_at timestamptz not null default now()
);

insert into public.rooms(slug,title,description) values
 ('global','REBEL GLOBAL','The main community lobby'),
 ('gaming','GAMING','Gaming news, squads and highlights'),
 ('pc','PC GAMING','PC builds, games and troubleshooting'),
 ('android','ANDROID GAMING','Mobile gaming and Android players'),
 ('realms','REALM WORLDS','Talk about the REBEL ARCADE realms'),
 ('help','HELP DESK','Community help and support')
on conflict (slug) do nothing;

create table if not exists public.room_members (
  room_id uuid not null references public.rooms(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  member_role text not null default 'member' check (member_role in ('member','moderator')),
  joined_at timestamptz not null default now(),
  primary key(room_id,user_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text not null default '' check (char_length(body) <= 4000),
  attachment_path text,
  created_at timestamptz not null default now(),
  deleted_at timestamptz,
  check (char_length(trim(body)) > 0 or attachment_path is not null)
);

create index if not exists rebel_messages_room_time_idx on public.messages(room_id,created_at desc);

create table if not exists public.dm_conversations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);

create table if not exists public.dm_participants (
  conversation_id uuid not null references public.dm_conversations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key(conversation_id,user_id)
);

create table if not exists public.dm_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.dm_conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text not null default '' check (char_length(body) <= 4000),
  attachment_path text,
  created_at timestamptz not null default now(),
  check (char_length(trim(body)) > 0 or attachment_path is not null)
);

create index if not exists rebel_dm_messages_time_idx on public.dm_messages(conversation_id,created_at desc);

create table if not exists public.user_blocks (
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(blocker_id,blocked_id),
  check(blocker_id <> blocked_id)
);

create table if not exists public.moderation_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  reported_user_id uuid references public.profiles(id) on delete set null,
  message_id uuid references public.messages(id) on delete set null,
  reason text not null check (char_length(reason) between 3 and 1000),
  status text not null default 'open' check (status in ('open','reviewing','resolved','dismissed')),
  created_at timestamptz not null default now()
);

-- WebRTC signaling metadata only. Audio/video media must travel peer-to-peer through WebRTC.
create table if not exists public.voice_signals (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  from_user uuid not null references public.profiles(id) on delete cascade,
  to_user uuid not null references public.profiles(id) on delete cascade,
  signal jsonb not null,
  created_at timestamptz not null default now(),
  check(from_user <> to_user)
);


-- SECURITY DEFINER membership helpers avoid recursive RLS policies on membership tables.
create or replace function public.rebel_is_room_member(p_room uuid, p_user uuid default auth.uid())
returns boolean language sql stable security definer set search_path = public as $
  select exists(select 1 from public.room_members m where m.room_id=p_room and m.user_id=p_user);
$;

create or replace function public.rebel_is_dm_participant(p_conversation uuid, p_user uuid default auth.uid())
returns boolean language sql stable security definer set search_path = public as $
  select exists(select 1 from public.dm_participants p where p.conversation_id=p_conversation and p.user_id=p_user);
$;

create or replace function public.rebel_is_moderator(p_user uuid default auth.uid())
returns boolean language sql stable security definer set search_path = public as $
  select exists(select 1 from public.profiles p where p.id=p_user and p.role in ('moderator','admin'));
$;

revoke all on function public.rebel_is_room_member(uuid,uuid) from public;
revoke all on function public.rebel_is_dm_participant(uuid,uuid) from public;
revoke all on function public.rebel_is_moderator(uuid) from public;
grant execute on function public.rebel_is_room_member(uuid,uuid) to authenticated;
grant execute on function public.rebel_is_dm_participant(uuid,uuid) to authenticated;
grant execute on function public.rebel_is_moderator(uuid) to authenticated;

alter table public.profiles enable row level security;
alter table public.rooms enable row level security;
alter table public.room_members enable row level security;
alter table public.messages enable row level security;
alter table public.dm_conversations enable row level security;
alter table public.dm_participants enable row level security;
alter table public.dm_messages enable row level security;
alter table public.user_blocks enable row level security;
alter table public.moderation_reports enable row level security;
alter table public.voice_signals enable row level security;

-- Profiles: authenticated users can view public profile cards and edit their own display fields.
drop policy if exists rebel_profiles_read on public.profiles;
create policy rebel_profiles_read on public.profiles for select to authenticated using (true);
drop policy if exists rebel_profiles_update on public.profiles;
create policy rebel_profiles_update on public.profiles for update to authenticated using (id=auth.uid()) with check (id=auth.uid());

drop policy if exists rebel_rooms_read on public.rooms;
create policy rebel_rooms_read on public.rooms for select to authenticated
using (visibility='public' or public.rebel_is_room_member(id,auth.uid()));

drop policy if exists rebel_room_members_read on public.room_members;
create policy rebel_room_members_read on public.room_members for select to authenticated
using (user_id=auth.uid() or public.rebel_is_room_member(room_id,auth.uid()));

drop policy if exists rebel_room_members_join on public.room_members;
create policy rebel_room_members_join on public.room_members for insert to authenticated
with check (user_id=auth.uid() and exists(select 1 from public.rooms r where r.id=room_id and r.visibility='public'));

drop policy if exists rebel_room_members_leave on public.room_members;
create policy rebel_room_members_leave on public.room_members for delete to authenticated using (user_id=auth.uid());

drop policy if exists rebel_messages_read on public.messages;
create policy rebel_messages_read on public.messages for select to authenticated
using (public.rebel_is_room_member(messages.room_id,auth.uid()));

drop policy if exists rebel_messages_send on public.messages;
create policy rebel_messages_send on public.messages for insert to authenticated
with check (sender_id=auth.uid() and public.rebel_is_room_member(messages.room_id,auth.uid()));

drop policy if exists rebel_messages_moderate on public.messages;
create policy rebel_messages_moderate on public.messages for update to authenticated
using (sender_id=auth.uid() or exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('moderator','admin')))
with check (sender_id=auth.uid() or exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('moderator','admin')));

drop policy if exists rebel_dm_participants_read on public.dm_participants;
create policy rebel_dm_participants_read on public.dm_participants for select to authenticated
using (public.rebel_is_dm_participant(dm_participants.conversation_id,auth.uid()));

drop policy if exists rebel_dm_conversations_read on public.dm_conversations;
create policy rebel_dm_conversations_read on public.dm_conversations for select to authenticated
using (public.rebel_is_dm_participant(id,auth.uid()));

drop policy if exists rebel_dm_conversations_create on public.dm_conversations;
create policy rebel_dm_conversations_create on public.dm_conversations for insert to authenticated with check (true);

drop policy if exists rebel_dm_participants_add on public.dm_participants;
create policy rebel_dm_participants_add on public.dm_participants for insert to authenticated
with check (user_id=auth.uid() or public.rebel_is_dm_participant(conversation_id,auth.uid()));

drop policy if exists rebel_dm_messages_read on public.dm_messages;
create policy rebel_dm_messages_read on public.dm_messages for select to authenticated
using (public.rebel_is_dm_participant(dm_messages.conversation_id,auth.uid()));

drop policy if exists rebel_dm_messages_send on public.dm_messages;
create policy rebel_dm_messages_send on public.dm_messages for insert to authenticated
with check (sender_id=auth.uid() and public.rebel_is_dm_participant(dm_messages.conversation_id,auth.uid()));

drop policy if exists rebel_blocks_manage on public.user_blocks;
create policy rebel_blocks_manage on public.user_blocks for all to authenticated
using (blocker_id=auth.uid()) with check (blocker_id=auth.uid());

drop policy if exists rebel_reports_insert on public.moderation_reports;
create policy rebel_reports_insert on public.moderation_reports for insert to authenticated
with check (reporter_id=auth.uid());

drop policy if exists rebel_reports_read on public.moderation_reports;
create policy rebel_reports_read on public.moderation_reports for select to authenticated
using (reporter_id=auth.uid() or public.rebel_is_moderator(auth.uid()));

drop policy if exists rebel_voice_signals_insert on public.voice_signals;
create policy rebel_voice_signals_insert on public.voice_signals for insert to authenticated
with check (from_user=auth.uid() and public.rebel_is_room_member(voice_signals.room_id,auth.uid()) and public.rebel_is_room_member(voice_signals.room_id,to_user));

drop policy if exists rebel_voice_signals_read on public.voice_signals;
create policy rebel_voice_signals_read on public.voice_signals for select to authenticated
using (from_user=auth.uid() or to_user=auth.uid());

drop policy if exists rebel_reports_moderate on public.moderation_reports;
create policy rebel_reports_moderate on public.moderation_reports for update to authenticated
using (public.rebel_is_moderator(auth.uid()))
with check (public.rebel_is_moderator(auth.uid()));

-- Enable Realtime for room and DM messages; repeat safely.
do $$ begin
  if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='messages') then
    alter publication supabase_realtime add table public.messages;
  end if;
  if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='dm_messages') then
    alter publication supabase_realtime add table public.dm_messages;
  end if;
  if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='voice_signals') then
    alter publication supabase_realtime add table public.voice_signals;
  end if;
end $$;
