import { describe, it, expect, beforeEach } from 'vitest';
import { computePlayerCpLoss, detectAndLogBlunder } from '../services/backend/blunderDetector';

describe('Automatic Mistake DNA Blunder Detector', () => {
  beforeEach(() => {
    const store: Record<string, string> = {};
    Object.defineProperty(globalThis, 'localStorage', {
      value: {
        getItem: (k: string) => store[k] ?? null,
        setItem: (k: string, v: string) => {
          store[k] = v;
        },
        removeItem: (k: string) => {
          delete store[k];
        },
      },
      configurable: true,
    });
  });

  it('computes centipawn loss accurately for both White and Black', () => {
    // White drops from +150 to -50 -> 200 cp loss
    expect(computePlayerCpLoss(150, -50, 'w')).toBe(200);
    // White improves from 0 to +100 -> 0 cp loss
    expect(computePlayerCpLoss(0, 100, 'w')).toBe(0);

    // Black drops from -120 (winning for Black) to +60 (winning for White) -> 180 cp loss
    expect(computePlayerCpLoss(-120, 60, 'b')).toBe(180);
    // Black improves from 0 to -90 -> 0 cp loss
    expect(computePlayerCpLoss(0, -90, 'b')).toBe(0);
  });

  it('ignores best moves and small inaccuracies under 40 cp', () => {
    const sameMove = detectAndLogBlunder({
      fenBeforeMove: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      playedUci: 'e2e4',
      bestUci: 'e2e4',
      evalBeforeCp: 30,
      evalAfterCp: -200,
      playerColor: 'w',
      source: 'arena',
    });
    expect(sameMove).toBeNull();

    const minorDrop = detectAndLogBlunder({
      fenBeforeMove: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      playedUci: 'a2a3',
      bestUci: 'e2e4',
      evalBeforeCp: 30,
      evalAfterCp: 5,
      playerColor: 'w',
      source: 'arena',
    });
    expect(minorDrop).toBeNull();
  });

  it('automatically logs blunders (>= 150 cp) into the Mistake DNA Vault', () => {
    const logged = detectAndLogBlunder({
      fenBeforeMove: '3r2k1/3q1ppp/8/1N6/8/8/5PPP/3QR1K1 w - - 0 1',
      playedUci: 'e1e8',
      bestUci: 'd1d7',
      evalBeforeCp: 400,
      evalAfterCp: -100,
      playerColor: 'w',
      source: 'arena',
    });

    expect(logged).not.toBeNull();
    expect(logged?.severity).toBe('blunder');
    expect(logged?.cpLoss).toBe(500);
    expect(logged?.source).toBe('arena');
  });
});
