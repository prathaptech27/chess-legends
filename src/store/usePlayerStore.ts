import { useState, useCallback } from 'react';
import type { PlayerProfile, SkillRatings } from '../types/chess';

const STORAGE_KEY = 'chess-legends-profile-v2';

const DEFAULT_PROFILE: PlayerProfile = {
  diagnosticCompleted: false,
  xp: 0,
  streak: 1,
  ratings: {
    tactical: 1200,
    calculation: 1200,
    positional: 1200,
    opening: 1200,
    endgame: 1200,
    defensive: 1200,
    practical: 1200,
  },
  mastery: {},
};

export function computeOverallRating(ratings: SkillRatings): number {
  const values = Object.values(ratings);
  return Math.round(values.reduce((sum, v) => sum + v, 0) / values.length);
}

export function usePlayerStore() {
  const [profile, setProfile] = useState<PlayerProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const save = useCallback((next: PlayerProfile) => {
    setProfile(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const recordChapterResult = useCallback(
    (chapterId: string, accuracy: number, xpReward: number, ratingKey: keyof SkillRatings) => {
      const existing = profile.mastery[chapterId];
      const mastered = accuracy >= 85;
      const ratingDelta = mastered ? 25 : accuracy >= 60 ? 5 : -10;

      const next: PlayerProfile = {
        ...profile,
        xp: mastered && !existing?.mastered ? profile.xp + xpReward : profile.xp,
        ratings: {
          ...profile.ratings,
          [ratingKey]: Math.max(800, profile.ratings[ratingKey] + ratingDelta),
        },
        mastery: {
          ...profile.mastery,
          [chapterId]: {
            chapterId,
            accuracy: Math.max(existing?.accuracy ?? 0, accuracy),
            mastered: existing?.mastered || mastered,
            attempts: (existing?.attempts ?? 0) + 1,
            lastPracticedAt: new Date().toISOString(),
          },
        },
      };
      save(next);
    },
    [profile, save]
  );

  const applyDiagnosticRatings = useCallback(
    (calibratedRatings: SkillRatings, xpBonus: number) => {
      const next: PlayerProfile = {
        ...profile,
        diagnosticCompleted: true,
        xp: profile.diagnosticCompleted ? profile.xp : profile.xp + xpBonus,
        ratings: calibratedRatings,
        mastery: {
          ...profile.mastery,
          's0-c1': {
            chapterId: 's0-c1',
            accuracy: 100,
            mastered: true,
            attempts: (profile.mastery['s0-c1']?.attempts ?? 0) + 1,
            lastPracticedAt: new Date().toISOString(),
          },
        },
      };
      save(next);
    },
    [profile, save]
  );

  return {
    profile,
    overallRating: computeOverallRating(profile.ratings),
    masteredCount: Object.values(profile.mastery).filter((m) => m.mastered).length,
    recordChapterResult,
    applyDiagnosticRatings,
  };
}
