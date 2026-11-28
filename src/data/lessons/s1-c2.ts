import type { ChapterContent } from '../../types/chapterEngine';

export const S1_C2_CONTENT: ChapterContent = {
  chapterId: 's1-c2',
  concept: {
    summary:
      'A Zwischenzug (German for "in-between move") breaks an expected recapture sequence by inserting a forcing check, capture, or threat first—winning material or ruining the opponent’s coordination before you recapture.',
    keyPrinciples: [
      'Never recapture automatically. Always pause to check whether you have a forcing in-between check or counter-threat.',
      'Back-rank checks, knight forks, and promotion checks are the most common Zwischenzug triggers.',
      'A Zwischenzug works because the opponent must answer your forcing move before they can save the piece involved in the original trade.',
    ],
    checklist: [
      'Before recapturing, scan for checks that deflect a defender or fork a loose piece.',
      'Check if an intermediate capture creates a stronger threat than the opponent’s.',
      'Verify the board state after the opponent’s forced reply to confirm your recapture is still available.',
    ],
  },
  demo: {
    title: 'Back-Rank Zwischenzug Before Recapturing',
    steps: [
      {
        fen: '3r2k1/5ppp/8/8/3q4/8/3Q1PPP/4R1K1 w - - 0 1',
        moveLabel: 'Starting Position',
        explanation:
          'Black’s Queen on d4 is defended by the Rook on d8. Recapturing immediately with 1. Qxd4 Rxd4 leads to an equal endgame.',
      },
      {
        fen: '3rR1k1/5ppp/8/8/3q4/8/3Q1PPP/6K1 b - - 1 1',
        moveLabel: '1. Re8+!',
        explanation:
          'Instead of recapturing, White inserts an intermediate back-rank check. Black cannot save the Queen because the King is in check.',
      },
      {
        fen: '4r1k1/5ppp/8/8/3q4/8/3Q1PPP/6K1 w - - 0 2',
        moveLabel: '1... Rxe8',
        explanation:
          'Black’s only legal move is to capture the Rook, abandoning the defense of the d4-Queen.',
      },
      {
        fen: '4r1k1/5ppp/8/8/3Q4/8/5PPP/6K1 b - - 0 2',
        moveLabel: '2. Qxd4',
        explanation:
          'Now White captures the undefended Queen, emerging a full Queen against a Rook ahead.',
      },
    ],
  },
  guided: {
    title: 'Candidate Move Selection: In-Between Royal Fork',
    fen: 'r2rk3/ppp2ppp/8/1N6/3q4/8/PPP2PPP/3Q2K1 w - - 0 1',
    prompt:
      'White to move. Black’s Queen on d4 is defended by the d8-Rook. Instead of trading Queens immediately, find the forcing Zwischenzug.',
    candidates: [
      {
        san: 'Nxc7+',
        uci: 'b5c7',
        isBest: true,
        evaluation:
          'Winning Zwischenzug: checks the King on e8 and forks the a8-Rook before resolving the d4-Queen.',
      },
      {
        san: 'Qxd4',
        uci: 'd1d4',
        isBest: false,
        evaluation:
          'Automatic recapture: after 1...Rxd4, material is equal and Black activates the Rook.',
      },
      {
        san: 'Qe2+',
        uci: 'd1e2',
        isBest: false,
        evaluation:
          'Inferior check: Black steps aside with 1...Kf8 and keeps all material intact.',
      },
    ],
    expectedMove: 'b5c7',
    hints: [
      'Look for a Knight check that simultaneously attacks an undefended Black Rook.',
      'Play Nxc7+ (b5 to c7) before touching the d4-Queen.',
    ],
    explanation:
      'Nxc7+ forces the Black King to move (e.g., 1...Kf8), after which 2. Qxd4 Rxd4 3. Nxa8 leaves White a full Rook ahead.',
  },
  challenges: [
    {
      id: 's1-c2-c1',
      title: 'Deflecting the c-File Defender',
      fen: '2r3k1/5ppp/8/8/8/2q5/5PPP/2Q1R1K1 w - - 0 1',
      prompt:
        'White to move. Black’s Queen on c3 is guarded by the c8-Rook. Insert a forcing check before recapturing.',
      expectedMove: 'e1e8',
      hint: 'Check the Black King on the 8th rank to pull the c8-Rook away from the c-file.',
      misconception: 'Recapturing on c3 immediately instead of deflecting the defender with Re8+.',
    },
    {
      id: 's1-c2-c2',
      title: 'In-Between Queen Check & Double Attack',
      fen: 'r3k3/5ppp/8/p7/1r6/8/1R3PPP/3Q2K1 w - - 0 1',
      prompt:
        'White to move. Black’s Rook on b4 attacks your Rook on b2. Avoid a passive trade by inserting a forcing Queen check.',
      expectedMove: 'd1e1',
      hint: 'Find a checking square on the e-file that also attacks the Black Rook on b4.',
      misconception: 'Trading Rooks on b4 automatically instead of playing the forcing Zwischenzug Qe1+.',
    },
  ],
  exam: [
    {
      id: 's1-c2-e1',
      title: 'Exam 1: Back-Rank Deflection',
      fen: '1r4k1/5ppp/8/8/1q6/8/1Q3PPP/4R1K1 w - - 0 1',
      prompt:
        'White to move. Punish Black’s back-rank weakness with an in-between check before taking on b4.',
      expectedMove: 'e1e8',
      hint: 'No hints in exam mode.',
      misconception: 'Played Qxb4 immediately instead of inserting 1. Re8+ to deflect the b8-Rook.',
    },
    {
      id: 's1-c2-e2',
      title: 'Exam 2: Promotion Check Zwischenzug',
      fen: '3r2k1/4Pppp/8/8/3q4/8/3Q1PPP/6K1 w - - 0 1',
      prompt:
        'White to move. Black’s d4-Queen is defended by the d8-Rook. Find the decisive in-between capture.',
      expectedMove: 'e7d8',
      hint: 'No hints in exam mode.',
      misconception: 'Missed 1. exd8=Q+, which eliminates the defender with check and forces mate.',
    },
    {
      id: 's1-c2-e3',
      title: 'Exam 3: Checking Out of the Trade',
      fen: '3qk3/ppp2ppp/8/7n/3r4/8/PPPQ1PPP/3R2K1 w - - 0 1',
      prompt:
        'White to move. Your Queen on d2 is attacked by Black’s Rook. Insert an in-between check that wins a piece.',
      expectedMove: 'd2e2',
      hint: 'No hints in exam mode.',
      misconception: 'Traded Queens/Rooks on d4 instead of playing 1. Qe2+, forking the King and h5-Knight.',
    },
  ],
};
