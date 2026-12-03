import type { ChapterContent } from '../../types/chapterEngine';

export const S10_C1_CONTENT: ChapterContent = {
  chapterId: 's10-c1',
  concept: {
    summary:
      'In the endgame, a pawn majority on one wing—especially away from the enemy King—is a decisive weapon. Creating an outside passed pawn forces the opponent’s King and pieces to abandon the other side of the board, giving you the initiative to invade.',
    keyPrinciples: [
      'Advance the unopposed candidate pawn first (the pawn that has no enemy pawn directly in front of it) to create a passed pawn cleanly.',
      'Combine pawn majority pushes with active King centralization—your King is a fighting piece in the endgame.',
      'Do not rush to trade off your passed pawn unless it guarantees a winning King-and-pawn race.',
    ],
    checklist: [
      'Identify which wing holds your pawn majority (e.g., 3 vs. 2 on the queenside).',
      'Push the candidate pawn first so you do not create backward or blocked pawns.',
      'Keep your King active toward the center to support the advance and stop enemy counterplay.',
    ],
  },
  demo: {
    title: 'Creating an Outside Passed Pawn (1. c5!)',
    steps: [
      {
        fen: '6k1/pp3ppp/8/8/PPP5/8/5PPP/6K1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'White holds a 3-vs-2 queenside pawn majority. The c4-pawn is the candidate pawn because Black has no c-pawn.',
      },
      {
        fen: '6k1/pp3ppp/8/2P5/PP6/8/5PPP/6K1 b - - 0 1',
        moveLabel: '1. c5!',
        explanation:
          'White advances the candidate pawn first, threatening to march straight down the c-file.',
      },
      {
        fen: '6k1/p4ppp/1p6/2P5/PP6/8/5PPP/6K1 w - - 0 2',
        moveLabel: '1... b6',
        explanation:
          'Black tries to challenge the c5-spearhead before White can consolidate.',
      },
      {
        fen: '6k1/p4ppp/1pP5/8/PP6/8/5PPP/6K1 b - - 0 2',
        moveLabel: '2. c6!',
        explanation:
          'White pushes past to c6, establishing a dangerous passed pawn that ties down Black’s King.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Mobilizing the Majority',
    fen: '6k1/pp3ppp/8/8/PPP5/8/5PPP/6K1 w - - 0 1',
    prompt:
      'White to move. Select the move that mobilizes your 3-vs-2 queenside majority correctly.',
    candidates: [
      {
        san: 'c5',
        uci: 'c4c5',
        isBest: true,
        evaluation:
          'Strongest move: advances the unopposed candidate pawn first to create a passed pawn.',
      },
      {
        san: 'Kf1',
        uci: 'g1f1',
        isBest: false,
        evaluation:
          'Playable, but misses the immediate opportunity to seize queenside space with tempo.',
      },
      {
        san: 'f4',
        uci: 'f2f4',
        isBest: false,
        evaluation:
          'Plays on the wrong wing where Black has equal pawns.',
      },
    ],
    expectedMove: 'c4c5',
    hints: [
      'Advance the pawn that has no enemy pawn on its file.',
      'Push c4 to c5.',
    ],
    explanation:
      '1. c5! is the textbook way to mobilize a 3-vs-2 majority—always lead with the candidate pawn.',
  },
  challenges: [
    {
      id: 's10-c1-c1',
      title: 'Leading with the Candidate Pawn',
      fen: '6k1/pp3ppp/8/8/PPP5/8/5PPP/6K1 w - - 0 1',
      prompt:
        'White to move. Push the candidate pawn to start creating an outside passer.',
      expectedMove: 'c4c5',
      hint: 'Move your c4-pawn to c5.',
      misconception: 'Missed 1. c5, failing to advance the unopposed candidate pawn.',
    },
    {
      id: 's10-c1-c2',
      title: 'Activating the Endgame King',
      fen: '6k1/5ppp/8/2P5/PP6/8/5PPP/6K1 w - - 0 1',
      prompt:
        'White to move. Bring your King off the back rank toward the center.',
      expectedMove: 'g1f1',
      hint: 'Step your King from g1 to f1.',
      misconception: 'Missed 1. Kf1, leaving the King passive on g1.',
    },
  ],
  exam: [
    {
      id: 's10-c1-e1',
      title: 'Exam 1: Queenside Majority',
      fen: '6k1/pp3ppp/8/8/PPP5/8/5PPP/6K1 w - - 0 1',
      prompt: 'White to move. Advance the candidate pawn.',
      expectedMove: 'c4c5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. c5, the key majority advance.',
    },
    {
      id: 's10-c1-e2',
      title: 'Exam 2: King Centralization',
      fen: '6k1/5ppp/8/2P5/PP6/8/5PPP/6K1 w - - 0 1',
      prompt: 'White to move. Activate your King toward the center.',
      expectedMove: 'g1f1',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Kf1, delaying King activity.',
    },
    {
      id: 's10-c1-e3',
      title: 'Exam 3: Creating the Passed Pawn',
      fen: '6k1/p4ppp/1p6/2P5/PP6/8/5PPP/6K1 w - - 0 1',
      prompt: 'White to move. Push past ...b6 to establish a far-advanced passer.',
      expectedMove: 'c5c6',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. c6, which locks in a dangerous passed pawn.',
    },
  ],
};
