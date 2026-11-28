import type { SkillRatings } from '../../types/chess';

export interface DiagnosticQuestion {
  id: string;
  skillKey: keyof SkillRatings;
  skillLabel: string;
  title: string;
  fen: string;
  prompt: string;
  acceptableMoves: string[]; // UCI format (e.g., "b5c7")
  explanation: string;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'diag-tactical',
    skillKey: 'tactical',
    skillLabel: 'Tactical Vision',
    title: 'Forcing Double Attack',
    fen: 'r3k3/ppp2ppp/8/1N6/8/8/PPP2PPP/4K3 w - - 0 1',
    prompt: 'White to move. Find the forcing move that wins material immediately.',
    acceptableMoves: ['b5c7'],
    explanation: 'Nxc7+ forks the Black King on e8 and Rook on a8.',
  },
  {
    id: 'diag-calculation',
    skillKey: 'calculation',
    skillLabel: 'Calculation Depth',
    title: 'Overloaded Defender',
    fen: '6k1/4qppp/8/4r3/4Q3/8/5PPP/3R2K1 w - - 0 1',
    prompt: 'White to move. Calculate the forcing capture that punishes Black’s overloaded Queen.',
    acceptableMoves: ['e4e5'],
    explanation: '1. Qxe5 wins a full Rook because 1...Qxe5 allows 2. Rd8+ Qe8 3. Rxe8#.',
  },
  {
    id: 'diag-positional',
    skillKey: 'positional',
    skillLabel: 'Positional Evaluation',
    title: 'Seizing the Open File',
    fen: 'r4rk1/pp2qppp/2n1pn2/3p4/3P4/2N1PN2/PP3PPP/R2Q1RK1 w - - 0 1',
    prompt: 'White to move. Improve your passive Queenside Rook by claiming the only open file.',
    acceptableMoves: ['a1c1'],
    explanation: 'Rc1 immediately contests and controls the open c-file, increasing piece activity.',
  },
  {
    id: 'diag-opening',
    skillKey: 'opening',
    skillLabel: 'Opening Engineering',
    title: 'Active Piece Development',
    fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3',
    prompt: 'White to move. Develop your light-squared Bishop to an active square that pressures Black’s setup.',
    acceptableMoves: ['f1b5', 'f1c4'],
    explanation: 'Both Bb5 (Ruy Lopez) and Bc4 (Italian Game) develop with tempo and prepare rapid castling.',
  },
  {
    id: 'diag-endgame',
    skillKey: 'endgame',
    skillLabel: 'Endgame Technique',
    title: 'Seizing the Key Squares',
    fen: '8/4k3/8/4P3/4K3/8/8/8 w - - 0 1',
    prompt: 'White to move. Advance your King ahead of the pawn to seize a winning key square.',
    acceptableMoves: ['e4d5', 'e4f5'],
    explanation: 'Advancing the King to d5 or f5 takes control of the key squares ahead of the e5-pawn, guaranteeing promotion.',
  },
  {
    id: 'diag-defensive',
    skillKey: 'defensive',
    skillLabel: 'Defensive Resources',
    title: 'Preventing Back-Rank Mate',
    fen: '3r2k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1',
    prompt: 'White to move. Black threatens Rd1#. Play a safe prophylactic move to neutralize the threat.',
    acceptableMoves: ['g2g3', 'h2h3', 'g1f1'],
    explanation: 'Creating luft (g3 or h3) or stepping the King to f1 eliminates the back-rank mating net.',
  },
  {
    id: 'diag-practical',
    skillKey: 'practical',
    skillLabel: 'Practical Decisions',
    title: 'Clean Simplification',
    fen: '6k1/5ppp/8/8/3q4/3Q4/5PPP/R5K1 w - - 0 1',
    prompt: 'White is up a full Rook. Choose the most practical move to eliminate all enemy counterplay.',
    acceptableMoves: ['d3d4'],
    explanation: 'Qxd4 trades Queens cleanly, leaving an effortless winning Rook endgame with zero risk of perpetual check.',
  },
];
