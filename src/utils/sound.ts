let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType, gainVal: number, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSound(kind: 'click' | 'correct' | 'wrong' | 'hit' | 'victory', muted: boolean): void {
  if (muted) return;
  switch (kind) {
    case 'click':
      playTone(520, 0.06, 'triangle', 0.06);
      break;
    case 'correct':
      playTone(523.25, 0.12, 'triangle', 0.09, 0);
      playTone(659.25, 0.16, 'triangle', 0.09, 0.08);
      break;
    case 'wrong':
      playTone(190, 0.18, 'sawtooth', 0.06, 0);
      playTone(145, 0.22, 'sawtooth', 0.05, 0.09);
      break;
    case 'hit':
      playTone(280, 0.09, 'square', 0.07, 0);
      playTone(130, 0.16, 'sawtooth', 0.07, 0.04);
      break;
    case 'victory':
      playTone(523.25, 0.14, 'triangle', 0.09, 0);
      playTone(659.25, 0.14, 'triangle', 0.09, 0.11);
      playTone(783.99, 0.14, 'triangle', 0.09, 0.22);
      playTone(1046.5, 0.32, 'triangle', 0.1, 0.34);
      break;
  }
}
