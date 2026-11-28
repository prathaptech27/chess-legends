export type SkillCategory =
  | 'diagnostic'
  | 'tactics'
  | 'calculation'
  | 'openings'
  | 'positional'
  | 'middlegame'
  | 'endgame'
  | 'practical'
  | 'master_games'
  | 'preparation'
  | 'tournament'
  | 'mastery';

export type ChapterStatus = 'ready' | 'planned';

export interface ChapterMeta {
  id: string;
  number: number;
  stageId: number;
  title: string;
  skillCategory: SkillCategory;
  targetRating: number;
  prerequisites: string[];
  objectives: string[];
  estimatedMinutes: number;
  xpReward: number;
  status: ChapterStatus;
}

export interface StageMeta {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  category: SkillCategory;
  chapters: ChapterMeta[];
}

export interface SkillRatings {
  tactical: number;
  calculation: number;
  positional: number;
  opening: number;
  endgame: number;
  defensive: number;
  practical: number;
}

export interface ChapterMasteryRecord {
  chapterId: string;
  accuracy: number;
  mastered: boolean;
  attempts: number;
  lastPracticedAt: string;
  nextReviewAt?: string;
}

export interface PlayerProfile {
  diagnosticCompleted: boolean;
  xp: number;
  streak: number;
  ratings: SkillRatings;
  mastery: Record<string, ChapterMasteryRecord>;
}
