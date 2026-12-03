import type { ChapterContent } from '../../types/chapterEngine';

export const S9_C2_CONTENT: ChapterContent = {
  chapterId: 's9-c2',
  concept: {
    summary:
      'Overprotection means giving a key square, pawn, or piece extra defenders beyond the immediate threat so your pieces stay free to maneuver without being tied down to passive guard duty. Active pieces coordinate smoothly and apply constant pressure while your opponent struggles to find good moves.',
    keyPrinciples: [
      'Overprotecting a vital central point or outpost frees your defenders to switch to active roles on other parts of the board.',
      'Piece activity beats passive material hoarding: centralize Rooks on open or semi-open files and place Bishops on open diagonals.',
      'Before launching a flank attack, improve your worst-placed piece so every unit participates when the position opens.',
    ],
    checklist: [
      'Spot any key square or pawn that only has bare defense—can another piece overprotect it while staying active?',
      'Check if a passive Rook or Bishop can be rerouted to a stronger file or diagonal.',
      'Keep your pieces coordinated so none of them become easy tactical targets.',
    ],
  },
  demo: {
    title: 'Overprotecting the Center and Activating Rooks (1. Rfd1!)',
    steps: [
      {
        fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PP1QBPPP/R4RK1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'White has a solid central structure and active minor pieces, while the f1-Rook sits behind the pawn shield.',
      },
      {
        fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PP1QBPPP/R2R2K1 b - - 1 1',
        moveLabel: '1. Rfd1!',
        explanation:
          'White centralizes the Rook onto the d-file to overprotect d4 and prepare pressure against Black’s d5-pawn.',
      },
      {
        fen: 'r2q1rk1/pp3ppp/2n1pn2/3p4/3P4/2N1PN2/PP1QBPPP/R2R2K1 w - - 2 2',
        moveLabel: '1... Bd6',
        explanation:
          'Black places the Bishop on d6, eyeing the kingside and guarding the e5/f4 squares.',
      },
      {
        fen: 'r2q1rk1/pp3ppp/2n1pn2/3p4/3P4/2N1PN1P/PP1QBPP1/R2R2K1 b - - 0 2',
        moveLabel: '2. h3!',
        explanation:
          'White keeps options flexible and prevents ...Bg4 while maintaining full central control.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Centralizing for Overprotection',
    fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PP1QBPPP/R4RK1 w - - 0 1',
    prompt:
      'White to move. Select the move that activates a Rook onto the central d-file and reinforces d4.',
    candidates: [
      {
        san: 'Rfd1',
        uci: 'f1d1',
        isBest: true,
        evaluation:
          'Strongest centralizing move: puts the Rook on the d-file to overprotect d4 and challenge Black’s center.',
      },
      {
        san: 'a4',
        uci: 'a2a4',
        isBest: false,
        evaluation:
          'Flank push that leaves the f1-Rook passive on the back rank.',
      },
      {
        san: 'Ne1',
        uci: 'f3e1',
        isBest: false,
        evaluation:
          'Retreats an active Knight unnecessarily instead of activating the Rook.',
      },
    ],
    expectedMove: 'f1d1',
    hints: [
      'Bring your f1-Rook to the d-file.',
      'Play Rfd1 (f1 to d1) to align with the center.',
    ],
    explanation:
      '1. Rfd1! activates the Rook onto a central file while supporting White’s d4-pawn.',
  },
  challenges: [
    {
      id: 's9-c2-c1',
      title: 'Centralizing the Rook onto the d-File',
      fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PP1QBPPP/R4RK1 w - - 0 1',
      prompt:
        'White to move. Move your f1-Rook to d1 to reinforce the center.',
      expectedMove: 'f1d1',
      hint: 'Slide your Rook from f1 to d1.',
      misconception: 'Missed 1. Rfd1, leaving the f1-Rook off the central d-file.',
    },
    {
      id: 's9-c2-c2',
      title: 'Activating the Knight to a Central Outpost',
      fen: 'r2q1rk1/pp1nbppp/3p4/4p3/4P3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 1',
      prompt:
        'White to move. Jump your c3-Knight into the strong d5-square.',
      expectedMove: 'c3d5',
      hint: 'Move your Knight from c3 to d5.',
      misconception: 'Missed 1. Nd5, passing up a dominant central outpost.',
    },
  ],
  exam: [
    {
      id: 's9-c2-e1',
      title: 'Exam 1: Central Rook Placement',
      fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PP1QBPPP/R4RK1 w - - 0 1',
      prompt: 'White to move. Play Rfd1 to activate the Rook.',
      expectedMove: 'f1d1',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Rfd1, delaying central Rook activity.',
    },
    {
      id: 's9-c2-e2',
      title: 'Exam 2: Outpost Activity',
      fen: 'r2q1rk1/pp1nbppp/3p4/4p3/4P3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 1',
      prompt: 'White to move. Occupy d5 with your Knight.',
      expectedMove: 'c3d5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Nd5, leaving the central square unoccupied.',
    },
    {
      id: 's9-c2-e3',
      title: 'Exam 3: Prophylactic Restraint',
      fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PP2BPPP/R1BQ1RK1 w - - 0 1',
      prompt: 'White to move. Play h3 to stop ...Bg4.',
      expectedMove: 'h2h3',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. h3, allowing Black to pin the f3-Knight.',
    },
  ],
};
