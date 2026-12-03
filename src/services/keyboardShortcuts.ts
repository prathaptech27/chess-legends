export type GlobalShortcutAction = 'mute' | 'theme' | 'prev_move' | 'next_move';

export interface ShortcutKeyEvent {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
  target?: EventTarget | null;
}

export function isEditableTarget(target: EventTarget | null | undefined): boolean {
  if (!target || typeof target !== 'object') return false;
  const el = target as { tagName?: string; isContentEditable?: boolean };
  if (el.isContentEditable) return true;
  const tag = el.tagName?.toUpperCase();
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

export function resolveGlobalShortcut(
  event: ShortcutKeyEvent
): GlobalShortcutAction | null {
  if (event.ctrlKey || event.metaKey || event.altKey) return null;
  if (isEditableTarget(event.target)) return null;

  const lower = event.key.toLowerCase();
  if (lower === 'm') return 'mute';
  if (lower === 't') return 'theme';
  if (event.key === 'ArrowLeft') return 'prev_move';
  if (event.key === 'ArrowRight') return 'next_move';

  return null;
}
