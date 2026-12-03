import { describe, it, expect } from 'vitest';
import { Chess } from 'chess.js';
import {
  OPENING_REPERTOIRE_LINES,
  computeWoodpeckerStats,
  getDailyPuzzleIndex,
  getFenAtOpeningStep,
  isLightSquare,
} from '../services/masteryLabEngine';

describe('Mastery Lab (Woodpecker, Opening MoveTrainer, Visualization & Daily Challenge)', () => {
  it('verifies every move in OPENING_REPERTOIRE_LINES is legal', () => {
    for (const line of OPENING_REPERTOIRE_LINES) {
      const chess = new Chess();
      for (const uci of line.moves) {
        const move = chess.move({
          from: uci.slice(0, 2),
          to: uci.slice(2, 4),
          promotion: uci[4] || 'q',
        });
        expect(move, `Illegal move ${uci} in ${line.id}`).not.toBeNull();
      }
      expect(getFenAtOpeningStep(line, line.moves.length)).toBe(chess.fen());
    }
  });

  it('calculates square colors accurately for blindfold drills', () => {
    expect(isLightSquare('a1')).toBe(false);
    expect(isLightSquare('h1')).toBe(true);
    expect(isLightSquare('e4')).toBe(true);
    expect(isLightSquare('d4')).toBe(false);
    expect(isLightSquare('h8')).toBe(false);
  });

  it('computes Woodpecker accuracy and PPM cleanly', () => {
    const stats = computeWoodpeckerStats(9, 10, 120);
    expect(stats.accuracy).toBe(90);
    expect(stats.ppm).toBe(5);
  });

  it('selects a deterministic daily puzzle index per date', () => {
    const a = getDailyPuzzleIndex('2026-12-03', 10);
    const b = getDailyPuzzleIndex('2026-12-03', 10);
    expect(a).toBe(b);
    expect(a).toBeGreaterThanOrEqual(0);
    expect(a).toBeLessThan(10);
  });
});
