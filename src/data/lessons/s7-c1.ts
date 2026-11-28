import type { ChapterContent } from '../../types/chapterEngine';

export const S7_C1_CONTENT: ChapterContent = {
  chapterId: 's7-c1',
  concept: {
    summary:
      'In tournament chess, the engine’s top move is not always the best practical choice. Under clock pressure, winning players prioritize clean simplification, eliminate opponent counterplay, and choose low-risk moves that are easy to convert.',
    keyPrinciples: [
      'When ahead in material with low time, trade Queens and active enemy pieces—even if an engine prefers a sharper, riskier tactical line.',
      'Create safe luft (an escape square for your King) before pushing for a win so you never blunder a back-rank checkmate in zeitnot.',
      'When converting an endgame advantage, liquidate into a forcing, easily calculated pawn ending whenever possible.',
    ],
    checklist: [
      'Check your clock and your opponent’s clock before entering sharp complications.',
      'Ask: "Does trading pieces remove my opponent’s last source of counterplay?"',
      'Double-check back-rank safety and diagonals before making a fast move.',
    ],
  },
  demo: {
    title: 'Clean Simplification Under Time Pressure',
    steps: [
      {
        fen: '3r2k1/5pp1/7p/8/3q4/3Q4/5PPP/R3R1K1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'White is up a full Rook with only seconds left on the clock. Keeping Queens on the board invites perpetual checks and tactical accidents.',
      },
      {
        fen: '3r2k1/5pp1/7p/8/3Q4/8/5PPP/R3R1K1 b - - 0 1',
        moveLabel: '1. Qxd4!',
        explanation:
          'White trades Queens immediately, stripping Black of all attacking potential.',
      },
      {
        fen: '6k1/5pp1/7p/8/3r4/8/5PPP/R3R1K1 w - - 0 2',
        moveLabel: '1... Rxd4',
        explanation:
          'Black is forced to recapture, leaving a completely sterile Rook endgame down a full Rook.',
      },
      {
        fen: '6k1/5pp1/7p/8/3r4/8/5PPP/R2R2K1 b - - 1 2',
        moveLabel: '2. Red1!',
        explanation:
          'White challenges the d-file to force another trade, making conversion effortless even with 5 seconds on the clock.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Eliminating Counterplay',
    fen: '3r2k1/5pp1/7p/8/3q4/3Q4/5PPP/R3R1K1 w - - 0 1',
    prompt:
      'White to move. You are up a full Rook in time trouble. Select the most practical candidate move to secure the win with zero risk.',
    candidates: [
      {
        san: 'Qxd4',
        uci: 'd3d4',
        isBest: true,
        evaluation:
          'Best practical decision: forces Queens off the board, leaving an effortless winning Rook endgame.',
      },
      {
        san: 'Qa3',
        uci: 'd3a3',
        isBest: false,
        evaluation:
          'Unnecessary risk: keeps Queens on the board and gives Black practical chances to create checks or tactics.',
      },
      {
        san: 'Re4',
        uci: 'e1e4',
        isBest: false,
        evaluation:
          'Time-trouble blunder: hangs the Queen on d3 directly to 1...Qxd3.',
      },
    ],
    expectedMove: 'd3d4',
    hints: [
      'When you are up a full Rook, removing the opponent’s most dangerous attacking piece ends the game.',
      'Play Qxd4 (d3 to d4) to liquidate into a trivially won endgame.',
    ],
    explanation:
      '1. Qxd4! is the gold standard of practical chess: why calculate complicated Queen tactics when a single trade guarantees a stress-free win?',
  },
  challenges: [
    {
      id: 's7-c1-c1',
      title: 'Safe Luft Against Diagonal & Back-Rank Threats',
      fen: '3r2k1/1b3ppp/8/8/8/8/5PPP/6K1 w - - 0 1',
      prompt:
        'White to move. Black threatens 1...Rd1# and the b7-Bishop controls g2. Play the only pawn move that gives your King a safe escape square.',
      expectedMove: 'h2h3',
      hint: 'Notice that g2 is controlled by Black’s Bishop on b7, so g3 does not give your King a safe square on g2.',
      misconception: 'Played g3 (missing that Bb7 covers g2) instead of 1. h3, which opens the safe h2-square.',
    },
    {
      id: 's7-c1-c2',
      title: 'Liquidating to an Outside Passed Pawn',
      fen: '6k1/6pp/8/5p2/P3r3/8/5PPP/4R1K1 w - - 0 1',
      prompt:
        'White to move. Your outside passed a-pawn is decisive if Rooks come off the board. Simplify immediately.',
      expectedMove: 'e1e4',
      hint: 'Trade Rooks on e4 to enter a trivially winning king-and-pawn endgame.',
      misconception: 'Kept Rooks on the board instead of playing 1. Rxe4 fxe4, where the a-pawn wins effortlessly.',
    },
  ],
  exam: [
    {
      id: 's7-c1-e1',
      title: 'Exam 1: Zero-Risk Simplification',
      fen: '3r2k1/5pp1/7p/8/3q4/3Q4/5PPP/R3R1K1 w - - 0 1',
      prompt: 'White to move. Eliminate all counterplay with the cleanest practical move.',
      expectedMove: 'd3d4',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to trade Queens with 1. Qxd4 when up a full Rook.',
    },
    {
      id: 's7-c1-e2',
      title: 'Exam 2: Exact Back-Rank Prophylaxis',
      fen: '3r2k1/1b3ppp/8/8/8/8/5PPP/6K1 w - - 0 1',
      prompt: 'White to move. Create a safe escape square for your King.',
      expectedMove: 'h2h3',
      hint: 'No hints in exam mode.',
      misconception: 'Overlooked Black’s b7-Bishop covering g2; 1. h3 is the only safe luft.',
    },
    {
      id: 's7-c1-e3',
      title: 'Exam 3: Practical Endgame Liquidation',
      fen: '6k1/6pp/8/5p2/P3r3/8/5PPP/4R1K1 w - - 0 1',
      prompt: 'White to move. Liquidate into a winning pawn endgame.',
      expectedMove: 'e1e4',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Rxe4!, converting the outside passed a-pawn with zero risk.',
    },
  ],
};
