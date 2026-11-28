import type { ChapterContent } from '../../types/chapterEngine';

export const S6_C1_CONTENT: ChapterContent = {
  chapterId: 's6-c1',
  concept: {
    summary:
      'In king-and-pawn endgames, a single tempo separates a win from a draw. Mastering key squares, direct opposition, and pawn breakthroughs lets you force the opponent into zugzwang—where any legal move worsens their position.',
    keyPrinciples: [
      'A pawn on the 5th rank has three key squares directly ahead of it (e.g., d6, e6, f6 for an e5-pawn). If your King reaches any key square, the pawn promotes regardless of whose turn it is.',
      'Direct opposition occurs when both Kings stand on the same file or rank with one square between them; the player NOT to move holds the opposition and forces the enemy King to give way.',
      'In symmetrical 3-vs-3 pawn structures on the 5th rank, sacrificing the center pawn creates an unstoppable passed pawn.',
    ],
    checklist: [
      'Identify the key squares in front of your passed pawn before pushing it.',
      'Calculate whether advancing your King takes direct opposition.',
      'Check for pawn breakthroughs before resigning yourself to a slow King race.',
    ],
  },
  demo: {
    title: 'Leading with the King to Seize Key Squares',
    steps: [
      {
        fen: '8/4k3/8/4P3/4K3/8/8/8 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'White wants to promote the e5-pawn. Pushing 1. e6? immediately allows 1...Kxe6, losing the pawn. Instead, White must lead with the King.',
      },
      {
        fen: '8/4k3/8/3KP3/8/8/8/8 b - - 1 1',
        moveLabel: '1. Kd5!',
        explanation:
          'White’s King advances ahead of the pawn, threatening to step onto d6 or e6.',
      },
      {
        fen: '8/3k4/8/3KP3/8/8/8/8 w - - 2 2',
        moveLabel: '1... Kd7',
        explanation:
          'Black tries to hold the opposition on the d-file to block White’s King from reaching d6.',
      },
      {
        fen: '8/3k4/4P3/3K4/8/8/8/8 b - - 0 2',
        moveLabel: '2. e6+!',
        explanation:
          'Now the pawn advances with check, forcing Black’s King away so White’s King invades on d6 or e5 and escorts the pawn to e8.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Seizing Direct Opposition',
    fen: '8/8/4k3/8/8/4K3/4P3/8 w - - 0 1',
    prompt:
      'White to move. Only one King move takes direct opposition and wins the endgame; the other two allow Black to claim the opposition and draw.',
    candidates: [
      {
        san: 'Ke4',
        uci: 'e3e4',
        isBest: true,
        evaluation:
          'Winning: takes direct opposition on the e-file, forcing Black’s King to step aside so White outflanks to d5 or f5.',
      },
      {
        san: 'Kd4',
        uci: 'e3d4',
        isBest: false,
        evaluation:
          'Draw: allows 1...Kd6!, giving Black the direct opposition and preventing White from reaching the key squares.',
      },
      {
        san: 'Kf4',
        uci: 'e3f4',
        isBest: false,
        evaluation:
          'Draw: allows 1...Kf6!, letting Black seize the opposition and hold the position.',
      },
    ],
    expectedMove: 'e3e4',
    hints: [
      'Place your King directly in front of the Black King with one empty square between them.',
      'Play Ke4 (e3 to e4) to put Black in zugzwang.',
    ],
    explanation:
      '1. Ke4! puts Black in zugzwang: after 1...Kf6 2. Kd5 or 1...Kd6 2. Kf5, White’s King outflanks and reaches the key squares.',
  },
  challenges: [
    {
      id: 's6-c1-c1',
      title: 'Direct Opposition on the d-File',
      fen: '8/8/3k4/8/8/3K4/3P4/8 w - - 0 1',
      prompt:
        'White to move. Seize direct opposition to force Black’s King to give ground.',
      expectedMove: 'd3d4',
      hint: 'Advance your King directly facing Black’s King with one square between them.',
      misconception: 'Stepped to the side (Kc4 or Ke4), allowing Black to take the opposition and draw.',
    },
    {
      id: 's6-c1-c2',
      title: 'The 3-vs-3 Pawn Breakthrough',
      fen: 'k7/5ppp/8/5PPP/8/8/8/K7 w - - 0 1',
      prompt:
        'White to move. Both Kings are far away. Find the pawn sacrifice that forces an unstoppable passed pawn.',
      expectedMove: 'g5g6',
      hint: 'Push the center pawn of the trio to split Black’s pawn chain.',
      misconception: 'Missed 1. g6!, which forces a passed pawn after 1...hxg6 2. f6! or 1...fxg6 2. h6!.',
    },
  ],
  exam: [
    {
      id: 's6-c1-e1',
      title: 'Exam 1: Taking Opposition on the c-File',
      fen: '8/8/2k5/8/8/2K5/2P5/8 w - - 0 1',
      prompt: 'White to move. Play the only King move that wins by direct opposition.',
      expectedMove: 'c3c4',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to play 1. Kc4!, taking direct opposition against Black’s King on c6.',
    },
    {
      id: 's6-c1-e2',
      title: 'Exam 2: Pawn Breakthrough Execution',
      fen: 'k7/5ppp/8/5PPP/8/8/8/K7 w - - 0 1',
      prompt: 'White to move. Execute the decisive pawn breakthrough.',
      expectedMove: 'g5g6',
      hint: 'No hints in exam mode.',
      misconception: 'Missed the breakthrough 1. g6! to create an unstoppable passed pawn.',
    },
    {
      id: 's6-c1-e3',
      title: 'Exam 3: Defending with Opposition',
      fen: '8/8/5k2/5P2/4K3/8/8/8 w - - 0 1',
      prompt:
        'White to move. Black threatens Kxf5. Play the only move that both saves the pawn and seizes direct opposition.',
      expectedMove: 'e4f4',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Kf4!, defending f5 while putting Black in zugzwang.',
    },
  ],
};
