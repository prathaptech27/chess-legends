import { describe, it, expect } from 'vitest';
import {
  isIosSafari,
  isStandaloneDisplay,
  shouldShowInstallBanner,
} from '../services/pwaInstallUtils';

describe('PWA Install Prompt & Standalone Detection', () => {
  it('detects standalone display mode via matchMedia or iOS navigator flag', () => {
    expect(isStandaloneDisplay(() => ({ matches: true }), false)).toBe(true);
    expect(isStandaloneDisplay(() => ({ matches: false }), true)).toBe(true);
    expect(isStandaloneDisplay(() => ({ matches: false }), false)).toBe(false);
  });

  it('detects iOS Safari accurately without false positives on Chrome/Android', () => {
    expect(
      isIosSafari(
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
      )
    ).toBe(true);
    expect(
      isIosSafari(
        'Mozilla/5.0 (Linux; Android 15; SM-A566B) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
      )
    ).toBe(false);
  });

  it('controls install banner visibility based on prompt, standalone, and dismiss state', () => {
    expect(
      shouldShowInstallBanner({
        hasDeferredPrompt: true,
        isIos: false,
        isStandalone: false,
        isDismissed: false,
      })
    ).toBe(true);

    expect(
      shouldShowInstallBanner({
        hasDeferredPrompt: true,
        isIos: false,
        isStandalone: true,
        isDismissed: false,
      })
    ).toBe(false);

    expect(
      shouldShowInstallBanner({
        hasDeferredPrompt: true,
        isIos: false,
        isStandalone: false,
        isDismissed: true,
      })
    ).toBe(false);
  });
});
