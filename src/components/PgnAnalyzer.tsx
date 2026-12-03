import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  FileText,
  Upload,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  SkipBack,
  SkipForward,
  Cpu,
  BookmarkPlus,
  CheckCircle2,
} from 'lucide-react';
import {
  parsePgnGame,
  SAMPLE_LICHESS_PGN,
  type ParsedPgnGame,
} from '../services/pgnAnalyzerUtils';
import { formatEvalCp } from '../services/pgnReviewUtils';
import { saveBlunderToVault } from '../services/backend/mistakeDnaService';
import { resolveGlobalShortcut } from '../services/keyboardShortcuts';

const PIECE_UNICODE: Record<string, string> = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚',
};

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

export default function PgnAnalyzer() {
  const [pgnInput, setPgnInput] = useState<string>(SAMPLE_LICHESS_PGN);
  const [parsed, setParsed] = useState<ParsedPgnGame | null>(() =>
    parsePgnGame(SAMPLE_LICHESS_PGN)
  );
  const [error, setError] = useState<string>('');
  const [plyIndex, setPlyIndex] = useState<number>(-1);
  const [evalCp, setEvalCp] = useState<number>(20);
  const [bestMoveUci, setBestMoveUci] = useState<string>('');
  const [savedToast, setSavedToast] = useState<boolean>(false);

  const workerRef = useRef<Worker | null>(null);

  const currentFen = useMemo(() => {
    if (!parsed) return 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    if (plyIndex < 0) return parsed.startFen;
    return parsed.moves[Math.min(plyIndex, parsed.moves.length - 1)].fenAfter;
  }, [parsed, plyIndex]);

  const game = useMemo(() => {
    try {
      return new Chess(currentFen);
    } catch {
      return new Chess();
    }
  }, [currentFen]);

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
          const m = line.match(/score cp (-?\d+)/);
          if (m) {
            const raw = parseInt(m[1], 10);
            const turn = currentFen.split(' ')[1];
            setEvalCp(turn === 'b' ? -raw : raw);
          }
        } else if (line.includes('score mate ')) {
          const m = line.match(/score mate (-?\d+)/);
          if (m) {
            const mate = parseInt(m[1], 10);
            const raw = mate > 0 ? 10000 : -10000;
            const turn = currentFen.split(' ')[1];
            setEvalCp(turn === 'b' ? -raw : raw);
          }
        } else if (line.startsWith('bestmove ')) {
          const uci = line.split(' ')[1];
          if (uci && uci !== '(none)') {
            setBestMoveUci(uci);
          }
        }
      };
    } catch {
      // Fallback gracefully if Stockfish worker is unavailable
    }

    return () => {
      worker?.terminate();
      workerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!workerRef.current) return;
    setBestMoveUci('');
    workerRef.current.postMessage('stop');
    workerRef.current.postMessage(`position fen ${currentFen}`);
    workerRef.current.postMessage('go depth 12');
  }, [currentFen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!parsed) return;
      const action = resolveGlobalShortcut(e);
      if (action === "prev_move") {
        e.preventDefault();
        setPlyIndex((p) => Math.max(-1, p - 1));
      } else if (action === "next_move") {
        e.preventDefault();
        setPlyIndex((p) => Math.min(parsed.moves.length - 1, p + 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [parsed]);

  const handleLoadPgn = () => {
    try {
      const next = parsePgnGame(pgnInput);
      setParsed(next);
      setPlyIndex(-1);
      setError('');
      setSavedToast(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse PGN.');
    }
  };

  const handleSaveToMistakeDna = () => {
    if (!parsed || plyIndex < 0) return;
    const move = parsed.moves[plyIndex];
    saveBlunderToVault({
      fen: move.fenBefore,
      playedUci: move.uci,
      bestUci: bestMoveUci || move.uci,
      cpLoss: 150,
      source: 'online',
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="content">
      <div className="coach-banner">
        <div className="coach-avatar">📋</div>
        <div className="coach-bubble">
          Paste any PGN from <b>Chess.com</b> or <b>Lichess</b>. Step through every move with live <b>Stockfish WASM</b> evaluation and save critical mistakes to your <b>Mistake DNA Vault</b>.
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
        {/* Board + Playback Controls */}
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
                return (
                  <div
                    key={sq}
                    style={{
                      background: isLight ? 'var(--board-light, #ebecd0)' : 'var(--board-dark, #739552)',
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: 'clamp(20px, 3.6vw, 34px)',
                      color: piece?.color === 'w' ? '#ffffff' : '#1b1a18',
                      textShadow:
                        piece?.color === 'w'
                          ? '0 1px 2px rgba(0,0,0,0.75)'
                          : 'none',
                      userSelect: 'none',
                    }}
                  >
                    {piece ? PIECE_UNICODE[`${piece.color}${piece.type}`] : ''}
                  </div>
                );
              })
            )}
          </div>

          <div style={{ display: 'flex', gap: '8px', marginTop: '12px', justifyContent: 'center' }}>
            <button
              className="icon-btn"
              title="Start"
              onClick={() => setPlyIndex(-1)}
              disabled={!parsed || plyIndex < 0}
            >
              <SkipBack size={16} />
            </button>
            <button
              className="icon-btn"
              title="Previous Move"
              onClick={() => setPlyIndex((p) => Math.max(-1, p - 1))}
              disabled={!parsed || plyIndex < 0}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              className="icon-btn"
              title="Next Move"
              onClick={() =>
                parsed && setPlyIndex((p) => Math.min(parsed.moves.length - 1, p + 1))
              }
              disabled={!parsed || plyIndex >= parsed.moves.length - 1}
            >
              <ChevronRight size={16} />
            </button>
            <button
              className="icon-btn"
              title="End"
              onClick={() => parsed && setPlyIndex(parsed.moves.length - 1)}
              disabled={!parsed || plyIndex >= parsed.moves.length - 1}
            >
              <SkipForward size={16} />
            </button>
          </div>
        </div>

        {/* PGN Importer + Move List + Engine */}
        <div className="stage-block">
          <div className="eyebrow">
            <FileText size={14} /> PGN IMPORT & ANALYZER
          </div>

          {parsed && (
            <div style={{ marginBottom: '12px' }}>
              <h2 style={{ margin: '0 0 4px' }}>
                {parsed.headers.white} vs {parsed.headers.black}
              </h2>
              <small className="muted">
                {parsed.headers.event} · {parsed.headers.date} · Result: <b>{parsed.headers.result}</b>
              </small>
            </div>
          )}

          <div
            className="challenge-box"
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}
          >
            <div>
              <b style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Cpu size={15} color="#81b64c" /> Eval: {formatEvalCp(evalCp)}
              </b>
              <p style={{ marginTop: '4px' }}>
                Best move: <b>{bestMoveUci || 'Calculating...'}</b>
              </p>
            </div>
            <button
              className="icon-btn"
              style={{ width: 'auto', padding: '0 12px', gap: '6px', display: 'inline-flex' }}
              disabled={!parsed || plyIndex < 0}
              onClick={handleSaveToMistakeDna}
            >
              {savedToast ? <CheckCircle2 size={15} color="#81b64c" /> : <BookmarkPlus size={15} />}
              {savedToast ? 'Saved!' : 'Save to DNA'}
            </button>
          </div>

          {parsed && (
            <div
              style={{
                maxHeight: '140px',
                overflowY: 'auto',
                background: '#262421',
                borderRadius: '10px',
                padding: '10px',
                border: '1px solid #3d3a36',
                marginBottom: '14px',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {parsed.moves.map((m, idx) => {
                  const isActive = plyIndex === idx;
                  const label = idx % 2 === 0 ? `${Math.floor(idx / 2) + 1}. ${m.san}` : m.san;
                  return (
                    <button
                      key={m.ply}
                      onClick={() => setPlyIndex(idx)}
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
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <textarea
            rows={5}
            value={pgnInput}
            onChange={(e) => setPgnInput(e.target.value)}
            placeholder="Paste PGN from Chess.com or Lichess..."
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '10px',
              border: '1px solid #3d3a36',
              background: '#262421',
              color: '#fff',
              fontSize: '12px',
              fontFamily: 'monospace',
              resize: 'vertical',
            }}
          />

          {error && (
            <div className="feedback-bar" style={{ borderColor: '#e5534b', color: '#ff8a80' }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
            <button className="primary full" onClick={handleLoadPgn}>
              <Upload size={15} /> Analyze PGN
            </button>
            <button
              className="icon-btn"
              style={{ width: 'auto', padding: '0 14px', gap: '6px', display: 'inline-flex' }}
              onClick={() => {
                setPgnInput(SAMPLE_LICHESS_PGN);
                setParsed(parsePgnGame(SAMPLE_LICHESS_PGN));
                setPlyIndex(-1);
                setError('');
              }}
            >
              <Sparkles size={15} /> Sample
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
