export type SoundKind = 'correct' | 'wrong' | 'flip' | 'complete' | 'click';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  const Ctor = w.AudioContext || w.webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffsetSec: number,
  durationSec: number,
  gainPeak: number,
  type: OscillatorType = 'sine'
) {
  const startAt = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startAt);

  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(gainPeak, startAt + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startAt);
  osc.stop(startAt + durationSec + 0.02);
}

export function playSound(kind: SoundKind, enabled = true): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (kind === 'correct') {
      // Gentle bright two-note chime: C5 -> E5
      playTone(ctx, 523.25, 0, 0.09, 0.075, 'sine');
      playTone(ctx, 659.25, 0.075, 0.14, 0.08, 'sine');
    } else if (kind === 'wrong') {
      // Soft muted low tone
      playTone(ctx, 220, 0, 0.09, 0.055, 'triangle');
      playTone(ctx, 180, 0.08, 0.12, 0.05, 'triangle');
    } else if (kind === 'flip') {
      playTone(ctx, 440, 0, 0.04, 0.028, 'sine');
    } else if (kind === 'click') {
      playTone(ctx, 580, 0, 0.035, 0.025, 'sine');
    } else if (kind === 'complete') {
      // Warm ascending triad: C5 -> E5 -> G5
      playTone(ctx, 523.25, 0, 0.11, 0.07, 'sine');
      playTone(ctx, 659.25, 0.09, 0.11, 0.075, 'sine');
      playTone(ctx, 783.99, 0.18, 0.22, 0.085, 'sine');
    }
  } catch {
    // Ignore audio context restrictions gracefully
  }
}
