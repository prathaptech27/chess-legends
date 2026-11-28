import { describe, it, expect } from 'vitest';
import { computeOverallRating } from '../store/usePlayerStore';
import {
  calculateNextReviewDate,
  generateAdaptiveReport,
} from '../services/adaptive/trainingEngine';
import type { PlayerProfile } from '../types/chess';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

describe('Rating & Spaced Repetition Rules', () => {
  it('computes the 7-dimension composite overall rating accurately', () => {
    const overall = computeOverallRating({
      tactical: 1400,
      calculation: 1300,
      positional: 1200,
      opening: 1200,
      endgame: 1100,
      defensive: 1100,
      practical: 1100,
    });
    expect(overall).toBe(1200);
  });

  it('schedules 1-day review when mastery threshold (<85%) is missed', () => {
    const now = Date.now();
    const nextIso = calculateNextReviewDate(67, 1);
    const diffDays = Math.round((new Date(nextIso).getTime() - now) / MS_PER_DAY);
    expect(diffDays).toBe(1);
  });

  it('schedules 3-day review for mastered chapters (85%–94%)', () => {
    const now = Date.now();
    const nextIso = calculateNextReviewDate(90, 1);
    const diffDays = Math.round((new Date(nextIso).getTime() - now) / MS_PER_DAY);
    expect(diffDays).toBe(3);
  });

  it('scales review interval for perfect mastery (95%+) across attempts', () => {
    const now = Date.now();
    const nextIso = calculateNextReviewDate(100, 2);
    const diffDays = Math.round((new Date(nextIso).getTime() - now) / MS_PER_DAY);
    expect(diffDays).toBe(14);
  });
});

describe('Adaptive Weakness Detection & Daily Plan', () => {
  it('detects the weakest skill dimension and prioritizes overdue reviews', () => {
    const profile: PlayerProfile = {
      diagnosticCompleted: true,
      xp: 200,
      streak: 3,
      ratings: {
        tactical: 1350,
        calculation: 1250,
        positional: 1220,
        opening: 1200,
        endgame: 1180,
        defensive: 1050, // Clear weakness
        practical: 1200,
      },
      mastery: {
        's1-c1': {
          chapterId: 's1-c1',
          accuracy: 67,
          mastered: false,
          attempts: 1,
          lastPracticedAt: new Date(Date.now() - 2 * MS_PER_DAY).toISOString(),
          nextReviewAt: new Date(Date.now() - MS_PER_DAY).toISOString(),
        },
      },
    };

    const report = generateAdaptiveReport(profile);

    expect(report.weakest.key).toBe('defensive');
    expect(report.weakest.status).toBe('Weakness');
    expect(report.strongest.key).toBe('tactical');
    expect(report.dueReviews[0].isOverdue).toBe(true);
    expect(report.dailyPlan[0].id).toBe('task-review');
  });
});
