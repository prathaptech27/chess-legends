import type { ChapterContent } from '../../types/chapterEngine';

export const S4_C2_CONTENT: ChapterContent = {
  chapterId: 's4-c2',
  concept: {
    summary:
      'A weak square (or hole) is a square that can no longer be defended by enemy pawns. Mastering weak squares and distinguishing good Bishops from bad Bishops lets you squeeze opponents without needing a tactical blunder.',
    keyPrinciples: [
      'A "bad" Bishop is blocked by its own central pawns on the same color complex; trading it off for the opponent’s active Bishop or Knight immediately improves your position.',
      'An outpost is a weak square in or near the enemy camp where your Knight cannot be chased away by pawns.',
      'Once you occupy a permanent outpost like d5 or e5, reinforce it with pawns and pieces so any capture leaves you with a protected passed pawn or open file.',
    ],
    checklist: [
      'Check the color of your fixed central pawns—is your Bishop trapped behind them?',
      'Scan the 5th and 6th ranks for squares that no enemy pawn can ever attack.',
      'Trade off your bad minor piece before the endgame, where a bad Bishop becomes a decisive liability.',
    ],
  },
  demo: {
    title: 'Occupying a Permanent Hole (1. Nd5!)',
    steps: [
      {
        fen: 'r2q1rk1/pp1nbppp/3p4/4p3/4P3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'Black’s pawns on d6 and e5 leave the d5-square permanently undefended by any Black pawn. White’s Knight on c3 is poised to claim this hole.',
      },
      {
        fen: 'r2q1rk1/pp1nbppp/3p4/3Np3/4P3/5N2/PPP1BPPP/R1BQ1RK1 b - - 1 1',
        moveLabel: '1. Nd5!',
        explanation:
          'White plants the Knight directly on the d5 outpost, radiating pressure across Black’s entire camp.',
      },
      {
        fen: 'r2qr1k1/pp1nbppp/3p4/3Np3/4P3/5N2/PPP1BPPP/R1BQ1RK1 w - - 2 2',
        moveLabel: '1... Re8',
        explanation:
          'Black cannot kick the Knight with a pawn and must defend passively.',
      },
      {
        fen: 'r2qr1k1/pp1nbppp/3p4/3Np3/2P1P3/5N2/PP2BPPP/R1BQ1RK1 b - - 0 2',
        moveLabel: '2. c4!',
        explanation:
          'White clamps down on the d5-square permanently, securing a dominant positional advantage.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Claiming the Outpost',
    fen: 'r2q1rk1/pp1nbppp/3p4/4p3/4P3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 1',
    prompt:
      'White to move. Black’s pawn structure has created a permanent hole on d5. Select the positional candidate move that exploits it immediately.',
    candidates: [
      {
        san: 'Nd5',
        uci: 'c3d5',
        isBest: true,
        evaluation:
          'Strongest positional move: seizes the permanent d5 outpost before Black can contest it with ...Nf6.',
      },
      {
        san: 'a3',
        uci: 'a2a3',
        isBest: false,
        evaluation:
          'Too slow: wastes a tempo and allows Black to play 1...Nf6, contesting the d5-square.',
      },
      {
        san: 'Nb1',
        uci: 'c3b1',
        isBest: false,
        evaluation:
          'Passive retreat: surrenders central control and lets Black equalize comfortably.',
      },
    ],
    expectedMove: 'c3d5',
    hints: [
      'Look for the square in the center that no Black pawn can ever attack.',
      'Jump your c3-Knight into d5 (c3 to d5).',
    ],
    explanation:
      '1. Nd5! establishes an unassailable outpost in the heart of Black’s position, dominating the board.',
  },
  challenges: [
    {
      id: 's4-c2-c1',
      title: 'Trading Off Your Bad Bishop',
      fen: 'r2q1rk1/pp3ppp/2n1p3/3pP1b1/3P4/2P1BN2/PP3PPP/R2Q1RK1 w - - 0 1',
      prompt:
        'White to move. Your central pawns on c3, d4, and e5 are all fixed on dark squares, making your e3-Bishop a bad Bishop. Trade it off for Black’s active dark-squared Bishop.',
      expectedMove: 'e3g5',
      hint: 'Capture Black’s active Bishop on g5 with your e3-Bishop.',
      misconception: 'Kept the bad dark-squared Bishop instead of trading it cleanly with 1. Bxg5!',
    },
    {
      id: 's4-c2-c2',
      title: 'Planting a Knight on the e5 Outpost',
      fen: 'r1bq1rk1/pp2bppp/2n1p3/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 1',
      prompt:
        'White to move. Your d4-pawn controls the e5-square. Occupy this strong central outpost with your Knight.',
      expectedMove: 'f3e5',
      hint: 'Advance your f3-Knight onto the supported e5-square.',
      misconception: 'Missed 1. Ne5!, which claims the central outpost and opens lines for White’s kingside pieces.',
    },
  ],
  exam: [
    {
      id: 's4-c2-e1',
      title: 'Exam 1: Seizing the d5 Hole',
      fen: 'r2q1rk1/pp1nbppp/3p4/4p3/4P3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 1',
      prompt: 'White to move. Occupy Black’s permanent weak square.',
      expectedMove: 'c3d5',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to play 1. Nd5!, missing the key central outpost.',
    },
    {
      id: 's4-c2-e2',
      title: 'Exam 2: Eliminating the Bad Bishop',
      fen: 'r2q1rk1/pp3ppp/2n1p3/3pP1b1/3P4/2P1BN2/PP3PPP/R2Q1RK1 w - - 0 1',
      prompt: 'White to move. Trade your bad Bishop for Black’s active Bishop.',
      expectedMove: 'e3g5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Bxg5!, the thematic positional trade of bad Bishop for good Bishop.',
    },
    {
      id: 's4-c2-e3',
      title: 'Exam 3: Central Outpost Control',
      fen: 'r1bq1rk1/pp2bppp/2n1p3/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 1',
      prompt: 'White to move. Plant your Knight on the supported central outpost.',
      expectedMove: 'f3e5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Ne5!, seizing the central outpost.',
    },
  ],
};
