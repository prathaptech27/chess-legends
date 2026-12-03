import { describe, it, expect } from 'vitest';
import {
  BOARD_THEMES,
  cycleBoardTheme,
  getBoardTheme,
  getBoardThemeId,
  setBoardThemeId,
} from '../services/boardTheme';

describe('Board Theme Customizer', () => {
  it('defines Classic Green, Tournament Wood, and Midnight Blue themes', () => {
    expect(BOARD_THEMES.classic.label).toBe('Classic Green');
    expect(BOARD_THEMES.wood.label).toBe('Tournament Wood');
    expect(BOARD_THEMES.midnight.label).toBe('Midnight Blue');
  });

  it('persists theme selection and cycles cleanly through all three themes', () => {
    setBoardThemeId('classic');
    expect(getBoardThemeId()).toBe('classic');
    expect(getBoardTheme().light).toBe('#eeeed2');

    const second = cycleBoardTheme();
    expect(second.id).toBe('wood');
    expect(getBoardThemeId()).toBe('wood');

    const third = cycleBoardTheme();
    expect(third.id).toBe('midnight');
    expect(getBoardThemeId()).toBe('midnight');

    const wrapped = cycleBoardTheme();
    expect(wrapped.id).toBe('classic');
  });
});
