import type { ChapterContent } from '../../types/chapterEngine';

export const S7_C2_CONTENT: ChapterContent = {
  chapterId: 's7-c2',
  concept: {
    summary:
      'Many players lose or draw winning positions because they rush or allow counterplay. Practical conversion means eliminating enemy counterplay first, trading down into clean winning endings when ahead in material, and keeping a calm margin for error.',
    keyPrinciples: [
      'When up material, simplify by trading pieces—provided those trades do not create stalemate traps or activate your opponent’s King.',
      'Before launching a kingside attack or pushing a passer, stop your opponent’s counterplay on the other side of the board.',
      'Avoid unnecessary complications when a simple, high-percentage win is available; accuracy beats flashiness when converting an advantage.',
    ],
    checklist: [
      'Ask first: what counterplay or perpetual check does my opponent have?',
      'Check for stalemate motifs whenever you trade down to a lone enemy King or Rook/Queen.',
      'Centralize your King and push outside passed pawns to pull defenders away from the main target.',
    ],
  },
  demo: {
    title: 'Simplifying Safely Without Stalemate (1. Qd5+!)',
    steps: [
      {
        fen: '6k1/5ppp/8/8/3Q4/8/6PP/6K1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'White is a full Queen ahead, but rushing carelessly could give Black stalemate or counter-chances. White uses a forcing check to trade Queens and enter a trivial King-and-pawn win.',
      },
      {
        fen: '6k1/5ppp/8/3Q4/8/8/6PP/6K1 b - - 1 1',
        moveLabel: '1. Qd5+!',
        explanation:
          'White centralizes with check, forcing Black’s King or Queen to respond immediately.',
      },
      {
        fen: '5qk1/5ppp/8/3Q4/8/8/6PP/6K1 w - - 2 2',
        moveLabel: '1... Qf7',
        explanation:
          'Black tries to block and offer a Queen trade on f7.',
      },
      {
        fen: '5qk1/5Qpp/8/8/8/8/6PP/6K1 b - - 0 2',
        moveLabel: '2. Qxf7+!',
        explanation:
          'White captures with check, eliminating all counterplay and leaving an easy two-pawn win with King centralization.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Clean Conversion',
    fen: '6k1/5ppp/8/8/3Q4/8/6PP/6K1 w - - 0 1',
    prompt:
      'White to move with a decisive advantage. Select the practical move that keeps control and simplifies cleanly.',
    candidates: [
      {
        san: 'Qd5',
        uci: 'd4d5',
        isBest: true,
        evaluation:
          'Strongest practical move: attacks with check, centralizes the Queen, and forces an easy conversion.',
      },
      {
        san: 'h4',
        uci: 'h2h4',
        isBest: false,
        evaluation:
          'Unnecessary: White already has a winning material advantage and can simplify immediately.',
      },
      {
        san: 'Kf2',
        uci: 'g1f2',
        isBest: false,
        evaluation:
          'Passive: delays pressing the advantage while Black’s pieces stay intact.',
      },
    ],
    expectedMove: 'd4d5',
    hints: [
      'Deliver a check that centralizes your Queen.',
      'Play Qd5 (d4 to d5) to check Black’s King.',
    ],
    explanation:
      '1. Qd5+! seizes the initiative with check and clears the path to a clean conversion.',
  },
  challenges: [
    {
      id: 's7-c2-c1',
      title: 'Eliminating Counterplay on the File',
      fen: '3r2k1/5ppp/8/8/8/8/5PPP/3RR1K1 w - - 0 1',
      prompt:
        'White to move with an extra Rook. Contest the open d-file and prepare to trade down cleanly.',
      expectedMove: 'd1d8',
      hint: 'Challenge Black’s Rook on the d-file (d1 to d8).',
      misconception: 'Missed 1. Rxd8+, allowing Black’s Rook to stay active on the open file.',
    },
    {
      id: 's7-c2-c2',
      title: 'Activating the King in a Won Ending',
      fen: '8/8/8/4k3/4P3/8/5PPP/6K1 w - - 0 1',
      prompt:
        'White to move with an extra pawn. Bring your King toward the center to support your advance.',
      expectedMove: 'g1f1',
      hint: 'Step your King off the back rank toward the center (g1 to f1).',
      misconception: 'Left the King passive on g1 instead of marching it toward the center with 1. Kf1.',
    },
  ],
  exam: [
    {
      id: 's7-c2-e1',
      title: 'Exam 1: Forcing Simplification',
      fen: '6k1/5ppp/8/8/3Q4/8/6PP/6K1 w - - 0 1',
      prompt: 'White to move. Centralize with check to simplify cleanly.',
      expectedMove: 'd4d5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Qd5+, the clean checking move that converts the advantage.',
    },
    {
      id: 's7-c2-e2',
      title: 'Exam 2: Trading Off Defenders',
      fen: '3r2k1/5ppp/8/8/8/8/5PPP/3RR1K1 w - - 0 1',
      prompt: 'White to move. Contest the open d-file immediately.',
      expectedMove: 'd1d8',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to play 1. Rxd8+, leaving Black’s Rook active.',
    },
    {
      id: 's7-c2-e3',
      title: 'Exam 3: King Activity in Conversion',
      fen: '8/8/8/4k3/4P3/8/5PPP/6K1 w - - 0 1',
      prompt: 'White to move. Centralize your King to convert the extra pawn.',
      expectedMove: 'g1f1',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Kf1, delaying active King support in the endgame.',
    },
  ],
};
