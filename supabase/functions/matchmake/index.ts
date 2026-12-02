import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

function generateRoomCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { playerId, rating = 1200, timeControl = '5+3' } = await req.json();
    if (!playerId) {
      return new Response(JSON.stringify({ error: 'playerId is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Look for a waiting opponent within +/- 250 Elo
    const { data: opponents } = await supabase
      .from('matchmaking_queue')
      .select('*')
      .eq('status', 'waiting')
      .eq('time_control', timeControl)
      .neq('player_id', playerId)
      .gte('rating', rating - 250)
      .lte('rating', rating + 250)
      .order('created_at', { ascending: true })
      .limit(1);

    if (opponents && opponents.length > 0) {
      const opp = opponents[0];
      const roomCode = generateRoomCode();

      // Create the live game in online_games
      await supabase.from('online_games').insert({
        room_code: roomCode,
        white_player_id: opp.player_id,
        black_player_id: playerId,
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        status: 'active',
      });

      // Mark opponent as matched
      await supabase
        .from('matchmaking_queue')
        .update({ status: 'matched', matched_room_code: roomCode })
        .eq('id', opp.id);

      // Remove caller if they were already queued
      await supabase.from('matchmaking_queue').delete().eq('player_id', playerId);

      return new Response(
        JSON.stringify({
          status: 'matched',
          roomCode,
          color: 'b',
          opponentRating: opp.rating,
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // No opponent found yet — enqueue caller
    await supabase.from('matchmaking_queue').upsert(
      {
        player_id: playerId,
        rating,
        time_control: timeControl,
        status: 'waiting',
        matched_room_code: null,
      },
      { onConflict: 'player_id' }
    );

    return new Response(JSON.stringify({ status: 'waiting' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
