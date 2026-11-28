export type TimeControlKey = '3+2' | '5+3' | '10+5' | '15+10';
export type FieldTier = 'Club (1200-1500)' | 'Expert (1500-1850)' | 'Master (1850-2200)';

export interface TournamentPlayer {
  id: string;
  name: string;
  rating: number;
  isHuman: boolean;
  score: number;
  opponents: string[];
  colors: ('w' | 'b')[];
  buchholz: number;
}

export interface Pairing {
  board: number;
  whiteId: string;
  blackId: string;
  result?: '1-0' | '0-1' | '1/2-1/2';
}

export interface RoundRecord {
  round: number;
  opponentName: string;
  opponentRating: number;
  playerColor: 'w' | 'b';
  result: '1-0' | '0-1' | '1/2-1/2';
  termination: string;
  moves: string[];
  finalFen: string;
  finalEval?: string;
}

export interface TournamentState {
  id: string;
  name: string;
  totalRounds: number;
  currentRound: number;
  timeControl: TimeControlKey;
  tier: FieldTier;
  players: TournamentPlayer[];
  pairings: Pairing[];
  history: RoundRecord[];
  status: 'lobby' | 'playing' | 'between_rounds' | 'finished';
}
