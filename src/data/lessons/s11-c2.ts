import type { ChapterContent } from '../../types/chapterEngine';

export const S11_C2_CONTENT: ChapterContent = {
  chapterId: 's11-c2',
  concept: {
    summary:
      'The Grandmaster Capstone brings together every pillar of the 12-stage curriculum: opening discipline, candidate-move calculation, positional outposts, tactical execution, and exact endgame technique. Passing this exam certifies mastery across all phases of the game.',
    keyPrinciples: [
      'Transition smoothly between phases: use opening harmony to fuel middlegame breaks, and convert middlegame advantages into clean winning endgames.',
      'Combine positional restraint with sharp tactical alertness—never overlook a forcing sacrifice or quiet mating net when pieces are aligned.',
      'In the endgame, rely on concrete technique (Lucena, Philidor, and active King play) rather than intuition alone.',
    ],
    checklist: [
      'Evaluate pawn structure and piece activity before committing to a central break.',
      'Scan for forcing candidate moves—checks, captures, and quiet mating threats—on every turn.',
      'Verify exact endgame patterns before trading down into a Rook or minor-piece ending.',
    ],
  },
  demo: {
    title: 'Complete Game Synthesis: Timed Central Break (1. e4!)',
    steps: [
      {
        fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQR1K1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'White has completed development, castled safely, and placed the Rook on e1. Every piece is primed for the decisive central break.',
      },
      {
        fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3PP3/2NB1N2/PP3PPP/R1BQR1K1 b - - 0 1',
        moveLabel: '1. e4!',
        explanation:
          'White strikes in the center at the exact moment Black’s pieces are still uncoordinated.',
      },
      {
        fen: 'r2q1rk1/pp2bppp/2n1pn2/8/3Pp3/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 2',
        moveLabel: '1... dxe4',
        explanation:
          'Black releases the central tension to avoid being overrun by e4-e5.',
      },
      {
        fen: 'r2q1rk1/pp2bppp/2n1pn2/8/3PN3/3B1N2/PP3PPP/R1BQR1K1 b - - 0 2',
        moveLabel: '2. Nxe4!',
        explanation:
          'White recaptures with central dominance, open diagonals for both Bishops, and a clear kingside initiative.',
      },
    ],
  },
  guided: {
    title: 'Capstone Decision: Timing the Central Break',
    fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQR1K1 w - - 0 1',
    prompt:
      'White to move. Your development is complete and your e1-Rook is aligned. Select the thematic central break that seizes the initiative.',
    candidates: [
      {
        san: 'e4',
        uci: 'e3e4',
        isBest: true,
        evaluation:
          'Optimal synthesis: opens the e-file for the Rook and activates both Bishops with full central control.',
      },
      {
        san: 'h3',
        uci: 'h2h3',
        isBest: false,
        evaluation:
          'Too cautious: gives Black a free tempo to equalize when White is already fully mobilized.',
      },
      {
        san: 'a3',
        uci: 'a2a3',
        isBest: false,
        evaluation:
          'Slow flank move that misses the ideal timing for the central break.',
      },
    ],
    expectedMove: 'e3e4',
    hints: [
      'Your Rook on e1 is waiting for the e-file to open.',
      'Advance your e3-pawn to e4 (e3 to e4).',
    ],
    explanation:
      '1. e4! crowns White’s preparation, opening lines for every piece at the ideal moment.',
  },
  challenges: [
    {
      id: 's11-c2-c1',
      title: 'Tactical Synthesis: The Quiet Mating Net',
      fen: 'r4rk1/pp1q1p1p/6p1/8/8/5Q2/1B3PPP/4R1K1 w - - 0 1',
      prompt:
        'White to move. Exploit Black’s weakened dark squares with the quiet move that creates an unstoppable mating threat.',
      expectedMove: 'f3f6',
      hint: 'Place your Queen on the weakened f6-square (f3 to f6) to threaten Qg7#.',
      misconception: 'Missed 1. Qf6!, failing to convert dark-square dominance into a forced win.',
    },
    {
      id: 's11-c2-c2',
      title: 'Endgame Synthesis: Building the Lucena Bridge',
      fen: '4K3/4P1k1/8/8/8/8/2r5/3R4 w - - 0 1',
      prompt:
        'White to move. Execute the essential 4th-rank Rook lift to win the Lucena Position.',
      expectedMove: 'd1d4',
      hint: 'Lift your d1-Rook to d4 (d1 to d4) before stepping your King out.',
      misconception: 'Missed 1. Rd4!, the key Lucena technique required to shield the King.',
    },
  ],
  exam: [
    {
      id: 's11-c2-e1',
      title: 'Capstone 1: Positional Outpost Seizure',
      fen: 'r2q1rk1/pp1nbppp/3p4/4p3/4P3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 1',
      prompt: 'White to move. Occupy Black’s permanent central hole immediately.',
      expectedMove: 'c3d5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Nd5!, passing up a permanent central outpost.',
    },
    {
      id: 's11-c2-e2',
      title: 'Capstone 2: Tactical Opening Refutation',
      fen: 'r2qkbnr/ppp2ppp/2np4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
      prompt: 'White to move. Refute Black’s premature pin with the forcing sacrifice.',
      expectedMove: 'f3e5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Nxe5!, the Legal’s Mate refutation.',
    },
    {
      id: 's11-c2-e3',
      title: 'Capstone 3: Philidor Defensive Precision',
      fen: '8/8/8/4k3/4p3/8/7r/R3K3 w - - 0 1',
      prompt: 'White to move. Establish the exact 3rd-rank Philidor barrier to secure the draw.',
      expectedMove: 'a1a3',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Ra3!, allowing Black’s King to advance ahead of the pawn.',
    },
  ],
};
