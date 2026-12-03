import type { ChapterContent } from '../../types/chapterEngine';

export const S8_C2_CONTENT: ChapterContent = {
  chapterId: 's8-c2',
  concept: {
    summary:
      'A king hunt begins when you strip away the defending pawns around an enemy King and keep it from finding a safe sanctuary. Sacrificing material is justified when it opens forcing lines—checks, captures, and mating threats—that leave the defender unable to coordinate.',
    keyPrinciples: [
      'A sacrifice works when it opens a file, diagonal, or square for your remaining attackers with forcing tempo.',
      'During a king hunt, keep your opponent’s King moving with checks or direct mating threats so they never get a quiet move to consolidate.',
      'Calculate the escape squares around the enemy King before pulling the trigger—if the King can slip away to a safe shelter, re-evaluate.',
    ],
    checklist: [
      'Does a sacrifice remove a key defender or break open the King’s pawn shield?',
      'After the sacrifice, do you have enough pieces left to deliver checkmate or win decisive material?',
      'Check if the enemy King has flight squares on the 6th/7th rank or castled shelter.',
    ],
  },
  demo: {
    title: 'Opening the Seventh Rank with a Sacrifice (1. Qxh7+!)',
    steps: [
      {
        fen: 'r4rk1/pp1q1ppp/8/7Q/8/8/5PPP/4R1K1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'Black’s Queen and Rooks are offside or tied down, while White’s Queen on h5 and Rook on e1 coordinate directly toward Black’s castled King.',
      },
      {
        fen: 'r4rk1/pp1q1pQp/8/8/8/8/5PPP/4R1K1 b - - 0 1',
        moveLabel: '1. Qxh7+!',
        explanation:
          'White sacrifices the Queen on h7 to drag Black’s King into the open and expose the 7th rank.',
      },
      {
        fen: 'r4r2/pp1q1p1k/8/8/8/8/5PPP/4R1K1 w - - 0 2',
        moveLabel: '1... Kxh7',
        explanation:
          'Black’s King steps onto h7, leaving the back rank and e-file vulnerable to White’s remaining Rook.',
      },
      {
        fen: 'r4r2/pp1q1p1k/8/8/8/8/5PPP/4R2K b - - 1 2',
        moveLabel: '2. Kh1',
        explanation:
          'White keeps the King safe while preparing rook lifts and decisive checks along the open lines.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Launching the Hunt',
    fen: 'r4rk1/pp1q1ppp/8/7Q/8/8/5PPP/4R1K1 w - - 0 1',
    prompt:
      'White to move. Select the forcing sacrifice that rips open Black’s King position.',
    candidates: [
      {
        san: 'Qxh7+',
        uci: 'h5h7',
        isBest: true,
        evaluation:
          'Forcing Queen sacrifice on h7: pulls Black’s King out of its shelter and sets up a devastating attack.',
      },
      {
        san: 'Re3',
        uci: 'e1e3',
        isBest: false,
        evaluation:
          'Too slow: gives Black time to bring the Queen and Rooks into defense.',
      },
      {
        san: 'Qh4',
        uci: 'h5h4',
        isBest: false,
        evaluation:
          'Passive retreat: surrenders the initiative without testing Black’s King.',
      },
    ],
    expectedMove: 'h5h7',
    hints: [
      'Look for a Queen capture on h7 with check.',
      'Play Qxh7+ (h5 to h7) to draw Black’s King out.',
    ],
    explanation:
      '1. Qxh7+! is the forcing break-in that destroys Black’s kingside pawn shield.',
  },
  challenges: [
    {
      id: 's8-c2-c1',
      title: 'Breaking Through with a Sacrifice',
      fen: 'r4rk1/pp1q1ppp/8/7Q/8/8/5PPP/4R1K1 w - - 0 1',
      prompt:
        'White to move. Strike on h7 with check to pull Black’s King out into the open.',
      expectedMove: 'h5h7',
      hint: 'Capture the h7-pawn with your Queen (h5 to h7).',
      misconception: 'Missed 1. Qxh7+, failing to break open Black’s King shelter.',
    },
    {
      id: 's8-c2-c2',
      title: 'Infiltrating the Back Rank',
      fen: '3r2k1/3q1ppp/8/1N6/8/8/5PPP/3QR1K1 w - - 0 1',
      prompt:
        'White to move. Invade Black’s back rank with your Rook to force decisive concessions.',
      expectedMove: 'e1e8',
      hint: 'Slide your e1-Rook to e8 (e1 to e8) to attack the back rank.',
      misconception: 'Missed 1. Re8+, failing to seize the open e-file into Black’s camp.',
    },
  ],
  exam: [
    {
      id: 's8-c2-e1',
      title: 'Exam 1: The h7 Sacrifice',
      fen: 'r4rk1/pp1q1ppp/8/7Q/8/8/5PPP/4R1K1 w - - 0 1',
      prompt: 'White to move. Sacrifice on h7 with check.',
      expectedMove: 'h5h7',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Qxh7+, the forcing sacrifice against Black’s King.',
    },
    {
      id: 's8-c2-e2',
      title: 'Exam 2: Back-Rank Invasion',
      fen: '3r2k1/3q1ppp/8/1N6/8/8/5PPP/3QR1K1 w - - 0 1',
      prompt: 'White to move. Invade along the open file with your Rook.',
      expectedMove: 'e1e8',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Re8+, allowing Black to consolidate.',
    },
    {
      id: 's8-c2-e3',
      title: 'Exam 3: Quiet Mating Net in the Hunt',
      fen: 'r4rk1/pp1q1p1p/6p1/8/8/5Q2/1B3PPP/4R1K1 w - - 0 1',
      prompt: 'White to move. Play the forcing invasion that threatens mate on g7.',
      expectedMove: 'f3f6',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Qf6!, creating an unstoppable mating threat.',
    },
  ],
};
