export type RushMode = '3min' | '5min' | 'survival';

export interface RushPuzzle {
  id: string;
  title: string;
  rating: number;
  theme: string;
  fen: string;
  expectedMove: string;
  prompt: string;
}

export interface RushState {
  mode: RushMode;
  index: number;
  score: number;
  strikes: number;
  maxStrikes: number;
  timeLeftSec: number;
  status: 'idle' | 'playing' | 'finished';
  lastResult: 'correct' | 'wrong' | null;
}

export const PUZZLE_RUSH_BANK: RushPuzzle[] = [
  {
    id: 'pr-1',
    title: 'Back-Rank Execution',
    rating: 900,
    theme: 'Back-Rank Mate',
    fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
    expectedMove: 'd1d8',
    prompt: 'White to move. Deliver immediate back-rank checkmate.',
  },
  {
    id: 'pr-2',
    title: 'Legal’s Mate Refutation',
    rating: 1150,
    theme: 'Opening Trap',
    fen: 'r2qkbnr/ppp2ppp/2np4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
    expectedMove: 'f3e5',
    prompt: 'White to move. Punish Black’s premature pin immediately.',
  },
  {
    id: 'pr-3',
    title: 'Center Fork Trick',
    rating: 1250,
    theme: 'Fork',
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 4 4',
    expectedMove: 'f6e4',
    prompt: 'Black to move. Equalize with the classic Center Fork Trick.',
  },
  {
    id: 'pr-4',
    title: 'Dark-Square Mating Net',
    rating: 1400,
    theme: 'Mating Net',
    fen: 'r4rk1/pp1q1p1p/6p1/8/8/5Q2/1B3PPP/4R1K1 w - - 0 1',
    expectedMove: 'f3f6',
    prompt: 'White to move. Invade the weakened dark squares to threaten mate.',
  },
  {
    id: 'pr-5',
    title: 'King Hunt Sacrifice',
    rating: 1500,
    theme: 'Sacrifice',
    fen: 'r4rk1/pp1q1ppp/8/7Q/8/8/5PPP/4R1K1 w - - 0 1',
    expectedMove: 'h5h7',
    prompt: 'White to move. Rip open Black’s castled King with a forcing sacrifice.',
  },
  {
    id: 'pr-6',
    title: 'Central Outpost Jump',
    rating: 1600,
    theme: 'Outpost',
    fen: 'r2q1rk1/pp1nbppp/3p4/4p3/4P3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 1',
    expectedMove: 'c3d5',
    prompt: 'White to move. Occupy the permanent central outpost.',
  },
  {
    id: 'pr-7',
    title: 'Timed Central Break',
    rating: 1700,
    theme: 'Pawn Break',
    fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQR1K1 w - - 0 1',
    expectedMove: 'e3e4',
    prompt: 'White to move. Strike in the center while your e1-Rook is aligned.',
  },
  {
    id: 'pr-8',
    title: 'Lucena 4th-Rank Bridge',
    rating: 1850,
    theme: 'Rook Endgame',
    fen: '4K3/4P1k1/8/8/8/8/2r5/3R4 w - - 0 1',
    expectedMove: 'd1d4',
    prompt: 'White to move. Play the essential 4th-rank Rook lift.',
  },
  {
    id: 'pr-9',
    title: 'Philidor 3rd-Rank Barrier',
    rating: 1950,
    theme: 'Endgame Defense',
    fen: '8/8/8/4k3/4p3/8/7r/R3K3 w - - 0 1',
    expectedMove: 'a1a3',
    prompt: 'White to move. Establish the exact Philidor drawing barrier.',
  },
  {
    id: 'pr-10',
    title: 'Wrong-Colored Bishop Fortress',
    rating: 2050,
    theme: 'Fortress',
    fen: '8/8/8/8/3b4/5k2/7p/6K1 w - - 0 1',
    expectedMove: 'g1h1',
    prompt: 'White to move. Step into the safe corner to guarantee a draw.',
  },
];

export function getInitialTimeSec(mode: RushMode): number {
  if (mode === '3min') return 180;
  if (mode === '5min') return 300;
  return 0; // survival mode has no clock
}

export function createInitialRushState(mode: RushMode): RushState {
  return {
    mode,
    index: 0,
    score: 0,
    strikes: 0,
    maxStrikes: 3,
    timeLeftSec: getInitialTimeSec(mode),
    status: 'playing',
    lastResult: null,
  };
}

export function applyRushAttempt(state: RushState, playedUci: string): RushState {
  if (state.status !== 'playing') return state;
  const puzzle = PUZZLE_RUSH_BANK[state.index % PUZZLE_RUSH_BANK.length];
  const isCorrect =
    playedUci.slice(0, 4).toLowerCase() === puzzle.expectedMove.slice(0, 4).toLowerCase();

  const nextScore = isCorrect ? state.score + 1 : state.score;
  const nextStrikes = isCorrect ? state.strikes : state.strikes + 1;
  const isOut = nextStrikes >= state.maxStrikes;

  return {
    ...state,
    index: isOut ? state.index : state.index + 1,
    score: nextScore,
    strikes: nextStrikes,
    status: isOut ? 'finished' : 'playing',
    lastResult: isCorrect ? 'correct' : 'wrong',
  };
}

export function formatRushClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
