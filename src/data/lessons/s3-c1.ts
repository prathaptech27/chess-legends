import type { ChapterContent } from '../../types/chapterEngine';

export const S3_C1_CONTENT: ChapterContent = {
  chapterId: 's3-c1',
  concept: {
    summary:
      'Opening mastery is not memorizing 20 moves of theory—it is recognizing the resulting pawn structure and knowing which pawn breaks and piece plans belong to it.',
    keyPrinciples: [
      'Every major opening leads to a recurring skeleton (such as the Carlsbad, Isolated Queen’s Pawn, or Pawn Chain). The pawn structure dictates where your pieces belong and which wing to attack.',
      'In the Carlsbad structure, White’s classic queenside plan is the Minority Attack (Rb1, b4–b5) to fracture Black’s c6/d5 pawns and create a permanent backward pawn.',
      'With an Isolated Queen’s Pawn (IQP) on d4, White plays for dynamic activity and the timely d4–d5 break before the opponent can permanently blockade the d5-square.',
    ],
    checklist: [
      'Identify the pawn skeleton as soon as the center stabilizes.',
      'Locate your primary pawn break (e.g., c4, d5, e4, or b5) before moving pieces aimlessly.',
      'Place Rooks behind the files that your planned pawn break will open.',
    ],
  },
  demo: {
    title: 'The Carlsbad Minority Attack (Rb1 → b4)',
    steps: [
      {
        fen: 'r2q1rk1/pp1nbppp/2p1pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'This classic Queen’s Gambit Exchange (Carlsbad) structure gives White a 2-vs-3 queenside pawn minority. White’s strategic plan is to push b4–b5 to undermine Black’s c6-pawn.',
      },
      {
        fen: 'r2q1rk1/pp1nbppp/2p1pn2/3p4/3P4/2NBPN2/PP3PPP/1RBQ1RK1 b - - 1 1',
        moveLabel: '1. Rb1!',
        explanation:
          'White supports the b-pawn advance with the Rook, preparing b2–b4 without hanging the b-file.',
      },
      {
        fen: 'r2qr1k1/pp1nbppp/2p1pn2/3p4/3P4/2NBPN2/PP3PPP/1RBQ1RK1 w - - 2 2',
        moveLabel: '1... Re8',
        explanation:
          'Black centralizes a Rook to prepare kingside play, leaving White free to launch the queenside advance.',
      },
      {
        fen: 'r2qr1k1/pp1nbppp/2p1pn2/3p4/1P1P4/2NBPN2/P4PPP/1RBQ1RK1 b - - 0 2',
        moveLabel: '2. b4!',
        explanation:
          'The minority attack is underway. Next, White will play b5 to force a structural weakness on c6 or d5.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: The IQP Central Break',
    fen: 'r2q1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 1',
    prompt:
      'White to move. You have an Isolated Queen’s Pawn (IQP) on d4 and active pieces aimed at the center. Select the candidate move that unleashes your dynamic potential before Black can blockade d5.',
    candidates: [
      {
        san: 'd5',
        uci: 'd4d5',
        isBest: true,
        evaluation:
          'Strongest break: liquidates the isolated pawn, opens the e-file for the Rook on e1, and forces Black’s pieces onto awkward squares.',
      },
      {
        san: 'a3',
        uci: 'a2a3',
        isBest: false,
        evaluation:
          'Too slow: gives Black time to establish a permanent blockade on d5 with ...Nb4 or ...Nd5.',
      },
      {
        san: 'Be3',
        uci: 'c1e3',
        isBest: false,
        evaluation:
          'Passive: defends d4 instead of using it as a battering ram, letting Black neutralize White’s initiative.',
      },
    ],
    expectedMove: 'd4d5',
    hints: [
      'Use your isolated d-pawn dynamically to open lines while your pieces are mobilized.',
      'Push d5 (d4 to d5) to strike at Black’s center.',
    ],
    explanation:
      '1. d5! is the thematic IQP break—after 1...exd5, White’s Bishops, Queen, and e1-Rook spring to life against Black’s loosened kingside.',
  },
  challenges: [
    {
      id: 's3-c1-c1',
      title: 'Executing the Minority Attack',
      fen: 'r2qr1k1/pp1nbppp/2p1pn2/3p4/1P1P4/2NBPN2/P4PPP/1RBQ1RK1 w - - 0 1',
      prompt:
        'White to move. Your Rook supports the b-file. Play the thematic queenside pawn break that attacks Black’s c6-pawn.',
      expectedMove: 'b4b5',
      hint: 'Advance the b4-pawn to undermine c6 and create a structural target.',
      misconception: 'Hesitated to play 1. b5!, delaying the core Carlsbad minority attack.',
    },
    {
      id: 's3-c1-c2',
      title: 'Challenging the Center with c4',
      fen: 'rnbq1rk1/ppp1bppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQ - 0 1',
      prompt:
        'White to move. Do not leave your c-pawn passive behind the c3-Knight in d4 openings—strike at Black’s d5-pawn immediately.',
      expectedMove: 'c2c4',
      hint: 'Push the c-pawn two squares to contest the d5-square.',
      misconception: 'Missed the fundamental 1. c4 break that fights for central space against ...d5.',
    },
  ],
  exam: [
    {
      id: 's3-c1-e1',
      title: 'Exam 1: Thematic IQP Break',
      fen: 'r2q1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 1',
      prompt: 'White to move. Play the dynamic central pawn break.',
      expectedMove: 'd4d5',
      hint: 'No hints in exam mode.',
      misconception: 'Failed to play 1. d5!, missing the key dynamic break of the IQP structure.',
    },
    {
      id: 's3-c1-e2',
      title: 'Exam 2: Carlsbad Minority Break',
      fen: 'r2qr1k1/pp1nbppp/2p1pn2/3p4/1P1P4/2NBPN2/P4PPP/1RBQ1RK1 w - - 0 1',
      prompt: 'White to move. Launch the queenside pawn break to weaken Black’s structure.',
      expectedMove: 'b4b5',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. b5!, the defining break of the Carlsbad minority attack.',
    },
    {
      id: 's3-c1-e3',
      title: 'Exam 3: Central Pawn Tension',
      fen: 'rnbq1rk1/ppp1bppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQ - 0 1',
      prompt: 'White to move. Challenge Black’s central d5-pawn with the thematic break.',
      expectedMove: 'c2c4',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. c4!, the primary central break in Queen’s Pawn openings.',
    },
  ],
};
