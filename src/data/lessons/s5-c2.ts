import type { ChapterContent } from '../../types/chapterEngine';

export const S5_C2_CONTENT: ChapterContent = {
  chapterId: 's5-c2',
  concept: {
    summary:
      'Without pawn breaks, even the best-placed pieces remain locked behind closed walls. Timing the right pawn break opens files for your Rooks, activates trapped Bishops, and fractures your opponent’s structure.',
    keyPrinciples: [
      'A pawn break is a pawn advance that challenges an enemy pawn chain and forces a tension or trade.',
      'Always prepare your Rooks behind the file you plan to open before pushing the break.',
      'Once a file opens completely (no pawns of either color), seize it immediately with a Rook—whoever controls the open file controls the invasion squares on the 7th and 8th ranks.',
    ],
    checklist: [
      'Identify where your pieces are pointing—play the pawn break on the side where you are stronger.',
      'Check if an open file already exists; if so, contest or seize it with a Rook before your opponent does.',
      'Avoid pushing a pawn break if your King is uncastled and the center will blow open against you.',
    ],
  },
  demo: {
    title: 'The Queenside Space Clamp (1. c5!)',
    steps: [
      {
        fen: 'r1bq1rk1/pp2bppp/2n1pn2/3p4/2PP4/2N1PN2/PP2BPPP/R1BQ1RK1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'White has a strong queenside pawn majority ready to gain space and restrict Black’s pieces.',
      },
      {
        fen: 'r1bq1rk1/pp2bppp/2n1pn2/2Pp4/3P4/2N1PN2/PP2BPPP/R1BQ1RK1 b - - 0 1',
        moveLabel: '1. c5!',
        explanation:
          'White advances c5, claiming queenside territory and fixing Black’s b7-pawn as a target.',
      },
      {
        fen: 'r1bq1rk1/p3bppp/1pn1pn2/2Pp4/3P4/2N1PN2/PP2BPPP/R1BQ1RK1 w - - 0 2',
        moveLabel: '1... b6',
        explanation:
          'Black tries to undermine the c5-spearhead immediately with a counter-break.',
      },
      {
        fen: 'r1bq1rk1/p3bppp/1pn1pn2/2Pp4/1P1P4/2N1PN2/P3BPPP/R1BQ1RK1 b - - 0 2',
        moveLabel: '2. b4!',
        explanation:
          'White reinforces c5 and prepares to open lines on the queenside with a commanding space advantage.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: The Central e4 Break',
    fen: 'r1bq1rk1/ppp1bppp/2n2n2/3p4/3P4/2NBPN2/PPP2PPP/R1BQR1K1 w - - 0 1',
    prompt:
      'White to move. Your Rook is already aligned on e1 and your pieces are fully developed. Select the thematic central pawn break that opens lines for your army.',
    candidates: [
      {
        san: 'e4',
        uci: 'e3e4',
        isBest: true,
        evaluation:
          'Thematic central break: challenges d5, opens the e-file for the e1-Rook, and frees the c1-Bishop.',
      },
      {
        san: 'h3',
        uci: 'h2h3',
        isBest: false,
        evaluation:
          'Too passive: gives Black a free tempo to play ...Nb4 or ...Bg4 and equalize.',
      },
      {
        san: 'a3',
        uci: 'a2a3',
        isBest: false,
        evaluation:
          'Slow: ignores the central tension when White is fully ready to strike.',
      },
    ],
    expectedMove: 'e3e4',
    hints: [
      'Your Rook on e1 is waiting for the e-file to open.',
      'Push your e3-pawn to e4 (e3 to e4) to challenge Black’s center.',
    ],
    explanation:
      '1. e4! is the ideal central break: White’s King is safe, the e1-Rook is ready, and every minor piece springs to life.',
  },
  challenges: [
    {
      id: 's5-c2-c1',
      title: 'Seizing the Open c-File',
      fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PP1BBPPP/R2Q1RK1 w - - 0 1',
      prompt:
        'White to move. The c-file is completely open. Place your a1-Rook on the open file immediately to claim control.',
      expectedMove: 'a1c1',
      hint: 'Move your Queenside Rook onto the c-file (a1 to c1).',
      misconception: 'Missed 1. Rac1!, failing to seize the only open file on the board.',
    },
    {
      id: 's5-c2-c2',
      title: 'The Central Space-Gaining Thrust',
      fen: 'r1bq1rk1/pp2bppp/2n1pn2/3p4/3PP3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 1',
      prompt:
        'White to move. Drive Black’s f6-Knight away and claim a decisive kingside space advantage with a central pawn thrust.',
      expectedMove: 'e4e5',
      hint: 'Advance your e4-pawn to attack Black’s Knight on f6.',
      misconception: 'Missed 1. e5!, which kicks the defensive Knight away from Black’s kingside.',
    },
  ],
  exam: [
    {
      id: 's5-c2-e1',
      title: 'Exam 1: Central e4 Pawn Break',
      fen: 'r1bq1rk1/ppp1bppp/2n2n2/3p4/3P4/2NBPN2/PPP2PPP/R1BQR1K1 w - - 0 1',
      prompt: 'White to move. Execute the thematic central pawn break.',
      expectedMove: 'e3e4',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to play 1. e4!, missing the prepared central break.',
    },
    {
      id: 's5-c2-e2',
      title: 'Exam 2: Open File Control',
      fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PP1BBPPP/R2Q1RK1 w - - 0 1',
      prompt: 'White to move. Seize the open file with the correct Rook.',
      expectedMove: 'a1c1',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. Rac1!, leaving the open c-file uncontested.',
    },
    {
      id: 's5-c2-e3',
      title: 'Exam 3: Kingside Space Thrust',
      fen: 'r1bq1rk1/pp2bppp/2n1pn2/3p4/3PP3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 1',
      prompt: 'White to move. Push the central pawn to displace Black’s defender.',
      expectedMove: 'e4e5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. e5!, the key space-gaining pawn advance.',
    },
  ],
};
