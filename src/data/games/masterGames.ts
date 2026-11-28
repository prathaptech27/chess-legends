import type { MasterGame } from '../../types/gameStudy';

export const MASTER_GAMES: MasterGame[] = [
  {
    id: 'morphy-opera-1858',
    title: 'The Opera Game',
    white: 'Paul Morphy',
    black: 'Duke of Brunswick & Count Isouard',
    year: 1858,
    event: 'Paris',
    theme: 'Development, Open Files & Sacrificial Attack',
    difficulty: 'Club → Expert',
    moves: [
      'e4', 'e5',
      'Nf3', 'd6',
      'd4', 'Bg4',
      'dxe5', 'Bxf3',
      'Qxf3', 'dxe5',
      'Bc4', 'Nf6',
      'Qb3', 'Qe7',
      'Nc3', 'c6',
      'Bg5', 'b5',
      'Nxb5', 'cxb5',
      'Bxb5+', 'Nbd7',
      'O-O-O', 'Rd8',
      'Rxd7', 'Rxd7',
      'Rd1', 'Qe6',
      'Bxd7+', 'Nxd7',
      'Qb8+', 'Nxb8',
      'Rd8#',
    ],
    criticalMoments: [
      {
        ply: 18, // Before 10. Nxb5
        prompt: 'Black just played 9...b5 to drive away your Bishop. How do you punish Black’s uncastled King and lag in development?',
        masterSan: 'Nxb5',
        masterUci: 'c3b5',
        idea: 'Sacrifice the Knight to rip open the center, pin the d7-Knight after Bxb5+, and bring every piece into the attack with tempo.',
        whyNotOther: 'Retreating the Bishop with 10. Be2 lets Black consolidate and waste White’s huge lead in development.',
      },
      {
        ply: 24, // Before 13. Rxd7
        prompt: 'Black’s d7-Knight is pinned to the King. How do you keep the initiative without letting Black untangle?',
        masterSan: 'Rxd7',
        masterUci: 'd1d7',
        idea: 'Eliminate the key defender and immediately replace the Rook on the open d-file with 14. Rd1.',
        whyNotOther: 'Quiet moves allow Black to trade pieces or escape with the King.',
      },
      {
        ply: 30, // Before 16. Qb8+
        prompt: 'White to move. Find the forcing Queen sacrifice that leads to an unstoppable back-rank checkmate.',
        masterSan: 'Qb8+',
        masterUci: 'b3b8',
        idea: 'Deflect the d7-Knight away from controlling d8 so 17. Rd8# is checkmate.',
        whyNotOther: 'Any non-forcing move allows Black to trade Queens on b3 or defend d8.',
      },
    ],
  },
  {
    id: 'reti-tartakower-1910',
    title: 'Double-Check Miniature',
    white: 'Richard Réti',
    black: 'Savielly Tartakower',
    year: 1910,
    event: 'Vienna',
    theme: 'Open d-File & Double Check Mating Net',
    difficulty: 'Club → Master',
    moves: [
      'e4', 'c6',
      'd4', 'd5',
      'Nc3', 'dxe4',
      'Nxe4', 'Nf6',
      'Qd3', 'e5',
      'dxe5', 'Qa5+',
      'Bd2', 'Qxe5',
      'O-O-O', 'Nxe4',
      'Qd8+', 'Kxd8',
      'Bg5+', 'Kc7',
      'Bd8#',
    ],
    criticalMoments: [
      {
        ply: 16, // Before 9. Qd8+
        prompt: 'Black just captured your Knight on e4, overlooking the open d-file. Find the decisive sacrifice.',
        masterSan: 'Qd8+',
        masterUci: 'd3d8',
        idea: 'Lure the Black King onto the d-file to unleash a lethal discovered double check on the next move.',
        whyNotOther: 'Recapturing or retreating leaves White down a full piece with no attack.',
      },
      {
        ply: 18, // Before 10. Bg5+
        prompt: 'Black’s King is on d8. Deliver the double check that forces checkmate in one more move.',
        masterSan: 'Bg5+',
        masterUci: 'd2g5',
        idea: 'Double check from both the Bishop on g5 and the Rook on d1 forces the King to move—blocking or capturing is impossible.',
        whyNotOther: 'A single check allows Black to block or capture the checking piece.',
      },
    ],
  },
];
