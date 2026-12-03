import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  Cpu,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Copy,
  Check,
  Download,
  ChevronLeft,
  ChevronRight,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { detectAndLogBlunder } from '../services/backend/blunderDetector';
import {
  formatEvalCp,
  formatPgnFromHistory,
  getReviewFen,
  type ArenaMoveRecord,
} from '../services/pgnReviewUtils';
import type { BlunderEntry } from '../types/backend';
import { playMoveSound } from '../services/soundEffects';
import { resolveGlobalShortcut } from '../services/keyboardShortcuts';

const PIECE_UNICODE: Record<string, string> = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚',
};

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

const LEVELS = [
  { label: 'Club (1200)', depth: 6 },
  { label: 'Candidate (1600)', depth: 10 },
  { label: 'Master (2000)', depth: 14 },
  { label: 'GM (2400)', depth: 18 },
];

const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

interface PendingUserMove {
  fenBeforeMove: string;
  playedUci: string;
  bestUci: string;
  evalBeforeCp: number;
}

export default function Arena() {
  const [fen, setFen] = useState<string>(START_FEN);
  const [selectedSq, setSelectedSq] = useState<string | null>(null);
  const [depth, setDepth] = useState<number>(10);
  const [engineThinking, setEngineThinking] = useState<boolean>(false);
  const [evalCp, setEvalCp] = useState<number>(20);
  const [statusMsg, setStatusMsg] = useState<string>('Your move (White). Stockfish is monitoring for Mistake DNA.');
  const [recentBlunder, setRecentBlunder] = useState<BlunderEntry | null>(null);
  const [blundersLoggedCount, setBlundersLoggedCount] = useState<number>(0);
  const [moveHistory, setMoveHistory] = useState<ArenaMoveRecord[]>([]);
  const [reviewIndex, setReviewIndex] = useState<number | null>(null);
  const [pgnCopied, setPgnCopied] = useState<boolean>(false);

  const workerRef = useRef<Worker | null>(null);
  const modeRef = useRef<'reply' | 'eval_user_turn' | null>(null);
  const latestScoreWhiteCpRef = useRef<number>(20);
  const lastUserTurnEvalCpRef = useRef<number>(20);
  const lastUserTurnBestUciRef = useRef<string>('e2e4');
  const pendingMoveRef = useRef<PendingUserMove | null>(null);
  const currentFenRef = useRef<string>(START_FEN);

  const displayFen = getReviewFen(moveHistory, reviewIndex, fen, START_FEN);

  const game = useMemo(() => {
    try {
      return new Chess(displayFen);
    } catch {
      return new Chess();
    }
  }, [displayFen]);

  useEffect(() => {
    currentFenRef.current = fen;
  }, [fen]);

  useEffect(() => {
    let worker: Worker | null = null;
    try {
      worker = new Worker('/engine/stockfish.js');
      workerRef.current = worker;
      worker.postMessage('uci');
      worker.postMessage('isready');

      worker.onmessage = (event: MessageEvent<string>) => {
        const line = typeof event.data === 'string' ? event.data : '';

        if (line.includes('score cp ')) {
          const match = line.match(/score cp (-?\d+)/);
          if (match) {
            const rawCp = parseInt(match[1], 10);
            const isBlackToMove = modeRef.current === 'reply';
            const whiteCp = isBlackToMove ? -rawCp : rawCp;
            latestScoreWhiteCpRef.current = whiteCp;
            setEvalCp(whiteCp);
          }
        } else if (line.includes('score mate ')) {
          const match = line.match(/score mate (-?\d+)/);
          if (match) {
            const mateVal = parseInt(match[1], 10);
            const rawCp = mateVal > 0 ? 10000 : -10000;
            const isBlackToMove = modeRef.current === 'reply';
            const whiteCp = isBlackToMove ? -rawCp : rawCp;
            latestScoreWhiteCpRef.current = whiteCp;
            setEvalCp(whiteCp);
          }
        }

        if (line.startsWith('bestmove ')) {
          const bestUci = line.split(' ')[1];

          if (modeRef.current === 'reply') {
            if (pendingMoveRef.current) {
              const logged = detectAndLogBlunder({
                fenBeforeMove: pendingMoveRef.current.fenBeforeMove,
                playedUci: pendingMoveRef.current.playedUci,
                bestUci: pendingMoveRef.current.bestUci,
                evalBeforeCp: pendingMoveRef.current.evalBeforeCp,
                evalAfterCp: latestScoreWhiteCpRef.current,
                playerColor: 'w',
                source: 'arena',
              });

              if (logged) {
                setRecentBlunder(logged);
                setBlundersLoggedCount((c) => c + 1);
              }
              pendingMoveRef.current = null;
            }

            if (bestUci && bestUci !== '(none)') {
              const nextGame = new Chess(currentFenRef.current);
              const from = bestUci.slice(0, 2);
              const to = bestUci.slice(2, 4);
              const promotion = bestUci[4] || 'q';
              const move = nextGame.move({ from, to, promotion });

              if (move) {
                playMoveSound(move.san);
                const updatedFen = nextGame.fen();
                currentFenRef.current = updatedFen;
                setFen(updatedFen);
                setMoveHistory((prev) => [
                  ...prev,
                  {
                    ply: prev.length + 1,
                    san: move.san,
                    fen: updatedFen,
                    evalCp: latestScoreWhiteCpRef.current,
                  },
                ]);

                if (nextGame.isCheckmate()) {
                  setStatusMsg('Checkmate! Stockfish wins.');
                  setEngineThinking(false);
                  modeRef.current = null;
                  return;
                }
                if (nextGame.isDraw()) {
                  setStatusMsg('Game drawn.');
                  setEngineThinking(false);
                  modeRef.current = null;
                  return;
                }

                setStatusMsg(`Stockfish played ${move.san}. Your move.`);
                setEngineThinking(false);

                modeRef.current = 'eval_user_turn';
                worker?.postMessage(`position fen ${updatedFen}`);
                worker?.postMessage('go depth 8');
                return;
              }
            }

            setEngineThinking(false);
            modeRef.current = null;
          } else if (modeRef.current === 'eval_user_turn') {
            if (bestUci && bestUci !== '(none)') {
              lastUserTurnBestUciRef.current = bestUci;
              lastUserTurnEvalCpRef.current = latestScoreWhiteCpRef.current;
            }
            modeRef.current = null;
          }
        }
      };
    } catch {
      setStatusMsg('Stockfish Web Worker unavailable—using fallback mode.');
    }

    return () => {
      worker?.terminate();
      workerRef.current = null;
    };
  }, []);

  const resetGame = () => {
    workerRef.current?.postMessage('stop');
    modeRef.current = null;
    pendingMoveRef.current = null;
    latestScoreWhiteCpRef.current = 20;
    lastUserTurnEvalCpRef.current = 20;
    lastUserTurnBestUciRef.current = 'e2e4';
    currentFenRef.current = START_FEN;
    setFen(START_FEN);
    setSelectedSq(null);
    setEngineThinking(false);
    setEvalCp(20);
    setRecentBlunder(null);
    setMoveHistory([]);
    setReviewIndex(null);
    setStatusMsg('New game started. Your move (White).');
  };

  const handleSquareClick = (sq: string) => {
    if (reviewIndex !== null || engineThinking || game.isGameOver() || game.turn() !== 'w') return;

    if (!selectedSq) {
      const piece = game.get(sq as never);
      if (piece && piece.color === 'w') {
        setSelectedSq(sq);
      }
      return;
    }

    if (selectedSq === sq) {
      setSelectedSq(null);
      return;
    }

    const fenBeforeMove = fen;
    const nextGame = new Chess(fen);
    const move = nextGame.move({ from: selectedSq, to: sq, promotion: 'q' });

    if (!move) {
      const piece = game.get(sq as never);
      if (piece && piece.color === 'w') {
        setSelectedSq(sq);
      } else {
        setSelectedSq(null);
      }
      return;
    }

    playMoveSound(move.san);
    const playedUci = `${selectedSq}${sq}${move.promotion ?? ''}`;
    const updatedFen = nextGame.fen();
    setSelectedSq(null);
    setFen(updatedFen);
    currentFenRef.current = updatedFen;
    setMoveHistory((prev) => [
      ...prev,
      {
        ply: prev.length + 1,
        san: move.san,
        fen: updatedFen,
        evalCp: latestScoreWhiteCpRef.current,
      },
    ]);

    if (nextGame.isCheckmate()) {
      setStatusMsg(`Checkmate! You beat Stockfish with ${move.san}.`);
      return;
    }
    if (nextGame.isDraw()) {
      setStatusMsg('Draw!');
      return;
    }

    pendingMoveRef.current = {
      fenBeforeMove,
      playedUci,
      bestUci: lastUserTurnBestUciRef.current,
      evalBeforeCp: lastUserTurnEvalCpRef.current,
    };

    if (workerRef.current) {
      setEngineThinking(true);
      setStatusMsg(`Played ${move.san}. Stockfish is thinking...`);
      modeRef.current = 'reply';
      workerRef.current.postMessage('stop');
      workerRef.current.postMessage(`position fen ${updatedFen}`);
      workerRef.current.postMessage(`go depth ${depth}`);
    }
  };

  const handleCopyPgn = async () => {
    const pgn = formatPgnFromHistory(moveHistory);
    await navigator.clipboard.writeText(pgn);
    setPgnCopied(true);
    setTimeout(() => setPgnCopied(false), 1800);
  };

  const handleDownloadPgn = () => {
    const pgn = formatPgnFromHistory(moveHistory);
    const blob = new Blob([pgn], { type: 'application/x-chess-pgn' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chess-legends-arena-${Date.now()}.pgn`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const stepPrev = () => {
    if (moveHistory.length === 0) return;
    if (reviewIndex === null) {
      setReviewIndex(Math.max(-1, moveHistory.length - 2));
    } else {
      setReviewIndex(Math.max(-1, reviewIndex - 1));
    }
  };

  const stepNext = () => {
    if (reviewIndex === null) return;
    if (reviewIndex + 1 >= moveHistory.length - 1) {
      setReviewIndex(null);
    } else {
      setReviewIndex(reviewIndex + 1);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const action = resolveGlobalShortcut(e);
      if (action === "prev_move" && moveHistory.length > 0) {
        e.preventDefault();
        stepPrev();
      } else if (action === "next_move" && reviewIndex !== null) {
        e.preventDefault();
        stepNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [moveHistory.length, reviewIndex]);

  const activeEval =
    reviewIndex !== null && reviewIndex >= 0 && moveHistory[reviewIndex]
      ? moveHistory[reviewIndex].evalCp
      : evalCp;

  return (
    <div className="content">
      <div className="coach-banner">
        <div className="coach-avatar">🤖</div>
        <div className="coach-bubble">
          Spar against <b>Stockfish WASM</b>. Blunders log to <b>Mistake DNA</b>, and you can step through moves or export your <b>PGN</b> anytime.
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          alignItems: 'start',
        }}
      >
        {/* Interactive Chessboard */}
        <div className="stage-block" style={{ padding: '14px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(8, 1fr)',
              aspectRatio: '1 / 1',
              borderRadius: '8px',
              overflow: 'hidden',
              border: '2px solid #3d3a36',
            }}
          >
            {RANKS.map((rank, rIdx) =>
              FILES.map((file, fIdx) => {
                const sq = `${file}${rank}`;
                const isLight = (rIdx + fIdx) % 2 === 0;
                const piece = game.get(sq as never);
                const isSelected = reviewIndex === null && selectedSq === sq;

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
                      cursor: reviewIndex === null ? 'pointer' : 'default',
                      userSelect: 'none',
                    }}
                  >
                    {piece ? PIECE_UNICODE[`${piece.color}${piece.type}`] : ''}
                  </button>
                );
              })
            )}
          </div>

          {/* Review Playback Bar */}
          <div style={{ display: 'flex', gap: '8px', marginTop: '12px', justifyContent: 'center' }}>
            <button
              className="icon-btn"
              title="Start Position"
              onClick={() => setReviewIndex(-1)}
              disabled={moveHistory.length === 0}
            >
              <SkipBack size={16} />
            </button>
            <button
              className="icon-btn"
              title="Previous Move"
              onClick={stepPrev}
              disabled={moveHistory.length === 0}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              className="icon-btn"
              title="Next Move"
              onClick={stepNext}
              disabled={reviewIndex === null}
            >
              <ChevronRight size={16} />
            </button>
            <button
              className="icon-btn"
              title="Jump to Live"
              onClick={() => setReviewIndex(null)}
              disabled={reviewIndex === null}
            >
              <SkipForward size={16} />
            </button>
          </div>
        </div>

        {/* Engine, Mistake DNA & Move Review Panel */}
        <div className="stage-block">
          <div className="eyebrow">
            <Cpu size={14} /> STOCKFISH SPARRING & REVIEW
          </div>
          <h2 style={{ margin: '0 0 10px' }}>
            Eval: {formatEvalCp(activeEval)}{' '}
            {reviewIndex !== null && (
              <span style={{ fontSize: '12px', color: '#f5b041', marginLeft: '6px' }}>
                (Reviewing Ply {Math.max(0, reviewIndex + 1)})
              </span>
            )}
          </h2>

          <div style={{ marginBottom: '14px' }}>
            <label style={{ display: 'block', fontSize: '12px', color: '#8b8987', marginBottom: '6px' }}>
              Engine Strength
            </label>
            <select
              value={depth}
              onChange={(e) => setDepth(Number(e.target.value))}
              style={{ width: '100%' }}
            >
              {LEVELS.map((lvl) => (
                <option key={lvl.depth} value={lvl.depth}>
                  {lvl.label}
                </option>
              ))}
            </select>
          </div>

          <div className="feedback-bar" style={{ marginTop: 0, marginBottom: '14px' }}>
            {reviewIndex !== null
              ? 'Viewing past position. Click Jump to Live (⏭) to resume playing.'
              : statusMsg}
          </div>

          {recentBlunder ? (
            <div
              className="challenge-box"
              style={{ borderColor: '#fa8c16', background: 'rgba(250, 140, 22, 0.1)' }}
            >
              <b style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#fa8c16' }}>
                <AlertTriangle size={15} /> Logged to Mistake DNA Vault
              </b>
              <p>
                {recentBlunder.severity.toUpperCase()} (-{recentBlunder.cpLoss} cp): you played{' '}
                <b>{recentBlunder.playedUci}</b> (best was <b>{recentBlunder.bestUci}</b>).
              </p>
            </div>
          ) : (
            <div className="challenge-box">
              <b style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#81b64c' }}>
                <CheckCircle2 size={15} /> Mistake DNA Monitor Active
              </b>
              <p>Blunders captured this session: <b>{blundersLoggedCount}</b></p>
            </div>
          )}

          {/* Clickable Move-by-Move History */}
          <div
            style={{
              marginTop: '14px',
              maxHeight: '150px',
              overflowY: 'auto',
              background: '#262421',
              borderRadius: '10px',
              padding: '10px',
              border: '1px solid #3d3a36',
            }}
          >
            {moveHistory.length === 0 ? (
              <small className="muted">Play your first move to begin recording PGN history.</small>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {moveHistory.map((m, idx) => {
                  const isActive =
                    reviewIndex === idx || (reviewIndex === null && idx === moveHistory.length - 1);
                  const moveLabel =
                    idx % 2 === 0 ? `${Math.floor(idx / 2) + 1}. ${m.san}` : m.san;
                  return (
                    <button
                      key={m.ply}
                      onClick={() =>
                        setReviewIndex(idx === moveHistory.length - 1 ? null : idx)
                      }
                      style={{
                        padding: '4px 8px',
                        borderRadius: '6px',
                        border: '1px solid #3d3a36',
                        background: isActive ? '#81b64c' : '#302e2b',
                        color: isActive ? '#1b1a18' : '#e5e5e5',
                        fontSize: '12px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {moveLabel}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '8px', marginTop: '14px', flexWrap: 'wrap' }}>
            <button className="primary" style={{ flex: 1 }} onClick={resetGame}>
              <RotateCcw size={15} /> New Game
            </button>
            <button
              className="icon-btn"
              style={{ width: 'auto', padding: '0 12px', gap: '6px', display: 'inline-flex' }}
              onClick={handleCopyPgn}
              disabled={moveHistory.length === 0}
            >
              {pgnCopied ? <Check size={15} /> : <Copy size={15} />}
              {pgnCopied ? 'Copied' : 'Copy PGN'}
            </button>
            <button
              className="icon-btn"
              style={{ width: 'auto', padding: '0 12px', gap: '6px', display: 'inline-flex' }}
              onClick={handleDownloadPgn}
              disabled={moveHistory.length === 0}
            >
              <Download size={15} /> PGN
            </button>
          </div>

          <p className="muted" style={{ marginTop: '12px', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Sparkles size={13} color="#81b64c" /> Click any move pill above to inspect that position on the board.
          </p>
        </div>
      </div>
    </div>
  );
}
