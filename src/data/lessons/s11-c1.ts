import type { ChapterContent } from '../../types/chapterEngine';

export const S11_C1_CONTENT: ChapterContent = {
  chapterId: 's11-c1',
  concept: {
    summary:
      'Tournament results are built before and after the clock runs. Focused opening preparation gets you comfortable, playable middlegames without burning clock time, while disciplined post-game review turns every mistake into permanent rating growth.',
    keyPrinciples: [
      'Prepare repeatable, high-percentage opening setups (like 1. c3 and d4 in the Italian) so you reach familiar structures under tournament pressure.',
      'Review your games without an engine first: mark the 2–3 critical turning points where the evaluation shifted or you spent over 15% of your clock.',
      'Separate tactical oversights from strategic misunderstandings during review, then feed recurring blunders into your Mistake DNA Vault.',
    ],
    checklist: [
      'Before a round: review your core opening move orders and typical pawn breaks—avoid memorizing 20-move sidelines.',
      'During post-game review: identify the first move where you felt uncertain or drifted without a plan.',
      'Always check for back-rank safety and King activity before entering an endgame.',
    ],
  },
  demo: {
    title: 'Repertoire Blueprint: Building the Italian Center (1. c3!)',
    steps: [
      {
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 4',
        moveLabel: 'Starting Position',
        explanation:
          'White has castled early and is ready to execute a reliable tournament plan: preparing the central d4 break.',
      },
      {
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQ1RK1 b kq - 0 4',
        moveLabel: '1. c3!',
        explanation:
          'A practical, low-risk preparation move that supports d4 and gives the c4-Bishop a retreat square on b3.',
      },
      {
        fen: 'r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQ1RK1 w - - 1 5',
        moveLabel: '1... O-O',
        explanation:
          'Black castles to safety, keeping the center intact.',
      },
      {
        fen: 'r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQ1RK1 b - d3 0 5',
        moveLabel: '2. d4!',
        explanation:
          'White strikes in the center with tempo on the c5-Bishop, reaching an active, well-prepared middlegame.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Practical Tournament Setup',
    fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 4',
    prompt:
      'White to move. Select the thematic repertoire move that prepares the central d4 pawn break cleanly.',
    candidates: [
      {
        san: 'c3',
        uci: 'c2c3',
        isBest: true,
        evaluation:
          'Best tournament choice: prepares d4 with full support and keeps White’s position flexible.',
      },
      {
        san: 'd3',
        uci: 'd2d3',
        isBest: false,
        evaluation:
          'Solid, but slower—gives up the immediate chance to fight for a full pawn center with d4.',
      },
      {
        san: 'h3',
        uci: 'h2h3',
        isBest: false,
        evaluation:
          'Too passive for this moment: lets Black equalize comfortably in the center.',
      },
    ],
    expectedMove: 'c2c3',
    hints: [
      'Support your d4-square with a pawn before pushing d4.',
      'Push c2 to c3.',
    ],
    explanation:
      '1. c3! is the cornerstone of a practical Italian repertoire, setting up 2. d4 with strong central control.',
  },
  challenges: [
    {
      id: 's11-c1-c1',
      title: 'Critical Turning Point: Resolving Central Tension',
      fen: 'r1bq1rk1/ppp2ppp/2n2n2/3pp3/1bB1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 6',
      prompt:
        'White to move. Black just pushed ...d5 to challenge your center. Resolve the tension cleanly with exd5.',
      expectedMove: 'e4d5',
      hint: 'Capture Black’s d5-pawn with your e4-pawn (e4 to d5).',
      misconception: 'Missed 1. exd5, allowing Black to take over the center.',
    },
    {
      id: 's11-c1-c2',
      title: 'Endgame Review: Eliminating Back-Rank Risk',
      fen: '4r1k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
      prompt:
        'White to move. Before pushing pawns, step your King off the back rank toward the center.',
      expectedMove: 'g1f1',
      hint: 'Move your King from g1 to f1.',
      misconception: 'Missed 1. Kf1, leaving the King vulnerable to back-rank tactics and passive.',
    },
  ],
  exam: [
    {
      id: 's11-c1-e1',
      title: 'Exam 1: Repertoire Preparation',
      fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 4',
      prompt: 'White to move. Prepare the d4 central break.',
      expectedMove: 'c2c3',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. c3, the key preparatory move for d4.',
    },
    {
      id: 's11-c1-e2',
      title: 'Exam 2: Handling Central Tension',
      fen: 'r1bq1rk1/ppp2ppp/2n2n2/3pp3/1bB1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 6',
      prompt: 'White to move. Capture on d5 to maintain central control.',
      expectedMove: 'e4d5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. exd5, surrendering the central initiative.',
    },
    {
      id: 's11-c1-e3',
      title: 'Exam 3: Practical Endgame Safety',
      fen: '4r1k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
      prompt: 'White to move. Centralize your King and remove back-rank danger.',
      expectedMove: 'g1f1',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Kf1, delaying King activation.',
    },
  ],
};
