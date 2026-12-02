import { describe, it, expect } from 'vitest';
import {
  classifyCentipawnLoss,
  calculateEloDelta,
  scheduleNextBlunderReview,
} from '../services/backend/mistakeDnaService';
import type { BlunderEntry } from '../types/backend';

describe('Backend V2 — Mistake DNA & Elo Engine', () => {
  it('classifies centipawn loss accurately across all thresholds', () => {
    expect(classifyCentipawnLoss(20)).toBeNull();
    expect(classifyCentipawnLoss(50)).toBe('inaccuracy');
    expect(classifyCentipawnLoss(110)).toBe('mistake');
    expect(classifyCentipawnLoss(220)).toBe('blunder');
  });

  it('calculates FIDE-style Elo deltas accurately', () => {
    expect(calculateEloDelta(1500, 1500, 1, 24)).toBe(12);
    expect(calculateEloDelta(1500, 1500, 0.5, 24)).toBe(0);
    expect(calculateEloDelta(1500, 1500, 0, 24)).toBe(-12);
    expect(calculateEloDelta(1300, 1700, 1, 24)).toBeGreaterThan(20);
  });

  it('advances spaced-repetition intervals on clean solves and resets on misses', () => {
    const base: BlunderEntry = {
      id: 'dna_1',
      fen: '8/8/8/8/8/8/8/4K2k w - - 0 1',
      playedUci: 'e1d1',
      bestUci: 'e1f1',
      cpLoss: 180,
      severity: 'blunder',
      source: 'arena',
      repetitions: 0,
      intervalDays: 1,
      nextReviewAt: new Date('2026-12-01T00:00:00Z').toISOString(),
      mastered: false,
      createdAt: new Date('2026-12-01T00:00:00Z').toISOString(),
    };

    const r1 = scheduleNextBlunderReview(base, true, new Date('2026-12-02T00:00:00Z'));
    expect(r1.repetitions).toBe(1);
    expect(r1.intervalDays).toBe(1);
    expect(r1.mastered).toBe(false);

    const r2 = scheduleNextBlunderReview(r1, true, new Date('2026-12-03T00:00:00Z'));
    expect(r2.repetitions).toBe(2);
    expect(r2.intervalDays).toBe(3);

    const missed = scheduleNextBlunderReview(r2, false, new Date('2026-12-06T00:00:00Z'));
    expect(missed.repetitions).toBe(0);
    expect(missed.intervalDays).toBe(1);
  });
});
