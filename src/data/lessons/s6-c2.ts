import type { ChapterContent } from '../../types/chapterEngine';

export const S6_C2_CONTENT: ChapterContent = {
  chapterId: 's6-c2',
  concept: {
    summary:
      'Rook endgames are the most common endgames in practical chess. Mastering two foundational techniques—the Lucena Position (how to win) and the Philidor Position (how to draw)—gives you a reliable compass for nearly every Rook-and-pawn ending.',
    keyPrinciples: [
      'In the Lucena Position (your King is in front of your 7th-rank pawn, enemy King is cut off), lift your Rook to the 4th rank first to build a "bridge" that blocks checks when your King steps out.',
      'In the Philidor Position (defending a pawn down), place your Rook on the 3rd rank (or 6th rank as Black) to stop the enemy King from advancing ahead of their pawn.',
      'The moment the attacker pushes their pawn onto that rank (eliminating their King’s shelter), immediately drop your Rook to the back rank and give endless checks from behind.',
    ],
    checklist: [
      'When attacking with a 7th-rank pawn: is the enemy King cut off by at least one file? If yes, lift your Rook to the 4th rank.',
      'When defending: keep your King on the promotion square and your Rook on the 3rd/6th rank.',
      'Never let the enemy King walk in front of their pawn without contesting the rank.',
    ],
  },
  demo: {
    title: 'The Lucena Position: Building the Bridge (1. Rd4!)',
    steps: [
      {
        fen: '4K3/4P1k1/8/8/8/8/2r5/3R4 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'White’s King is on e8 in front of the e7-pawn, and Black’s King is cut off on g7. If White steps out immediately, Black will check endlessly from behind.',
      },
      {
        fen: '4K3/4P1k1/8/8/3R4/8/2r5/8 b - - 1 1',
        moveLabel: '1. Rd4!',
        explanation:
          'White lifts the Rook to the 4th rank first—the key Lucena move—preparing to shield the King from checks.',
      },
      {
        fen: '4K3/4P1k1/8/8/3R4/8/r7/8 w - - 2 2',
        moveLabel: '1... Ra2',
        explanation:
          'Black prepares to check White’s King from behind as soon as it leaves e8.',
      },
      {
        fen: '8/3KP1k1/8/8/3R4/8/r7/8 b - - 3 2',
        moveLabel: '2. Kd7!',
        explanation:
          'Now White’s King steps out. After 2...Ra7+ 3. Ke6 Ra6+ 4. Rd6!, the Rook blocks the check ("builds the bridge") and the e-pawn promotes.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: The Philidor 3rd-Rank Defense',
    fen: '8/8/8/4k3/4p3/8/7r/R3K3 w - - 0 1',
    prompt:
      'White to move. You are defending a pawn down. Select the exact Philidor move that keeps Black’s King out of the 3rd rank and guarantees a draw.',
    candidates: [
      {
        san: 'Ra3',
        uci: 'a1a3',
        isBest: true,
        evaluation:
          'Textbook Philidor Defense: cuts off Black’s King along the 3rd rank. As soon as Black plays ...e3, White drops the Rook to a8 for unstoppable checks from behind.',
      },
      {
        san: 'Rd1',
        uci: 'a1d1',
        isBest: false,
        evaluation:
          'Passive: allows Black’s King to advance to f4 and f3, creating decisive mating threats.',
      },
      {
        san: 'Kf1',
        uci: 'e1f1',
        isBest: false,
        evaluation:
          'Blunder: walks away from the promotion square and allows 1...Rh1+, skewering and winning the a1-Rook.',
      },
    ],
    expectedMove: 'a1a3',
    hints: [
      'Stop Black’s King from ever stepping onto the 3rd rank.',
      'Lift your Rook to a3 (a1 to a3) to establish the Philidor barrier.',
    ],
    explanation:
      '1. Ra3! is the heart of the Philidor Defense—Black cannot make progress without pushing ...e3, which immediately gives White a drawn back-rank checking position.',
  },
  challenges: [
    {
      id: 's6-c2-c1',
      title: 'Building the Lucena Bridge',
      fen: '4K3/4P1k1/8/8/8/8/2r5/3R4 w - - 0 1',
      prompt:
        'White to move. Your pawn is on e7 and Black’s King is cut off. Play the essential 4th-rank Rook lift to prepare the bridge.',
      expectedMove: 'd1d4',
      hint: 'Move your d1-Rook to the 4th rank before stepping your King out.',
      misconception: 'Failed to play 1. Rd4!, the key 4th-rank lift that wins the Lucena position.',
    },
    {
      id: 's6-c2-c2',
      title: 'Philidor: Switching to Back-Rank Checks',
      fen: '8/8/8/4k3/8/R3p3/7r/4K3 w - - 0 1',
      prompt:
        'White to move. Black just pushed ...e3, taking away their King’s shelter. Move your Rook to the back rank immediately to start checking from behind.',
      expectedMove: 'a3a8',
      hint: 'Drop your Rook all the way to the 8th rank (a3 to a8) to check Black’s King from behind.',
      misconception: 'Missed 1. Ra8!, the second phase of the Philidor Defense that secures the draw.',
    },
  ],
  exam: [
    {
      id: 's6-c2-e1',
      title: 'Exam 1: The Lucena 4th-Rank Lift',
      fen: '4K3/4P1k1/8/8/8/8/2r5/3R4 w - - 0 1',
      prompt: 'White to move. Play the winning Lucena technique.',
      expectedMove: 'd1d4',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Rd4!, needed to build the bridge on the 4th rank.',
    },
    {
      id: 's6-c2-e2',
      title: 'Exam 2: Philidor 3rd-Rank Barrier',
      fen: '8/8/8/4k3/4p3/8/7r/R3K3 w - - 0 1',
      prompt: 'White to move. Establish the Philidor defensive barrier.',
      expectedMove: 'a1a3',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to play 1. Ra3!, allowing Black’s King to infiltrate.',
    },
    {
      id: 's6-c2-e3',
      title: 'Exam 3: Philidor Back-Rank Transition',
      fen: '8/8/8/4k3/8/R3p3/7r/4K3 w - - 0 1',
      prompt: 'White to move. Transition to checks from behind to secure the draw.',
      expectedMove: 'a3a8',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Ra8!, which forces a draw via perpetual checks from the 8th rank.',
    },
  ],
};
