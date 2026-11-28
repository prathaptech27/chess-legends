import { describe, it, expect } from 'vitest';
import {
  createTournamentField,
  generateSwissPairings,
  calculatePerformanceRating,
} from '../services/tournament/swissEngine';

describe('Swiss Tournament Engine', () => {
  it('creates an 8-player field including the human player', () => {
    const field = createTournamentField(1400, 'Club (1200-1500)');
    expect(field.length).toBe(8);
    expect(field.some((p) => p.isHuman)).toBe(true);
  });

  it('pairs all 8 players into 4 unique boards without duplicate players', () => {
    const field = createTournamentField(1400, 'Club (1200-1500)');
    const pairings = generateSwissPairings(field);
    expect(pairings.length).toBe(4);

    const ids = new Set<string>();
    for (const p of pairings) {
      ids.add(p.whiteId);
      ids.add(p.blackId);
    }
    expect(ids.size).toBe(8);
  });

  it('computes Tournament Performance Rating accurately for 50% and 100% scores', () => {
    expect(calculatePerformanceRating([1500, 1600, 1700], 1.5)).toBe(1600);
    expect(calculatePerformanceRating([1500, 1500, 1500], 3)).toBe(1900);
  });
});
