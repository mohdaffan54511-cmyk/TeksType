// src/lib/numbersAudio.js
// Zero-latency Web Audio API synthesizer for tactile number typing

let sharedCtx = null;
let clickNoiseBuffer = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function getClickNoiseBuffer(ctx) {
  if (clickNoiseBuffer && clickNoiseBuffer.sampleRate === ctx.sampleRate) {
    return clickNoiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.018); // 18ms transient burst
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    // Fast exponential decay shapes a crisp tactile snap
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.16));
  }
  clickNoiseBuffer = buffer;
  return buffer;
}

export function playKeyClick(enabled = true, streak = 0) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // 1. Crisp switch transient (bandpass-filtered micro burst)
  const noise = ctx.createBufferSource();
  noise.buffer = getClickNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  // Gentle upward shimmer as streak builds (capped so it stays natural)
  const pitchLift = Math.min(streak, 50) * 6;
  filter.frequency.setValueAtTime(1900 + pitchLift, now);
  filter.Q.setValueAtTime(1.6, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.085, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);

  // 2. Subtle muted mechanical bottom-out "thock"
  const body = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  body.type = "triangle";
  body.frequency.setValueAtTime(175 + Math.min(streak, 30) * 0.8, now);
  body.frequency.exponentialRampToValueAtTime(78, now + 0.032);

  bodyGain.gain.setValueAtTime(0.055, now);
  bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.034);

  body.connect(bodyGain);
  bodyGain.connect(ctx.destination);
  body.start(now);
  body.stop(now + 0.038);
}

export function playErrorThud(enabled = true) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const lowpass = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(128, now);
  osc.frequency.exponentialRampToValueAtTime(62, now + 0.095);

  lowpass.type = "lowpass";
  lowpass.frequency.setValueAtTime(280, now);

  gain.gain.setValueAtTime(0.11, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  osc.connect(lowpass);
  lowpass.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.105);
}

export function playCompletionChime(enabled = true, variant = "short") {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Soft Cmaj9 harmonic shimmer for long strings, quick fifth for short chunks
  const freqs = variant === "long" ? [523.25, 659.25, 783.99, 1046.5] : [523.25, 783.99];
  const step = variant === "long" ? 0.042 : 0.03;

  freqs.forEach((freq, idx) => {
    const start = now + idx * step;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(variant === "long" ? 0.048 : 0.032, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + (variant === "long" ? 0.34 : 0.19));

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + (variant === "long" ? 0.36 : 0.21));
  });
}
