import type { ChapterContent } from '../../types/chapterEngine';

export const S3_C2_CONTENT: ChapterContent = {
  chapterId: 's3-c2',
  concept: {
    summary:
      'A practical opening repertoire is built on sound development, central control, and knowing the tactical traps that punish greedy or premature moves. Recognizing patterns like Legal’s Mate and the Center Fork Trick wins quick points and keeps you safe from cheap tricks.',
    keyPrinciples: [
      'Never blindly copy moves or grab material when your King is still uncastled and your opponent has a lead in development.',
      'The Center Fork Trick (...Nxe4 followed by ...d5) is a classic tactical equalizer whenever an opponent plays Nc3 too early in the Italian Game.',
      'Against premature Queen attacks (like 2. Qh5), defend the concrete threat with tempo (such as ...g6) instead of panicking or blundering mate on f7.',
    ],
    checklist: [
      'Before pinning a Knight with ...Bg4, check whether your opponent can ignore the pin with Nxe5!',
      'When your opponent develops passively, look for central tactical breaks like ...Nxe4 and ...d5.',
      'Always verify f7/f2 mating threats before developing a Knight that blocks your Queen’s defense.',
    ],
  },
  demo: {
    title: 'Legal’s Mate: Punishing a Premature Pin (1. Nxe5!)',
    steps: [
      {
        fen: 'r2qkbnr/ppp2ppp/2np4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
        moveLabel: 'Starting Position',
        explanation:
          'Black pinned the f3-Knight with ...Bg4 while still undeveloped. Because the f7-square is weak and Black’s King is stuck in the center, White has a shocking tactical refutation.',
      },
      {
        fen: 'r2qkbnr/ppp2ppp/2np4/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5',
        moveLabel: '1. Nxe5!',
        explanation:
          'White ignores the pin on the Queen! If Black plays 1...Nxe5, White simply wins a pawn cleanly after 2. Be2.',
      },
      {
        fen: 'r2qkbnr/ppp2ppp/2np4/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6',
        moveLabel: '1... Bxd1?',
        explanation:
          'Black greedily takes the Queen—walking straight into a forced checkmate in two moves.',
      },
      {
        fen: 'r2qkbnr/ppp2Bpp/2np4/4N3/4P3/2N5/PPPP1PPP/R1BbK2R b KQkq - 0 6',
        moveLabel: '2. Bxf7+!',
        explanation:
          'White’s Bishop strikes f7 with check, forcing Black’s King to the only legal square, e7.',
      },
      {
        fen: 'r2q1bnr/ppp1kBpp/2np4/3NN3/4P3/8/PPPP1PPP/R1BbK2R b KQ - 2 7',
        moveLabel: '2... Ke7 3. Nd5#',
        explanation:
          'Checkmate! Three minor pieces coordinate to mate Black’s King in the center of the board.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Legal’s Trap',
    fen: 'r2qkbnr/ppp2ppp/2np4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
    prompt:
      'White to move. Black’s ...Bg4 pin is premature. Select the tactical candidate move that refutes it immediately.',
    candidates: [
      {
        san: 'Nxe5',
        uci: 'f3e5',
        isBest: true,
        evaluation:
          'Wins a pawn cleanly—or delivers Legal’s Mate (Bxf7+ Ke7 Nd5#) if Black takes the Queen on d1.',
      },
      {
        san: 'h3',
        uci: 'h2h3',
        isBest: false,
        evaluation:
          'Safe, but lets Black retreat ...Bh5 and misses the immediate tactical refutation.',
      },
      {
        san: 'd3',
        uci: 'd2d3',
        isBest: false,
        evaluation:
          'Too passive: allows Black to reinforce the center and castle comfortably.',
      },
    ],
    expectedMove: 'f3e5',
    hints: [
      'Check if Black’s e5-pawn is really defended when f7 is vulnerable.',
      'Play Nxe5 (f3 to e5), daring Black to take your Queen.',
    ],
    explanation:
      '1. Nxe5! is the signature Legal’s Mate motif: taking the Queen leads to 2. Bxf7+ Ke7 3. Nd5#.',
  },
  challenges: [
    {
      id: 's3-c2-c1',
      title: 'The Center Fork Trick',
      fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 4 4',
      prompt:
        'Black to move. White played 4. Nc3 too early. Execute the Center Fork Trick to seize central equality immediately.',
      expectedMove: 'f6e4',
      hint: 'Capture the e4-pawn with your f6-Knight—after Nxe4, you will play ...d5 forking the Knight and Bishop.',
      misconception: 'Missed 1...Nxe4!, the classic Center Fork Trick (followed by ...d5).',
    },
    {
      id: 's3-c2-c2',
      title: 'Refuting the Early Queen Raid',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
      prompt:
        'Black to move. White threatens 4. Qxf7#. Find the exact pawn move that stops mate and attacks White’s Queen with tempo.',
      expectedMove: 'g7g6',
      hint: 'Block the Queen’s attack on f7 with your g-pawn (g7 to g6).',
      misconception: 'Failed to play 1...g6!, which stops Qxf7# while driving White’s Queen back.',
    },
  ],
  exam: [
    {
      id: 's3-c2-e1',
      title: 'Exam 1: Legal’s Mate Refutation',
      fen: 'r2qkbnr/ppp2ppp/2np4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
      prompt: 'White to move. Play the tactical sacrifice that punishes Black’s premature pin.',
      expectedMove: 'f3e5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Nxe5!, setting up Legal’s Mate.',
    },
    {
      id: 's3-c2-e2',
      title: 'Exam 2: Center Fork Trick',
      fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 4 4',
      prompt: 'Black to move. Equalize immediately using the Center Fork Trick.',
      expectedMove: 'f6e4',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1...Nxe4!, preparing ...d5 to fork White’s pieces.',
    },
    {
      id: 's3-c2-e3',
      title: 'Exam 3: Stopping Scholar’s Mate',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
      prompt: 'Black to move. Defend f7 with tempo.',
      expectedMove: 'g7g6',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1...g6!, the cleanest refutation of the early Queen raid.',
    },
  ],
};
