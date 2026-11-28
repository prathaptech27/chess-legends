import type { ChapterContent } from '../../types/chapterEngine';

export const S1_C1_CONTENT: ChapterContent = {
  chapterId: 's1-c1',
  concept: {
    summary:
      'At club level and above, double attacks rarely appear out of thin air—they are created by exploiting loose pieces and overloaded defenders tasked with guarding two critical duties simultaneously.',
    keyPrinciples: [
      'A piece is overloaded when it must defend two threats at once (e.g., a back-rank mate and a hanging piece).',
      'Checks, captures, and threats are the primary triggers for double attacks because they strip the opponent of time to defend both targets.',
      'Always verify whether the opponent has an intermediate move (zwischenzug) or a counter-pin before executing.',
    ],
    checklist: [
      'Scan for undefended or lightly defended enemy pieces.',
      'Check if the enemy King is exposed to checks on open files or diagonals.',
      'Identify any enemy piece performing two defensive jobs at once.',
    ],
  },
  demo: {
    title: 'Exploiting an Overloaded Queen',
    steps: [
      {
        fen: '6k1/4qppp/8/4r3/4Q3/8/5PPP/3R2K1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'Black’s Queen on e7 is overloaded: it must defend the Rook on e5 while also preventing a fatal back-rank invasion on d8.',
      },
      {
        fen: '6k1/4qppp/8/4Q3/8/8/5PPP/3R2K1 b - - 0 1',
        moveLabel: '1. Qxe5!',
        explanation:
          'White captures the Rook directly. Because Black’s Queen is tied to the 8th rank, recapturing is fatal.',
      },
      {
        fen: '6k1/5ppp/8/4q3/8/8/5PPP/3R2K1 w - - 0 2',
        moveLabel: '1... Qxe5?',
        explanation:
          'If Black takes the Queen, the Queen abandons its defensive duty on the back rank.',
      },
      {
        fen: '3R2k1/5ppp/8/4q3/8/8/5PPP/6K1 b - - 1 2',
        moveLabel: '2. Rd8+!',
        explanation:
          'White invades the 8th rank with check. Black’s only legal response is 2...Qe8, leading to 3. Rxe8# checkmate.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: Queen Double Attack',
    fen: '4k3/ppp2ppp/8/7n/8/8/PPPQ1PPP/6K1 w - - 0 1',
    prompt:
      'White to move. Black’s Knight on h5 is undefended and the King is still in the center. Select the strongest candidate move before playing it on the board.',
    candidates: [
      {
        san: 'Qe2+',
        uci: 'd2e2',
        isBest: true,
        evaluation: 'Winning: checks the King on e8 and attacks the undefended Knight on h5 simultaneously.',
      },
      {
        san: 'Qe3+',
        uci: 'd2e3',
        isBest: false,
        evaluation: 'Inferior: gives check, but allows Black to move the King and save the Knight.',
      },
      {
        san: 'Qd4',
        uci: 'd2d4',
        isBest: false,
        evaluation: 'Too slow: centralizes the Queen without a forcing threat, allowing Nf6.',
      },
    ],
    expectedMove: 'd2e2',
    hints: [
      'Look for a checking square on the e-file that also aligns diagonally with h5.',
      'Play Qe2+ (d2 to e2) to fork the King and the Knight.',
    ],
    explanation:
      'Qe2+ forces the Black King to move (since the Knight cannot block on the e-file), winning the h5 Knight on the next turn.',
  },
  challenges: [
    {
      id: 'c1',
      title: 'Royal Knight Fork',
      fen: 'r3k3/ppp2ppp/8/1N6/8/8/PPP2PPP/4K3 w - - 0 1',
      prompt: 'White to move. Win the exchange or a full Rook using a forcing Knight double attack.',
      expectedMove: 'b5c7',
      hint: 'Target the c7 pawn to attack both the King on e8 and the Rook on a8.',
      misconception: 'Missing forcing captures with check that simultaneously hit an undefended Rook.',
    },
    {
      id: 'c2',
      title: 'Back-Rank Skewer',
      fen: 'r3k3/ppp2pp1/8/8/8/8/PPP2PP1/6KR w - - 0 1',
      prompt: 'White to move. Exploit the alignment of Black’s King and Rook on the 8th rank.',
      expectedMove: 'h1h8',
      hint: 'Use the open h-file to deliver check on h8.',
      misconception: 'Overlooking linear double attacks (skewers) along open files and ranks.',
    },
  ],
  exam: [
    {
      id: 'e1',
      title: 'Exam 1: Long-Diagonal Bishop Fork',
      fen: 'r5k1/p5pp/8/8/4B3/8/PPP2PPP/6K1 w - - 0 1',
      prompt: 'White to move. Find the forcing Bishop move that wins the Black Rook.',
      expectedMove: 'e4d5',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to spot the d5 square forking the King on g8 and Rook on a8.',
    },
    {
      id: 'e2',
      title: 'Exam 2: Overloaded Defender',
      fen: '6k1/4qppp/8/4r3/4Q3/8/5PPP/3R2K1 w - - 0 1',
      prompt: 'White to move. Punish Black’s overloaded Queen.',
      expectedMove: 'e4e5',
      hint: 'No hints in exam mode.',
      misconception: 'Hesitated to capture on e5 due to the apparent defender on e7, missing the back-rank mate.',
    },
    {
      id: 'e3',
      title: 'Exam 3: King & Queen Knight Fork',
      fen: '2q1k3/pp3ppp/8/5N2/8/8/PPP2PPP/6K1 w - - 0 1',
      prompt: 'White to move. Deliver a decisive Knight fork.',
      expectedMove: 'f5d6',
      hint: 'No hints in exam mode.',
      misconception: 'Missed the safe outpost on d6 forking the King on e8 and Queen on c8.',
    },
  ],
};
