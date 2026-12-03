import { describe, it, expect } from 'vitest';
import {
  isEditableTarget,
  resolveGlobalShortcut,
} from '../services/keyboardShortcuts';

describe('Global Keyboard Shortcuts', () => {
  it('maps M, T, ArrowLeft, and ArrowRight to their respective actions', () => {
    expect(resolveGlobalShortcut({ key: 'm' })).toBe('mute');
    expect(resolveGlobalShortcut({ key: 'M' })).toBe('mute');
    expect(resolveGlobalShortcut({ key: 't' })).toBe('theme');
    expect(resolveGlobalShortcut({ key: 'T' })).toBe('theme');
    expect(resolveGlobalShortcut({ key: 'ArrowLeft' })).toBe('prev_move');
    expect(resolveGlobalShortcut({ key: 'ArrowRight' })).toBe('next_move');
    expect(resolveGlobalShortcut({ key: 'x' })).toBeNull();
  });

  it('ignores shortcuts when modifier keys are held', () => {
    expect(resolveGlobalShortcut({ key: 't', ctrlKey: true })).toBeNull();
    expect(resolveGlobalShortcut({ key: 'm', metaKey: true })).toBeNull();
    expect(resolveGlobalShortcut({ key: 'ArrowLeft', altKey: true })).toBeNull();
  });

  it('ignores shortcuts while typing in inputs, textareas, selects, or contentEditable', () => {
    expect(isEditableTarget({ tagName: 'INPUT' } as unknown as EventTarget)).toBe(true);
    expect(isEditableTarget({ tagName: 'TEXTAREA' } as unknown as EventTarget)).toBe(true);
    expect(isEditableTarget({ tagName: 'SELECT' } as unknown as EventTarget)).toBe(true);
    expect(
      isEditableTarget({ tagName: 'DIV', isContentEditable: true } as unknown as EventTarget)
    ).toBe(true);

    expect(
      resolveGlobalShortcut({
        key: 'm',
        target: { tagName: 'TEXTAREA' } as unknown as EventTarget,
      })
    ).toBeNull();
  });
});
