import { describe, it, expect } from 'vitest';
import {
  getSoundTypeForSan,
  isSoundEnabled,
  playChessSound,
  setSoundEnabled,
} from '../services/soundEffects';

describe('Chess Sound Effects & Move Audio', () => {
  it('classifies SAN moves into move, capture, castle, and check sounds', () => {
    expect(getSoundTypeForSan('e4')).toBe('move');
    expect(getSoundTypeForSan('Nf3')).toBe('move');
    expect(getSoundTypeForSan('exd5')).toBe('capture');
    expect(getSoundTypeForSan('O-O')).toBe('castle');
    expect(getSoundTypeForSan('O-O-O')).toBe('castle');
    expect(getSoundTypeForSan('Bb5+')).toBe('check');
    expect(getSoundTypeForSan('Qxh7#')).toBe('check');
  });

  it('persists mute/unmute preference and fails safely without Web Audio', () => {
    setSoundEnabled(false);
    expect(isSoundEnabled()).toBe(false);
    expect(() => playChessSound('move')).not.toThrow();

    setSoundEnabled(true);
    expect(isSoundEnabled()).toBe(true);
    expect(() => playChessSound('check')).not.toThrow();
  });
});
