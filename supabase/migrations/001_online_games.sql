create table if not exists public.online_games (
  id uuid primary key default gen_random_uuid(),
  room_code text unique not null,
  white_player_id text not null,
  black_player_id text,
  fen text not null default 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  pgn text not null default '',
  turn text not null default 'w',
  status text not null default 'waiting', -- waiting | active | finished
  result text, -- 1-0 | 0-1 | 1/2-1/2
  termination text, -- checkmate | timeout | resignation | draw
  time_control_ms integer not null default 300000, -- 5 minutes
  increment_ms integer not null default 3000, -- 3 seconds
  white_time_ms integer not null default 300000,
  black_time_ms integer not null default 300000,
  last_move_at timestamptz,
  created_at timestamptz not null default now()
);

-- Enable Realtime broadcasts for online_games
alter publication supabase_realtime add table public.online_games;
