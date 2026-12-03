import { describe, it, expect } from 'vitest';
import {
  formatEvalCp,
  formatPgnFromHistory,
  getReviewFen,
  type ArenaMoveRecord,
} from '../services/pgnReviewUtils';

const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

const sampleMoves: ArenaMoveRecord[] = [
  {
    ply: 1,
    san: 'e4',
    fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
    evalCp: 25,
  },
  {
    ply: 2,
    san: 'e5',
    fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
    evalCp: 20,
  },
  {
    ply: 3,
    san: 'Nf3',
    fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
    evalCp: 35,
  },
];

describe('Arena PGN Export & Move-by-Move Review', () => {
  it('formats standard PGN headers and numbered move pairs', () => {
    const pgn = formatPgnFromHistory(sampleMoves, '1-0');
    expect(pgn).toContain('[Event "Chess Legends Stockfish Arena"]');
    expect(pgn).toContain('[Result "1-0"]');
    expect(pgn).toContain('1. e4 e5 2. Nf3 1-0');
  });

  it('returns the exact FEN for start, historical plies, and live view', () => {
    const liveFen = sampleMoves[2].fen;
    expect(getReviewFen(sampleMoves, -1, liveFen, START_FEN)).toBe(START_FEN);
    expect(getReviewFen(sampleMoves, 0, liveFen, START_FEN)).toBe(sampleMoves[0].fen);
    expect(getReviewFen(sampleMoves, null, liveFen, START_FEN)).toBe(liveFen);
  });

  it('formats centipawn and mate evaluations cleanly', () => {
    expect(formatEvalCp(125)).toBe('+1.25');
    expect(formatEvalCp(-80)).toBe('-0.80');
    expect(formatEvalCp(10000)).toBe('+M');
    expect(formatEvalCp(-10000)).toBe('-M');
  });
});
