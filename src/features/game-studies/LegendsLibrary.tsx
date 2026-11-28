import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  Library,
  ChevronLeft,
  ChevronRight,
  SkipBack,
  SkipForward,
  Cpu,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { MASTER_GAMES } from '../../data/games/masterGames';
import ChessBoard from '../../components/ChessBoard';
import { StockfishService, type AnalysisUpdate } from '../../services/stockfish/stockfishService';

export default function LegendsLibrary() {
  const [gameIdx, setGameIdx] = useState(0);
  const [ply, setPly] = useState(0);
  const [guessMode, setGuessMode] = useState(true);
  const [solvedPlies, setSolvedPlies] = useState<Record<string, boolean>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [resetCount, setResetCount] = useState(0);

  const engineRef = useRef<StockfishService | null>(null);
  const [engineEval, setEngineEval] = useState<AnalysisUpdate | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const game = MASTER_GAMES[gameIdx];

  useEffect(() => {
    const engine = new StockfishService();
    engineRef.current = engine;
    return () => {
      engine.terminate();
      engineRef.current = null;
    };
  }, []);

  // Compute FEN at current ply
  const currentFen = useMemo(() => {
    const chess = new Chess();
    for (let i = 0; i < ply; i++) {
      chess.move(game.moves[i]);
    }
    return chess.fen();
  }, [game, ply]);

  const activeMoment = game.criticalMoments.find((m) => m.ply === ply);
  const momentKey = `${game.id}-${ply}`;
  const isWaitingForGuess = Boolean(guessMode && activeMoment && !solvedPlies[momentKey]);

  const selectGame = (idx: number) => {
    setGameIdx(idx);
    setPly(0);
    setFeedback(null);
    setEngineEval(null);
    setAnalyzing(false);
  };

  const stepTo = (nextPly: number) => {
    const clamped = Math.max(0, Math.min(game.moves.length, nextPly));
    setPly(clamped);
    setFeedback(null);
    setEngineEval(null);
    setAnalyzing(false);
    setResetCount(0);
  };

  const handlePredictMove = (move: { from: string; to: string; san: string }) => {
    if (!activeMoment) return;
    const playedUci = `${move.from}${move.to}`;

    if (playedUci === activeMoment.masterUci) {
      setSolvedPlies((prev) => ({ ...prev, [momentKey]: true }));
      setFeedback(`Spot on! You found ${activeMoment.masterSan}. ${activeMoment.idea}`);
      setTimeout(() => {
        setPly((p) => Math.min(game.moves.length, p + 1));
      }, 1200);
    } else {
      setFeedback(
        `You played ${move.san}. Not the master move—try again, or click "Reveal Master Move" to compare.`
      );
      setTimeout(() => setResetCount((c) => c + 1), 900);
    }
  };

  const revealMasterMove = () => {
    if (!activeMoment) return;
    setSolvedPlies((prev) => ({ ...prev, [momentKey]: true }));
    setFeedback(`Master played ${activeMoment.masterSan}: ${activeMoment.idea}`);
  };

  const runStockfishCheck = () => {
    if (!engineRef.current) return;
    setAnalyzing(true);
    engineRef.current.analyzePosition(currentFen, { depth: 13, multiPv: 2 }, (update) => {
      setEngineEval(update);
    });
  };

  return (
    <div className="content">
      <div className="page-head">
        <div className="eyebrow">
          <Library size={14} /> STAGE 08 · MASTER GAME STUDIES
        </div>
        <h1>
          Legends <em>Library.</em>
        </h1>
        <p className="muted">
          Replay classic master games, predict critical moves, and verify ideas with Stockfish.
        </p>
      </div>

      {/* Game Selector */}
      <div className="stage-mini-grid" style={{ marginBottom: '20px' }}>
        {MASTER_GAMES.map((g, i) => (
          <div
            key={g.id}
            className="stage-mini"
            style={{ borderColor: i === gameIdx ? '#d5b66d' : '#23312b' }}
            onClick={() => selectGame(i)}
          >
            <span className="stage-number">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <b>
                {g.title} ({g.year})
              </b>
              <small>
                {g.white} vs {g.black} · {g.theme}
              </small>
            </div>
            <ChevronRight size={17} />
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) 300px', gap: '20px', alignItems: 'start' }}>
        {/* Left: Board + Controls */}
        <div className="stage-block">
          {activeMoment && (
            <div className="challenge-box" style={{ marginTop: 0, borderColor: '#d5b66d' }}>
              <b style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} /> Critical Moment (Move {Math.floor(ply / 2) + 1})
              </b>
              <p>{activeMoment.prompt}</p>
            </div>
          )}

          <ChessBoard
            key={`${game.id}-${ply}-${resetCount}`}
            fen={currentFen}
            onMove={handlePredictMove}
            interactive={isWaitingForGuess}
          />

          {feedback && <div className="feedback-bar">{feedback}</div>}

          {/* Replay Controls */}
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '12px', flexWrap: 'wrap' }}>
            <button className="icon-btn" onClick={() => stepTo(0)} disabled={ply === 0} title="Start">
              <SkipBack size={16} />
            </button>
            <button className="icon-btn" onClick={() => stepTo(ply - 1)} disabled={ply === 0} title="Previous">
              <ChevronLeft size={16} />
            </button>
            <button
              className="icon-btn"
              onClick={() => stepTo(ply + 1)}
              disabled={ply >= game.moves.length || isWaitingForGuess}
              title="Next"
            >
              <ChevronRight size={16} />
            </button>
            <button
              className="icon-btn"
              onClick={() => stepTo(game.moves.length)}
              disabled={ply >= game.moves.length || isWaitingForGuess}
              title="End"
            >
              <SkipForward size={16} />
            </button>

            {isWaitingForGuess && (
              <button className="primary" onClick={revealMasterMove}>
                Reveal Master Move
              </button>
            )}
          </div>
        </div>

        {/* Right: Move List + Stockfish Comparison */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="stage-block">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <b style={{ fontSize: '12px', color: '#d5b66d' }}>Game Score</b>
              <label style={{ fontSize: '10px', color: '#9aa79f', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <input
                  type="checkbox"
                  checked={guessMode}
                  onChange={(e) => setGuessMode(e.target.checked)}
                />
                Guess-the-Move
              </label>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', fontSize: '11px' }}>
              {game.moves.map((san, idx) => {
                const isCurrent = idx + 1 === ply;
                const isCritical = game.criticalMoments.some((m) => m.ply === idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => stepTo(idx + 1)}
                    style={{
                      textAlign: 'left',
                      border: 0,
                      borderRadius: '5px',
                      padding: '4px 6px',
                      background: isCurrent ? '#2b3b2f' : 'transparent',
                      color: isCurrent ? '#e6c879' : isCritical ? '#d5b66d' : '#dce5df',
                      fontWeight: isCurrent || isCritical ? 700 : 400,
                    }}
                  >
                    {idx % 2 === 0 ? `${Math.floor(idx / 2) + 1}. ` : ''}
                    {san} {isCritical ? '★' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="stage-block">
            <b style={{ fontSize: '12px', color: '#d5b66d', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              <Cpu size={14} /> Stockfish Comparison
            </b>
            <button className="primary full" onClick={runStockfishCheck}>
              Analyze Position with Stockfish
            </button>

            {analyzing && !engineEval && (
              <p className="muted" style={{ marginTop: '8px' }}>Calculating top lines...</p>
            )}

            {engineEval && (
              <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ fontSize: '11px', color: '#e6c879' }}>
                  Eval: <b>{engineEval.bestEvalLabel}</b> (depth {engineEval.depth})
                </div>
                {engineEval.lines.map((line) => (
                  <div
                    key={line.multipv}
                    style={{
                      background: '#151f1a',
                      border: '1px solid #26342d',
                      borderRadius: '6px',
                      padding: '6px 8px',
                      fontSize: '10px',
                      fontFamily: 'monospace',
                    }}
                  >
                    <b>#{line.multipv} ({line.scoreLabel}):</b> {line.pv.join(' ')}
                  </div>
                ))}
              </div>
            )}

            {activeMoment && solvedPlies[momentKey] && (
              <div className="challenge-box" style={{ marginBottom: 0 }}>
                <b style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <CheckCircle2 size={13} /> Why Not Alternatives?
                </b>
                <p>{activeMoment.whyNotOther}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
