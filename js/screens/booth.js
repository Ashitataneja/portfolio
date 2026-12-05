// Photo booth (camera button on Home): live camera, swipeable filter circles, AT logo on every photo.
// Faces are tracked (js/facetrack.js), so filters sit on the face and tilt with it.
import { h, title, icon, esc, logo, announce, reducedMotion, downloadBlob, trapFocus } from '../ui.js';
import { play } from '../sound.js';
import { loadTracker, readFace } from '../facetrack.js';

// ---- where the face is: tracked when possible, otherwise the oval guide ----
let TRACK = null, VW = 1, VH = 1;
const face = (w, hh) => {
  if (!TRACK) return { cx: w * .5, cy: hh * .47, fw: w * .42, rot: 0 };
  const s = Math.max(w / VW, hh / VH), ox = (w - VW * s) / 2, oy = (hh - VH * s) / 2;
  const fw = TRACK.fw * VW * s * 1.05;
  return { cx: ox + TRACK.ex * VW * s, cy: oy + TRACK.ny * VH * s - fw * .12, fw, rot: TRACK.rot };
};
// Soft, shaded shapes (no cartoon outlines) so the props read as part of the photo.
const ear = (x, cx, cy, wd, ht, rot, fill, inner) => {
  x.save(); x.translate(cx, cy); x.rotate(rot);
  x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = wd * .5; x.shadowOffsetY = wd * .12;
  const g = x.createRadialGradient(-wd * .3, -ht * .3, wd * .1, 0, 0, Math.max(wd, ht));
  g.addColorStop(0, shade(fill, 30)); g.addColorStop(.7, fill); g.addColorStop(1, shade(fill, -40));
  x.beginPath(); x.ellipse(0, 0, wd, ht, 0, 0, Math.PI * 2); x.fillStyle = g; x.fill();
  x.shadowColor = 'transparent';
  if (inner) { const gi = x.createRadialGradient(0, ht * .2, 0, 0, ht * .15, ht * .7); gi.addColorStop(0, shade(inner, 20)); gi.addColorStop(1, shade(inner, -25));
    x.beginPath(); x.ellipse(0, ht * .15, wd * .55, ht * .62, 0, 0, Math.PI * 2); x.fillStyle = gi; x.fill(); }
  x.restore();
};
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16), c = v => Math.max(0, Math.min(255, v + amt));
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
}
const tri = (x, pts, fill, inner) => {
  x.save(); x.shadowColor = 'rgba(0,0,0,.3)'; x.shadowBlur = 14; x.shadowOffsetY = 4;
  x.beginPath(); pts.forEach(([a, b], k) => (k ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath();
  const ys = pts.map(p => p[1]), g = x.createLinearGradient(0, Math.min(...ys), 0, Math.max(...ys));
  g.addColorStop(0, shade(fill, -30)); g.addColorStop(1, fill);
  x.fillStyle = g; x.lineJoin = 'round'; x.lineWidth = 8; x.strokeStyle = g; x.stroke(); x.fill(); x.restore();
  if (inner) { const [p0, p1, p2] = pts; const c = [(p0[0] + p1[0] + p2[0]) / 3, (p0[1] + p1[1] + p2[1]) / 3];
    x.beginPath(); pts.forEach(([a, b], k) => { const q = [c[0] + (a - c[0]) * .55, c[1] + (b - c[1]) * .55]; k ? x.lineTo(...q) : x.moveTo(...q); }); x.closePath(); x.fillStyle = inner; x.globalAlpha = .85; x.fill(); x.globalAlpha = 1; }
};
const star = (x, cx, cy, r, fill) => {
  x.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr = k % 2 ? r * .32 : r; x.lineTo(cx + rr * Math.sin(a), cy - rr * Math.cos(a)); }
  x.closePath(); x.fillStyle = fill; x.fill(); x.lineWidth = Math.max(2, r * .14); x.strokeStyle = '#111'; x.stroke();
};
const heart = (x, cx, cy, r, fill) => {
  x.beginPath(); x.moveTo(cx, cy + r); x.bezierCurveTo(cx - r * 2, cy - r * .2, cx - r * .8, cy - r * 1.6, cx, cy - r * .5);
  x.bezierCurveTo(cx + r * .8, cy - r * 1.6, cx + r * 2, cy - r * .2, cx, cy + r); x.fillStyle = fill; x.fill(); x.lineWidth = Math.max(2, r * .16); x.strokeStyle = '#111'; x.stroke();
};
const nose = (x, cx, cy, r, fill) => {
  const g = x.createRadialGradient(cx - r * .3, cy - r * .3, r * .05, cx, cy, r * 1.1); g.addColorStop(0, shade(fill, 60)); g.addColorStop(.5, fill); g.addColorStop(1, shade(fill, -30));
  x.save(); x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = r * .6; x.shadowOffsetY = r * .15;
  x.beginPath(); x.ellipse(cx, cy, r, r * .72, 0, 0, Math.PI * 2); x.fillStyle = g; x.fill(); x.restore();
  x.beginPath(); x.ellipse(cx - r * .3, cy - r * .28, r * .22, r * .12, -.4, 0, Math.PI * 2); x.fillStyle = 'rgba(255,255,255,.75)'; x.fill(); };
const whiskers = (x, cx, cy, s) => { x.strokeStyle = 'rgba(30,20,20,.7)'; x.lineWidth = s * .012; x.lineCap = 'round';
  for (const d of [-1, 1]) for (const k of [-1, 0, 1]) { x.beginPath(); x.moveTo(cx + d * s * .18, cy + k * s * .06); x.lineTo(cx + d * s * .6, cy + k * s * .14); x.stroke(); } };
const cheeks = (x, f, col) => { for (const d of [-1, 1]) { const cx = f.cx + d * f.fw * .3, cy = f.cy + f.fw * .2, g = x.createRadialGradient(cx, cy, 0, cx, cy, f.fw * .13);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, f.fw * .14, f.fw * .09, 0, 0, Math.PI * 2); x.fill(); } };

export const FILTERS = [
  { id: 'none', name: 'Original', swatch: '#ffffff', glyph: '📷', css: 'none', draw: null },
  { id: 'puppy', name: 'Puppy', swatch: '#C98A55', glyph: '🐶', css: 'saturate(1.1)', draw(x, w, hh) {
    const f = face(w, hh);
    ear(x, f.cx - f.fw * .55, f.cy - f.fw * .45, f.fw * .2, f.fw * .42, .5, '#8A5A35', '#B9825A');
    ear(x, f.cx + f.fw * .55, f.cy - f.fw * .45, f.fw * .2, f.fw * .42, -.5, '#8A5A35', '#B9825A');
    nose(x, f.cx, f.cy + f.fw * .12, f.fw * .1, '#2a1a12');
    { const ty = f.cy + f.fw * .52, g = x.createLinearGradient(0, ty - f.fw * .1, 0, ty + f.fw * .16); g.addColorStop(0, '#c9445f'); g.addColorStop(1, '#ff8aa5'); x.beginPath(); x.ellipse(f.cx, ty, f.fw * .085, f.fw * .14, 0, 0, Math.PI * 2); x.fillStyle = g; x.fill(); x.fillStyle = 'rgba(150,30,60,.5)'; x.fillRect(f.cx - 1.5, ty - f.fw * .08, 3, f.fw * .14); } } },
  { id: 'kitty', name: 'Kitty', swatch: '#F996D8', glyph: '🐱', css: 'saturate(1.15) brightness(1.04)', draw(x, w, hh) {
    const f = face(w, hh), s = f.fw;
    tri(x, [[f.cx - s * .62, f.cy - s * .45], [f.cx - s * .5, f.cy - s * 1.05], [f.cx - s * .15, f.cy - s * .68]], '#F7F0E6', '#F996D8');
    tri(x, [[f.cx + s * .62, f.cy - s * .45], [f.cx + s * .5, f.cy - s * 1.05], [f.cx + s * .15, f.cy - s * .68]], '#F7F0E6', '#F996D8');
    nose(x, f.cx, f.cy + s * .12, s * .06, '#F996D8'); whiskers(x, f.cx, f.cy + s * .16, s); cheeks(x, f, 'rgba(249,150,216,.45)'); } },
  { id: 'bunny', name: 'Bunny', swatch: '#FFE3EF', glyph: '🐰', css: 'brightness(1.06) saturate(1.05)', draw(x, w, hh) {
    const f = face(w, hh), s = f.fw;
    ear(x, f.cx - s * .25, f.cy - s * 1.05, s * .16, s * .5, -.18, '#FFFFFF', '#F9B6D6');
    ear(x, f.cx + s * .25, f.cy - s * 1.05, s * .16, s * .5, .18, '#FFFFFF', '#F9B6D6');
    nose(x, f.cx, f.cy + s * .12, s * .05, '#F37A9A'); cheeks(x, f, 'rgba(249,150,216,.4)'); } },
  { id: 'bear', name: 'Teddy', swatch: '#A86B3C', glyph: '🧸', css: 'sepia(.15) saturate(1.1)', draw(x, w, hh) {
    const f = face(w, hh), s = f.fw;
    for (const d of [-1, 1]) { x.beginPath(); x.arc(f.cx + d * s * .52, f.cy - s * .7, s * .2, 0, Math.PI * 2); x.fillStyle = '#8A5A35'; x.fill(); x.lineWidth = 6; x.strokeStyle = '#111'; x.stroke();
      x.beginPath(); x.arc(f.cx + d * s * .52, f.cy - s * .7, s * .1, 0, Math.PI * 2); x.fillStyle = '#D9A27A'; x.fill(); }
    nose(x, f.cx, f.cy + s * .12, s * .07, '#2a1a12'); } },
  { id: 'crown', name: 'Flower crown', swatch: '#FADF05', glyph: '🌸', css: 'saturate(1.2) brightness(1.03)', draw(x, w, hh, t) {
    const f = face(w, hh), s = f.fw, cols = ['#F996D8', '#FADF05', '#F04A12', '#FFFFFF'];
    for (let k = 0; k < 9; k++) { const a = Math.PI * (1.12 + k * .095), r = s * .62;
      const px = f.cx + Math.cos(a) * r, py = f.cy - s * .2 + Math.sin(a) * r * .9;
      for (let q = 0; q < 5; q++) { const b = q * Math.PI * 2 / 5 + t / 900; x.beginPath(); x.arc(px + Math.cos(b) * s * .05, py + Math.sin(b) * s * .05, s * .045, 0, Math.PI * 2); x.fillStyle = cols[k % 4]; x.fill(); x.lineWidth = 2; x.strokeStyle = '#111'; x.stroke(); }
      x.beginPath(); x.arc(px, py, s * .03, 0, Math.PI * 2); x.fillStyle = '#FADF05'; x.fill(); x.stroke(); } } },
  { id: 'shades', name: 'Main character', swatch: '#111111', glyph: '😎', css: 'contrast(1.12) saturate(1.15)', draw(x, w, hh) {
    const f = face(w, hh), s = f.fw, y = f.cy - s * .08;
    x.fillStyle = '#111'; for (const d of [-1, 1]) { x.beginPath(); x.roundRect(f.cx + d * s * .26 - s * .21, y - s * .1, s * .42, s * .22, s * .08); x.fill(); }
    x.fillRect(f.cx - s * .08, y - s * .05, s * .16, s * .05);
    x.fillStyle = 'rgba(255,255,255,.55)'; for (const d of [-1, 1]) x.fillRect(f.cx + d * s * .26 - s * .12, y - s * .06, s * .1, s * .03);
    x.font = `800 ${Math.round(s * .14)}px Outfit, sans-serif`; x.textAlign = 'center';
    x.lineWidth = s * .03; x.strokeStyle = '#111'; x.strokeText('MAIN CHARACTER', f.cx, hh * .9); x.fillStyle = '#FADF05'; x.fillText('MAIN CHARACTER', f.cx, hh * .9); } },
  { id: 'sparkle', name: 'Y2K sparkle', swatch: '#C8A8FF', glyph: '✨', css: 'saturate(1.3) hue-rotate(-12deg) brightness(1.06)', draw(x, w, hh, t) {
    const pts = [[.14, .2, 1], [.86, .16, .8], [.1, .62, .7], [.9, .58, 1.1], [.24, .86, .6], [.78, .84, .8], [.5, .08, .7]];
    pts.forEach(([a, b, s], k) => star(x, w * a, hh * b, w * .04 * s * (1 + .18 * Math.sin(t / 260 + k)), k % 2 ? '#FFFFFF' : '#FADF05')); } },
  { id: 'love', name: 'Lovestruck', swatch: '#F04A12', glyph: '💖', css: 'saturate(1.2) brightness(1.04)', draw(x, w, hh, t) {
    const f = face(w, hh); cheeks(x, f, 'rgba(240,74,18,.35)');
    for (let k = 0; k < 7; k++) { const a = t / 1200 + k * Math.PI * 2 / 7; heart(x, f.cx + Math.cos(a) * f.fw * .75, f.cy - f.fw * .95 + Math.sin(a) * f.fw * .12, f.fw * .06, k % 2 ? '#F996D8' : '#F04A12'); } } },
  { id: 'retro', name: 'Retro film', swatch: '#E9A23B', glyph: '🎞️', css: 'sepia(.55) contrast(1.08) saturate(1.2) brightness(1.02)', draw(x, w, hh) {
    for (let k = 0; k < 420; k++) { x.fillStyle = `rgba(60,30,0,${Math.random() * .12})`; x.fillRect(Math.random() * w, Math.random() * hh, 2, 2); }
    const d = new Date(), ds = `'${String(d.getFullYear()).slice(2)} ${d.getMonth() + 1} ${d.getDate()}`;
    x.font = `700 ${Math.round(w * .045)}px "Courier New", monospace`; x.textAlign = 'right'; x.fillStyle = '#FF7A1A'; x.shadowColor = '#FF7A1A'; x.shadowBlur = 8;
    x.fillText(ds, w * .93, hh * .93); x.shadowBlur = 0; } },
];

// AT logo stamp, drawn on every captured photo
function stamp(x, w, hh) {
  const s = w / 900;
  x.save(); x.translate(w - 40 * s, hh - 40 * s);
  x.font = `${Math.round(44 * s)}px "Titan One", sans-serif`; const tw = x.measureText('AT').width;
  const bw = tw + 40 * s, bh = 66 * s;
  x.fillStyle = '#111'; x.beginPath(); x.roundRect(-bw, -bh + 5 * s, bw, bh, bh / 2); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.roundRect(-bw, -bh, bw, bh, bh / 2); x.fill(); x.lineWidth = 5 * s; x.strokeStyle = '#111'; x.stroke();
  x.fillStyle = '#111'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('AT', -bw / 2, -bh / 2 + 2 * s);
  x.font = `700 ${Math.round(22 * s)}px Outfit, sans-serif`; x.textAlign = 'right'; x.textBaseline = 'alphabetic';
  x.lineWidth = 5 * s; x.strokeStyle = 'rgba(0,0,0,.6)'; x.strokeText('ashita taneja', -bw - 14 * s, -20 * s); x.fillStyle = '#fff'; x.fillText('ashita taneja', -bw - 14 * s, -20 * s);
  x.restore();
}

// Draws the current filter, turned with the head when the face is tracked.
let current = 0;
function drawFilter(x, w, hh, t) {
  const F = FILTERS[current]; if (!F.draw) return;
  const f = face(w, hh);
  x.save(); x.translate(f.cx, f.cy); x.rotate(f.rot || 0); x.translate(-f.cx, -f.cy);
  F.draw(x, w, hh, t); x.restore();
}

export async function render() {
  TRACK = null;
  const el = h(`<section class="screen booth bg-grid" aria-labelledby="booth-h">
    ${logo()}
    <header class="booth__head">
      ${title('Photo booth', { id: 'booth-h', cls: 'tilt-l' })}
      <p class="tag booth__tag">Pick a filter. Strike a pose.</p>
    </header>
    <div class="booth__cam">
      <div class="booth__finder">
        <video class="booth__video" playsinline muted autoplay hidden></video>
        <canvas class="booth__fx" aria-hidden="true"></canvas>
        <span class="booth__guide" aria-hidden="true"></span>
        <div class="booth__start">
          <p>Turn on your camera to try the filters. Nothing is recorded or uploaded.</p>
          <button class="btn btn--primary" type="button" data-start>${icon('camera')} Turn on camera</button>
        </div>
        <span class="booth__flash" aria-hidden="true"></span>
        <span class="booth__count" aria-live="assertive"></span>
      </div>
      <p class="booth__name" aria-live="polite"></p>
      <div class="booth__rail">
        <ul class="booth__filters" role="listbox" aria-label="Filters. Swipe or use arrow keys; press the middle circle to take a photo." tabindex="0">
          ${FILTERS.map((f, k) => `<li role="option" class="booth__f" data-k="${k}" aria-label="${esc(f.name)}" style="--sw:${f.swatch}"><span>${f.glyph}</span></li>`).join('')}
        </ul>
        <button class="booth__shutter" type="button" data-sound="none" aria-label="Take a photo"><i></i></button>
      </div>
    </div>
    <div class="stripes stripes--bottom" aria-hidden="true"></div>
  </section>`);

  const video = el.querySelector('.booth__video');
  const fx = el.querySelector('.booth__fx'), fctx = fx.getContext('2d');
  const list = el.querySelector('.booth__filters'), items = [...list.children];
  const nameEl = el.querySelector('.booth__name'), startBox = el.querySelector('.booth__start');
  let k = 0, stream = null, source = null, raf = 0, alive = true;

  // ---- filter carousel (centre item = active) ----
  const centreOf = li => li.offsetLeft + li.offsetWidth / 2 - list.clientWidth / 2;
  function setActive(n, { scroll = true, quiet = false } = {}) {
    n = Math.max(0, Math.min(FILTERS.length - 1, n));
    if (n !== k && !quiet) play('tick');
    k = n; current = n;
    items.forEach((li, j) => { li.classList.toggle('is-on', j === k); li.setAttribute('aria-selected', j === k); });
    list.setAttribute('aria-activedescendant', '');
    nameEl.textContent = FILTERS[k].name;
    video.style.filter = FILTERS[k].css;
    if (scroll) list.scrollTo({ left: centreOf(items[k]), behavior: reducedMotion() ? 'auto' : 'smooth' });
  }
  let scrollT = 0;
  list.addEventListener('scroll', () => {
    cancelAnimationFrame(scrollT);
    scrollT = requestAnimationFrame(() => {
      const mid = list.scrollLeft + list.clientWidth / 2;
      let best = 0, d = 1e9; items.forEach((li, j) => { const dd = Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid); if (dd < d) { d = dd; best = j; } });
      if (best !== k) setActive(best, { scroll: false });
    });
  }, { passive: true });
  items.forEach((li, j) => li.addEventListener('click', () => setActive(j)));
  list.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); setActive(k + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setActive(k - 1); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); capture(); }
  });

  // ---- live preview ----
  function loop(t) {
    if (!alive) return;
    const r = fx.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    if (fx.width !== Math.round(r.width * dpr)) { fx.width = Math.round(r.width * dpr); fx.height = Math.round(r.height * dpr); }
    fctx.clearRect(0, 0, fx.width, fx.height);
    if (tracker && video.readyState >= 2) { VW = video.videoWidth; VH = video.videoHeight; TRACK = readFace(tracker, video, TRACK); }
    if (source) drawFilter(fctx, fx.width, fx.height, t);
    el.classList.toggle('is-tracked', !!TRACK);
    raf = requestAnimationFrame(loop);
  }
  let tracker = null;
  async function start() {
    if (navigator.mediaDevices?.getUserMedia) {
      try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1080 }, height: { ideal: 1080 } }, audio: false }); }
      catch { stream = null; }
    }
    if (!alive) { stream?.getTracks().forEach(t => t.stop()); return; }
    if (!stream) {
      startBox.querySelector('p').textContent = 'The camera is blocked or not available. Allow camera access in your browser settings, then try again.';
      announce('Camera not available.');
      return;
    }
    video.srcObject = stream; video.hidden = false; source = 'cam'; try { await video.play(); } catch { /* */ }
    loadTracker().then(t => { if (alive) tracker = t; });
    startBox.hidden = true; el.classList.add('is-live');
    setActive(k, { quiet: true });
    list.focus({ preventScroll: true });
  }
  el.querySelector('[data-start]').addEventListener('click', start);

  // ---- capture ----
  async function capture() {
    if (!source) return start();
    const cnt = el.querySelector('.booth__count');
    for (const n of ['3', '2', '1']) { cnt.textContent = n; play('tick'); await new Promise(r => setTimeout(r, reducedMotion() ? 120 : 600)); }
    cnt.textContent = '';
    play('shutter');
    const fl = el.querySelector('.booth__flash'); fl.classList.remove('is-on'); void fl.offsetWidth; fl.classList.add('is-on');
    await document.fonts.load('44px "Titan One"').catch(() => {});
    const S = 1080, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
    const m = video, mw = m.videoWidth, mh = m.videoHeight, sq = Math.min(mw, mh);
    x.save(); x.translate(S, 0); x.scale(-1, 1);
    x.filter = FILTERS[k].css === 'none' ? 'none' : FILTERS[k].css;
    x.drawImage(m, (mw - sq) / 2, (mh - sq) / 2, sq, sq, 0, 0, S, S); x.restore(); x.filter = 'none';
    drawFilter(x, S, S, performance.now());
    stamp(x, S, S);
    showResult(c);
  }
  el.querySelector('.booth__shutter').addEventListener('click', capture);

  function showResult(c) {
    const url = c.toDataURL('image/jpeg', .92);
    const box = h(`<div class="modal-backdrop booth-result" role="dialog" aria-modal="true" aria-label="Your photo">
      <figure class="booth-result__card"><img src="${url}" alt="Your photo with the ${esc(FILTERS[k].name)} filter and the AT logo"><figcaption>${esc(FILTERS[k].name)}</figcaption></figure>
      <div class="booth-result__btns">
        <button class="btn btn--primary" type="button" data-dl data-sound="shutter">${icon('download')} Download</button>
        <button class="btn" type="button" data-again>${icon('camera')} Take another</button>
      </div></div>`);
    document.getElementById('overlay-root').appendChild(box);
    const close = () => { release(); box.remove(); list.focus({ preventScroll: true }); };
    const release = trapFocus(box, close);
    box.querySelector('[data-dl]').addEventListener('click', () => c.toBlob(b => downloadBlob(b, `at-photo-booth-${FILTERS[k].id}.jpg`), 'image/jpeg', .92));
    box.querySelector('[data-again]').addEventListener('click', close);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    box.querySelector('[data-dl]').focus();
    play('chime');
  }

  return {
    el, title: 'Photo booth',
    mounted() { setActive(0, { quiet: true }); raf = requestAnimationFrame(loop); },
    destroy() { alive = false; cancelAnimationFrame(raf); stream?.getTracks().forEach(t => t.stop()); },
  };
}
