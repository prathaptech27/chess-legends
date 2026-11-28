import type { ChapterContent } from '../../types/chapterEngine';

export const S5_C1_CONTENT: ChapterContent = {
  chapterId: 's5-c1',
  concept: {
    summary:
      'Material is only one factor in chess. A positional exchange sacrifice (giving a Rook for a Minor Piece) trades static material for long-term dynamic compensation: dark-square domination, a shattered enemy King shelter, or an unassailable central outpost.',
    keyPrinciples: [
      'Sacrifice the exchange when the opponent’s key defensive Knight or Bishop is holding their entire position together.',
      'Ensure the opponent’s remaining Rooks have no open files to become active while your minor pieces dominate the weak squares.',
      'Dynamic compensation requires initiative—follow up immediately by occupying the newly weakened squares or opening lines against the enemy King.',
    ],
    checklist: [
      'Identify which enemy minor piece is guarding critical squares around their King or center.',
      'Check whether removing that piece creates permanent pawn weaknesses or an outpost.',
      'Confirm your remaining pieces can immediately exploit the resulting imbalance.',
    ],
  },
  demo: {
    title: 'Positional Exchange Sacrifice on c6',
    steps: [
      {
        fen: '2rq1rk1/pp2bppp/2n1pn2/3p4/3P4/3BPN2/PP1NQPPP/2R2RK1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'Black’s Knight on c6 defends the e5-outpost and holds the queenside together. White’s c1-Rook can sacrifice the exchange to seize permanent central control.',
      },
      {
        fen: '2rq1rk1/pp2bppp/2R1pn2/3p4/3P4/3BPN2/PP1NQPPP/5RK1 b - - 0 1',
        moveLabel: '1. Rxc6!',
        explanation:
          'White gives up the Rook for the Knight, eliminating the defender of the e5-square and pulling Black’s c8-Rook onto a vulnerable square.',
      },
      {
        fen: '3q1rk1/pp2bppp/2r1pn2/3p4/3P4/3BPN2/PP1NQPPP/5RK1 w - - 0 2',
        moveLabel: '1... Rxc6',
        explanation:
          'Black recaptures with the Rook to avoid doubled pawns, but now the e5-square is completely unguarded.',
      },
      {
        fen: '3q1rk1/pp2bppp/2r1pn2/3pN3/3P4/3BP3/PP1NQPPP/5RK1 b - - 1 2',
        moveLabel: '2. Ne5!',
        explanation:
          'White plants a monster Knight on e5 with tempo against the c6-Rook, gaining lasting dynamic compensation and kingside attacking chances.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Shattering the King Shelter',
    fen: 'r2q1rk1/pp3ppp/2nbpn2/3p4/3P4/2NB1R2/PP2QPPP/R1B3K1 w - - 0 1',
    prompt:
      'White to move. Black’s f6-Knight is the sole defender of the h7-square and the kingside. Select the dynamic candidate move that rips open Black’s King shelter.',
    candidates: [
      {
        san: 'Rxf6',
        uci: 'f3f6',
        isBest: true,
        evaluation:
          'Strongest dynamic sacrifice: eliminates the key kingside defender. After 1...Qxf6 or 1...gxf6, Black’s King is permanently exposed to Qh5 and Bxh7+.',
      },
      {
        san: 'Bg5',
        uci: 'c1g5',
        isBest: false,
        evaluation:
          'Permissive: develops with a pin, but allows Black to defend calmly with 1...Be7 and neutralize the attack.',
      },
      {
        san: 'Bd2',
        uci: 'c1d2',
        isBest: false,
        evaluation:
          'Too slow: misses the concrete tactical opportunity to destroy Black’s kingside structure.',
      },
    ],
    expectedMove: 'f3f6',
    hints: [
      'Remove the piece that is single-handedly defending h7 and g8.',
      'Play Rxf6 (f3 to f6) to shatter Black’s kingside.',
    ],
    explanation:
      '1. Rxf6! is a classic attacking exchange sacrifice—whether Black recaptures with the pawn or Queen, White’s remaining pieces swarm the exposed King.',
  },
  challenges: [
    {
      id: 's5-c1-c1',
      title: 'Eliminating the c6 Defender',
      fen: '2rq1rk1/pp2bppp/2n1pn2/3p4/3P4/3BPN2/PP1NQPPP/2R2RK1 w - - 0 1',
      prompt:
        'White to move. Execute the positional exchange sacrifice to strip Black of control over the e5-square.',
      expectedMove: 'c1c6',
      hint: 'Capture the c6-Knight with your c1-Rook to prepare Ne5.',
      misconception: 'Hesitated to sacrifice the exchange with 1. Rxc6!, missing the dominant e5 outpost.',
    },
    {
      id: 's5-c1-c2',
      title: 'Seizing Dynamic Space with e5',
      fen: 'r1bq1rk1/pp2bppp/2n1pn2/2pp4/3PP3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 1',
      prompt:
        'White to move. Push your central pawn to drive away Black’s f6-Knight and seize a kingside space advantage.',
      expectedMove: 'e4e5',
      hint: 'Advance the e4-pawn to attack the f6-Knight and cramp Black’s position.',
      misconception: 'Missed the dynamic central advance 1. e5!, which forces Black’s Knight away from the kingside.',
    },
  ],
  exam: [
    {
      id: 's5-c1-e1',
      title: 'Exam 1: Attacking Exchange Sacrifice',
      fen: 'r2q1rk1/pp3ppp/2nbpn2/3p4/3P4/2NB1R2/PP2QPPP/R1B3K1 w - - 0 1',
      prompt: 'White to move. Play the exchange sacrifice that destroys Black’s kingside defense.',
      expectedMove: 'f3f6',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Rxf6!, the decisive exchange sacrifice removing Black’s key defender.',
    },
    {
      id: 's5-c1-e2',
      title: 'Exam 2: Positional Exchange Sacrifice',
      fen: '2rq1rk1/pp2bppp/2n1pn2/3p4/3P4/3BPN2/PP1NQPPP/2R2RK1 w - - 0 1',
      prompt: 'White to move. Sacrifice the exchange to conquer the e5-square.',
      expectedMove: 'c1c6',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to play 1. Rxc6!, missing long-term dark-square and e5-outpost compensation.',
    },
    {
      id: 's5-c1-e3',
      title: 'Exam 3: Dynamic Central Initiative',
      fen: 'r1bq1rk1/pp2bppp/2n1pn2/2pp4/3PP3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 1',
      prompt: 'White to move. Seize the initiative by displacing Black’s kingside defender.',
      expectedMove: 'e4e5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. e5!, gaining space and driving away the f6-Knight.',
    },
  ],
};
