-- REBEL ARCADE public leaderboard schema
-- Run in Supabase SQL Editor. Website clients must call the Edge Function, never the service-role key.
create extension if not exists pgcrypto;

create table if not exists public.arcade_scores (
  id uuid primary key default gen_random_uuid(),
  game text not null check (game in (
    'street-racer','traffic-dodge','police-escape','snake','tic-tac-toe','2048','flappy','reaction','memory',
    'realm-axe-throw','realm-rune-memory','realm-frost-survival','realm-haunted-escape','realm-hidden-object',
    'realm-midnight-survival','realm-ember-leap','realm-dragon-duel','realm-gravity-drift','realm-meteor-shield'
  )),
  nickname text not null check (char_length(nickname) between 1 and 18),
  score integer not null check (score between 0 and 10000000),
  created_at timestamptz not null default now()
);

create index if not exists arcade_scores_game_score_idx
  on public.arcade_scores (game, score desc, created_at desc);

alter table public.arcade_scores enable row level security;
revoke all on public.arcade_scores from anon, authenticated;
-- Only the Edge Function service role writes/reads this table. Do not add a public insert policy.
