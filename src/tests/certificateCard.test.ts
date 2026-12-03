import { describe, it, expect } from 'vitest';
import {
  buildShareableProfileText,
  isCapstoneMastered,
} from '../services/certificateUtils';
import type { PlayerProfile } from '../types/chess';

const baseProfile: PlayerProfile = {
  ratings: {
    tactical: 1450,
    calculation: 1420,
    positional: 1380,
    opening: 1400,
    endgame: 1410,
    defensive: 1390,
    practical: 1430,
  },
  mastery: {},
  xp: 2500,
  streak: 7,
  diagnosticCompleted: true,
};

describe('Mastery Certificate & Shareable Skill Profile', () => {
  it('locks certificate until s11-c2 is mastered', () => {
    expect(isCapstoneMastered(baseProfile)).toBe(false);

    const certifiedProfile: PlayerProfile = {
      ...baseProfile,
      mastery: {
        's11-c2': {
          chapterId: 's11-c2',
          accuracy: 100,
          attempts: 1,
          mastered: true,
          lastPracticedAt: new Date().toISOString(),
        },
      },
    };
    expect(isCapstoneMastered(certifiedProfile)).toBe(true);
  });

  it('generates shareable summary text with ratings and certification badge', () => {
    const certifiedProfile: PlayerProfile = {
      ...baseProfile,
      mastery: {
        's11-c2': {
          chapterId: 's11-c2',
          accuracy: 95,
          attempts: 1,
          mastered: true,
          lastPracticedAt: new Date().toISOString(),
        },
      },
    };
    const text = buildShareableProfileText('Prathap', certifiedProfile, 1411, 18, 24);
    expect(text).toContain('Grandmaster Capstone Certified');
    expect(text).toContain('Overall Rating: 1411');
    expect(text).toContain('18/24');
  });
});
