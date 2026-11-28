import type { ChapterContent } from '../../types/chapterEngine';

export const S1_C3_CONTENT: ChapterContent = {
  chapterId: 's1-c3',
  concept: {
    summary:
      'Deflection, attraction, and interference are geometry-breaking tactics. Deflection pulls a key defender away from its post, attraction lures an enemy piece (usually the King) onto a fatal square, and interference severs the defensive line between two enemy pieces.',
    keyPrinciples: [
      'Deflection works when an enemy piece is tied to a critical defensive duty (such as guarding a back-rank mating square).',
      'Attraction sacrifices material to force the enemy King or Queen onto a square where it immediately falls into a fork, skewer, or mating net.',
      'Always verify whether the opponent can decline the sacrifice—forcing checks and direct threats leave them no choice.',
    ],
    checklist: [
      'Identify which enemy piece is holding the opponent’s position together.',
      'Ask: "If I lure this piece one square away, what collapses?"',
      'Check for forcing sacrifices that pull the enemy King onto a Knight-fork or skewer square.',
    ],
  },
  demo: {
    title: 'Attraction: Luring the King into a Royal Fork',
    steps: [
      {
        fen: '2q3k1/5ppp/8/1N6/2B5/8/5PPP/6K1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'Black’s Queen on c8 is active and White’s Knight on b5 is one jump from d6. Notice that d6 forks c8 and f7—if only Black’s King were standing on f7.',
      },
      {
        fen: '2q3k1/5Bpp/8/1N6/8/8/5PPP/6K1 b - - 0 1',
        moveLabel: '1. Bxf7+!',
        explanation:
          'White sacrifices the Bishop with check, luring Black’s King onto the f7-square.',
      },
      {
        fen: '2q5/5kpp/8/1N6/8/8/5PPP/6K1 w - - 0 2',
        moveLabel: '1... Kxf7?',
        explanation:
          'Black accepts the Bishop, stepping directly onto the fatal f7-square.',
      },
      {
        fen: '2q5/5kpp/3N4/8/8/8/5PPP/6K1 b - - 1 2',
        moveLabel: '2. Nd6+!',
        explanation:
          'Royal fork! The Knight attacks both the King on f7 and the Queen on c8, winning the Queen on the next move.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Setting Up the Attraction Fork',
    fen: '2q3k1/5ppp/8/1N6/2B5/8/5PPP/6K1 w - - 0 1',
    prompt:
      'White to move. Compare the three candidate moves—only one forces the Black King onto a square that sets up a decisive Knight fork.',
    candidates: [
      {
        san: 'Bxf7+',
        uci: 'c4f7',
        isBest: true,
        evaluation:
          'Winning attraction: lures the King to f7 (1...Kxf7 2. Nd6+ wins the Queen), or wins a key kingside pawn with tempo if Black declines.',
      },
      {
        san: 'Nd6',
        uci: 'b5d6',
        isBest: false,
        evaluation:
          'Premature: attacks the Queen on c8, but without check Black simply plays 1...Qxc4 and wins White’s Bishop.',
      },
      {
        san: 'Bd5',
        uci: 'c4d5',
        isBest: false,
        evaluation:
          'Too slow: centralizes the Bishop without creating a forcing threat, allowing Black to consolidate.',
      },
    ],
    expectedMove: 'c4f7',
    hints: [
      'Look for a forcing check that pulls Black’s King onto the f7-square.',
      'Play Bxf7+ (c4 to f7) to set up the Nd6+ royal fork.',
    ],
    explanation:
      '1. Bxf7+! is a classic attraction tactic—if 1...Kxf7, 2. Nd6+ forks King and Queen immediately.',
  },
  challenges: [
    {
      id: 's1-c3-c1',
      title: 'Deflecting the Back-Rank Rook',
      fen: '2r3k1/2q2ppp/8/8/8/7P/2Q2PP1/4R1K1 w - - 0 1',
      prompt:
        'White to move. Black’s Rook on c8 is tied to the 8th rank. Play the forcing deflection that wins the Queen.',
      expectedMove: 'c2c7',
      hint: 'Capture the Queen on c7—if Black recaptures with the Rook, the 8th rank is undefended.',
      misconception: 'Missed 1. Qxc7!, deflecting the c8-Rook away from e8 (1...Rxc7 2. Re8#).',
    },
    {
      id: 's1-c3-c2',
      title: 'Opera-Style Queen Deflection',
      fen: '4k3/3nqppp/8/8/8/8/1Q3PPP/3R2K1 w - - 0 1',
      prompt:
        'White to move. Black’s d7-Knight is the sole defender of the d8-square. Find the forcing Queen sacrifice that leads to checkmate.',
      expectedMove: 'b2b8',
      hint: 'Deliver check on the 8th rank to pull the d7-Knight away from d8.',
      misconception: 'Missed 1. Qb8+!, deflecting the d7-Knight (1...Nxb8 2. Rd8#).',
    },
  ],
  exam: [
    {
      id: 's1-c3-e1',
      title: 'Exam 1: Back-Rank Deflection',
      fen: '2r3k1/2q2ppp/8/8/8/7P/2Q2PP1/4R1K1 w - - 0 1',
      prompt: 'White to move. Exploit Black’s overloaded c8-Rook.',
      expectedMove: 'c2c7',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to play 1. Qxc7!, punishing 1...Rxc7 with 2. Re8#.',
    },
    {
      id: 's1-c3-e2',
      title: 'Exam 2: Decisive Queen Sacrifice',
      fen: '4k3/3nqppp/8/8/8/8/1Q3PPP/3R2K1 w - - 0 1',
      prompt: 'White to move. Deflect the defender of d8 to force checkmate.',
      expectedMove: 'b2b8',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Qb8+! Nxb8 2. Rd8#.',
    },
    {
      id: 's1-c3-e3',
      title: 'Exam 3: Attraction to a Royal Fork',
      fen: '2q3k1/5ppp/8/1N6/2B5/8/5PPP/6K1 w - - 0 1',
      prompt: 'White to move. Lure the Black King onto a fatal fork square.',
      expectedMove: 'c4f7',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Bxf7+!, attracting the King to f7 for 2. Nd6+.',
    },
  ],
};
