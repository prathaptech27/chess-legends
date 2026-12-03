import ChessPieceSvg from '../../components/ChessPieceSvg';
import { useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { RefreshCw, CheckCircle2, AlertTriangle, PlusCircle, RotateCcw } from 'lucide-react';
import {
  getDueBlunders,
  loadLocalBlunderVault,
  recordBlunderDrillResult,
  saveBlunderToVault,
} from '../../services/backend/mistakeDnaService';
import type { BlunderEntry } from '../../types/backend';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

export default function MistakeDnaVault() {
  const [vault, setVault] = useState<BlunderEntry[]>(() => loadLocalBlunderVault());
  const [selectedSq, setSelectedSq] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  const [solvedCurrent, setSolvedCurrent] = useState<boolean>(false);

  const dueList = useMemo(() => getDueBlunders(), [vault]);
  const active: BlunderEntry | null = dueList[0] ?? null;

  const boardState = useMemo(() => {
    if (!active) return null;
    try {
      return new Chess(active.fen);
    } catch {
      return null;
    }
  }, [active]);

  const seedSampleBlunders = () => {
    saveBlunderToVault({
      fen: '3r2k1/3q1ppp/8/1N6/8/8/5PPP/3QR1K1 w - - 0 1',
      playedUci: 'e1e8',
      bestUci: 'd1d7',
      cpLoss: 420,
      source: 'arena',
    });
    saveBlunderToVault({
      fen: '4r1k1/5ppp/4q3/8/8/2Q5/5PPP/4R1K1 w - - 0 1',
      playedUci: 'e1e8',
      bestUci: 'e1e6',
      cpLoss: 380,
      source: 'tournament',
    });
    setVault(loadLocalBlunderVault());
    setFeedback('Loaded 2 sample game blunders into your Mistake DNA Vault.');
  };

  const handleSquareClick = (sq: string) => {
    if (!active || !boardState || solvedCurrent) return;

    if (!selectedSq) {
      const piece = boardState.get(sq as never);
      if (piece && piece.color === boardState.turn()) {
        setSelectedSq(sq);
        setFeedback('');
      }
      return;
    }

    if (selectedSq === sq) {
      setSelectedSq(null);
      return;
    }

    const attemptUci = `${selectedSq}${sq}`;
    const testGame = new Chess(active.fen);
    const legal = testGame.move({ from: selectedSq, to: sq, promotion: 'q' });

    if (!legal) {
      setSelectedSq(null);
      setFeedback('Illegal move. Select one of your pieces and play a legal move.');
      return;
    }

    if (attemptUci === active.bestUci.slice(0, 4)) {
      setSolvedCurrent(true);
      setSelectedSq(null);
      setFeedback(
        `Correct! ${legal.san} fixes your ${active.cpLoss} cp ${active.severity}. Spaced-repetition interval increased.`
      );
      const updated = recordBlunderDrillResult(active.id, true);
      setTimeout(() => {
        setVault(updated);
        setSolvedCurrent(false);
        setFeedback('');
      }, 1100);
    } else {
      setSelectedSq(null);
      setFeedback(
        `Not quite (${legal.san}). You originally played ${active.playedUci}. Try finding the engine’s best move—interval reset to 1 day.`
      );
      const updated = recordBlunderDrillResult(active.id, false);
      setVault(updated);
    }
  };

  const masteredCount = vault.filter((v) => v.mastered).length;

  return (
    <div className="content">
      <div className="coach-banner">
        <div className="coach-avatar">🧬</div>
        <div className="coach-bubble">
          Your <b>Mistake DNA Vault</b> turns real blunders from your games into spaced-repetition drills. Solve each position cleanly 4 times to master it.
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon orange"><AlertTriangle size={17} /></div>
          <small>DUE FOR REVIEW</small>
          <strong>{dueList.length}</strong>
          <p>Ready to drill now</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon blue"><RefreshCw size={17} /></div>
          <small>TOTAL LOGGED</small>
          <strong>{vault.length}</strong>
          <p>Blunders & mistakes</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><CheckCircle2 size={17} /></div>
          <small>MASTERED</small>
          <strong>{masteredCount}</strong>
          <p>4x clean streak</p>
        </div>
        <div className="stat-card">
          <small>QUICK ACTION</small>
          <button
            className="primary full"
            style={{ marginTop: '8px', padding: '9px 12px', fontSize: '12px' }}
            onClick={seedSampleBlunders}
          >
            <PlusCircle size={15} /> Load Sample Blunders
          </button>
        </div>
      </div>

      {!active || !boardState ? (
        <div className="continue-card">
          <div className="continue-icon">✓</div>
          <div className="continue-info">
            <small>VAULT CLEAR</small>
            <h3>No blunders due for review right now</h3>
            <p>
              Play games in the Arena or Swiss Hall to capture new Mistake DNA—or load sample blunders above to test the spaced-repetition engine immediately.
            </p>
            <button className="primary" onClick={seedSampleBlunders}>
              <PlusCircle size={16} /> Load Sample Blunders
            </button>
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
          {/* Interactive Board */}
          <div
            style={{
              background: '#302e2b',
              border: '1px solid #3d3a36',
              borderRadius: '16px',
              padding: '14px',
            }}
          >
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
              {RANKS.map((rank, rIdx) =>
                FILES.map((file, fIdx) => {
                  const sq = `${file}${rank}`;
                  const isLight = (rIdx + fIdx) % 2 === 0;
                  const piece = boardState.get(sq as never);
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
                        userSelect: 'none',
                      }}
                    >
                      {piece ? <ChessPieceSvg color={piece.color} type={piece.type} /> : null}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Drill Info Panel */}
          <div
            style={{
              background: '#302e2b',
              border: '1px solid #3d3a36',
              borderRadius: '16px',
              padding: '20px',
            }}
          >
            <div className="modal-kicker">
              {active.source.toUpperCase()} · {active.severity.toUpperCase()} (-{active.cpLoss} CP)
            </div>
            <h2 style={{ margin: '0 0 8px' }}>
              {boardState.turn() === 'w' ? 'White to move' : 'Black to move'}
            </h2>
            <p className="muted">
              In your game you played <b>{active.playedUci}</b>. Find the winning move to repair this pattern.
            </p>

            <div className="challenge-box">
              <b>Spaced-Repetition Status</b>
              <p>
                Clean Streak: <b>{active.repetitions} / 4</b> · Next Interval: <b>{active.intervalDays}d</b>
              </p>
            </div>

            {feedback && <div className="feedback-bar">{feedback}</div>}

            <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
              <button
                className="icon-btn"
                style={{ width: 'auto', padding: '0 14px', gap: '6px', display: 'inline-flex' }}
                onClick={() => {
                  setSelectedSq(null);
                  setFeedback(`Hint: Look for a move starting from square ${active.bestUci.slice(0, 2)}.`);
                }}
              >
                <RotateCcw size={14} /> Hint
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
