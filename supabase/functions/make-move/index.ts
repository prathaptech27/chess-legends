import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { Chess } from 'https://esm.sh/chess.js@1.0.0-beta.8';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { roomCode, playerId, from, to, promotion = 'q' } = await req.json();

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { data: game, error } = await supabase
      .from('online_games')
      .select('*')
      .eq('room_code', roomCode)
      .single();

    if (error || !game) {
      return new Response(JSON.stringify({ error: 'Game not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (game.status !== 'active') {
      return new Response(JSON.stringify({ error: 'Game is not active' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Verify player turn
    const isWhiteTurn = game.turn === 'w';
    const expectedPlayer = isWhiteTurn ? game.white_player_id : game.black_player_id;
    if (playerId !== expectedPlayer) {
      return new Response(JSON.stringify({ error: 'Not your turn' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Authoritative server-side clock calculation
    const now = Date.now();
    const elapsed = game.last_move_at ? Math.max(0, now - new Date(game.last_move_at).getTime()) : 0;
    let whiteTime = game.white_time_ms;
    let blackTime = game.black_time_ms;

    if (isWhiteTurn) {
      whiteTime = Math.max(0, whiteTime - elapsed);
      if (whiteTime === 0) {
        await supabase
          .from('online_games')
          .update({ white_time_ms: 0, status: 'finished', result: '0-1', termination: 'timeout' })
          .eq('id', game.id);
        return new Response(JSON.stringify({ error: 'White flagged on time' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      whiteTime += game.increment_ms;
    } else {
      blackTime = Math.max(0, blackTime - elapsed);
      if (blackTime === 0) {
        await supabase
          .from('online_games')
          .update({ black_time_ms: 0, status: 'finished', result: '1-0', termination: 'timeout' })
          .eq('id', game.id);
        return new Response(JSON.stringify({ error: 'Black flagged on time' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      blackTime += game.increment_ms;
    }

    // Validate move legally on server
    const chess = new Chess(game.fen);
    const move = chess.move({ from, to, promotion });
    if (!move) {
      return new Response(JSON.stringify({ error: 'Illegal move' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    let status = 'active';
    let result: string | null = null;
    let termination: string | null = null;

    if (chess.isCheckmate()) {
      status = 'finished';
      result = isWhiteTurn ? '1-0' : '0-1';
      termination = 'checkmate';
    } else if (chess.isDraw()) {
      status = 'finished';
      result = '1/2-1/2';
      termination = 'draw';
    }

    const updatedPgn = game.pgn ? `${game.pgn} ${move.san}` : move.san;

    const { data: updated, error: updateErr } = await supabase
      .from('online_games')
      .update({
        fen: chess.fen(),
        pgn: updatedPgn,
        turn: chess.turn(),
        white_time_ms: whiteTime,
        black_time_ms: blackTime,
        last_move_at: new Date(now).toISOString(),
        status,
        result,
        termination,
      })
      .eq('id', game.id)
      .select()
      .single();

    if (updateErr) throw updateErr;

    return new Response(JSON.stringify({ game: updated }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
