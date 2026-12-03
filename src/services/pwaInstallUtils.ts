export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export const INSTALL_BANNER_DISMISS_KEY = 'chess_legends_pwa_install_dismissed';

export function isStandaloneDisplay(
  matchMediaFn?: (query: string) => { matches: boolean },
  navigatorStandalone?: boolean
): boolean {
  if (navigatorStandalone === true) return true;
  if (matchMediaFn) {
    return matchMediaFn('(display-mode: standalone)').matches;
  }
  return false;
}

export function isIosSafari(userAgent: string): boolean {
  const ua = userAgent.toLowerCase();
  const isIos = /iphone|ipad|ipod/.test(ua);
  const isSafari = /safari/.test(ua) && !/crios|fxios|edgios|chrome/.test(ua);
  return isIos && isSafari;
}

export function shouldShowInstallBanner(params: {
  hasDeferredPrompt: boolean;
  isIos: boolean;
  isStandalone: boolean;
  isDismissed: boolean;
}): boolean {
  if (params.isStandalone || params.isDismissed) return false;
  return params.hasDeferredPrompt || params.isIos;
}
