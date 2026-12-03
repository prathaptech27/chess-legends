import { Chess } from 'chess.js';

export interface ParsedPgnMove {
  ply: number;
  san: string;
  uci: string;
  fenBefore: string;
  fenAfter: string;
}

export interface ParsedPgnGame {
  headers: {
    event: string;
    white: string;
    black: string;
    result: string;
    date: string;
  };
  startFen: string;
  moves: ParsedPgnMove[];
}

export const SAMPLE_LICHESS_PGN = `[Event "Rated Blitz game"]
[Site "https://lichess.org/sample"]
[Date "2026.12.01"]
[White "Prathap"]
[Black "Opponent"]
[Result "1-0"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+ 7. Bd2 Bxd2+ 8. Nbxd2 d5 9. exd5 Nxd5 10. Qb3 1-0`;

function extractHeader(pgn: string, key: string, fallback: string): string {
  const regex = new RegExp(`\\[${key}\\s+"([^"]*)"\\]`);
  const match = pgn.match(regex);
  return match?.[1]?.trim() || fallback;
}

export function parsePgnGame(rawPgn: string): ParsedPgnGame {
  const trimmed = rawPgn.trim();
  if (!trimmed) {
    throw new Error('Paste a PGN from Chess.com or Lichess first.');
  }

  const chess = new Chess();
  try {
    chess.loadPgn(trimmed);
  } catch {
    throw new Error('Invalid PGN format. Check for truncated moves or illegal notation.');
  }

  const verboseMoves = chess.history({ verbose: true });
  if (verboseMoves.length === 0) {
    throw new Error('No legal moves found in this PGN.');
  }

  const startFen = verboseMoves[0].before;
  const moves: ParsedPgnMove[] = verboseMoves.map((m, idx) => ({
    ply: idx + 1,
    san: m.san,
    uci: `${m.from}${m.to}${m.promotion ?? ''}`,
    fenBefore: m.before,
    fenAfter: m.after,
  }));

  return {
    headers: {
      event: extractHeader(trimmed, 'Event', 'Imported Game'),
      white: extractHeader(trimmed, 'White', 'White'),
      black: extractHeader(trimmed, 'Black', 'Black'),
      result: extractHeader(trimmed, 'Result', '*'),
      date: extractHeader(trimmed, 'Date', '—'),
    },
    startFen,
    moves,
  };
}
