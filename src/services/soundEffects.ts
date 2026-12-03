export type SoundType = 'move' | 'capture' | 'check' | 'castle' | 'success' | 'error';

export const SOUND_ENABLED_KEY = 'chess_legends_sound_enabled';

let audioCtx: AudioContext | null = null;
let memorySoundEnabled: boolean | null = null;

export function isSoundEnabled(): boolean {
  try {
    if (typeof localStorage !== 'undefined') {
      const val = localStorage.getItem(SOUND_ENABLED_KEY);
      if (val !== null) return val === '1';
    }
  } catch {
    // Fallback to in-memory preference
  }
  return memorySoundEnabled === null ? true : memorySoundEnabled;
}

export function setSoundEnabled(enabled: boolean): void {
  memorySoundEnabled = enabled;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SOUND_ENABLED_KEY, enabled ? '1' : '0');
    }
  } catch {
    // Ignore storage errors
  }
}

export function getSoundTypeForSan(san: string): SoundType {
  if (san.includes('+') || san.includes('#')) return 'check';
  if (san.startsWith('O-O')) return 'castle';
  if (san.includes('x')) return 'capture';
  return 'move';
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  durationSec: number,
  type: OscillatorType,
  gainPeak: number,
  delaySec: number = 0
): void {
  const start = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);

  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, start + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + durationSec + 0.01);
}

export function playChessSound(sound: SoundType): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  switch (sound) {
    case 'move':
      playTone(ctx, 260, 0.06, 'triangle', 0.14);
      break;
    case 'capture':
      playTone(ctx, 180, 0.09, 'sawtooth', 0.16);
      playTone(ctx, 120, 0.08, 'triangle', 0.14, 0.02);
      break;
    case 'castle':
      playTone(ctx, 240, 0.06, 'triangle', 0.14, 0);
      playTone(ctx, 300, 0.06, 'triangle', 0.14, 0.08);
      break;
    case 'check':
      playTone(ctx, 520, 0.1, 'sine', 0.16, 0);
      playTone(ctx, 680, 0.12, 'sine', 0.14, 0.07);
      break;
    case 'success':
      playTone(ctx, 440, 0.09, 'sine', 0.12, 0);
      playTone(ctx, 660, 0.14, 'sine', 0.14, 0.08);
      break;
    case 'error':
      playTone(ctx, 170, 0.14, 'sawtooth', 0.12, 0);
      break;
  }
}

export function playMoveSound(san: string): void {
  playChessSound(getSoundTypeForSan(san));
}
