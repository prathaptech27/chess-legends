import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import {
  Zap,
  Timer,
  Flame,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Trophy,
} from 'lucide-react';
import {
  PUZZLE_RUSH_BANK,
  applyRushAttempt,
  createInitialRushState,
  formatRushClock,
  type RushMode,
  type RushState,
} from '../services/puzzleRushEngine';
import { playChessSound } from '../services/soundEffects';

const PIECE_UNICODE: Record<string, string> = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚',
};

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

const BEST_SCORE_KEY = 'chess_legends_puzzle_rush_best';

export default function PuzzleRush() {
  const [mode, setMode] = useState<RushMode>('3min');
  const [state, setState] = useState<RushState>(() => ({
    ...createInitialRushState('3min'),
    status: 'idle',
  }));
  const [selectedSq, setSelectedSq] = useState<string | null>(null);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(BEST_SCORE_KEY) || 0);
    } catch {
      return 0;
    }
  });

  const currentPuzzle = PUZZLE_RUSH_BANK[state.index % PUZZLE_RUSH_BANK.length];

  const game = useMemo(() => {
    try {
      return new Chess(currentPuzzle.fen);
    } catch {
      return new Chess();
    }
  }, [currentPuzzle.fen]);

  useEffect(() => {
    if (state.status !== 'playing' || state.mode === 'survival') return;

    const timer = window.setInterval(() => {
      setState((prev) => {
        if (prev.status !== 'playing') return prev;
        if (prev.timeLeftSec <= 1) {
          return { ...prev, timeLeftSec: 0, status: 'finished' };
        }
        return { ...prev, timeLeftSec: prev.timeLeftSec - 1 };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [state.status, state.mode]);

  useEffect(() => {
    if (state.score > bestScore) {
      setBestScore(state.score);
      try {
        localStorage.setItem(BEST_SCORE_KEY, String(state.score));
      } catch {
        // Ignore storage errors
      }
    }
  }, [state.score, bestScore]);

  const startRun = (selectedMode: RushMode = mode) => {
    setMode(selectedMode);
    setSelectedSq(null);
    setState(createInitialRushState(selectedMode));
  };

  const handleSquareClick = (sq: string) => {
    if (state.status !== 'playing') return;
    const turn = game.turn();

    if (!selectedSq) {
      const piece = game.get(sq as never);
      if (piece && piece.color === turn) {
        setSelectedSq(sq);
      }
      return;
    }

    if (selectedSq === sq) {
      setSelectedSq(null);
      return;
    }

    const testGame = new Chess(currentPuzzle.fen);
    const move = testGame.move({ from: selectedSq, to: sq, promotion: 'q' });
    if (!move) {
      const piece = game.get(sq as never);
      if (piece && piece.color === turn) {
        setSelectedSq(sq);
      } else {
        setSelectedSq(null);
      }
      return;
    }

    const playedUci = `${selectedSq}${sq}${move.promotion ?? ''}`;
    const isRight = playedUci.slice(0, 4).toLowerCase() === currentPuzzle.expectedMove.slice(0, 4).toLowerCase();
    playChessSound(isRight ? "success" : "error");
    setSelectedSq(null);
    setState((prev) => applyRushAttempt(prev, playedUci));
  };

  return (
    <div className="content">
      <div className="coach-banner">
        <div className="coach-avatar">⚡</div>
        <div className="coach-bubble">
          <b>Puzzle Rush</b>: Solve escalating tactics before the clock hits zero—3 strikes and your run ends.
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
        {/* Interactive Board */}
        <div className="stage-block" style={{ padding: '14px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(8, 1fr)',
              aspectRatio: '1 / 1',
              borderRadius: '8px',
              overflow: 'hidden',
              border: '2px solid #3d3a36',
              opacity: state.status === 'playing' ? 1 : 0.72,
            }}
          >
            {RANKS.map((rank, rIdx) =>
              FILES.map((file, fIdx) => {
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
                      cursor: state.status === 'playing' ? 'pointer' : 'default',
                      userSelect: 'none',
                    }}
                  >
                    {piece ? PIECE_UNICODE[`${piece.color}${piece.type}`] : ''}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Control & Scoreboard Panel */}
        <div className="stage-block">
          <div className="eyebrow">
            <Zap size={14} /> TIMED TACTICAL SURVIVAL
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '10px',
              marginBottom: '16px',
            }}
          >
            <div className="challenge-box" style={{ textAlign: 'center', margin: 0 }}>
              <small className="muted">SCORE</small>
              <div style={{ fontSize: '26px', fontWeight: 800, color: '#81b64c' }}>
                {state.score}
              </div>
            </div>
            <div className="challenge-box" style={{ textAlign: 'center', margin: 0 }}>
              <small className="muted">CLOCK</small>
              <div style={{ fontSize: '26px', fontWeight: 800, color: '#f5b041' }}>
                {state.mode === 'survival' ? '∞' : formatRushClock(state.timeLeftSec)}
              </div>
            </div>
            <div className="challenge-box" style={{ textAlign: 'center', margin: 0 }}>
              <small className="muted">BEST</small>
              <div style={{ fontSize: '26px', fontWeight: 800, color: '#60a5fa' }}>
                {bestScore}
              </div>
            </div>
          </div>

          {/* 3-Strike Indicator */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '14px',
              padding: '10px 12px',
              background: '#262421',
              borderRadius: '10px',
              border: '1px solid #3d3a36',
            }}
          >
            <span style={{ fontSize: '12px', color: '#bababa', fontWeight: 600 }}>
              STRIKES ({state.strikes}/{state.maxStrikes})
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              {[0, 1, 2].map((i) => (
                <XCircle
                  key={i}
                  size={20}
                  color={i < state.strikes ? '#e5534b' : '#3d3a36'}
                />
              ))}
            </div>
          </div>

          {/* Mode Selector */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
            {(['3min', '5min', 'survival'] as RushMode[]).map((m) => (
              <button
                key={m}
                onClick={() => startRun(m)}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: '8px',
                  border: `1px solid ${mode === m ? '#81b64c' : '#3d3a36'}`,
                  background: mode === m ? 'rgba(129, 182, 76, 0.16)' : '#262421',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {m === '3min' ? '3 Min' : m === '5min' ? '5 Min' : 'Survival'}
              </button>
            ))}
          </div>

          {state.status === 'playing' && (
            <div className="challenge-box">
              <b style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Flame size={15} color="#f5b041" />
                {currentPuzzle.title} · {currentPuzzle.rating} ({currentPuzzle.theme})
              </b>
              <p style={{ marginTop: '4px' }}>{currentPuzzle.prompt}</p>
            </div>
          )}

          {state.status === 'idle' && (
            <div className="challenge-box">
              <b>Ready for Puzzle Rush?</b>
              <p>Pick a mode above or click Start Run to begin solving.</p>
            </div>
          )}

          {state.status === 'finished' && (
            <div
              className="challenge-box"
              style={{ borderColor: '#f5b041', background: 'rgba(245, 176, 65, 0.12)' }}
            >
              <b style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#f5b041' }}>
                <Trophy size={16} /> Run Complete! Final Score: {state.score}
              </b>
              <p>
                {state.strikes >= state.maxStrikes
                  ? '3 strikes reached.'
                  : 'Time expired.'}{' '}
                Personal best: <b>{bestScore}</b>.
              </p>
            </div>
          )}

          {state.lastResult && state.status === 'playing' && (
            <div
              className="feedback-bar"
              style={{
                borderColor: state.lastResult === 'correct' ? '#81b64c' : '#e5534b',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              {state.lastResult === 'correct' ? (
                <>
                  <CheckCircle2 size={15} color="#81b64c" /> Correct! Next puzzle loaded.
                </>
              ) : (
                <>
                  <XCircle size={15} color="#e5534b" /> Strike! Keep going.
                </>
              )}
            </div>
          )}

          <button
            className="primary full"
            style={{ marginTop: '14px' }}
            onClick={() => startRun(mode)}
          >
            {state.status === 'playing' ? (
              <>
                <RotateCcw size={15} /> Restart Run
              </>
            ) : (
              <>
                <Timer size={15} /> Start {mode === 'survival' ? 'Survival' : mode} Run
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
