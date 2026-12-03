import { describe, it, expect } from 'vitest';
import { parsePgnGame, SAMPLE_LICHESS_PGN } from '../services/pgnAnalyzerUtils';

describe('PGN Import & Game Analyzer', () => {
  it('parses Lichess/Chess.com PGN headers and all moves with valid FENs', () => {
    const parsed = parsePgnGame(SAMPLE_LICHESS_PGN);
    expect(parsed.headers.white).toBe('Prathap');
    expect(parsed.headers.black).toBe('Opponent');
    expect(parsed.headers.result).toBe('1-0');
    expect(parsed.moves.length).toBe(19);
    expect(parsed.moves[0].san).toBe('e4');
    expect(parsed.moves[0].uci).toBe('e2e4');
    expect(parsed.moves[18].san).toBe('Qb3');
  });

  it('throws clear errors on empty or invalid PGNs', () => {
    expect(() => parsePgnGame('')).toThrow(/Paste a PGN/);
    expect(() => parsePgnGame('1. e4 e5 2. Qh9')).toThrow(/Invalid PGN/);
  });
});
