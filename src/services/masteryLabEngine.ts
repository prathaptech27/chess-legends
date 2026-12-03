import { Chess } from 'chess.js';

export interface OpeningLine {
  id: string;
  name: string;
  side: 'w' | 'b';
  description: string;
  moves: string[]; // UCI moves from starting position
}

export interface WoodpeckerCycleRecord {
  cycle: number;
  accuracy: number;
  elapsedSec: number;
  ppm: number;
  completedAt: string;
}

export const OPENING_REPERTOIRE_LINES: OpeningLine[] = [
  {
    id: 'italian-giuoco',
    name: 'Italian Game: Giuoco Piano (c3 + d4)',
    side: 'w',
    description: 'Build a classical pawn center with c3 and d4 against 3...Bc5.',
    moves: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'c2c3', 'g8f6', 'd2d4'],
  },
  {
    id: 'qgd-exchange',
    name: 'Queen’s Gambit: Classical Center',
    side: 'w',
    description: 'Fight for central control with d4, c4, and Nc3.',
    moves: ['d2d4', 'd7d5', 'c2c4', 'e7e6', 'b1c3', 'g8f6', 'c1g5'],
  },
  {
    id: 'ruy-lopez',
    name: 'Ruy Lopez: Morphy Defense',
    side: 'w',
    description: 'Pressure Black’s e5-pawn and castle early.',
    moves: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5', 'a7a6', 'b5a4', 'g8f6', 'e1g1'],
  },
  {
    id: 'sicilian-defense',
    name: 'Sicilian Defense: Active Counterplay',
    side: 'b',
    description: 'Fight asymmetrically for the d4-square with ...c5 and ...d6.',
    moves: ['e2e4', 'c7c5', 'g1f3', 'd7d6', 'd2d4', 'c5d4', 'f3d4', 'g8f6'],
  },
];

export function isLightSquare(square: string): boolean {
  const file = square.charCodeAt(0) - 97; // a=0..h=7
  const rank = parseInt(square[1], 10) - 1; // 1=0..8=7
  return (file + rank) % 2 === 1;
}

export function getRandomSquare(): string {
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const ranks = ['1', '2', '3', '4', '5', '6', '7', '8'];
  const f = files[Math.floor(Math.random() * 8)];
  const r = ranks[Math.floor(Math.random() * 8)];
  return `${f}${r}`;
}

export function computeWoodpeckerStats(
  correct: number,
  total: number,
  elapsedSec: number
): { accuracy: number; ppm: number } {
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  const safeMin = Math.max(elapsedSec, 1) / 60;
  const ppm = Number((total / safeMin).toFixed(1));
  return { accuracy, ppm };
}

export function getFenAtOpeningStep(line: OpeningLine, plyCount: number): string {
  const chess = new Chess();
  for (let i = 0; i < Math.min(plyCount, line.moves.length); i++) {
    const uci = line.moves[i];
    chess.move({
      from: uci.slice(0, 2),
      to: uci.slice(2, 4),
      promotion: uci[4] || 'q',
    });
  }
  return chess.fen();
}

export function getDailyPuzzleIndex(dateStr: string, bankLength: number): number {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) >>> 0;
  }
  return bankLength > 0 ? hash % bankLength : 0;
}
