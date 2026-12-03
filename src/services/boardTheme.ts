export type BoardThemeId = 'classic' | 'wood' | 'midnight';

export interface BoardTheme {
  id: BoardThemeId;
  label: string;
  light: string;
  dark: string;
  highlight: string;
}

export const BOARD_THEME_KEY = 'chess_legends_board_theme';

export const BOARD_THEMES: Record<BoardThemeId, BoardTheme> = {
  classic: {
    id: 'classic',
    label: 'Classic Green',
    light: '#ebecd0',
    dark: '#739552',
    highlight: '#baca44',
  },
  wood: {
    id: 'wood',
    label: 'Tournament Wood',
    light: '#f0d9b5',
    dark: '#b58863',
    highlight: '#cdd26a',
  },
  midnight: {
    id: 'midnight',
    label: 'Midnight Blue',
    light: '#dee3e6',
    dark: '#4b7399',
    highlight: '#7fa6d4',
  },
};

const THEME_ORDER: BoardThemeId[] = ['classic', 'wood', 'midnight'];

let memoryThemeId: BoardThemeId | null = null;

export function getBoardThemeId(): BoardThemeId {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(BOARD_THEME_KEY) as BoardThemeId | null;
      if (saved && saved in BOARD_THEMES) return saved;
    }
  } catch {
    // Fallback to in-memory theme
  }
  return memoryThemeId ?? 'classic';
}

export function getBoardTheme(id?: BoardThemeId): BoardTheme {
  const activeId = id ?? getBoardThemeId();
  return BOARD_THEMES[activeId] ?? BOARD_THEMES.classic;
}

export function applyBoardTheme(id: BoardThemeId): BoardTheme {
  const theme = BOARD_THEMES[id] ?? BOARD_THEMES.classic;
  if (typeof document !== 'undefined') {
    const root = document.documentElement.style;
    root.setProperty('--board-light', theme.light);
    root.setProperty('--board-dark', theme.dark);
    root.setProperty('--board-highlight', theme.highlight);
  }
  return theme;
}

export function setBoardThemeId(id: BoardThemeId): BoardTheme {
  memoryThemeId = id;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(BOARD_THEME_KEY, id);
    }
  } catch {
    // Ignore storage errors
  }
  return applyBoardTheme(id);
}

export function cycleBoardTheme(): BoardTheme {
  const current = getBoardThemeId();
  const nextIndex = (THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length;
  return setBoardThemeId(THEME_ORDER[nextIndex]);
}
