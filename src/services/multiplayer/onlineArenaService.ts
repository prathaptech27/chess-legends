import { supabase, getLocalPlayerId } from './supabaseClient';

export interface OnlineGameRow {
  id: string;
  room_code: string;
  white_player_id: string;
  black_player_id: string | null;
  fen: string;
  pgn: string;
  turn: 'w' | 'b';
  status: 'waiting' | 'active' | 'finished';
  result: string | null;
  termination: string | null;
  time_control_ms: number;
  increment_ms: number;
  white_time_ms: number;
  black_time_ms: number;
  last_move_at: string | null;
}

function generateRoomCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export async function createOnlineRoom(timeControlMinutes: number, incrementSec: number) {
  if (!supabase) throw new Error('Supabase is not configured');
  const playerId = getLocalPlayerId();
  const roomCode = generateRoomCode();
  const ms = timeControlMinutes * 60 * 1000;

  const { data, error } = await supabase
    .from('online_games')
    .insert({
      room_code: roomCode,
      white_player_id: playerId,
      time_control_ms: ms,
      increment_ms: incrementSec * 1000,
      white_time_ms: ms,
      black_time_ms: ms,
      status: 'waiting',
    })
    .select()
    .single();

  if (error) throw error;
  return data as OnlineGameRow;
}

export async function joinOnlineRoom(roomCode: string) {
  if (!supabase) throw new Error('Supabase is not configured');
  const playerId = getLocalPlayerId();
  const code = roomCode.trim().toUpperCase();

  const { data: existing, error: fetchErr } = await supabase
    .from('online_games')
    .select('*')
    .eq('room_code', code)
    .single();

  if (fetchErr || !existing) throw new Error('Room not found');
  if (existing.white_player_id === playerId || existing.black_player_id === playerId) {
    return existing as OnlineGameRow;
  }
  if (existing.status !== 'waiting') {
    throw new Error('Room is already full or finished');
  }

  const { data, error } = await supabase
    .from('online_games')
    .update({
      black_player_id: playerId,
      status: 'active',
      last_move_at: new Date().toISOString(),
    })
    .eq('id', existing.id)
    .select()
    .single();

  if (error) throw error;
  return data as OnlineGameRow;
}

export async function submitAuthoritativeMove(
  roomCode: string,
  from: string,
  to: string,
  promotion = 'q'
) {
  if (!supabase) throw new Error('Supabase is not configured');
  const playerId = getLocalPlayerId();

  const { data, error } = await supabase.functions.invoke('make-move', {
    body: { roomCode, playerId, from, to, promotion },
  });

  if (error) throw error;
  return data.game as OnlineGameRow;
}

export async function resignOnlineGame(game: OnlineGameRow) {
  if (!supabase) throw new Error('Supabase is not configured');
  const playerId = getLocalPlayerId();
  const isWhite = game.white_player_id === playerId;

  const { error } = await supabase
    .from('online_games')
    .update({
      status: 'finished',
      result: isWhite ? '0-1' : '1-0',
      termination: 'resignation',
    })
    .eq('id', game.id);

  if (error) throw error;
}

export function subscribeToGame(roomCode: string, onUpdate: (game: OnlineGameRow) => void) {
  if (!supabase) return () => {};
  const channel = supabase
    .channel(`room:${roomCode}`)
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'online_games',
        filter: `room_code=eq.${roomCode}`,
      },
      (payload) => {
        onUpdate(payload.new as OnlineGameRow);
      }
    )
    .subscribe();

  return () => {
    supabase?.removeChannel(channel);
  };
}
