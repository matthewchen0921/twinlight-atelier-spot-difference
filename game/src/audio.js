// Synthesized WebAudio: a soft gallery chime on a find, a dull thock on a miss,
// a harp arpeggio when a scene is cleared. No audio files, mute with M.
let ctx = null;
let muted = false;
export function isMuted() { return muted; }
export function toggleMute() { muted = !muted; return muted; }
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', gain = 0.12, when = 0, slide = 0) {
  if (muted) return;
  const a = ac(); if (!a) return;
  const t = a.currentTime + when;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
}
export function playFind(streak = 0) {
  const base = 660 * Math.pow(2, Math.min(streak, 8) / 12);
  tone(base, 0.35, 'sine', 0.14); tone(base * 1.5, 0.4, 'sine', 0.09, 0.06); tone(base * 2, 0.5, 'triangle', 0.05, 0.12);
}
export function playMiss() { tone(140, 0.18, 'triangle', 0.12, 0, -50); tone(90, 0.22, 'sine', 0.1, 0.02, -30); }
export function playHint() { tone(1180, 0.5, 'sine', 0.06); tone(1560, 0.6, 'sine', 0.045, 0.14); }
export function playClick() { tone(520, 0.08, 'triangle', 0.06); }
export function playClear() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.7, 'triangle', 0.1, i * 0.11)); }
export function playTick() { tone(980, 0.05, 'square', 0.025); }
// The find chime climbs a semitone per streak step, so a hot hunt sings higher.
