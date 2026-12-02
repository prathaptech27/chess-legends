import { createClient, type RealtimeChannel, type SupabaseClient } from '@supabase/supabase-js';
import type { MatchmakingResult } from '../../types/backend';

let cachedClient: SupabaseClient | null | undefined;

export function getArenaSupabase(): SupabaseClient | null {
  if (cachedClient !== undefined) return cachedClient;
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  cachedClient = url && key ? createClient(url, key) : null;
  return cachedClient;
}

export async function requestRatedMatch(
  playerId: string,
  rating: number,
  timeControl: string
): Promise<MatchmakingResult> {
  const sb = getArenaSupabase();
  if (!sb) {
    throw new Error('Supabase environment variables are not configured.');
  }

  const { data, error } = await sb.functions.invoke('matchmake', {
    body: { playerId, rating, timeControl },
  });

  if (error) {
    throw new Error(error.message || 'Matchmaking request failed.');
  }

  return data as MatchmakingResult;
}

export async function cancelMatchmaking(playerId: string): Promise<void> {
  const sb = getArenaSupabase();
  if (!sb) return;
  await sb.from('matchmaking_queue').delete().eq('player_id', playerId);
}

export function subscribeToMatchFound(
  playerId: string,
  onMatched: (roomCode: string) => void
): RealtimeChannel | null {
  const sb = getArenaSupabase();
  if (!sb) return null;

  return sb
    .channel(`queue_${playerId}`)
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'matchmaking_queue',
        filter: `player_id=eq.${playerId}`,
      },
      (payload) => {
        const row = payload.new as { status?: string; matched_room_code?: string };
        if (row.status === 'matched' && row.matched_room_code) {
          onMatched(row.matched_room_code);
        }
      }
    )
    .subscribe();
}
