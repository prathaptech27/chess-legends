import type { ChapterContent } from '../../types/chapterEngine';

export const S8_C1_CONTENT: ChapterContent = {
  chapterId: 's8-c1',
  concept: {
    summary:
      'Castling puts the King on g1/g8 or c1/c8, but it does not automatically make it safe. When your opponent’s pawns around the castled King are weakened, or you have more attackers converging on the kingside than they have defenders, launching a coordinated kingside assault can decide the game.',
    keyPrinciples: [
      'A pawn push in front of a castled King (like ...g6 or ...f6) creates dark- or light-square weaknesses that your heavy and minor pieces can invade.',
      'Never launch a kingside pawn storm or sacrifice unless you have sufficient attacking pieces already mobilized and your own center is secure.',
      'Look for forcing sacrifices on h7, g7, or f7 that rip open the King’s pawn shield and bring your Queen and Rooks straight into the attack.',
    ],
    checklist: [
      'Inspect the f7/g7/h7 (or f2/g2/h2) pawn shield—which square has only one defender or dark-square holes?',
      'Count attackers vs. defenders around the enemy King before committing material.',
      'Coordinate Queen, Rook, and Bishop/Knight batteries toward the h-file, g-file, or diagonal.',
    ],
  },
  demo: {
    title: 'Cracking the Weakened Dark Squares (1. Qg4!)',
    steps: [
      {
        fen: 'r4rk1/pp1q1p1p/6p1/8/8/5Q2/1B3PPP/4R1K1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'Black’s kingside dark squares are exposed after ...g6, while White’s b2-Bishop already rakes the long diagonal toward g7.',
      },
      {
        fen: 'r4rk1/pp1q1p1p/6p1/8/6Q1/8/1B3PPP/4R1K1 b - - 1 1',
        moveLabel: '1. Qg4!',
        explanation:
          'White centralizes the Queen with tempo on Black’s Queen while intensifying pressure on the kingside.',
      },
      {
        fen: 'r4rk1/pp3p1p/6p1/3q4/6Q1/8/1B3PPP/4R1K1 w - - 2 2',
        moveLabel: '1... Qd5',
        explanation:
          'Black steps out of the attack and eyes the long diagonal, trying to stay in the game.',
      },
      {
        fen: 'r4rk1/pp3p1p/6p1/3q4/4R1Q1/8/1B3PPP/6K1 b - - 3 2',
        moveLabel: '2. Re4!',
        explanation:
          'White brings the Rook into the kingside attack via the 4th rank, preparing decisive threats against Black’s King.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Pressing the Kingside Attack',
    fen: 'r4rk1/pp1q1p1p/6p1/8/8/5Q2/1B3PPP/4R1K1 w - - 0 1',
    prompt:
      'White to move. Black’s King shelter has dark-square holes. Select the attacking candidate move that coordinates pressure against Black’s castled King.',
    candidates: [
      {
        san: 'Qf6',
        uci: 'f3f6',
        isBest: true,
        evaluation:
          'Strongest attacking move: invades f6 and threatens Qg7# directly against Black’s castled King.',
      },
      {
        san: 'h3',
        uci: 'h2h3',
        isBest: false,
        evaluation:
          'Creates a flight square, but misses the immediate mating threat on g7.',
      },
      {
        san: 'Re2',
        uci: 'e1e2',
        isBest: false,
        evaluation:
          'Too passive: slows down the kingside assault when White has a winning initiative.',
      },
    ],
    expectedMove: 'f3f6',
    hints: [
      'Target the dark square right next to Black’s castled King.',
      'Move your Queen from f3 to f6 to threaten checkmate on g7.',
    ],
    explanation:
      '1. Qf6! puts immediate mating pressure on Black’s castled King and forces a costly defensive concession.',
  },
  challenges: [
    {
      id: 's8-c1-c1',
      title: 'Bringing the Rook into the Attack',
      fen: 'r4rk1/pp3p1p/6p1/3q4/6Q1/8/1B3PPP/4R1K1 w - - 0 1',
      prompt:
        'White to move. Swing your Rook laterally across the 4th rank to join the attack on Black’s kingside.',
      expectedMove: 'e1e4',
      hint: 'Lift your e1-Rook to e4 (e1 to e4) to join the attack.',
      misconception: 'Missed 1. Re4!, a clean Rook lift that brings a reserve piece into the kingside attack.',
    },
    {
      id: 's8-c1-c2',
      title: 'Opening Lines Toward the Castled King',
      fen: 'r2q1rk1/ppp2ppp/2n2n2/3pp3/4P3/2N2N1P/PPPP1PP1/R1BQ1RK1 w - - 0 1',
      prompt:
        'White to move. Strike in the center with a pawn advance to open lines and disrupt Black’s coordination.',
      expectedMove: 'e4d5',
      hint: 'Capture on d5 with your e4-pawn (e4 to d5).',
      misconception: 'Missed 1. exd5, failing to open the central tension and activate White’s pieces.',
    },
  ],
  exam: [
    {
      id: 's8-c1-e1',
      title: 'Exam 1: Invading the Dark Squares',
      fen: 'r4rk1/pp1q1p1p/6p1/8/8/5Q2/1B3PPP/4R1K1 w - - 0 1',
      prompt: 'White to move. Play the direct mating threat against Black’s King.',
      expectedMove: 'f3f6',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to play 1. Qf6!, missing the immediate threat of Qg7#.',
    },
    {
      id: 's8-c1-e2',
      title: 'Exam 2: The 4th-Rank Rook Lift',
      fen: 'r4rk1/pp3p1p/6p1/3q4/6Q1/8/1B3PPP/4R1K1 w - - 0 1',
      prompt: 'White to move. Swing your Rook to e4 to build attacking pressure.',
      expectedMove: 'e1e4',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Re4!, delaying the Rook lift into the attack.',
    },
    {
      id: 's8-c1-e3',
      title: 'Exam 3: Central Break to Open Lines',
      fen: 'r2q1rk1/ppp2ppp/2n2n2/3pp3/4P3/2N2N1P/PPPP1PP1/R1BQ1RK1 w - - 0 1',
      prompt: 'White to move. Resolve the central tension with exd5.',
      expectedMove: 'e4d5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. exd5, leaving the central pawn tension unresolved.',
    },
  ],
};
