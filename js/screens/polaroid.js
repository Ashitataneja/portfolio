// Contact polaroid: a selfie (or one of Ashita's photos) prints out undeveloped.
// Shake to develop: phone motion on mobile; on desktop, grab it and shake side to side.
// Keyboard: Space / Enter shakes. It also develops slowly on its own, like a real instant photo.
import { h, icon, esc, announce, reducedMotion, downloadBlob, loadImage, cssVar } from '../ui.js';
import { play } from '../sound.js';
import { roundRect } from './about.js';

/** Ask for the front camera. Resolves to a MediaStream or null (denied / unavailable). */
export async function openCamera() {
  if (!navigator.mediaDevices?.getUserMedia) return null;
  try { return await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 960 }, height: { ideal: 960 } }, audio: false }); }
  catch { return null; }
}
/** Grab a square, mirrored frame from a playing <video>. */
export function grabFrame(video) {
  const s = Math.min(video.videoWidth, video.videoHeight) || 720, c = document.createElement('canvas');
  c.width = c.height = 900;
  const x = c.getContext('2d');
  x.translate(900, 0); x.scale(-1, 1);
  x.drawImage(video, (video.videoWidth - s) / 2, (video.videoHeight - s) / 2, s, s, 0, 0, 900, 900);
  return c.toDataURL('image/jpeg', .9);
}
/** iOS needs permission for motion, and only from a user gesture. Call this inside the click. */
export function askMotion() {
  try { if (typeof DeviceMotionEvent !== 'undefined' && DeviceMotionEvent.requestPermission) return DeviceMotionEvent.requestPermission().catch(() => 'denied'); } catch { /* ignore */ }
  return Promise.resolve('granted');
}

export function printPolaroid(host, { src, selfie, caption, link, linkLabel, external }) {
  host.querySelector('.pol')?.remove();
  const touch = matchMedia('(hover: none)').matches;
  const el = h(`<div class="pol" role="group" aria-label="Your instant photo">
    <div class="pol__card" tabindex="0" aria-describedby="pol-hint">
      <div class="pol__img"><img src="${src}" alt="${selfie ? 'Your photo' : 'A photograph by Ashita'}" draggable="false"></div>
      <p class="pol__cap">${esc(caption)}</p>
      <a class="pol__link" href="${esc(link)}" ${external ? 'target="_blank" rel="noopener"' : ''} aria-disabled="true" tabindex="-1">${esc(linkLabel)} ${icon('arrow-r')}</a>
    </div>
    <p class="pol__hint" id="pol-hint">${touch ? 'Shake your phone to develop it!' : 'Grab the photo and shake it side to side!'} <button class="pol__skip" type="button">Develop now</button></p>
    <div class="pol__meter" aria-hidden="true"><i></i></div>
    <div class="pol__done" hidden>
      <button class="btn btn--sm" type="button" data-dl data-sound="shutter">${icon('download')} Download</button>
      <button class="btn btn--sm" type="button" data-again>${icon('refresh')} Retake</button>
    </div>
  </div>`);
  host.appendChild(el);
  const card = el.querySelector('.pol__card'), linkEl = el.querySelector('.pol__link'), meter = el.querySelector('.pol__meter i');
  let dev = 0, done = false, raf = 0;

  const set = v => {
    dev = Math.min(1, v);
    el.style.setProperty('--dev', dev.toFixed(3));
    meter.style.width = (dev * 100) + '%';
    if (dev >= 1 && !done) finish();
  };
  function finish() {
    done = true;
    linkEl.removeAttribute('aria-disabled'); linkEl.removeAttribute('tabindex');
    el.classList.add('is-done');
    el.querySelector('.pol__hint').hidden = true; el.querySelector('.pol__meter').hidden = true;
    el.querySelector('.pol__done').hidden = false;
    play('chime'); announce(`Your photo is ready. ${caption}`);
    cleanup();
  }
  // slow self-developing, like the real thing (about 40 s)
  let last = performance.now();
  const tick = now => { if (done) return; set(dev + (now - last) / 40000); last = now; raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);

  // desktop: grab and shake (count direction reversals while dragging)
  let drag = null;
  card.addEventListener('dragstart', e => e.preventDefault());
  card.addEventListener('pointerdown', e => { if (done || e.pointerType === 'touch' && touch) return; e.preventDefault(); drag = { x: e.clientX, dir: 0, ox: e.clientX }; card.setPointerCapture(e.pointerId); el.classList.add('is-held'); });
  card.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, d = Math.sign(dx);
    card.style.setProperty('--sx', Math.max(-60, Math.min(60, e.clientX - drag.ox)) + 'px');
    if (Math.abs(dx) > 14) { if (d && d !== drag.dir) { drag.dir = d; set(dev + .07); play('tick'); } drag.x = e.clientX; }
  });
  const drop = () => { if (!drag) return; drag = null; el.classList.remove('is-held'); card.style.setProperty('--sx', '0px'); };
  card.addEventListener('pointerup', drop); card.addEventListener('pointercancel', drop);
  // phone: shake
  let lastShake = 0;
  const onMotion = e => {
    const a = e.accelerationIncludingGravity || e.acceleration; if (!a) return;
    const m = Math.hypot(a.x || 0, a.y || 0, a.z || 0);
    const now = performance.now();
    if (m > 18 && now - lastShake > 120) { lastShake = now; set(dev + .08); el.classList.remove('is-shake'); void el.offsetWidth; el.classList.add('is-shake'); }
  };
  addEventListener('devicemotion', onMotion);
  // keyboard: Space / Enter shakes
  card.addEventListener('keydown', e => {
    if (done || (e.key !== ' ' && e.key !== 'Enter')) return;
    e.preventDefault(); set(dev + .15); play('tick');
    el.classList.remove('is-shake'); void el.offsetWidth; el.classList.add('is-shake');
  });
  el.querySelector('.pol__skip').addEventListener('click', () => set(1));
  linkEl.addEventListener('click', e => { if (!done) e.preventDefault(); });
  function cleanup() { cancelAnimationFrame(raf); removeEventListener('devicemotion', onMotion); }

  el.querySelector('[data-dl]').addEventListener('click', async () => {
    const c = await drawPolaroid(src, caption, link);
    c.toBlob(b => downloadBlob(b, 'polaroid-from-ashita.png'), 'image/png');
  });
  if (reducedMotion()) set(1); else requestAnimationFrame(() => el.classList.add('is-in'));
  card.focus({ preventScroll: true });
  return { el, again: el.querySelector('[data-again]'), destroy: () => { cleanup(); el.remove(); } };
}

async function drawPolaroid(src, caption, link) {
  await document.fonts.ready;
  const im = await loadImage(src), c = document.createElement('canvas'); c.width = 1200; c.height = 1500;
  const x = c.getContext('2d'), ink = cssVar('--c-ink');
  x.fillStyle = '#fffdf8'; roundRect(x, 0, 0, 1200, 1500, 24); x.fill();
  const s = Math.max(1080 / im.width, 1080 / im.height);
  x.save(); x.beginPath(); x.rect(60, 60, 1080, 1080); x.clip();
  x.drawImage(im, 600 - im.width * s / 2, 600 - im.height * s / 2, im.width * s, im.height * s); x.restore();
  x.fillStyle = ink; x.font = '700 84px Caveat'; x.textAlign = 'center'; x.fillText(caption, 600, 1270);
  x.font = '600 34px Outfit'; x.fillText(link.replace(/^mailto:/, '').replace(/\?.*$/, '').replace(/^https?:\/\//, ''), 600, 1340);
  x.font = '40px "Titan One"'; x.fillText('AT', 600, 1440);
  return c;
}
