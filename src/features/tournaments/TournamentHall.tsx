import { useEffect, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  Trophy,
  Clock,
  Play,
  Flag,
  Download,
  Cpu,
  RotateCcw,
  Award,
} from 'lucide-react';
import ChessBoard from '../../components/ChessBoard';
import { StockfishService } from '../../services/stockfish/stockfishService';
import {
  createTournamentField,
  generateSwissPairings,
  simulateBotResult,
  sortStandings,
  ratingToStockfishConfig,
  calculatePerformanceRating,
} from '../../services/tournament/swissEngine';
import type {
  FieldTier,
  Pairing,
  RoundRecord,
  TimeControlKey,
  TournamentPlayer,
  TournamentState,
} from '../../types/tournament';

interface TournamentHallProps {
  playerRating: number;
}

function parseTimeControl(tc: TimeControlKey) {
  const [mins, inc] = tc.split('+').map(Number);
  return { baseMs: mins * 60 * 1000, incMs: inc * 1000 };
}

function formatClock(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function TournamentHall({ playerRating }: TournamentHallProps) {
  const engineRef = useRef<StockfishService | null>(null);

  // Lobby setup
  const [totalRounds, setTotalRounds] = useState(3);
  const [timeControl, setTimeControl] = useState<TimeControlKey>('5+3');
  const [tier, setTier] = useState<FieldTier>('Club (1200-1500)');

  // Tournament state
  const [tournament, setTournament] = useState<TournamentState | null>(null);

  // Active game state
  const [fen, setFen] = useState('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  const [moves, setMoves] = useState<string[]>([]);
  const [whiteMs, setWhiteMs] = useState(300000);
  const [blackMs, setBlackMs] = useState(300000);
  const [aiThinking, setAiThinking] = useState(false);
  const [roundStatus, setRoundStatus] = useState('');
  const [postEval, setPostEval] = useState<string | null>(null);

  useEffect(() => {
    const engine = new StockfishService();
    engineRef.current = engine;
    return () => {
      engine.terminate();
      engineRef.current = null;
    };
  }, []);

  const humanPairing: Pairing | undefined = tournament?.pairings.find(
    (p) => p.whiteId === 'human' || p.blackId === 'human'
  );
  const humanIsWhite = humanPairing?.whiteId === 'human';
  const opponent: TournamentPlayer | undefined = tournament?.players.find(
    (p) => p.id === (humanIsWhite ? humanPairing?.blackId : humanPairing?.whiteId)
  );

  // Live countdown clock during active round
  useEffect(() => {
    if (!tournament || tournament.status !== 'playing') return;
    const game = new Chess(fen);
    if (game.isGameOver()) return;

    const timer = setInterval(() => {
      if (game.turn() === 'w') {
        setWhiteMs((prev) => {
          if (prev <= 200) {
            finishHumanRound('0-1', 'White flagged on time', fen, moves);
            return 0;
          }
          return prev - 200;
        });
      } else {
        setBlackMs((prev) => {
          if (prev <= 200) {
            finishHumanRound('1-0', 'Black flagged on time', fen, moves);
            return 0;
          }
          return prev - 200;
        });
      }
    }, 200);

    return () => clearInterval(timer);
  }, [tournament?.status, fen, moves]);

  const startTournament = () => {
    const players = createTournamentField(playerRating, tier);
    const pairings = generateSwissPairings(players);
    const { baseMs } = parseTimeControl(timeControl);

    setTournament({
      id: `swiss-${Date.now()}`,
      name: `${totalRounds}-Round Swiss · ${tier}`,
      totalRounds,
      currentRound: 1,
      timeControl,
      tier,
      players,
      pairings,
      history: [],
      status: 'playing',
    });

    startRoundBoard(pairings, players, baseMs);
  };

  const startRoundBoard = (
    pairings: Pairing[],
    players: TournamentPlayer[],
    baseMs: number
  ) => {
    const startFen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    setFen(startFen);
    setMoves([]);
    setWhiteMs(baseMs);
    setBlackMs(baseMs);
    setPostEval(null);

    const hp = pairings.find((p) => p.whiteId === 'human' || p.blackId === 'human');
    if (!hp) return;

    const isWhite = hp.whiteId === 'human';
    const opp = players.find((p) => p.id === (isWhite ? hp.blackId : hp.whiteId));

    if (isWhite) {
      setRoundStatus(`Your turn (White) vs ${opp?.name ?? 'Opponent'}`);
      setAiThinking(false);
    } else if (opp) {
      setRoundStatus(`${opp.name} (White) is opening...`);
      triggerBotMove(startFen, opp.rating, []);
    }
  };

  const triggerBotMove = async (
    currentFen: string,
    oppRating: number,
    currentMoves: string[]
  ) => {
    setAiThinking(true);
    const cfg = ratingToStockfishConfig(oppRating);
    const bestUci = await engineRef.current?.getBestMove(currentFen, cfg);

    if (bestUci) {
      const game = new Chess(currentFen);
      const res = game.move({
        from: bestUci.slice(0, 2),
        to: bestUci.slice(2, 4),
        promotion: bestUci[4] || 'q',
      });

      if (res) {
        const nextFen = game.fen();
        const nextMoves = [...currentMoves, res.san];
        const { incMs } = parseTimeControl(timeControl);

        if (res.color === 'w') setWhiteMs((t) => t + incMs);
        else setBlackMs((t) => t + incMs);

        setFen(nextFen);
        setMoves(nextMoves);

        if (game.isCheckmate()) {
          finishHumanRound(res.color === 'w' ? '1-0' : '0-1', 'Checkmate', nextFen, nextMoves);
        } else if (game.isDraw()) {
          finishHumanRound('1/2-1/2', 'Draw', nextFen, nextMoves);
        } else {
          setRoundStatus('Your turn');
        }
      }
    }
    setAiThinking(false);
  };

  const handleHumanMove = async (move: { san: string; fen: string }) => {
    if (!tournament || tournament.status !== 'playing' || !opponent) return;
    const game = new Chess(move.fen);
    const nextMoves = [...moves, move.san];
    const { incMs } = parseTimeControl(tournament.timeControl);

    if (humanIsWhite) setWhiteMs((t) => t + incMs);
    else setBlackMs((t) => t + incMs);

    setFen(move.fen);
    setMoves(nextMoves);

    if (game.isCheckmate()) {
      finishHumanRound(humanIsWhite ? '1-0' : '0-1', 'Checkmate', move.fen, nextMoves);
      return;
    }
    if (game.isDraw()) {
      finishHumanRound('1/2-1/2', 'Draw', move.fen, nextMoves);
      return;
    }

    setRoundStatus(`${opponent.name} (${opponent.rating}) is thinking...`);
    await triggerBotMove(move.fen, opponent.rating, nextMoves);
  };

  const finishHumanRound = (
    result: '1-0' | '0-1' | '1/2-1/2',
    termination: string,
    finalFen: string,
    finalMoves: string[]
  ) => {
    engineRef.current?.stop();
    setAiThinking(false);

    // Run quick Stockfish post-round final evaluation
    engineRef.current?.analyzePosition(finalFen, { depth: 12, multiPv: 1 }, (upd) => {
      setPostEval(`${upd.bestEvalLabel} (depth ${upd.depth})`);
    });

    setTournament((prev) => {
      if (!prev || prev.status !== 'playing') return prev;

      const updatedPlayers = prev.players.map((p) => ({
        ...p,
        opponents: [...p.opponents],
        colors: [...p.colors],
      }));
      const byId = new Map(updatedPlayers.map((p) => [p.id, p]));

      for (const pairing of prev.pairings) {
        const w = byId.get(pairing.whiteId)!;
        const b = byId.get(pairing.blackId)!;
        const isHumanBoard = w.isHuman || b.isHuman;
        const res = isHumanBoard ? result : simulateBotResult(w.rating, b.rating);

        w.opponents.push(b.id);
        b.opponents.push(w.id);
        w.colors.push('w');
        b.colors.push('b');

        if (res === '1-0') w.score += 1;
        else if (res === '0-1') b.score += 1;
        else {
          w.score += 0.5;
          b.score += 0.5;
        }
      }

      const hp = prev.pairings.find((p) => p.whiteId === 'human' || p.blackId === 'human')!;
      const isWhite = hp.whiteId === 'human';
      const opp = byId.get(isWhite ? hp.blackId : hp.whiteId)!;

      const record: RoundRecord = {
        round: prev.currentRound,
        opponentName: opp.name,
        opponentRating: opp.rating,
        playerColor: isWhite ? 'w' : 'b',
        result,
        termination,
        moves: finalMoves,
        finalFen,
      };

      const isFinalRound = prev.currentRound >= prev.totalRounds;
      return {
        ...prev,
        players: sortStandings(updatedPlayers),
        history: [...prev.history, record],
        status: isFinalRound ? 'finished' : 'between_rounds',
      };
    });
  };

  const startNextRound = () => {
    if (!tournament) return;
    const nextPairings = generateSwissPairings(tournament.players);
    const { baseMs } = parseTimeControl(tournament.timeControl);

    setTournament({
      ...tournament,
      currentRound: tournament.currentRound + 1,
      pairings: nextPairings,
      status: 'playing',
    });

    startRoundBoard(nextPairings, tournament.players, baseMs);
  };

  const exportRoundPgn = (rec: RoundRecord) => {
    const pgn = rec.moves
      .map((m, i) => (i % 2 === 0 ? `${Math.floor(i / 2) + 1}. ${m}` : m))
      .join(' ');
    const blob = new Blob([pgn || '*'], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `swiss-round-${rec.round}.pgn`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const humanStanding = tournament?.players.find((p) => p.isHuman);
  const tpr = tournament
    ? calculatePerformanceRating(
        tournament.history.map((h) => h.opponentRating),
        humanStanding?.score ?? 0
      )
    : 0;

  return (
    <div className="content">
      <div className="page-head">
        <div className="eyebrow">
          <Trophy size={14} /> STAGE 10 · TOURNAMENT TRAINING
        </div>
        <h1>
          Swiss <em>Tournament Hall.</em>
        </h1>
        <p className="muted">
          Simulate competitive Swiss rounds with real clocks, rating-scaled Stockfish opponents, and
          post-round analysis.
        </p>
      </div>

      {/* LOBBY */}
      {!tournament && (
        <div className="stage-block" style={{ maxWidth: '560px' }}>
          <b style={{ color: '#d5b66d', display: 'block', marginBottom: '14px' }}>
            Configure Swiss Event
          </b>

          <div style={{ display: 'grid', gap: '12px', marginBottom: '16px' }}>
            <label style={{ fontSize: '12px', color: '#9aa79f' }}>
              Field Strength
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value as FieldTier)}
                style={{ width: '100%', height: '38px', marginTop: '4px' }}
              >
                <option value="Club (1200-1500)">Club (1200–1500)</option>
                <option value="Expert (1500-1850)">Expert (1500–1850)</option>
                <option value="Master (1850-2200)">Master (1850–2200)</option>
              </select>
            </label>

            <label style={{ fontSize: '12px', color: '#9aa79f' }}>
              Time Control
              <select
                value={timeControl}
                onChange={(e) => setTimeControl(e.target.value as TimeControlKey)}
                style={{ width: '100%', height: '38px', marginTop: '4px' }}
              >
                <option value="3+2">Blitz · 3+2</option>
                <option value="5+3">Blitz · 5+3</option>
                <option value="10+5">Rapid · 10+5</option>
                <option value="15+10">Classical · 15+10</option>
              </select>
            </label>

            <label style={{ fontSize: '12px', color: '#9aa79f' }}>
              Number of Rounds
              <select
                value={totalRounds}
                onChange={(e) => setTotalRounds(Number(e.target.value))}
                style={{ width: '100%', height: '38px', marginTop: '4px' }}
              >
                <option value={3}>3-Round Swiss</option>
                <option value={5}>5-Round Swiss</option>
              </select>
            </label>
          </div>

          <button className="primary full" onClick={startTournament}>
            <Play size={15} fill="currentColor" /> Enter Tournament
          </button>
        </div>
      )}

      {/* ACTIVE ROUND */}
      {tournament && tournament.status === 'playing' && opponent && (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) 280px', gap: '20px', alignItems: 'start' }}>
          <div className="stage-block">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '12px' }}>
              <b style={{ color: '#e6c879' }}>
                Round {tournament.currentRound}/{tournament.totalRounds}
              </b>
              <span>
                vs <b>{opponent.name}</b> ({opponent.rating})
              </span>
              <span style={{ color: '#9aa79f' }}>{roundStatus}</span>
            </div>

            <ChessBoard
              fen={fen}
              onMove={handleHumanMove}
              interactive={!aiThinking}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="stage-block">
              <b style={{ fontSize: '12px', color: '#d5b66d', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <Clock size={14} /> Tournament Clocks ({tournament.timeControl})
              </b>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px' }}>
                <span>White ({humanIsWhite ? 'You' : opponent.name})</span>
                <b>{formatClock(whiteMs)}</b>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span>Black ({!humanIsWhite ? 'You' : opponent.name})</span>
                <b>{formatClock(blackMs)}</b>
              </div>
            </div>

            <div className="stage-block">
              <b style={{ fontSize: '12px', color: '#d5b66d', display: 'block', marginBottom: '8px' }}>
                Scoresheet
              </b>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', fontSize: '11px', maxHeight: '180px', overflowY: 'auto' }}>
                {moves.map((san, idx) => (
                  <div key={idx} style={{ color: idx % 2 === 0 ? '#e9eeeb' : '#85938c' }}>
                    {idx % 2 === 0 ? `${Math.floor(idx / 2) + 1}. ` : ''}
                    {san}
                  </div>
                ))}
              </div>
              <button
                className="icon-btn"
                style={{ width: '100%', marginTop: '12px', display: 'inline-flex', justifyContent: 'center', gap: '6px', fontSize: '11px', color: '#e58c56' }}
                onClick={() =>
                  finishHumanRound(humanIsWhite ? '0-1' : '1-0', 'Resignation', fen, moves)
                }
              >
                <Flag size={14} /> Resign Round
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BETWEEN ROUNDS OR FINISHED: STANDINGS & POST-ROUND ANALYSIS */}
      {tournament && (tournament.status === 'between_rounds' || tournament.status === 'finished') && (
        <div style={{ display: 'grid', gap: '20px' }}>
          <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div className="stat-card">
              <div className="stat-icon gold"><Award size={17} /></div>
              <small>YOUR SCORE</small>
              <strong>
                {humanStanding?.score ?? 0} / {tournament.currentRound}
              </strong>
            </div>
            <div className="stat-card">
              <div className="stat-icon blue"><Trophy size={17} /></div>
              <small>PERFORMANCE RATING</small>
              <strong>{tpr || '—'}</strong>
            </div>
            <div className="stat-card">
              <div className="stat-icon green"><Cpu size={17} /></div>
              <small>LAST GAME FINAL EVAL</small>
              <strong>{postEval ?? 'Analyzing...'}</strong>
            </div>
          </div>

          <div className="stage-block">
            <b style={{ color: '#d5b66d', display: 'block', marginBottom: '12px' }}>
              Swiss Standings — After Round {tournament.currentRound}/{tournament.totalRounds}
            </b>
            <div style={{ display: 'grid', gridTemplateColumns: '40px 1fr 70px 60px 70px', gap: '8px', fontSize: '12px', color: '#9aa79f', paddingBottom: '8px', borderBottom: '1px solid #26342d' }}>
              <span>#</span>
              <span>Player</span>
              <span>Rating</span>
              <span>Score</span>
              <span>Buchholz</span>
            </div>
            {tournament.players.map((p, idx) => (
              <div
                key={p.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '40px 1fr 70px 60px 70px',
                  gap: '8px',
                  fontSize: '12px',
                  padding: '8px 0',
                  borderBottom: '1px solid #1e2a24',
                  color: p.isHuman ? '#e6c879' : '#dce5df',
                  fontWeight: p.isHuman ? 700 : 400,
                }}
              >
                <span>{idx + 1}</span>
                <span>{p.name}</span>
                <span>{p.rating}</span>
                <span>{p.score}</span>
                <span>{p.buchholz.toFixed(1)}</span>
              </div>
            ))}
          </div>

          {/* Post-Round History */}
          <div className="stage-block">
            <b style={{ color: '#d5b66d', display: 'block', marginBottom: '10px' }}>
              Post-Round Reports
            </b>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {tournament.history.map((rec) => (
                <div
                  key={rec.round}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: '#151f1a',
                    border: '1px solid #26342d',
                    fontSize: '12px',
                  }}
                >
                  <div>
                    <b>
                      Round {rec.round}: vs {rec.opponentName} ({rec.opponentRating})
                    </b>
                    <div className="muted" style={{ fontSize: '11px' }}>
                      Result: {rec.result} ({rec.termination}) · {rec.moves.length} plies
                    </div>
                  </div>
                  <button
                    className="icon-btn"
                    style={{ width: 'auto', padding: '0 10px', display: 'inline-flex', gap: '5px', fontSize: '11px' }}
                    onClick={() => exportRoundPgn(rec)}
                  >
                    <Download size={13} /> PGN
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            {tournament.status === 'between_rounds' ? (
              <button className="primary" onClick={startNextRound}>
                <Play size={15} fill="currentColor" /> Start Round {tournament.currentRound + 1}
              </button>
            ) : (
              <button className="primary" onClick={() => setTournament(null)}>
                <RotateCcw size={15} /> New Tournament
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
