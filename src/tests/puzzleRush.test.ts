import { describe, it, expect } from 'vitest';
import { Chess } from 'chess.js';
import {
  PUZZLE_RUSH_BANK,
  applyRushAttempt,
  createInitialRushState,
  formatRushClock,
} from '../services/puzzleRushEngine';

describe('Puzzle Rush Timed Tactical Survival', () => {
  it('validates every FEN and expected UCI move in PUZZLE_RUSH_BANK', () => {
    for (const puzzle of PUZZLE_RUSH_BANK) {
      const chess = new Chess(puzzle.fen);
      const from = puzzle.expectedMove.slice(0, 2);
      const to = puzzle.expectedMove.slice(2, 4);
      const promotion = puzzle.expectedMove[4] || 'q';
      const move = chess.move({ from, to, promotion });
      expect(move, `Invalid move ${puzzle.expectedMove} for ${puzzle.id}`).not.toBeNull();
    }
  });

  it('tracks score, strikes, and ends the run on the 3rd strike', () => {
    let state = createInitialRushState('3min');
    expect(state.timeLeftSec).toBe(180);

    // Correct answer on puzzle 0
    state = applyRushAttempt(state, PUZZLE_RUSH_BANK[0].expectedMove);
    expect(state.score).toBe(1);
    expect(state.strikes).toBe(0);
    expect(state.status).toBe('playing');

    // 3 wrong answers trigger game over
    state = applyRushAttempt(state, 'a1a2');
    state = applyRushAttempt(state, 'a1a2');
    expect(state.strikes).toBe(2);
    expect(state.status).toBe('playing');

    state = applyRushAttempt(state, 'a1a2');
    expect(state.strikes).toBe(3);
    expect(state.status).toBe('finished');
  });

  it('formats countdown clock cleanly', () => {
    expect(formatRushClock(180)).toBe('3:00');
    expect(formatRushClock(65)).toBe('1:05');
    expect(formatRushClock(0)).toBe('0:00');
  });
});
