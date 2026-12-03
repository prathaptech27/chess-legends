import type { ChapterContent } from '../../types/chapterEngine';

export const S10_C2_CONTENT: ChapterContent = {
  chapterId: 's10-c2',
  concept: {
    summary:
      'Opposite-colored Bishop endgames have a strong drawing tendency because each Bishop controls squares the other can never contest. Understanding how to build a light- or dark-square blockade—and how to reach a wrong-colored Bishop fortress—saves half-points even when down one or two pawns.',
    keyPrinciples: [
      'Place your King and Bishop on the color complex your opponent’s Bishop cannot attack to freeze enemy passed pawns.',
      'In a wrong-colored rook-pawn endgame (where the enemy Bishop does not control the promotion corner), rush your King straight into the corner to guarantee a draw.',
      'When attacking with opposite-colored Bishops, create two widely separated passed pawns so the defender’s King and Bishop cannot blockade both.',
    ],
    checklist: [
      'Check whether the enemy Bishop controls the promotion square of a rook pawn.',
      'Plant your Bishop on a diagonal that targets the base of the enemy pawns while blockading their advance.',
      'Keep your King on the opposite color of the enemy Bishop so it can never be driven away with check.',
    ],
  },
  demo: {
    title: 'Establishing the Light-Square Blockade (1. Bf3!)',
    steps: [
      {
        fen: '8/5k2/3b4/3p1p2/8/4K3/4B3/8 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'White is two pawns down, but the Bishops are on opposite colors. White can set up an unbreakable blockade on the light squares.',
      },
      {
        fen: '8/5k2/3b4/3p1p2/8/4KB2/8/8 b - - 1 1',
        moveLabel: '1. Bf3!',
        explanation:
          'White activates the light-squared Bishop to attack d5 and freeze Black’s pawns on the light squares.',
      },
      {
        fen: '8/8/3bk3/3p1p2/8/4KB2/8/8 w - - 2 2',
        moveLabel: '1... Ke6',
        explanation:
          'Black brings the King up to defend d5 and try to push the pawns forward.',
      },
      {
        fen: '8/8/3bk3/3p1p2/3K4/5B2/8/8 b - - 3 2',
        moveLabel: '2. Kd4!',
        explanation:
          'White’s King steps onto d4, cementing the blockade. Black cannot make progress because the dark-squared Bishop cannot challenge the light-square fortress.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Freezing the Pawns',
    fen: '8/5k2/3b4/3p1p2/8/4K3/4B3/8 w - - 0 1',
    prompt:
      'White to move. You are two pawns down in an opposite-colored Bishop endgame. Select the move that immediately pressures d5 and sets up the blockade.',
    candidates: [
      {
        san: 'Bf3',
        uci: 'e2f3',
        isBest: true,
        evaluation:
          'Best defensive move: attacks d5 with tempo, tying down Black’s King and preparing Kd4.',
      },
      {
        san: 'Kd4',
        uci: 'e3d4',
        isBest: false,
        evaluation:
          'Playable, but playing Bf3 first forces Black’s King to defend d5 immediately.',
      },
      {
        san: 'Kf2',
        uci: 'e3f2',
        isBest: false,
        evaluation:
          'Passive retreat: surrenders the center and lets Black’s King and pawns roll forward.',
      },
    ],
    expectedMove: 'e2f3',
    hints: [
      'Activate your Bishop to attack Black’s d5-pawn.',
      'Move your Bishop from e2 to f3.',
    ],
    explanation:
      '1. Bf3! ties Black down to the d5-pawn and establishes control over the light squares.',
  },
  challenges: [
    {
      id: 's10-c2-c1',
      title: 'Setting Up the Opposite-Colored Blockade',
      fen: '8/5k2/3b4/3p1p2/8/4K3/4B3/8 w - - 0 1',
      prompt:
        'White to move. Pressure Black’s d5-pawn with your Bishop to begin the fortress.',
      expectedMove: 'e2f3',
      hint: 'Play Bf3 (e2 to f3) to target d5.',
      misconception: 'Missed 1. Bf3!, failing to pressure d5 and control the light squares.',
    },
    {
      id: 's10-c2-c2',
      title: 'The Wrong-Colored Bishop Fortress',
      fen: '8/8/8/8/3b4/5k2/7p/6K1 w - - 0 1',
      prompt:
        'White to move (in check). Black has a dark-squared Bishop, but the h-pawn promotes on a light square (h1). Step into the safe corner to guarantee a draw.',
      expectedMove: 'g1h1',
      hint: 'Move your King into the h1 corner (g1 to h1).',
      misconception: 'Missed 1. Kh1!, the textbook wrong-colored Bishop fortress draw.',
    },
  ],
  exam: [
    {
      id: 's10-c2-e1',
      title: 'Exam 1: Light-Square Pressure',
      fen: '8/5k2/3b4/3p1p2/8/4K3/4B3/8 w - - 0 1',
      prompt: 'White to move. Attack d5 and begin the blockade.',
      expectedMove: 'e2f3',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Bf3!, leaving Black’s pawns unchallenged.',
    },
    {
      id: 's10-c2-e2',
      title: 'Exam 2: Wrong-Colored Bishop Corner',
      fen: '8/8/8/8/3b4/5k2/7p/6K1 w - - 0 1',
      prompt: 'White to move. Reach the drawing fortress square.',
      expectedMove: 'g1h1',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Kh1!, failing to occupy the safe promotion corner.',
    },
    {
      id: 's10-c2-e3',
      title: 'Exam 3: Cementing the Blockade',
      fen: '8/8/3bk3/3p1p2/8/4KB2/8/8 w - - 2 2',
      prompt: 'White to move. Step your King into the d4 blockade square.',
      expectedMove: 'e3d4',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Kd4!, allowing Black’s King to advance.',
    },
  ],
};
