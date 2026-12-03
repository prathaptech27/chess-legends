import { useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { Flame, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { PUZZLE_RUSH_BANK } from '../services/puzzleRushEngine';
import { getDailyPuzzleIndex } from '../services/masteryLabEngine';
import { playChessSound } from '../services/soundEffects';

const PIECE_UNICODE: Record<string, string> = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚',
};

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

export default function DailyChallengeCard() {
  const todayKey = new Date().toISOString().slice(0, 10);
  const storageKey = `chess_legends_daily_${todayKey}`;

  const puzzle = useMemo(() => {
    const idx = getDailyPuzzleIndex(todayKey, PUZZLE_RUSH_BANK.length);
    return PUZZLE_RUSH_BANK[idx];
  }, [todayKey]);

  const [solved, setSolved] = useState<boolean>(() => {
    try {
      return localStorage.getItem(storageKey) === 'solved';
    } catch {
      return false;
    }
  });
  const [selectedSq, setSelectedSq] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string>('');

  const game = useMemo(() => new Chess(puzzle.fen), [puzzle.fen]);

  const handleSquareClick = (sq: string) => {
    if (solved) return;
    const turn = game.turn();

    if (!selectedSq) {
      const piece = game.get(sq as never);
      if (piece && piece.color === turn) setSelectedSq(sq);
      return;
    }

    if (selectedSq === sq) {
      setSelectedSq(null);
      return;
    }

    const test = new Chess(puzzle.fen);
    const move = test.move({ from: selectedSq, to: sq, promotion: 'q' });
    if (!move) {
      const piece = game.get(sq as never);
      setSelectedSq(piece && piece.color === turn ? sq : null);
      return;
    }

    const uci = `${selectedSq}${sq}`;
    setSelectedSq(null);
    if (uci === puzzle.expectedMove.slice(0, 4)) {
      playChessSound("success");
      setSolved(true);
      setFeedback(`Solved! ${move.san} is the exact winning move.`);
      try {
        localStorage.setItem(storageKey, 'solved');
      } catch {
        // Ignore storage errors
      }
    } else {
      playChessSound("error");
      setFeedback(`${move.san} is not the best move. Look for a forcing tactic.`);
    }
  };

  return (
    <div className="stage-block" style={{ marginBottom: '24px' }}>
      <div className="eyebrow">
        <Flame size={14} color="#f5b041" /> DAILY CHALLENGE · {todayKey}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(180px, 230px) 1fr',
          gap: '18px',
          alignItems: 'center',
        }}
      >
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
                <button
                  key={sq}
                  onClick={() => handleSquareClick(sq)}
                  style={{
                    background:
                      selectedSq === sq
                        ? 'var(--board-highlight, #baca44)'
                        : isLight
                          ? 'var(--board-light, #ebecd0)'
                          : 'var(--board-dark, #739552)',
                    border: 'none',
                    padding: 0,
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 'clamp(14px, 2.2vw, 22px)',
                    color: piece?.color === 'w' ? '#ffffff' : '#1b1a18',
                    textShadow:
                      piece?.color === 'w' ? '0 1px 2px rgba(0,0,0,0.75)' : 'none',
                    cursor: solved ? 'default' : 'pointer',
                  }}
                >
                  {piece ? PIECE_UNICODE[`${piece.color}${piece.type}`] : ''}
                </button>
              );
            })
          )}
        </div>

        <div>
          <h3 style={{ margin: '0 0 6px' }}>
            {puzzle.title} · {puzzle.rating} ({puzzle.theme})
          </h3>
          <p className="muted" style={{ marginBottom: '12px' }}>
            {puzzle.prompt}
          </p>
          {solved ? (
            <div className="challenge-box" style={{ borderColor: '#81b64c' }}>
              <b style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#81b64c' }}>
                <CheckCircle2 size={15} /> Daily Challenge Completed!
              </b>
              <p>{feedback || 'Come back tomorrow for a fresh tactical test.'}</p>
            </div>
          ) : feedback ? (
            <div className="feedback-bar" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <XCircle size={15} color="#e5534b" /> {feedback}
            </div>
          ) : (
            <small className="muted" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <Sparkles size={13} color="#81b64c" /> Click a piece and destination square on the board to solve.
            </small>
          )}
        </div>
      </div>
    </div>
  );
}
