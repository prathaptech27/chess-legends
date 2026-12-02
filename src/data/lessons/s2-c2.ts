import type { ChapterContent } from '../../types/chapterEngine';

export const S2_C2_CONTENT: ChapterContent = {
  chapterId: 's2-c2',
  concept: {
    summary:
      'Strong calculation is not just about checks and captures. Quiet moves—non-forcing moves that create unstoppable threats—and exact defensive resources are what separate club players from masters.',
    keyPrinciples: [
      'When your opponent’s pieces are tied down, a quiet move that threatens checkmate or traps a piece is often stronger than a flashy check.',
      'In defensive calculation, identify your opponent’s exact forcing threat first, then look for the single quiet move that neutralizes every branch.',
      'Always calculate your opponent’s best reply before committing—never assume they will miss a back-rank mate or counter-threat.',
    ],
    checklist: [
      'Check if a quiet Queen or Rook placement creates an unstoppable mating net.',
      'When under attack, list every forcing threat your opponent has (checks, captures, mates).',
      'Look for defensive retreats (like Rf1) that simultaneously save a hanging piece and guard the back rank.',
    ],
  },
  demo: {
    title: 'The Quiet Mating Net (1. Qf6!)',
    steps: [
      {
        fen: 'r4rk1/pp1q1p1p/6p1/8/8/5Q2/1B3PPP/4R1K1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'Black’s dark squares around the King are severely weakened after ...g6. White’s b2-Bishop already eyes g7, setting up a decisive quiet move.',
      },
      {
        fen: 'r4rk1/pp1q1p1p/5Qp1/8/8/8/1B3PPP/4R1K1 b - - 1 1',
        moveLabel: '1. Qf6!',
        explanation:
          'A quiet move—neither a check nor a capture—yet it threatens unstoppable checkmate on g7.',
      },
      {
        fen: 'r4rk1/pp3p1p/5Qp1/8/3q4/8/1B3PPP/4R1K1 w - - 2 2',
        moveLabel: '1... Qd4',
        explanation:
          'Black has no other way to stop Qg7# and is forced to give up the Queen to block the a1–h8 diagonal.',
      },
      {
        fen: 'r4rk1/pp3p1p/5Qp1/8/3B4/8/5PPP/4R1K1 b - - 0 2',
        moveLabel: '2. Bxd4',
        explanation:
          'White wins the Queen cleanly while keeping the mating threat alive.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Finding the Quiet Killer',
    fen: 'r4rk1/pp1q1p1p/6p1/8/8/5Q2/1B3PPP/4R1K1 w - - 0 1',
    prompt:
      'White to move. Black’s dark squares are critically weak. Select the quiet candidate move that creates an unstoppable mating threat.',
    candidates: [
      {
        san: 'Qf6',
        uci: 'f3f6',
        isBest: true,
        evaluation:
          'Decisive quiet move: threatens Qg7# immediately, forcing Black to sacrifice the Queen on d4.',
      },
      {
        san: 'Re7',
        uci: 'e1e7',
        isBest: false,
        evaluation:
          'Calculation blunder: attacks the Queen, but the Rook is undefended and Black simply plays 1...Qxe7.',
      },
      {
        san: 'h4',
        uci: 'h2h4',
        isBest: false,
        evaluation:
          'Too slow: wastes a tempo and lets Black challenge the e-file with 1...Rfe8.',
      },
    ],
    expectedMove: 'f3f6',
    hints: [
      'Use your Queen to occupy the weakened dark square next to Black’s King.',
      'Play Qf6 (f3 to f6) to threaten Qg7#.',
    ],
    explanation:
      '1. Qf6! is the power of a quiet move: without giving a single check, White leaves Black with no defense against Qg7#.',
  },
  challenges: [
    {
      id: 's2-c2-c1',
      title: 'The Only Defensive Resource',
      fen: '4r1k1/5pp1/7p/8/8/8/4qPPP/3R2K1 w - - 0 1',
      prompt:
        'White to move. Black threatens both 1...Qxd1# and 1...Qe1+ followed by mate. Find the only quiet defensive move that saves the game.',
      expectedMove: 'd1f1',
      hint: 'Move your Rook to a safe square on the first rank that still defends e1.',
      misconception: 'Missed 1. Rf1!, the only move that both saves the Rook and defends the e1 mating square.',
    },
    {
      id: 's2-c2-c2',
      title: 'Quiet Centralization Threatening Mate',
      fen: 'r4rk1/ppq2p1p/6p1/8/8/3Q4/1B3PPP/4R1K1 w - - 0 1',
      prompt:
        'White to move. Align your Queen with the b2-Bishop using a quiet central move that threatens checkmate on g7.',
      expectedMove: 'd3d4',
      hint: 'Step your Queen onto the a1–h8 diagonal to set up Qg7#.',
      misconception: 'Missed 1. Qd4!, a quiet battery move that forces Black to weaken f6.',
    },
  ],
  exam: [
    {
      id: 's2-c2-e1',
      title: 'Exam 1: Quiet Mating Net',
      fen: 'r4rk1/pp1q1p1p/6p1/8/8/5Q2/1B3PPP/4R1K1 w - - 0 1',
      prompt: 'White to move. Play the quiet move that forces Black to give up the Queen.',
      expectedMove: 'f3f6',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to find 1. Qf6!, threatening unstoppable mate on g7.',
    },
    {
      id: 's2-c2-e2',
      title: 'Exam 2: Exact Back-Rank Defense',
      fen: '4r1k1/5pp1/7p/8/8/8/4qPPP/3R2K1 w - - 0 1',
      prompt: 'White to move. Find the only defensive move that stops checkmate.',
      expectedMove: 'd1f1',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Rf1!, the sole defensive move that saves the Rook and guards e1.',
    },
    {
      id: 's2-c2-e3',
      title: 'Exam 3: Quiet Diagonal Battery',
      fen: 'r4rk1/ppq2p1p/6p1/8/8/3Q4/1B3PPP/4R1K1 w - - 0 1',
      prompt: 'White to move. Play the quiet move that threatens checkmate on g7.',
      expectedMove: 'd3d4',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Qd4!, forming a lethal battery on the long dark-square diagonal.',
    },
  ],
};
