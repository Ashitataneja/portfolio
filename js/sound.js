// Camera-flavoured sound effects, synthesised with Web Audio (no audio files).
// Respects the visitor's Sound setting (Accessibility panel). Audio unlocks on the first gesture.
import { store } from './state.js';

let ctx = null, master = null;
const enabled = () => store.get().a11y?.sound !== false;

function ac() {
  if (!ctx && navigator.userActivation && !navigator.userActivation.hasBeenActive) return null;   // browsers block audio before the first gesture
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.4; master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
// unlock on first interaction (autoplay policy)
['pointerdown', 'keydown', 'touchstart'].forEach(t => addEventListener(t, () => ac(), { once: true, passive: true }));

const noiseBuf = (() => { let b = null; return c => { if (b) return b; b = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }; })();

/** short filtered noise burst */
function burst(t, { dur = 0.03, freq = 3000, q = 1, type = 'bandpass', gain = 0.5, decay = 60 } = {}) {
  const c = ctx, src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  src.buffer = noiseBuf(c); f.type = type; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur + 3 / decay);
  src.connect(f).connect(g).connect(master); src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.2);
}
/** pitched thunk / beep */
function tone(t, { freq = 120, to = null, dur = 0.06, type = 'sine', gain = 0.4 } = {}) {
  const c = ctx, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.05);
}

// All sounds are short, soft and low-passed: familiar, never harsh.
const S = {
  // camera shutter: a soft double click (shutter open, shutter close)
  shutter() { const t = ctx.currentTime;
    burst(t, { dur: 0.006, freq: 2600, q: 1.2, gain: 0.28, decay: 140 }); tone(t, { freq: 220, to: 120, dur: 0.04, gain: 0.12 });
    burst(t + 0.07, { dur: 0.006, freq: 2100, q: 1.2, gain: 0.22, decay: 140 }); tone(t + 0.07, { freq: 180, to: 100, dur: 0.04, gain: 0.1 }); },
  // single detent of a dial
  tick() { const t = ctx.currentTime; burst(t, { dur: 0.004, freq: 3200, q: 3, gain: 0.16, decay: 160 }); },
  // soft button press
  click() { const t = ctx.currentTime; burst(t, { dur: 0.005, freq: 2200, q: 1.5, gain: 0.14, decay: 140 }); tone(t, { freq: 260, to: 200, dur: 0.025, gain: 0.05 }); },
  // picking up / setting down a photograph: a light paper flick
  photo() { const t = ctx.currentTime; burst(t, { dur: 0.05, freq: 1800, q: 0.7, type: 'bandpass', gain: 0.1, decay: 40 }); },
  // film advance: three gentle ratchet clicks
  wind() { const t = ctx.currentTime; for (let k = 0; k < 3; k++) burst(t + k * 0.045, { dur: 0.004, freq: 2800, q: 3, gain: 0.12, decay: 160 }); },
  // turning a notebook page: soft, low paper rustle
  page() { const c = ctx, t = c.currentTime, src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = noiseBuf(c); f.type = 'lowpass'; f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(1600, t + 0.18); f.frequency.linearRampToValueAtTime(600, t + 0.36);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.09, t + 0.08); g.gain.linearRampToValueAtTime(0.0001, t + 0.38);
    src.connect(f).connect(g).connect(master); src.start(t, Math.random() * 0.5); src.stop(t + 0.42); },
  // autofocus confirmation: a quiet, rounded double beep
  focus() { const t = ctx.currentTime; tone(t, { freq: 1500, dur: 0.05, gain: 0.04 }); tone(t + 0.08, { freq: 1500, dur: 0.05, gain: 0.04 }); },
  // clothes-peg spring
  snap() { const t = ctx.currentTime; burst(t, { dur: 0.005, freq: 3000, q: 2, gain: 0.2, decay: 160 }); tone(t, { freq: 520, to: 300, dur: 0.04, type: 'triangle', gain: 0.06 }); },
  // scratching a card
  scratch() { const t = ctx.currentTime; burst(t, { dur: 0.03, freq: 1600 + Math.random() * 800, q: 1, gain: 0.05, decay: 60 }); },
  // celebration chime
  chime() { const t = ctx.currentTime; [1046, 1318, 1568].forEach((f, k) => tone(t + k * 0.1, { freq: f, dur: 0.3, type: 'sine', gain: 0.06 })); },
};
// Old names map to the gentle set, so no harsh sound can be triggered anywhere.
Object.assign(S, { print: S.shutter, iris: () => {}, whoosh: S.photo, charge: S.focus });

let lastScratch = 0;
const lastAt = {};
export function play(name, ...args) {
  if (!enabled() || !S[name]) return;
  if (!ac()) return;
  if (name === 'scratch') { const n = performance.now(); if (n - lastScratch < 55) return; lastScratch = n; }
  { const n = performance.now(); if (n - (lastAt[name] || 0) < (name === 'shutter' ? 350 : 40)) return; lastAt[name] = n; }
  try { S[name](...args); } catch { /* ignore */ }
}

// Generic UI clicks: every button/link gets a camera-button click unless it declares its own sound.
addEventListener('click', e => {
  const t = e.target.closest('button, a, [role="button"]');
  if (!t || t.closest('[data-sound="none"]') || t.dataset.sound) {
    if (t?.dataset.sound && t.dataset.sound !== 'none') play(t.dataset.sound);
    return;
  }
  if (t.matches('a[href^="#/"]')) return;     // page changes get the camera shutter instead
  play('click');
}, true);
