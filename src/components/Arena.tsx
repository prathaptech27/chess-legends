import { useEffect, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import { RotateCcw, Cpu, Activity, Eye, EyeOff } from 'lucide-react';
import ChessBoard from './ChessBoard';
import { StockfishService, type AnalysisUpdate } from '../services/stockfish/stockfishService';

type BotLevel = 'Club (1200)' | 'Tournament (1600)' | 'Master (2000)' | 'Full Strength';

const BOT_CONFIG: Record<BotLevel, { skillLevel: number; movetime: number }> = {
  'Club (1200)': { skillLevel: 3, movetime: 300 },
  'Tournament (1600)': { skillLevel: 8, movetime: 450 },
  'Master (2000)': { skillLevel: 14, movetime: 650 },
  'Full Strength': { skillLevel: 20, movetime: 900 },
};

export default function Arena() {
  const engineRef = useRef<StockfishService | null>(null);
  const [fen, setFen] = useState('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  const [level, setLevel] = useState<BotLevel>('Club (1200)');
  const [history, setHistory] = useState<string[]>([]);
  const [status, setStatus] = useState('Your turn (White)');
  const [aiThinking, setAiThinking] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(true);
  const [analysis, setAnalysis] = useState<AnalysisUpdate | null>(null);

  useEffect(() => {
    const engine = new StockfishService();
    engineRef.current = engine;
    return () => {
      engine.terminate();
      engineRef.current = null;
    };
  }, []);

  // Run live Multi-PV analysis whenever it's White's turn and analysis is enabled
  useEffect(() => {
    if (!showAnalysis || aiThinking || !engineRef.current) return;
    const game = new Chess(fen);
    if (game.isGameOver()) return;

    engineRef.current.analyzePosition(fen, { depth: 12, multiPv: 3 }, (update) => {
      setAnalysis(update);
    });
  }, [fen, showAnalysis, aiThinking]);

  const resetGame = () => {
    engineRef.current?.stop();
    setFen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
    setHistory([]);
    setStatus('Your turn (White)');
    setAiThinking(false);
    setAnalysis(null);
  };

  const handlePlayerMove = async (move: { san: string; fen: string }) => {
    const nextGame = new Chess(move.fen);
    setFen(move.fen);
    setHistory((prev) => [...prev, move.san]);

    if (nextGame.isCheckmate()) {
      setStatus('Checkmate! You defeated Stockfish.');
      return;
    }
    if (nextGame.isDraw()) {
      setStatus('Game drawn.');
      return;
    }

    setAiThinking(true);
    setStatus(`Stockfish (${level}) is calculating...`);

    const bestUci = await engineRef.current?.getBestMove(move.fen, BOT_CONFIG[level]);

    if (bestUci) {
      const from = bestUci.slice(0, 2);
      const to = bestUci.slice(2, 4);
      const promotion = bestUci[4] || 'q';
      const result = nextGame.move({ from, to, promotion });

      if (result) {
        setFen(nextGame.fen());
        setHistory((prev) => [...prev, result.san]);

        if (nextGame.isCheckmate()) {
          setStatus('Checkmate! Stockfish wins.');
        } else if (nextGame.isDraw()) {
          setStatus('Game drawn.');
        } else {
          setStatus('Your turn (White)');
        }
      }
    }
    setAiThinking(false);
  };

  return (
    <div className="content">
      <div className="page-head">
        <div className="eyebrow">
          <Cpu size={14} /> STOCKFISH ENGINE LABORATORY
        </div>
        <h1>
          Play vs <em>Stockfish.</em>
        </h1>
        <p className="muted">
          Difficulty-scaled WebAssembly engine running locally in a Web Worker with live Multi-PV
          candidate evaluation.
        </p>
      </div>

      <div className="filter-row" style={{ alignItems: 'center', flexWrap: 'wrap' }}>
        <div className="search-box" style={{ flex: 'none', padding: '8px 12px' }}>
          <Cpu size={16} />
          <span style={{ fontSize: '11px', color: '#dce5df' }}>{status}</span>
        </div>

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value as BotLevel)}
          style={{ height: '36px' }}
        >
          {Object.keys(BOT_CONFIG).map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>

        <button
          className="icon-btn"
          style={{ width: 'auto', padding: '0 12px', gap: '6px', display: 'inline-flex', fontSize: '11px' }}
          onClick={() => setShowAnalysis((v) => !v)}
        >
          {showAnalysis ? <EyeOff size={14} /> : <Eye size={14} />}
          {showAnalysis ? 'Hide Analysis' : 'Show Analysis'}
        </button>

        <button className="primary" onClick={resetGame}>
          <RotateCcw size={14} /> New Game
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) 280px', gap: '20px', alignItems: 'start' }}>
        <div className="stage-block">
          {/* Live Evaluation Bar */}
          {showAnalysis && (
            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', marginBottom: '4px', color: '#9aa79f' }}>
                <span>Evaluation (White perspective)</span>
                <b style={{ color: '#e6c879' }}>
                  {analysis ? `${analysis.bestEvalLabel} (d${analysis.depth})` : 'Analyzing...'}
                </b>
              </div>
              <div style={{ height: '8px', borderRadius: '6px', background: '#1c2420', overflow: 'hidden', border: '1px solid #2b3931' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${analysis?.evalPercent ?? 50}%`,
                    background: '#dce5df',
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
            </div>
          )}

          <ChessBoard fen={fen} onMove={handlePlayerMove} interactive={!aiThinking} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Multi-PV Candidate Moves */}
          {showAnalysis && (
            <div className="stage-block">
              <b style={{ fontSize: '12px', color: '#d5b66d', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <Activity size={14} /> Top Candidate Lines (Multi-PV)
              </b>
              {!analysis ? (
                <p className="muted">Waiting for Stockfish evaluation...</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {analysis.lines.map((line) => (
                    <div
                      key={line.multipv}
                      style={{
                        background: '#151f1a',
                        border: '1px solid #26342d',
                        borderRadius: '8px',
                        padding: '8px 10px',
                        fontSize: '11px',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span style={{ color: '#85938c' }}>Line #{line.multipv}</span>
                        <b style={{ color: '#e6c879' }}>{line.scoreLabel}</b>
                      </div>
                      <div style={{ fontFamily: 'monospace', color: '#dce5df', fontSize: '10px' }}>
                        {line.pv.join(' ')}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Move History */}
          <div className="stage-block">
            <b style={{ fontSize: '12px', color: '#d5b66d', display: 'block', marginBottom: '10px' }}>
              Move History
            </b>
            {history.length === 0 ? (
              <p className="muted">Make your first move as White.</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '11px' }}>
                {history.map((san, idx) => (
                  <div key={idx} style={{ color: idx % 2 === 0 ? '#e9eeeb' : '#85938c' }}>
                    {idx % 2 === 0 ? `${Math.floor(idx / 2) + 1}. ` : ''}
                    {san}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
