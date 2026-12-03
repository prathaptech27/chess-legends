import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import {
  Repeat,
  BookOpen,
  Eye,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Timer,
} from 'lucide-react';
import { PUZZLE_RUSH_BANK } from '../services/puzzleRushEngine';
import {
  OPENING_REPERTOIRE_LINES,
  computeWoodpeckerStats,
  getFenAtOpeningStep,
  getRandomSquare,
  isLightSquare,
  type WoodpeckerCycleRecord,
} from '../services/masteryLabEngine';
import { playChessSound } from '../services/soundEffects';

type LabTab = 'woodpecker' | 'repertoire' | 'visualization';

const PIECE_UNICODE: Record<string, string> = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚',
};

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

const WP_STORAGE_KEY = 'chess_legends_woodpecker_cycles';

export default function MasteryLab() {
  const [tab, setTab] = useState<LabTab>('woodpecker');

  // --- Woodpecker State ---
  const [wpIndex, setWpIndex] = useState(0);
  const [wpCorrect, setWpCorrect] = useState(0);
  const [wpSelectedSq, setWpSelectedSq] = useState<string | null>(null);
  const [wpStartMs, setWpStartMs] = useState<number>(() => Date.now());
  const [wpFeedback, setWpFeedback] = useState('');
  const [wpHistory, setWpHistory] = useState<WoodpeckerCycleRecord[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(WP_STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });

  const wpPuzzle = PUZZLE_RUSH_BANK[wpIndex];
  const wpGame = useMemo(() => new Chess(wpPuzzle.fen), [wpPuzzle.fen]);

  // --- Opening Repertoire State ---
  const [lineIdx, setLineIdx] = useState(0);
  const [plyStep, setPlyStep] = useState(0);
  const [repSelectedSq, setRepSelectedSq] = useState<string | null>(null);
  const [repFeedback, setRepFeedback] = useState('Play the repertoire move for your side.');

  const activeLine = OPENING_REPERTOIRE_LINES[lineIdx];
  const repFen = useMemo(
    () => getFenAtOpeningStep(activeLine, plyStep),
    [activeLine, plyStep]
  );
  const repGame = useMemo(() => new Chess(repFen), [repFen]);

  // Auto-play opponent's move in Opening Repertoire
  useEffect(() => {
    if (tab !== 'repertoire') return;
    if (plyStep >= activeLine.moves.length) return;
    const isUsersTurn = repGame.turn() === activeLine.side;
    if (!isUsersTurn) {
      const t = window.setTimeout(() => {
        setPlyStep((p) => p + 1);
      }, 350);
      return () => window.clearTimeout(t);
    }
  }, [tab, plyStep, activeLine, repGame]);

  // --- Visualization State ---
  const [targetSq, setTargetSq] = useState<string>(() => getRandomSquare());
  const [vizScore, setVizScore] = useState(0);
  const [vizTotal, setVizTotal] = useState(0);
  const [vizFeedback, setVizFeedback] = useState('');

  const handleWpClick = (sq: string) => {
    const turn = wpGame.turn();
    if (!wpSelectedSq) {
      const p = wpGame.get(sq as never);
      if (p && p.color === turn) setWpSelectedSq(sq);
      return;
    }
    if (wpSelectedSq === sq) {
      setWpSelectedSq(null);
      return;
    }

    const test = new Chess(wpPuzzle.fen);
    const move = test.move({ from: wpSelectedSq, to: sq, promotion: 'q' });
    if (!move) {
      const p = wpGame.get(sq as never);
      setWpSelectedSq(p && p.color === turn ? sq : null);
      return;
    }

    const uci = `${wpSelectedSq}${sq}`;
    const isCorrect = uci === wpPuzzle.expectedMove.slice(0, 4);
    playChessSound(isCorrect ? "success" : "error");
    const nextCorrect = isCorrect ? wpCorrect + 1 : wpCorrect;
    setWpSelectedSq(null);
    setWpFeedback(
      isCorrect
        ? `Correct! ${move.san} locked in.`
        : `Missed (${move.san}). Expected ${wpPuzzle.expectedMove}.`
    );

    if (wpIndex + 1 >= PUZZLE_RUSH_BANK.length) {
      const elapsedSec = Math.max(1, Math.round((Date.now() - wpStartMs) / 1000));
      const stats = computeWoodpeckerStats(
        nextCorrect,
        PUZZLE_RUSH_BANK.length,
        elapsedSec
      );
      const record: WoodpeckerCycleRecord = {
        cycle: wpHistory.length + 1,
        accuracy: stats.accuracy,
        elapsedSec,
        ppm: stats.ppm,
        completedAt: new Date().toLocaleDateString(),
      };
      const updated = [record, ...wpHistory].slice(0, 8);
      setWpHistory(updated);
      try {
        localStorage.setItem(WP_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      setWpIndex(0);
      setWpCorrect(0);
      setWpStartMs(Date.now());
      setWpFeedback(
        `Cycle #${record.cycle} complete! ${record.accuracy}% accuracy at ${record.ppm} PPM.`
      );
    } else {
      setWpCorrect(nextCorrect);
      setWpIndex((i) => i + 1);
    }
  };

  const handleRepClick = (sq: string) => {
    if (plyStep >= activeLine.moves.length || repGame.turn() !== activeLine.side) return;
    if (!repSelectedSq) {
      const p = repGame.get(sq as never);
      if (p && p.color === activeLine.side) setRepSelectedSq(sq);
      return;
    }
    if (repSelectedSq === sq) {
      setRepSelectedSq(null);
      return;
    }

    const expected = activeLine.moves[plyStep];
    const played = `${repSelectedSq}${sq}`;
    setRepSelectedSq(null);

    if (played === expected.slice(0, 4)) {
      playChessSound("move");
      const nextStep = plyStep + 1;
      setPlyStep(nextStep);
      setRepFeedback(
        nextStep >= activeLine.moves.length
          ? `Line mastered! You completed ${activeLine.name}.`
          : 'Exact repertoire move!'
      );
    } else {
      playChessSound("error");
      setRepFeedback(`Not in repertoire. Hint: move from ${expected.slice(0, 2)} to ${expected.slice(2, 4)}.`);
    }
  };

  const handleColorGuess = (guessLight: boolean) => {
    const actual = isLightSquare(targetSq);
    const right = actual === guessLight;
    playChessSound(right ? "success" : "error");
    setVizTotal((t) => t + 1);
    if (right) setVizScore((s) => s + 1);
    setVizFeedback(
      right
        ? `Correct! ${targetSq} is a ${actual ? 'Light' : 'Dark'} square.`
        : `Incorrect — ${targetSq} is a ${actual ? 'Light' : 'Dark'} square.`
    );
    setTargetSq(getRandomSquare());
  };

  return (
    <div className="content">
      <div className="coach-banner">
        <div className="coach-avatar">🧠</div>
        <div className="coach-bubble">
          <b>Mastery Lab</b> combines the <b>Woodpecker Method</b>, <b>Opening Repertoire Drills</b>, and <b>Blindfold Visualization</b> to build grandmaster-level intuition.
        </div>
      </div>

      {/* Mode Switcher */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <button
          className={tab === 'woodpecker' ? 'primary' : 'icon-btn'}
          style={{ width: 'auto', padding: '0 16px', gap: '8px', display: 'inline-flex', height: '42px' }}
          onClick={() => setTab('woodpecker')}
        >
          <Repeat size={16} /> Woodpecker Cycles
        </button>
        <button
          className={tab === 'repertoire' ? 'primary' : 'icon-btn'}
          style={{ width: 'auto', padding: '0 16px', gap: '8px', display: 'inline-flex', height: '42px' }}
          onClick={() => setTab('repertoire')}
        >
          <BookOpen size={16} /> Opening MoveTrainer
        </button>
        <button
          className={tab === 'visualization' ? 'primary' : 'icon-btn'}
          style={{ width: 'auto', padding: '0 16px', gap: '8px', display: 'inline-flex', height: '42px' }}
          onClick={() => setTab('visualization')}
        >
          <Eye size={16} /> Blindfold Visualization
        </button>
      </div>

      {/* TAB 1: WOODPECKER METHOD */}
      {tab === 'woodpecker' && (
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
                  const piece = wpGame.get(sq as never);
                  return (
                    <button
                      key={sq}
                      onClick={() => handleWpClick(sq)}
                      style={{
                        background:
                          wpSelectedSq === sq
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
                          piece?.color === 'w' ? '0 1px 2px rgba(0,0,0,0.75)' : 'none',
                        cursor: 'pointer',
                      }}
                    >
                      {piece ? PIECE_UNICODE[`${piece.color}${piece.type}`] : ''}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className="stage-block">
            <div className="eyebrow">
              <Repeat size={14} /> WOODPECKER CYCLE #{wpHistory.length + 1}
            </div>
            <h2 style={{ margin: '0 0 6px' }}>
              Puzzle {wpIndex + 1}/{PUZZLE_RUSH_BANK.length}: {wpPuzzle.title}
            </h2>
            <p className="muted" style={{ marginBottom: '12px' }}>
              {wpPuzzle.prompt}
            </p>

            {wpFeedback && <div className="feedback-bar">{wpFeedback}</div>}

            <div className="challenge-box" style={{ marginTop: '14px' }}>
              <b style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Timer size={15} color="#81b64c" /> Cycle Speed & Accuracy History
              </b>
              {wpHistory.length === 0 ? (
                <p>Complete all 10 puzzles to record Cycle #1 and track your PPM speed-up.</p>
              ) : (
                wpHistory.map((h) => (
                  <p key={h.cycle} style={{ marginTop: '4px' }}>
                    Cycle #{h.cycle}: <b>{h.accuracy}%</b> accuracy · <b>{h.ppm} PPM</b> ({h.elapsedSec}s)
                  </p>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: OPENING MOVETRAINER */}
      {tab === 'repertoire' && (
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
                  const piece = repGame.get(sq as never);
                  return (
                    <button
                      key={sq}
                      onClick={() => handleRepClick(sq)}
                      style={{
                        background:
                          repSelectedSq === sq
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
                          piece?.color === 'w' ? '0 1px 2px rgba(0,0,0,0.75)' : 'none',
                        cursor: 'pointer',
                      }}
                    >
                      {piece ? PIECE_UNICODE[`${piece.color}${piece.type}`] : ''}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className="stage-block">
            <div className="eyebrow">
              <BookOpen size={14} /> OPENING MOVETRAINER
            </div>
            <select
              value={lineIdx}
              onChange={(e) => {
                setLineIdx(Number(e.target.value));
                setPlyStep(0);
                setRepSelectedSq(null);
                setRepFeedback('Play the repertoire move for your side.');
              }}
              style={{ width: '100%', marginBottom: '12px' }}
            >
              {OPENING_REPERTOIRE_LINES.map((l, idx) => (
                <option key={l.id} value={idx}>
                  {l.name} ({l.side === 'w' ? 'White' : 'Black'})
                </option>
              ))}
            </select>

            <p className="muted" style={{ marginBottom: '12px' }}>
              {activeLine.description}
            </p>
            <div className="feedback-bar">{repFeedback}</div>

            <button
              className="primary full"
              style={{ marginTop: '14px' }}
              onClick={() => {
                setPlyStep(0);
                setRepSelectedSq(null);
                setRepFeedback('Line reset. Play from move 1.');
              }}
            >
              <RotateCcw size={15} /> Drill Line Again
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: BLINDFOLD VISUALIZATION */}
      {tab === 'visualization' && (
        <div className="stage-block" style={{ maxWidth: '560px' }}>
          <div className="eyebrow">
            <Eye size={14} /> BLINDFOLD SQUARE-COLOR DRILL
          </div>
          <h2 style={{ margin: '0 0 8px' }}>Is this square Light or Dark?</h2>
          <p className="muted" style={{ marginBottom: '18px' }}>
            Visualize the board in your head without looking at coordinates. Strong blindfold recall prevents tactical oversights in deep calculation.
          </p>

          <div
            style={{
              fontSize: '64px',
              fontWeight: 900,
              textAlign: 'center',
              padding: '28px',
              borderRadius: '14px',
              background: '#262421',
              border: '2px solid #3d3a36',
              letterSpacing: '4px',
              marginBottom: '18px',
            }}
          >
            {targetSq.toUpperCase()}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <button
              onClick={() => handleColorGuess(true)}
              style={{
                padding: '16px',
                borderRadius: '10px',
                border: '2px solid #ebecd0',
                background: 'var(--board-light, #ebecd0)',
                color: '#1b1a18',
                fontSize: '16px',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              Light Square
            </button>
            <button
              onClick={() => handleColorGuess(false)}
              style={{
                padding: '16px',
                borderRadius: '10px',
                border: '2px solid #739552',
                background: 'var(--board-dark, #739552)',
                color: '#ffffff',
                fontSize: '16px',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              Dark Square
            </button>
          </div>

          {vizFeedback && (
            <div className="feedback-bar" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {vizFeedback.startsWith('Correct') ? (
                <CheckCircle2 size={15} color="#81b64c" />
              ) : (
                <XCircle size={15} color="#e5534b" />
              )}
              {vizFeedback}
            </div>
          )}

          <p className="muted" style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={14} color="#81b64c" /> Accuracy: <b>{vizScore}/{vizTotal}</b> (
            {vizTotal > 0 ? Math.round((vizScore / vizTotal) * 100) : 0}%)
          </p>
        </div>
      )}
    </div>
  );
}
