import ChessPieceSvg from '../../components/ChessPieceSvg';
import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { Swords, Search, XCircle, Copy, Check, Wifi } from 'lucide-react';
import {
  cancelMatchmaking,
  getArenaSupabase,
  requestRatedMatch,
  subscribeToMatchFound,
} from '../../services/backend/matchmakingService';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];
const TIME_CONTROLS = ['3+2', '5+3', '10+0'];

function getOrCreatePlayerId(): string {
  const key = 'chess_legends_player_id_v2';
  const existing = localStorage.getItem(key);
  if (existing) return existing;
  const fresh = `pl_${Math.random().toString(36).slice(2, 10)}`;
  localStorage.setItem(key, fresh);
  return fresh;
}

interface OnlineArenaProps {
  playerRating?: number;
}

export default function OnlineArena({ playerRating = 1200 }: OnlineArenaProps) {
  const [playerId] = useState<string>(() => getOrCreatePlayerId());
  const [timeControl, setTimeControl] = useState<string>('5+3');
  const [queueStatus, setQueueStatus] = useState<'idle' | 'searching' | 'in_game'>('idle');
  const [roomCode, setRoomCode] = useState<string>('');
  const [joinInput, setJoinInput] = useState<string>('');
  const [myColor, setMyColor] = useState<'w' | 'b'>('w');
  const [fen, setFen] = useState<string>(
    'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
  );
  const [selectedSq, setSelectedSq] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const game = useMemo(() => {
    try {
      return new Chess(fen);
    } catch {
      return new Chess();
    }
  }, [fen]);

  // Subscribe to live game board updates when in a room
  useEffect(() => {
    if (queueStatus !== 'in_game' || !roomCode) return;
    const sb = getArenaSupabase();
    if (!sb) return;

    const channel = sb
      .channel(`game_${roomCode}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'online_games',
          filter: `room_code=eq.${roomCode}`,
        },
        (payload) => {
          const updated = payload.new as { fen?: string; status?: string };
          if (updated.fen) setFen(updated.fen);
          if (updated.status && updated.status !== 'active') {
            setStatusMsg(`Game ended: ${updated.status}`);
          }
        }
      )
      .subscribe();

    return () => {
      sb.removeChannel(channel);
    };
  }, [queueStatus, roomCode]);

  // Subscribe to matchmaking queue while searching
  useEffect(() => {
    if (queueStatus !== 'searching') return;
    const sb = getArenaSupabase();
    const channel = subscribeToMatchFound(playerId, (matchedRoom) => {
      setRoomCode(matchedRoom);
      setMyColor('w');
      setQueueStatus('in_game');
      setStatusMsg(`Match found! Playing White in room ${matchedRoom}.`);
    });

    return () => {
      if (sb && channel) sb.removeChannel(channel);
    };
  }, [queueStatus, playerId]);

  const handleFindMatch = async () => {
    setStatusMsg('Searching for an opponent within ±250 Elo...');
    setQueueStatus('searching');
    try {
      const res = await requestRatedMatch(playerId, playerRating, timeControl);
      if (res.status === 'matched' && res.roomCode) {
        setRoomCode(res.roomCode);
        setMyColor(res.color ?? 'b');
        setQueueStatus('in_game');
        setStatusMsg(
          `Match found vs ${res.opponentRating ?? 1200} Elo! Playing ${
            res.color === 'w' ? 'White' : 'Black'
          }.`
        );
      } else {
        setStatusMsg(`Queued for ${timeControl}. Waiting for opponent...`);
      }
    } catch (err) {
      setQueueStatus('idle');
      setStatusMsg(err instanceof Error ? err.message : 'Matchmaking failed.');
    }
  };

  const handleCancelQueue = async () => {
    await cancelMatchmaking(playerId);
    setQueueStatus('idle');
    setStatusMsg('Matchmaking canceled.');
  };

  const handleCreatePrivateRoom = async () => {
    const sb = getArenaSupabase();
    if (!sb) {
      setStatusMsg('Configure VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY to play online.');
      return;
    }
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    const startFen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    const { error } = await sb.from('online_games').insert({
      room_code: code,
      white_player_id: playerId,
      fen: startFen,
      status: 'active',
    });
    if (error) {
      setStatusMsg(`Could not create room: ${error.message}`);
      return;
    }
    setRoomCode(code);
    setMyColor('w');
    setFen(startFen);
    setQueueStatus('in_game');
    setStatusMsg(`Private room ${code} created. Share the code with a friend.`);
  };

  const handleJoinPrivateRoom = async () => {
    const sb = getArenaSupabase();
    const code = joinInput.trim().toUpperCase();
    if (!sb || !code) return;

    const { data, error } = await sb
      .from('online_games')
      .select('*')
      .eq('room_code', code)
      .single();

    if (error || !data) {
      setStatusMsg(`Room ${code} not found.`);
      return;
    }

    await sb
      .from('online_games')
      .update({ black_player_id: playerId })
      .eq('room_code', code);

    setRoomCode(code);
    setMyColor('b');
    setFen(data.fen);
    setQueueStatus('in_game');
    setStatusMsg(`Joined room ${code} as Black.`);
  };

  const handleSquareClick = async (sq: string) => {
    if (queueStatus !== 'in_game') return;
    if (game.turn() !== myColor) {
      setStatusMsg("Waiting for opponent's move...");
      return;
    }

    if (!selectedSq) {
      const piece = game.get(sq as never);
      if (piece && piece.color === myColor) {
        setSelectedSq(sq);
      }
      return;
    }

    if (selectedSq === sq) {
      setSelectedSq(null);
      return;
    }

    const test = new Chess(fen);
    const move = test.move({ from: selectedSq, to: sq, promotion: 'q' });
    if (!move) {
      setSelectedSq(null);
      return;
    }

    const from = selectedSq;
    setSelectedSq(null);
    setFen(test.fen());

    const sb = getArenaSupabase();
    if (!sb) return;
    const { error } = await sb.functions.invoke('make-move', {
      body: { roomCode, from, to: sq, promotion: 'q', playerId },
    });

    if (error) {
      setFen(fen);
      setStatusMsg(`Move rejected by server: ${error.message}`);
    } else {
      setStatusMsg(`Played ${move.san}`);
    }
  };

  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const displayRanks = myColor === 'w' ? RANKS : [...RANKS].reverse();
  const displayFiles = myColor === 'w' ? FILES : [...FILES].reverse();

  return (
    <div className="content">
      <div className="coach-banner">
        <div className="coach-avatar">⚔️</div>
        <div className="coach-bubble">
          <b>Online Arena</b> pairs you within ±250 Elo using authoritative server validation and Supabase Realtime.
        </div>
      </div>

      {queueStatus !== 'in_game' ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '18px',
          }}
        >
          {/* One-Click Rated Matchmaking Card */}
          <div className="stage-block">
            <div className="eyebrow">
              <Wifi size={14} /> RATED MATCHMAKING
            </div>
            <h2 style={{ margin: '0 0 8px' }}>One-Click Match</h2>
            <p className="muted" style={{ marginBottom: '14px' }}>
              Select a time control and get paired automatically by your {playerRating} rating.
            </p>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              {TIME_CONTROLS.map((tc) => (
                <button
                  key={tc}
                  onClick={() => setTimeControl(tc)}
                  disabled={queueStatus === 'searching'}
                  style={{
                    flex: 1,
                    padding: '10px',
                    borderRadius: '10px',
                    border:
                      timeControl === tc ? '2px solid #81b64c' : '1px solid #3d3a36',
                    background:
                      timeControl === tc ? 'rgba(129,182,76,0.16)' : '#262421',
                    color: '#fff',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {tc}
                </button>
              ))}
            </div>

            {queueStatus === 'idle' ? (
              <button className="primary full" onClick={handleFindMatch}>
                <Search size={16} /> Find Rated Match ({timeControl})
              </button>
            ) : (
              <button
                className="icon-btn"
                style={{
                  width: '100%',
                  height: '44px',
                  gap: '8px',
                  display: 'inline-flex',
                  color: '#e5534b',
                  borderColor: '#e5534b',
                }}
                onClick={handleCancelQueue}
              >
                <XCircle size={16} /> Cancel Search
              </button>
            )}

            {statusMsg && <div className="feedback-bar">{statusMsg}</div>}
          </div>

          {/* Private Friend Room Card */}
          <div className="stage-block">
            <div className="eyebrow">
              <Swords size={14} /> FRIEND CHALLENGE
            </div>
            <h2 style={{ margin: '0 0 8px' }}>Private Room</h2>
            <p className="muted" style={{ marginBottom: '14px' }}>
              Create a private room code or join a friend’s game directly.
            </p>

            <button
              className="primary full"
              style={{ marginBottom: '12px' }}
              onClick={handleCreatePrivateRoom}
            >
              Create Private Room
            </button>

            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                value={joinInput}
                onChange={(e) => setJoinInput(e.target.value)}
                placeholder="Enter 6-char room code"
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  borderRadius: '10px',
                  border: '1px solid #3d3a36',
                  background: '#262421',
                  color: '#fff',
                }}
              />
              <button className="primary" onClick={handleJoinPrivateRoom}>
                Join
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
            alignItems: 'start',
          }}
        >
          <div className="stage-block" style={{ padding: '14px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(8, minmax(0, 1fr))', gridTemplateRows: 'repeat(8, minmax(0, 1fr))',
                aspectRatio: '1 / 1',
                borderRadius: '8px',
                overflow: 'hidden',
                border: '2px solid #3d3a36',
              }}
            >
              {displayRanks.map((rank, rIdx) =>
                displayFiles.map((file, fIdx) => {
                  const sq = `${file}${rank}`;
                  const isLight = (rIdx + fIdx) % 2 === 0;
                  const piece = game.get(sq as never);
                  const isSelected = selectedSq === sq;

                  return (
                    <button
                      key={sq}
                      onClick={() => handleSquareClick(sq)}
                      style={{
                        background: isSelected
                          ? 'var(--board-highlight, #baca44)'
                          : isLight
                            ? 'var(--board-light, #ebecd0)'
                            : 'var(--board-dark, #739552)',
                        border: 'none',
                        padding: 0,
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: 'clamp(20px, 3.6vw, 34px)',
                        color: piece?.color === 'w' ? '#ffffff' : '#1b1a18',
                        textShadow:
                          piece?.color === 'w'
                            ? '0 1px 2px rgba(0,0,0,0.75)'
                            : 'none',
                        cursor: 'pointer',
                      }}
                    >
                      {piece ? <ChessPieceSvg color={piece.color} type={piece.type} /> : null}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className="stage-block">
            <div className="modal-kicker">LIVE ROOM · {roomCode}</div>
            <h2 style={{ margin: '0 0 8px' }}>
              {game.turn() === myColor ? 'Your Turn' : "Opponent's Turn"}
            </h2>
            <p className="muted">
              You are playing <b>{myColor === 'w' ? 'White' : 'Black'}</b> ({timeControl}).
            </p>

            <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
              <button
                className="icon-btn"
                style={{ width: 'auto', padding: '0 12px', gap: '6px', display: 'inline-flex' }}
                onClick={copyRoomCode}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy Code'}
              </button>
              <button
                className="icon-btn"
                style={{ width: 'auto', padding: '0 12px', color: '#e5534b' }}
                onClick={() => {
                  setQueueStatus('idle');
                  setRoomCode('');
                  setStatusMsg('Left the room.');
                }}
              >
                Leave Game
              </button>
            </div>

            {statusMsg && <div className="feedback-bar">{statusMsg}</div>}
          </div>
        </div>
      )}
    </div>
  );
}
