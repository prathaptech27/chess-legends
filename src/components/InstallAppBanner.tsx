import { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import {
  INSTALL_BANNER_DISMISS_KEY,
  isIosSafari,
  isStandaloneDisplay,
  shouldShowInstallBanner,
  type BeforeInstallPromptEvent,
} from '../services/pwaInstallUtils';

export default function InstallAppBanner() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(INSTALL_BANNER_DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });

  const isStandalone =
    typeof window !== 'undefined'
      ? isStandaloneDisplay(
          window.matchMedia?.bind(window),
          (window.navigator as Navigator & { standalone?: boolean }).standalone
        )
      : false;

  const iosSafari =
    typeof navigator !== 'undefined' ? isIosSafari(navigator.userAgent) : false;

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setDismissed(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const visible = shouldShowInstallBanner({
    hasDeferredPrompt: Boolean(deferredPrompt),
    isIos: iosSafari,
    isStandalone,
    isDismissed: dismissed,
  });

  if (!visible) return null;

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setDeferredPrompt(null);
      setDismissed(true);
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(INSTALL_BANNER_DISMISS_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        padding: '12px 16px',
        margin: '0 0 18px',
        borderRadius: '12px',
        background: 'linear-gradient(135deg, rgba(129, 182, 76, 0.16), #302e2b)',
        border: '1px solid #81b64c',
        flexWrap: 'wrap',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: '#21201d',
            display: 'grid',
            placeItems: 'center',
            fontSize: '20px',
            border: '1px solid #81b64c',
          }}
        >
          ♞
        </div>
        <div>
          <b style={{ display: 'block', fontSize: '14px' }}>
            Install Chess Legends App
          </b>
          <small className="muted">
            {deferredPrompt
              ? 'Train offline with Stockfish, Puzzle Rush, and Mastery Lab from your home screen.'
              : 'Tap Share and select "Add to Home Screen" for full-screen offline training.'}
          </small>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {deferredPrompt ? (
          <button className="primary" onClick={handleInstallClick}>
            <Download size={15} /> Install App
          </button>
        ) : (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '12px',
              color: '#81b64c',
              fontWeight: 700,
            }}
          >
            <Share size={14} /> Add to Home Screen
          </span>
        )}
        <button
          className="icon-btn"
          aria-label="Dismiss install banner"
          onClick={handleDismiss}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
