import { useEffect, useState } from 'react';
import { Swords, Copy, Flag, Download, Wifi, WifiOff, Clock } from 'lucide-react';
import ChessBoard from '../../components/ChessBoard';
import { isSupabaseConfigured, getLocalPlayerId } from '../../services/multiplayer/supabaseClient';
import {
  createOnlineRoom,
  joinOnlineRoom,
  submitAuthoritativeMove,
  resignOnlineGame,
  subscribeToGame,
  type OnlineGameRow,
} from '../../services/multiplayer/onlineArenaService';

function formatClock(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function OnlineArena() {
  const [game, setGame] = useState<OnlineGameRow | null>(null);
  const [joinCode, setJoinCode] = useState('');
  const [timeControl, setTimeControl] = useState('5+3');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const playerId = getLocalPlayerId();

  useEffect(() => {
    if (!game) return;
    return subscribeToGame(game.room_code, (updated) => {
      setGame(updated);
    });
  }, [game?.room_code]);

  if (!isSupabaseConfigured) {
    return (
      <div className="content">
        <div className="page-head">
          <div className="eyebrow">
            <WifiOff size={14} /> BACKEND CONFIGURATION REQUIRED
          </div>
          <h1>
            Online <em>Arena.</em>
          </h1>
          <p className="muted">
            Authoritative multiplayer requires a connected Supabase project for server-side move
            validation, clocks, and Realtime sync.
          </p>
        </div>

        <div className="stage-block" style={{ maxWidth: '640px' }}>
          <b style={{ color: '#d5b66d', display: 'block', marginBottom: '10px' }}>
            Connect Supabase in 3 Steps
          </b>
          <ol style={{ margin: 0, paddingLeft: '18px', fontSize: '12px', color: '#dce5df', lineHeight: 1.7 }}>
            <li>Create a free project at <b>supabase.com</b> and run <code>supabase/migrations/001_online_games.sql</code> in the SQL Editor.</li>
            <li>Deploy the authoritative validator: <code>supabase functions deploy make-move</code>.</li>
            <li>Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to your local <code>.env</code> and Vercel Environment Variables.</li>
          </ol>
        </div>
      </div>
    );
  }

  const handleCreate = async () => {
    setError(null);
    setBusy(true);
    try {
      const [mins, inc] = timeControl.split('+').map(Number);
      const created = await createOnlineRoom(mins, inc);
      setGame(created);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to create room');
    } finally {
      setBusy(false);
    }
  };

  const handleJoin = async () => {
    if (!joinCode.trim()) return;
    setError(null);
    setBusy(true);
    try {
      const joined = await joinOnlineRoom(joinCode);
      setGame(joined);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to join room');
    } finally {
      setBusy(false);
    }
  };

  const handleMove = async (move: { from: string; to: string }) => {
    if (!game) return;
    setError(null);
    try {
      const updated = await submitAuthoritativeMove(game.room_code, move.from, move.to);
      setGame(updated);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Move rejected by server');
    }
  };

  const exportPgn = () => {
    if (!game) return;
    const blob = new Blob([game.pgn || '*'], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chess-legends-${game.room_code}.pgn`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const isWhite = game ? game.white_player_id === playerId : false;
  const isMyTurn = Boolean(
    game &&
      game.status === 'active' &&
      ((game.turn === 'w' && isWhite) || (game.turn === 'b' && !isWhite))
  );

  return (
    <div className="content">
      <div className="page-head">
        <div className="eyebrow">
          <Wifi size={14} /> AUTHORITATIVE MULTIPLAYER
        </div>
        <h1>
          Online <em>Arena.</em>
        </h1>
        <p className="muted">
          Server-validated moves, authoritative clocks, and real-time room codes.
        </p>
      </div>

      {error && <div className="feedback-bar" style={{ marginBottom: '16px' }}>{error}</div>}

      {!game ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          <div className="stage-block">
            <b style={{ color: '#d5b66d', display: 'block', marginBottom: '10px' }}>
              Create Friend Challenge
            </b>
            <select
              value={timeControl}
              onChange={(e) => setTimeControl(e.target.value)}
              style={{ width: '100%', height: '38px', marginBottom: '12px' }}
            >
              <option value="3+2">Blitz · 3+2</option>
              <option value="5+3">Blitz · 5+3</option>
              <option value="10+5">Rapid · 10+5</option>
              <option value="15+10">Rapid · 15+10</option>
            </select>
            <button className="primary full" onClick={handleCreate} disabled={busy}>
              <Swords size={15} /> Create Room
            </button>
          </div>

          <div className="stage-block">
            <b style={{ color: '#d5b66d', display: 'block', marginBottom: '10px' }}>
              Join by Room Code
            </b>
            <input
              placeholder="Enter 6-character code (e.g. X7K9P2)"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              style={{
                width: '100%',
                height: '38px',
                marginBottom: '12px',
                padding: '0 10px',
                borderRadius: '8px',
                border: '1px solid #26342d',
                background: '#151f1a',
                color: '#dce5df',
              }}
            />
            <button className="primary full" onClick={handleJoin} disabled={busy}>
              Join Game
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) 280px', gap: '20px', alignItems: 'start' }}>
          <div className="stage-block">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '12px' }}>
              <span>Room: <b style={{ color: '#e6c879' }}>{game.room_code}</b></span>
              <span>Playing as: <b>{isWhite ? 'White' : 'Black'}</b></span>
              <span>Status: <b>{game.status.toUpperCase()}</b></span>
            </div>

            <ChessBoard
              key={game.fen}
              fen={game.fen}
              onMove={handleMove}
              interactive={isMyTurn}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="stage-block">
              <b style={{ fontSize: '12px', color: '#d5b66d', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <Clock size={14} /> Server Clocks
              </b>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px' }}>
                <span>White</span>
                <b>{formatClock(game.white_time_ms)}</b>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span>Black</span>
                <b>{formatClock(game.black_time_ms)}</b>
              </div>
              {game.result && (
                <div className="feedback-bar" style={{ marginTop: '10px' }}>
                  Result: <b>{game.result}</b> ({game.termination})
                </div>
              )}
            </div>

            <div className="stage-block" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                className="icon-btn"
                style={{ width: '100%', display: 'inline-flex', justifyContent: 'center', gap: '6px', fontSize: '11px' }}
                onClick={() => navigator.clipboard.writeText(game.room_code)}
              >
                <Copy size={14} /> Copy Room Code
              </button>
              <button
                className="icon-btn"
                style={{ width: '100%', display: 'inline-flex', justifyContent: 'center', gap: '6px', fontSize: '11px' }}
                onClick={exportPgn}
              >
                <Download size={14} /> Export PGN
              </button>
              {game.status === 'active' && (
                <button
                  className="icon-btn"
                  style={{ width: '100%', display: 'inline-flex', justifyContent: 'center', gap: '6px', fontSize: '11px', color: '#e58c56' }}
                  onClick={() => resignOnlineGame(game)}
                >
                  <Flag size={14} /> Resign
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
