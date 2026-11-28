import type { PlayerProfile, SkillRatings, ChapterMeta } from '../../types/chess';
import { ALL_CHAPTERS } from '../../data/curriculum/stages';

export interface SkillInsight {
  key: keyof SkillRatings;
  label: string;
  rating: number;
  status: 'Weakness' | 'Developing' | 'Strength';
}

export interface ReviewItem {
  chapter: ChapterMeta;
  accuracy: number;
  dueLabel: string;
  isOverdue: boolean;
}

export interface DailyTask {
  id: string;
  title: string;
  reason: string;
  durationMinutes: number;
  targetPage: 'Chess Academy' | 'Puzzle World' | 'Play vs Computer' | 'Legends Library';
  chapterId?: string;
}

export interface AdaptiveReport {
  insights: SkillInsight[];
  weakest: SkillInsight;
  strongest: SkillInsight;
  dueReviews: ReviewItem[];
  dailyPlan: DailyTask[];
}

const SKILL_LABELS: Record<keyof SkillRatings, string> = {
  tactical: 'Tactical Vision',
  calculation: 'Calculation Depth',
  positional: 'Positional Evaluation',
  opening: 'Opening Engineering',
  endgame: 'Endgame Technique',
  defensive: 'Defensive Resources',
  practical: 'Practical Decisions',
};

/**
 * Spaced repetition interval calculator (SM-2 inspired).
 * Failed (<85%) -> 1 day; Mastered (85-94%) -> 3 days; Perfect (95%+) -> 7 days, scaling with attempts.
 */
export function calculateNextReviewDate(accuracy: number, attempts: number): string {
  let days = 1;
  if (accuracy >= 95) {
    days = Math.min(30, 7 * Math.max(1, attempts));
  } else if (accuracy >= 85) {
    days = Math.min(14, 3 * Math.max(1, attempts));
  }
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
}

export function generateAdaptiveReport(profile: PlayerProfile): AdaptiveReport {
  const entries = (Object.keys(profile.ratings) as (keyof SkillRatings)[]).map((key) => ({
    key,
    label: SKILL_LABELS[key],
    rating: profile.ratings[key],
  }));

  const sorted = [...entries].sort((a, b) => a.rating - b.rating);
  const avg = sorted.reduce((sum, item) => sum + item.rating, 0) / sorted.length;

  const insights: SkillInsight[] = sorted.map((item) => ({
    ...item,
    status:
      item.rating < avg - 15
        ? 'Weakness'
        : item.rating > avg + 15
        ? 'Strength'
        : 'Developing',
  }));

  const weakest = insights[0];
  const strongest = insights[insights.length - 1];

  // Build spaced-repetition review queue
  const now = Date.now();
  const dueReviews: ReviewItem[] = Object.values(profile.mastery)
    .map((record) => {
      const chapter = ALL_CHAPTERS.find((c) => c.id === record.chapterId);
      if (!chapter) return null;
      const reviewTime = record.nextReviewAt ? new Date(record.nextReviewAt).getTime() : now;
      const isOverdue = reviewTime <= now || !record.mastered;
      const dueLabel = !record.mastered
        ? 'Needs mastery retry (<85%)'
        : isOverdue
        ? 'Due for spaced review today'
        : `Scheduled for ${new Date(reviewTime).toLocaleDateString()}`;
      return {
        chapter,
        accuracy: record.accuracy,
        dueLabel,
        isOverdue,
      };
    })
    .filter((item): item is ReviewItem => item !== null)
    .sort((a, b) => Number(b.isOverdue) - Number(a.isOverdue));

  // Build 3-step Daily Adaptive Training Plan
  const dailyPlan: DailyTask[] = [];

  if (dueReviews.length > 0 && dueReviews[0].isOverdue) {
    dailyPlan.push({
      id: 'task-review',
      title: `Spaced Review: ${dueReviews[0].chapter.title}`,
      reason: `${dueReviews[0].dueLabel} (Last accuracy: ${dueReviews[0].accuracy}%).`,
      durationMinutes: 15,
      targetPage: 'Chess Academy',
      chapterId: dueReviews[0].chapter.id,
    });
  } else {
    dailyPlan.push({
      id: 'task-chapter',
      title: 'Advance Core Curriculum: Double Attacks & Overloaded Pieces',
      reason: `Builds your ${weakest.label} (${weakest.rating}) with structured 6-phase training.`,
      durationMinutes: 25,
      targetPage: 'Chess Academy',
      chapterId: 's1-c1',
    });
  }

  dailyPlan.push({
    id: 'task-tactics',
    title: 'Calculation Warm-Up: Streak Tactical Drills',
    reason: `Sharpens forcing-move calculation to lift your ${weakest.label} rating.`,
    durationMinutes: 10,
    targetPage: 'Puzzle World',
  });

  dailyPlan.push({
    id: 'task-apply',
    title: 'Master Pattern Recognition & Stockfish Sparring',
    reason: 'Apply candidate-move selection in a real game or predict Grandmaster decisions.',
    durationMinutes: 20,
    targetPage: weakest.key === 'positional' || weakest.key === 'opening'
      ? 'Legends Library'
      : 'Play vs Computer',
  });

  return {
    insights,
    weakest,
    strongest,
    dueReviews,
    dailyPlan,
  };
}
