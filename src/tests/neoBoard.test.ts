import { describe, it, expect } from 'vitest';
import { getLegalTargetsForSquare } from '../components/NeoChessBoard';

const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

describe('NeoChessBoard Legal Move Targets', () => {
  it('returns exact legal destinations for starting pawns and knights', () => {
    const e2Targets = getLegalTargetsForSquare(START_FEN, 'e2');
    expect(e2Targets.has('e3')).toBe(true);
    expect(e2Targets.has('e4')).toBe(true);
    expect(e2Targets.size).toBe(2);

    const g1Targets = getLegalTargetsForSquare(START_FEN, 'g1');
    expect(g1Targets.has('f3')).toBe(true);
    expect(g1Targets.has('h3')).toBe(true);
    expect(g1Targets.size).toBe(2);
  });

  it('returns an empty set when no square is selected or square is empty', () => {
    expect(getLegalTargetsForSquare(START_FEN, null).size).toBe(0);
    expect(getLegalTargetsForSquare(START_FEN, 'e4').size).toBe(0);
  });
});
