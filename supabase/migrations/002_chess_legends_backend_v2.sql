-- ============================================================================
-- CHESS LEGENDS — BACKEND V2 SCHEMA
-- Tables: player_profiles, blunder_vault, tournament_records, matchmaking_queue
-- ============================================================================

-- 1. Cloud Player Profiles (7-dimension ratings, XP, streak, mastery)
create table if not exists public.player_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Player',
  overall_rating integer not null default 1200,
  ratings jsonb not null default '{
    "tactical": 1200,
    "calculation": 1200,
    "positional": 1200,
    "opening": 1200,
    "endgame": 1200,
    "defensive": 1200,
    "practical": 1200
  }'::jsonb,
  mastery jsonb not null default '{}'::jsonb,
  xp integer not null default 0,
  streak integer not null default 1,
  diagnostic_completed boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.player_profiles enable row level security;

create policy "Users can view their own profile"
  on public.player_profiles for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert their own profile"
  on public.player_profiles for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own profile"
  on public.player_profiles for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- 2. Mistake DNA Vault (Personal Spaced-Repetition Blunder Puzzles)
create table if not exists public.blunder_vault (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  fen text not null,
  played_uci text not null,
  best_uci text not null,
  cp_loss integer not null check (cp_loss >= 0),
  severity text not null check (severity in ('inaccuracy', 'mistake', 'blunder')),
  source text not null default 'arena',
  repetitions integer not null default 0,
  interval_days integer not null default 1,
  next_review_at timestamptz not null default now(),
  mastered boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_blunder_vault_user_review
  on public.blunder_vault (user_id, next_review_at);

alter table public.blunder_vault enable row level security;

create policy "Users manage their own blunder vault"
  on public.blunder_vault for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- 3. Persistent Swiss Tournament Records
create table if not exists public.tournament_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  tournament_name text not null,
  tier text not null,
  time_control text not null,
  rounds integer not null,
  score numeric(4,1) not null,
  performance_rating integer not null,
  pgn_bundle text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_tournament_records_user
  on public.tournament_records (user_id, created_at desc);

alter table public.tournament_records enable row level security;

create policy "Users manage their own tournament records"
  on public.tournament_records for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- 4. Rated Matchmaking Queue
create table if not exists public.matchmaking_queue (
  id uuid primary key default gen_random_uuid(),
  player_id text not null unique,
  rating integer not null default 1200,
  time_control text not null default '5+3',
  status text not null default 'waiting' check (status in ('waiting', 'matched')),
  matched_room_code text,
  created_at timestamptz not null default now()
);

create index if not exists idx_matchmaking_waiting
  on public.matchmaking_queue (time_control, status, rating);

alter table public.matchmaking_queue enable row level security;

create policy "Players can read queue entries"
  on public.matchmaking_queue for select
  to anon, authenticated
  using (true);
