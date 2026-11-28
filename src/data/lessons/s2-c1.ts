import type { ChapterContent } from '../../types/chapterEngine';

export const S2_C1_CONTENT: ChapterContent = {
  chapterId: 's2-c1',
  concept: {
    summary:
      'Strong calculation starts before you calculate a single line: list all plausible candidate moves first (checks, captures, and threats), then systematically eliminate the ones that fail to the opponent’s strongest reply.',
    keyPrinciples: [
      'Never tunnel-vision on the first forcing move you see. List 2–3 candidates before calculating deeply.',
      'Always test each candidate against the opponent’s strongest defensive resource—not the reply you hope they play.',
      'When two forcing moves look similar (such as a check vs. a capture), compare the move order carefully; one often allows a defensive recapture while the other forces mate.',
    ],
    checklist: [
      'Identify all checks, captures, and direct threats (CCT).',
      'Spot the opponent’s best reply to your first candidate.',
      'Eliminate inferior move orders and verify the winning line to a clear evaluation.',
    ],
  },
  demo: {
    title: 'Move-Order Elimination: Capture Before Check',
    steps: [
      {
        fen: '3rr1k1/5ppp/8/8/8/7P/5PP1/3QR1K1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'White has two forcing candidates: 1. Rxe8+ and 1. Qxd8. Playing 1. Rxe8+ first allows 1...Rxe8 with an equal position. Let’s calculate 1. Qxd8!',
      },
      {
        fen: '3Qr1k1/5ppp/8/8/8/7P/5PP1/4R1K1 b - - 0 1',
        moveLabel: '1. Qxd8!',
        explanation:
          'White eliminates the d8-Rook first. Because White’s King has luft on h2, 1...Rxe1+ 2. Kh2 leaves White up a full Queen for a Rook.',
      },
      {
        fen: '3r2k1/5ppp/8/8/8/7P/5PP1/4R1K1 w - - 0 2',
        moveLabel: '1... Rxd8?',
        explanation:
          'If Black recaptures the Queen, the e8-Rook abandons its defense of the back rank.',
      },
      {
        fen: '3rR1k1/5ppp/8/8/8/7P/5PP1/6K1 b - - 1 2',
        moveLabel: '2. Rxe8#',
        explanation:
          'Checkmate! Comparing both candidates before moving revealed the exact winning move order.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Deflection vs. Premature Check',
    fen: '3r2k1/3q1ppp/8/1N6/8/8/5PPP/3QR1K1 w - - 0 1',
    prompt:
      'White to move. Compare the three candidates carefully—one looks forcing but fails to a simple recapture, while another wins on the spot.',
    candidates: [
      {
        san: 'Qxd7',
        uci: 'd1d7',
        isBest: true,
        evaluation:
          'Winning: if 1...Rxd7 then 2. Re8# is checkmate. Black cannot recapture the Queen.',
      },
      {
        san: 'Re8+',
        uci: 'e1e8',
        isBest: false,
        evaluation:
          'Premature check: after 1...Qxe8, Black captures the Rook safely and defends d8.',
      },
      {
        san: 'Nc3',
        uci: 'b5c3',
        isBest: false,
        evaluation:
          'Too passive: retreats the Knight without testing Black’s back-rank weakness.',
      },
    ],
    expectedMove: 'd1d7',
    hints: [
      'Check what happens if Black’s d8-Rook is pulled off the 8th rank.',
      'Play Qxd7 (d1 to d7) to exploit the back-rank mate threat on e8.',
    ],
    explanation:
      '1. Qxd7! wins a full Queen because 1...Rxd7 walks directly into 2. Re8#.',
  },
  challenges: [
    {
      id: 's2-c1-c1',
      title: 'Eliminating the Wrong e-File Capture',
      fen: '4r1k1/5ppp/4q3/8/8/2Q5/5PPP/4R1K1 w - - 0 1',
      prompt:
        'White to move. Both 1. Rxe8+ and 1. Rxe6 are legal captures. Calculate both and play the one that wins material.',
      expectedMove: 'e1e6',
      hint: 'After 1. Rxe8+ Qxe8, material is equal. What happens if you take the Queen first?',
      misconception: 'Played 1. Rxe8+ automatically instead of calculating 1. Rxe6, winning the Queen for a Rook.',
    },
    {
      id: 's2-c1-c2',
      title: 'Forcing 8th-Rank Skewer',
      fen: '4k2q/8/8/8/8/8/8/R3K3 w - - 0 1',
      prompt:
        'White to move. Find the forcing check that wins Black’s Queen along the 8th rank.',
      expectedMove: 'a1a8',
      hint: 'Use the open a-file to deliver check on a8, skewering the King and Queen.',
      misconception: 'Missed the forcing linear skewer 1. Ra8+ winning the h8-Queen.',
    },
  ],
  exam: [
    {
      id: 's2-c1-e1',
      title: 'Exam 1: Exact Capture Order',
      fen: '4r1k1/5ppp/4q3/8/8/8/5PPP/2Q1R1K1 w - - 0 1',
      prompt: 'White to move. Choose the winning capture on the e-file.',
      expectedMove: 'e1e6',
      hint: 'No hints in exam mode.',
      misconception: 'Chose 1. Rxe8+ (equal after Qxe8) instead of 1. Rxe6 winning the Queen.',
    },
    {
      id: 's2-c1-e2',
      title: 'Exam 2: Back-Rank Deflection',
      fen: '3r2k1/3q1ppp/8/8/8/8/5PPP/3QR1K1 w - - 0 1',
      prompt: 'White to move. Find the forcing move that wins the Black Queen.',
      expectedMove: 'd1d7',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Qxd7!, exploiting 1...Rxd7 2. Re8#.',
    },
    {
      id: 's2-c1-e3',
      title: 'Exam 3: Linear Skewer Calculation',
      fen: '4k2r/8/8/8/8/8/8/R3K3 w - - 0 1',
      prompt: 'White to move. Win Black’s Rook with a forcing check.',
      expectedMove: 'a1a8',
      hint: 'No hints in exam mode.',
      misconception: 'Overlooked 1. Ra8+ skewering the Black King and h8-Rook.',
    },
  ],
};
