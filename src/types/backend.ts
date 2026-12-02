export type MistakeSeverity = 'inaccuracy' | 'mistake' | 'blunder';

export interface BlunderEntry {
  id: string;
  fen: string;
  playedUci: string;
  bestUci: string;
  cpLoss: number;
  severity: MistakeSeverity;
  source: 'arena' | 'tournament' | 'online';
  repetitions: number;
  intervalDays: number;
  nextReviewAt: string;
  mastered: boolean;
  createdAt: string;
}

export interface TournamentCloudRecord {
  id: string;
  tournamentName: string;
  tier: string;
  timeControl: string;
  rounds: number;
  score: number;
  performanceRating: number;
  pgnBundle: string;
  createdAt: string;
}

export interface MatchmakingResult {
  status: 'waiting' | 'matched';
  roomCode?: string;
  color?: 'w' | 'b';
  opponentRating?: number;
}
