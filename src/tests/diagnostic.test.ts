import { describe, it, expect } from 'vitest';
import { Chess } from 'chess.js';
import { DIAGNOSTIC_QUESTIONS } from '../data/assessment/diagnosticQuestions';

describe('Stage 0 — Player Diagnostic Validation', () => {
  it('covers all 7 skill dimensions', () => {
    const keys = new Set(DIAGNOSTIC_QUESTIONS.map((q) => q.skillKey));
    expect(keys.size).toBe(7);
  });

  it('validates every diagnostic FEN and all acceptable UCI moves', () => {
    for (const q of DIAGNOSTIC_QUESTIONS) {
      expect(() => new Chess(q.fen)).not.toThrow();
      for (const uci of q.acceptableMoves) {
        const chess = new Chess(q.fen);
        const res = chess.move({
          from: uci.slice(0, 2),
          to: uci.slice(2, 4),
          promotion: uci[4] || 'q',
        });
        expect(res, `Illegal move ${uci} in ${q.id}`).not.toBeNull();
      }
    }
  });
});
