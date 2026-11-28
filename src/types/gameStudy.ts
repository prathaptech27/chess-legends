export interface CriticalMoment {
  ply: number; // 0-based index before the master's move is played
  prompt: string;
  masterSan: string;
  masterUci: string;
  idea: string;
  whyNotOther: string;
}

export interface MasterGame {
  id: string;
  title: string;
  white: string;
  black: string;
  year: number;
  event: string;
  theme: string;
  difficulty: string;
  moves: string[]; // Standard Algebraic Notation (SAN)
  criticalMoments: CriticalMoment[];
}
