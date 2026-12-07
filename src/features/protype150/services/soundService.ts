// Zero-lag Web Audio synthesizer for loud, crisp Mechanical Blue Switch clicks + error thud
let audioCtx: AudioContext | null = null;

// Adjust between 0.1 (soft) and 1.0 (max loud)
const MASTER_VOLUME = 0.9;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playKeyClick(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // 1. Crisp tactile click (Blue Switch snap)
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(1650, now);
  osc.frequency.exponentialRampToValueAtTime(420, now + 0.025);

  gain.gain.setValueAtTime(0.48 * MASTER_VOLUME, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.035);

  // 2. Punchy keycap bottom-out body
  const bodyOsc = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  bodyOsc.type = "sine";
  bodyOsc.frequency.setValueAtTime(230, now);
  bodyOsc.frequency.exponentialRampToValueAtTime(95, now + 0.038);

  bodyGain.gain.setValueAtTime(0.36 * MASTER_VOLUME, now);
  bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);

  bodyOsc.connect(bodyGain);
  bodyGain.connect(ctx.destination);
  bodyOsc.start(now);
  bodyOsc.stop(now + 0.048);
}

export function playErrorSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(175, now);
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.085);

  gain.gain.setValueAtTime(0.28 * MASTER_VOLUME, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.095);
}
