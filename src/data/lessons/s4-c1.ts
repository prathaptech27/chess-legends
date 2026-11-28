import type { ChapterContent } from '../../types/chapterEngine';

export const S4_C1_CONTENT: ChapterContent = {
  chapterId: 's4-c1',
  concept: {
    summary:
      'When no immediate tactical strike exists, strong players win by asking two questions: "What is my opponent threatening to do?" (prophylaxis) and "Which of my pieces is doing the least?" (improving the worst piece).',
    keyPrinciples: [
      'Prophylaxis neutralizes your opponent’s active plan before it begins—often with a quiet pawn move like a4 or h3.',
      'A passive piece (such as a Rook on a1 or a Knight on the rim) drags down your entire position; rerouting it to an open file or central outpost transforms your advantage.',
      'Positional improvement works best when you combine prophylaxis with piece activation, denying counterplay while steadily increasing pressure.',
    ],
    checklist: [
      'Ask: "If it were my opponent’s turn, what would they play?"',
      'Locate your least active piece and trace a 2–3 move path to its ideal square.',
      'Check whether a prophylactic pawn move is needed before launching your own plan.',
    ],
  },
  demo: {
    title: 'Rerouting the Worst Piece to a Central Outpost',
    steps: [
      {
        fen: 'r1bq1rk1/ppp2ppp/3p1n2/4p3/4P3/N1PP1N2/PP2BPPP/R2Q1RK1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'White’s Knight on a3 is sidelined and controls very little. Meanwhile, the d5-square is a permanent hole in Black’s camp. White begins a classic maneuver: Na3–c2–e3–d5.',
      },
      {
        fen: 'r1bq1rk1/ppp2ppp/3p1n2/4p3/4P3/2PP1N2/PPN1BPPP/R2Q1RK1 b - - 1 1',
        moveLabel: '1. Nc2!',
        explanation:
          'The Knight leaves the rim, vacating the a-file and heading toward the center via e3.',
      },
      {
        fen: 'r1bqr1k1/ppp2ppp/3p1n2/4p3/4P3/2PP1N2/PPN1BPPP/R2Q1RK1 w - - 2 2',
        moveLabel: '1... Re8',
        explanation:
          'Black centralizes a Rook, unable to stop White’s positional rerouting.',
      },
      {
        fen: 'r1bqr1k1/ppp2ppp/3p1n2/4p3/4P3/2PPNN2/PP2BPPP/R2Q1RK1 b - - 3 2',
        moveLabel: '2. Ne3!',
        explanation:
          'Now the Knight eyes both d5 and f5. Improving the worst piece has elevated White’s entire position.',
      },
    ],
  },
  guided: {
    title: 'Prophylaxis: Stopping Queenside Counterplay',
    fen: 'r1bq1rk1/1pp1bppp/p1np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1',
    prompt:
      'White to move. Black has played ...a6 and is ready to expand with ...b5, gaining space and tempo against your c4-Bishop. Select the best prophylactic candidate move.',
    candidates: [
      {
        san: 'a4',
        uci: 'a2a4',
        isBest: true,
        evaluation:
          'Strongest prophylaxis: immediately halts ...b5 and secures a safe retreat on a2 for the light-squared Bishop.',
      },
      {
        san: 'Bg5',
        uci: 'c1g5',
        isBest: false,
        evaluation:
          'Permissive: allows 1...b5 2. Bb3 Na5, letting Black seize the initiative and trade off your active Bishop.',
      },
      {
        san: 'Re1',
        uci: 'f1e1',
        isBest: false,
        evaluation:
          'Too slow: ignores Black’s queenside expansion with ...b5.',
      },
    ],
    expectedMove: 'a2a4',
    hints: [
      'Identify Black’s intended pawn break on the queenside.',
      'Play a4 (a2 to a4) to clamp down on the b5-square.',
    ],
    explanation:
      '1. a4! prevents ...b5 cleanly, keeping Black’s queenside cramped while preserving White’s active Bishop on the a2–g8 diagonal.',
  },
  challenges: [
    {
      id: 's4-c1-c1',
      title: 'Activating the Passive Rook',
      fen: 'r4rk1/pp2qppp/2n1pn2/3p4/3P4/2N1PN2/PP3PPP/R2Q1RK1 w - - 0 1',
      prompt:
        'White to move. Identify your worst-placed piece and move it to seize the only open file on the board.',
      expectedMove: 'a1c1',
      hint: 'Your a1-Rook is doing nothing. Bring it to the open c-file.',
      misconception: 'Neglected to activate the passive a1-Rook onto the open c-file with Rc1.',
    },
    {
      id: 's4-c1-c2',
      title: 'Preventing the ...Bg4 Pin',
      fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1',
      prompt:
        'White to move. Black wants to play ...Bg4 to pin your f3-Knight and fight for the d4-square. Play the prophylactic move that stops it.',
      expectedMove: 'h2h3',
      hint: 'Take away the g4-square with a quiet kingside pawn move.',
      misconception: 'Allowed Black’s ...Bg4 pin instead of playing the prophylactic 1. h3.',
    },
  ],
  exam: [
    {
      id: 's4-c1-e1',
      title: 'Exam 1: Halting Queenside Expansion',
      fen: 'r1bq1rk1/1pp1bppp/p1np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1',
      prompt: 'White to move. Play the prophylactic move that stops Black’s ...b5 plan.',
      expectedMove: 'a2a4',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to stop Black’s ...b5 expansion with 1. a4.',
    },
    {
      id: 's4-c1-e2',
      title: 'Exam 2: Claiming the Open File',
      fen: 'r4rk1/pp2qppp/2n1pn2/3p4/3P4/2N1PN2/PP3PPP/R2Q1RK1 w - - 0 1',
      prompt: 'White to move. Improve your worst piece by seizing the open file.',
      expectedMove: 'a1c1',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Rc1, activating the passive a1-Rook on the open c-file.',
    },
    {
      id: 's4-c1-e3',
      title: 'Exam 3: Rerouting the Rim Knight',
      fen: 'r1bq1rk1/ppp2ppp/3p1n2/4p3/4P3/N1PP1N2/PP2BPPP/R2Q1RK1 w - - 0 1',
      prompt: 'White to move. Begin rerouting your passive Knight toward the d5 outpost.',
      expectedMove: 'a3c2',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Nc2, starting the maneuver Nc2–e3–d5.',
    },
  ],
};
