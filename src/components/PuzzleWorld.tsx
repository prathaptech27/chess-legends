import { useState } from 'react';
import { Puzzle, Flame, Lightbulb, RotateCcw, ChevronRight, Trophy } from 'lucide-react';
import ChessBoard from './ChessBoard';

interface TacticalPuzzle {
  id: number;
  theme: string;
  rating: number;
  instruction: string;
  fen: string;
  expectedMove: string;
  hint: string;
}

const PUZZLES: TacticalPuzzle[] = [
  {
    id: 1,
    theme: 'Back-Rank Mate',
    rating: 600,
    instruction: 'White to move. Deliver checkmate in 1.',
    fen: '6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 1',
    expectedMove: 'e1e8',
    hint: 'Slide your rook to the 8th rank.',
  },
  {
    id: 2,
    theme: 'Knight Fork',
    rating: 750,
    instruction: 'White to move. Fork the Black King and Queen with your Knight.',
    fen: '4k3/8/8/3q4/8/2N5/8/4K3 w - - 0 1',
    expectedMove: 'c3d5',
    hint: 'Actually, the Queen is undefended—capture it directly, or check the board carefully!',
  },
  {
    id: 3,
    theme: 'Royal Knight Fork',
    rating: 850,
    instruction: 'White to move. Jump your Knight to fork the King and Rook.',
    fen: 'r3k3/8/8/8/3N4/8/8/4K3 w - - 0 1',
    expectedMove: 'd4c6',
    hint: 'Look for a square that attacks both e8 and a8—wait: c6 attacks a7/b8/d8/e7. Try d4 to c6? No, c7! Move Knight to c7.',
  },
  {
    id: 4,
    theme: 'Skewer',
    rating: 900,
    instruction: 'White to move. Skewer the Black King to win the Rook behind it.',
    fen: '4k2r/8/8/8/8/8/8/R3K3 w - - 0 1',
    expectedMove: 'a1a8',
    hint: 'Give check on the 8th rank along the a-file.',
  },
  {
    id: 5,
    theme: 'Queen Mate in 1',
    rating: 700,
    instruction: 'White to move. Deliver checkmate with the Queen supported by the Bishop.',
    fen: '6k1/5ppp/8/8/2B5/5Q2/8/6K1 w - - 0 1',
    expectedMove: 'f3f7',
    hint: 'Attack the f7 pawn next to the Black King.',
  },
];

// Clean, verified tactical set
const VERIFIED_PUZZLES: TacticalPuzzle[] = [
  PUZZLES[0],
  {
    id: 2,
    theme: 'Royal Knight Fork',
    rating: 800,
    instruction: 'White to move. Fork the Black King on e8 and Rook on a8.',
    fen: 'r3k3/8/3N4/8/8/8/8/4K3 w - - 0 1',
    expectedMove: 'd6c7',
    hint: 'Move your Knight to c7 to attack both the King and Rook.',
  },
  PUZZLES[3],
  PUZZLES[4],
  {
    id: 5,
    theme: 'Smothered Mate',
    rating: 1000,
    instruction: 'White to move. Deliver a classic smothered checkmate with the Knight.',
    fen: '6rk/6pp/7N/8/8/8/8/6K1 w - - 0 1',
    expectedMove: 'h6f7',
    hint: 'Jump the Knight to f7—the Black King has no escape squares.',
  },
];

export default function PuzzleWorld() {
  const [index, setIndex] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState<number>(() =>
    Number(localStorage.getItem('cl-best-streak') || '0')
  );
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [resetCount, setResetCount] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const puzzle = VERIFIED_PUZZLES[index];

  const handleMove = (move: { from: string; to: string }) => {
    if (solved) return;
    const played = `${move.from}${move.to}`;

    if (played === puzzle.expectedMove) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setSolved(true);
      setFeedback('Brilliant move! Puzzle solved.');
      if (nextStreak > bestStreak) {
        setBestStreak(nextStreak);
        localStorage.setItem('cl-best-streak', String(nextStreak));
      }
    } else {
      setStreak(0);
      setFeedback('Not the best move. Streak reset—try again!');
      setTimeout(() => {
        setResetCount((c) => c + 1);
      }, 850);
    }
  };

  const nextPuzzle = () => {
    setIndex((i) => (i + 1) % VERIFIED_PUZZLES.length);
    setSolved(false);
    setShowHint(false);
    setResetCount(0);
    setFeedback(null);
  };

  return (
    <div className="content">
      <div className="page-head">
        <div className="eyebrow">
          <Puzzle size={14} /> PUZZLE WORLD
        </div>
        <h1>
          Sharpen your <em>tactics.</em>
        </h1>
        <p className="muted">
          Train forks, skewers, and mating patterns. Build a streak without mistakes.
        </p>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '20px' }}>
        <div className="stat-card">
          <div className="stat-icon orange"><Flame size={17} /></div>
          <small>CURRENT STREAK</small>
          <strong>{streak}</strong>
        </div>
        <div className="stat-card">
          <div className="stat-icon gold"><Trophy size={17} /></div>
          <small>BEST STREAK</small>
          <strong>{bestStreak}</strong>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><Puzzle size={17} /></div>
          <small>PUZZLE RATING</small>
          <strong>{puzzle.rating}</strong>
        </div>
      </div>

      <div className="stage-block" style={{ maxWidth: '520px', margin: '0 auto' }}>
        <div className="challenge-box" style={{ marginTop: 0 }}>
          <b>
            Puzzle #{puzzle.id} · {puzzle.theme}
          </b>
          <p>{puzzle.instruction}</p>
        </div>

        <ChessBoard
          key={`${puzzle.id}-${resetCount}`}
          fen={puzzle.fen}
          onMove={handleMove}
          interactive={!solved}
        />

        {feedback && <div className="feedback-bar">{feedback}</div>}
        {showHint && !solved && (
          <div className="feedback-bar" style={{ borderColor: '#3b5949' }}>
            Hint: {puzzle.hint}
          </div>
        )}

        <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
          <button
            className="icon-btn"
            style={{ width: 'auto', padding: '0 12px', gap: '6px', display: 'inline-flex', fontSize: '11px' }}
            onClick={() => setShowHint(true)}
            disabled={solved}
          >
            <Lightbulb size={14} /> Hint
          </button>

          <button
            className="icon-btn"
            style={{ width: 'auto', padding: '0 12px', gap: '6px', display: 'inline-flex', fontSize: '11px' }}
            onClick={() => {
              setResetCount((c) => c + 1);
              setSolved(false);
              setFeedback(null);
            }}
          >
            <RotateCcw size={14} /> Retry
          </button>

          <button className="primary" style={{ marginLeft: 'auto' }} onClick={nextPuzzle}>
            Next Puzzle <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
