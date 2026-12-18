// Tiny WebAudio synth: no audio files, every sound is an oscillator blip.
let ctx = null;
let muted = false;
export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }
function tone(freq, dur, type = 'sine', gain = 0.08, slide = 0) {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), ctx.currentTime + dur);
    amp.gain.setValueAtTime(gain, ctx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch { /* audio is decoration; never break the game */ }
}
export const sfx = {
  play: () => tone(520, 0.12, 'triangle', 0.07, 180),
  plant: () => tone(300, 0.16, 'sine', 0.09, -120),
  water: () => tone(700, 0.2, 'sine', 0.05, -350),
  bee: () => tone(880, 0.14, 'sawtooth', 0.025, 220),
  hit: () => tone(160, 0.18, 'square', 0.06, -70),
  bloom: () => { tone(660, 0.14, 'triangle', 0.08); setTimeout(() => tone(990, 0.2, 'triangle', 0.08), 90); },
  combo: () => { tone(784, 0.12, 'triangle', 0.09); setTimeout(() => tone(1175, 0.22, 'triangle', 0.09), 100); },
  hurt: () => tone(220, 0.22, 'sawtooth', 0.06, -110),
  win: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.28, 'triangle', 0.09), i * 130)),
  loss: () => [392, 330, 262, 196].forEach((f, i) => setTimeout(() => tone(f, 0.32, 'sine', 0.09), i * 160)),
  click: () => tone(440, 0.06, 'triangle', 0.05),
};
