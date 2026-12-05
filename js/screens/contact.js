// Screen 18 — Contact: rotary dial moves a pointer; the camera's screen shows the matching action.
import { h, title, deco, icon, esc, logo, announce, reducedMotion, trapFocus, downloadBlob } from '../ui.js';
import { play } from '../sound.js';
import { CONTACT } from '../content.js';
import { store } from '../state.js';
import { openCamera, grabFrame, askMotion, printPolaroid } from './polaroid.js';

const OPTS = [ // clockwise from top
  { id: 'email', label: 'Email', icon: 'mail', head: 'Email Me', line: CONTACT.email, cta: 'Send an Email', href: () => `mailto:${CONTACT.email}`,
    caption: 'Write to me!', linkLabel: 'Send an email', photo: 'ph_mountains' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', head: 'Find me on LinkedIn', line: 'Let’s connect professionally.', cta: 'Open LinkedIn', href: () => CONTACT.linkedin, ext: true,
    caption: 'Let’s connect!', linkLabel: 'Open LinkedIn', photo: 'ph_meadow' },
  { id: 'hello', label: 'Say Hello', icon: 'chat', head: 'Say Hello!', line: 'Got an idea, a question or just want to chat?', cta: 'Say Hello', href: () => `mailto:${CONTACT.email}?subject=${encodeURIComponent('Hello Ashita!')}`,
    caption: 'Hello from me to you!', linkLabel: 'Say hello', photo: 'ph_daffodils' },
  { id: 'resume', label: 'Resume', icon: 'doc', head: 'My Resume', line: 'Education, experience and skills in one place.', cta: 'Download Resume', href: () => CONTACT.resume, ext: true,
    caption: 'Here’s my resume', linkLabel: 'View resume', photo: 'ph_autumn' },
];
// Selfies taken here live only in this tab's memory: never uploaded, never stored.
const SHOTS = [];
const P = (r, a) => [50 + r * Math.sin(a * Math.PI / 180), 50 - r * Math.cos(a * Math.PI / 180)];
const quad = i => { const a0 = i * 90 - 45, a1 = i * 90 + 45, [x0, y0] = P(46, a0), [x1, y1] = P(46, a1), [x2, y2] = P(18, a1), [x3, y3] = P(18, a0); return `M${x0} ${y0}A46 46 0 0 1 ${x1} ${y1}L${x2} ${y2}A18 18 0 0 0 ${x3} ${y3}Z`; };

export async function render() {
  let i = store.get().contactIndex || 0;
  const el = h(`<section class="screen contact bg-grid" aria-labelledby="ct-h">
    ${logo()}
    <header class="contact__head">
      ${title('Contact', { id: 'ct-h', cls: 'tilt-l' })}
      <p class="tag contact__tag">Let’s connect!</p>
    </header>
    ${deco('burst', 'burst', 'left:52%;top:2%;transform:rotate(-10deg)')}
    <p class="note contact__tip tilt-r">Choose an option<br>from the dial!</p>
    <div class="cdial">
      <div class="cdial__face" role="radiogroup" aria-label="Contact options, use arrow keys or drag to turn the dial">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="49" fill="var(--c-yellow)" stroke="var(--c-ink)" stroke-width="1.6"/>
          <circle cx="50" cy="50" r="46.5" fill="var(--c-ink)"/>
          ${OPTS.map((o, k) => `<path class="cdial__seg" data-k="${k}" d="${quad(k)}" fill="var(--c-${k % 2 ? 'cream' : 'pink'})" stroke="var(--c-ink)" stroke-width="1.2"/>`).join('')}
          <circle cx="50" cy="50" r="16" fill="var(--c-yellow)" stroke="var(--c-ink)" stroke-width="1.6"/>
        </svg>
        ${OPTS.map((o, k) => { const [x, y] = P(32, k * 90); return `<button class="cdial__opt" role="radio" type="button" data-sound="none" data-k="${k}" style="left:${x}%;top:${y}%">${icon(o.icon)}<b>${esc(o.label)}</b></button>`; }).join('')}
      </div>
      <div class="cdial__ring" aria-hidden="true"><span class="cdial__pointer"></span></div>
    </div>
    ${deco('burst', 'burst', 'left:37%;top:46%;transform:rotate(-20deg)')}
    <div class="ccam">
      <svg class="ccam__body" viewBox="0 0 860 560" aria-hidden="true"><g stroke="var(--c-ink)" stroke-width="8" stroke-linejoin="round">
        <rect x="796" y="196" width="54" height="270" rx="24" fill="var(--c-yellow)"/>
        <rect x="150" y="22" width="180" height="70" rx="18" fill="var(--c-hot)"/>
        <rect x="612" y="58" width="176" height="36" rx="14" fill="var(--c-cream)"/>
        <rect x="642" y="24" width="116" height="48" rx="14" fill="var(--c-pink)"/>
        <rect x="18" y="78" width="800" height="460" rx="66" fill="var(--c-cream)"/>
        <path d="M18 214V144a66 66 0 0 1 66-66h668a66 66 0 0 1 66 66v70z" fill="var(--c-hot)"/>
        <path d="M18 472v0a66 66 0 0 0 66 66h668a66 66 0 0 0 66-66z" fill="var(--c-hot)"/>
        <rect x="58" y="104" width="150" height="88" rx="14" fill="var(--c-cream)"/>
        <rect x="78" y="120" width="110" height="56" rx="8" fill="var(--c-ink)"/>
        <circle cx="140" cy="340" r="54" fill="var(--c-yellow)"/>
      </g>
      <path d="M92 132h34v18H92z" fill="#fff" opacity=".9"/>
      <path d="M116 316a28 28 0 0 1 26-12" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7"/></svg>
      <div class="ccam__screen" aria-live="polite"></div>
      <button class="ccam__gal" type="button" data-sound="none" hidden aria-label="Your photos"><img alt=""><span class="ccam__gal-n"></span></button>
      <span class="ccam__flash" aria-hidden="true"></span>
      ${deco('burst', 'burst', 'right:-6%;top:-4%;transform:rotate(15deg)')}
    </div>
    <div class="ccam__acts-out"></div>
    <div class="pol-host" role="dialog" aria-modal="true" aria-label="Your instant photo" hidden><button class="icon-btn pol-host__x" type="button" aria-label="Close photo">${icon('close')}</button></div>
    <div class="stripes stripes--bottom" aria-hidden="true"></div>
  </section>`);

  const face = el.querySelector('.cdial__face');
  const ring = el.querySelector('.cdial__ring');
  const opts = [...el.querySelectorAll('.cdial__opt')];
  const screen = el.querySelector('.ccam__screen');
  const flash = el.querySelector('.ccam__flash');
  const polHost = el.querySelector('.pol-host');
  function closePol() {
    pol?.destroy(); pol = null;
    polHost.classList.remove('is-on'); polHost.hidden = true;
    screen.querySelector('.ccam__snap')?.focus();
  }
  polHost.querySelector('.pol-host__x').addEventListener('click', closePol);
  polHost.addEventListener('click', e => { if (e.target === polHost) closePol(); });
  const onEsc = e => { if (e.key === 'Escape' && !polHost.hidden) closePol(); };
  document.addEventListener('keydown', onEsc);
  let ringRot = i * 90;

  async function paintScreen() {
    const o = OPTS[i];
    const ext = o.ext ? ' target="_blank" rel="noopener"' : '';
    screen.innerHTML = `<div class="ccam__content" data-k="${i}">
      ${icon(o.icon, 'ccam__icon')}
      <h2>${esc(o.head)}</h2>
      <p class="${o.id === 'email' ? 'ccam__email' : ''}">${esc(o.line)}</p>
      <div class="ccam__acts">
        <button class="btn btn--case ccam__snap" type="button" data-sound="none">${icon('camera')} Take a photo</button>
        <a class="ccam__direct" href="${esc(o.href())}"${ext}>${esc(o.cta)} ${icon('arrow-r')}${o.ext ? '<span class="sr-only"> (opens in a new tab)</span>' : ''}</a>
      </div>
    </div>`;
    screen.querySelector('.ccam__snap').addEventListener('click', snap);
    // phones: the same actions sit under the camera, where there is room for them
    const out = el.querySelector('.ccam__acts-out');
    out.innerHTML = screen.querySelector('.ccam__acts').outerHTML;
    out.querySelector('.ccam__snap').addEventListener('click', snap);
  }
  // --- photo booth: selfie (with permission) or one of Ashita's photos, printed as a polaroid ---
  let stream = null, pol = null, snapping = false;
  const stopStream = () => { stream?.getTracks().forEach(t => t.stop()); stream = null; };
  async function snap() {
    if (snapping) return; snapping = true;
    const o = OPTS[i], k = i;
    askMotion();                                          // must run inside the click (iOS)
    pol?.destroy(); pol = null;
    screen.innerHTML = `<div class="ccam__content"><p>Asking for your camera…</p><p class="ccam__small">Allow it for a selfie, or decline and I’ll print one of my photos.</p></div>`;
    stream = await openCamera();
    let src, selfie = false;
    if (stream && k === i) {
      screen.innerHTML = `<div class="ccam__finder"><video playsinline muted autoplay></video><span class="ccam__count" aria-live="assertive"></span></div>`;
      const v = screen.querySelector('video'); v.srcObject = stream;
      try { await v.play(); } catch { /* autoplay */ }
      await new Promise(r => (v.readyState >= 2 ? r() : v.addEventListener('loadeddata', r, { once: true })));
      const cnt = screen.querySelector('.ccam__count');
      for (const n of ['3', '2', '1']) { cnt.textContent = n; play('tick'); await new Promise(r => setTimeout(r, reducedMotion() ? 200 : 700)); }
      cnt.textContent = 'Smile!';
      src = grabFrame(v); selfie = true; stopStream();
      SHOTS.unshift({ src, caption: o.caption }); syncGal();
    } else {
      stopStream();
      src = `assets/img/${o.photo}.jpg`;
      screen.innerHTML = `<div class="ccam__content"><p>No camera? No problem.</p><p class="ccam__small">Here’s one of my photographs instead.</p></div>`;
    }
    play('shutter');
    flash.classList.remove('is-on'); void flash.offsetWidth; flash.classList.add('is-on');
    polHost.hidden = false; requestAnimationFrame(() => polHost.classList.add('is-on'));
    pol = printPolaroid(polHost, { src, selfie, caption: o.caption, link: o.href(), linkLabel: o.linkLabel, external: !!o.ext });
    pol.again.addEventListener('click', snap);
    setTimeout(paintScreen, 900);
    snapping = false;
  }
  function select(n, { sound = true, focus = false } = {}) {
    const prev = i;
    i = (n + OPTS.length) % OPTS.length;
    let d = (i * 90 - ringRot) % 360; if (d > 180) d -= 360; if (d < -180) d += 360;
    ringRot += d;
    for (let k = 0; k < Math.round(Math.abs(d) / 90); k++) setTimeout(() => play('tick'), k * 80);
    ring.style.transition = reducedMotion() ? 'none' : '';
    ring.style.transform = `rotate(${ringRot}deg)`;
    opts.forEach((b, k) => { b.setAttribute('aria-checked', k === i); b.tabIndex = k === i ? 0 : -1; b.classList.toggle('is-on', k === i); });
    el.querySelectorAll('.cdial__seg').forEach((s, k) => s.setAttribute('stroke-width', k === i ? 3 : 1.2));
    store.set({ contactIndex: i });
    if (prev !== i || !screen.innerHTML) {
      if (sound && prev !== i) setTimeout(() => play('charge'), 120);
      flash.classList.remove('is-on'); void flash.offsetWidth; flash.classList.add('is-on');
      paintScreen();
      if (prev !== i && pol) closePol();
      if (prev !== i) announce(`${OPTS[i].label}: ${OPTS[i].head}`);
    }
    if (focus) opts[i].focus();
  }
  // Phones: once an option is picked, glide down to the camera so the next step is in view.
  const toCam = () => { if (!matchMedia('(max-width: 760px)').matches) return;
    setTimeout(() => el.querySelector('.ccam').scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'center' }), 420); };
  opts.forEach((b, k) => b.addEventListener('click', () => { if (!dragged) { select(k); toCam(); } }));
  face.addEventListener('keydown', e => {
    if (['ArrowRight', 'ArrowDown'].includes(e.key)) { e.preventDefault(); select(i + 1, { focus: true }); }
    if (['ArrowLeft', 'ArrowUp'].includes(e.key)) { e.preventDefault(); select(i - 1, { focus: true }); }
  });
  // Drag / rotate: the pointer follows the drag angle and snaps to the nearest option
  let dragging = false, dragged = false;
  const angleOf = e => { const r = face.getBoundingClientRect(); const a = Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180 / Math.PI; return (a + 360) % 360; };
  face.addEventListener('pointerdown', e => { dragging = true; dragged = false; face.dataset.sa = angleOf(e); });
  face.addEventListener('pointermove', e => {
    if (!dragging) return;
    const a = angleOf(e);
    if (!dragged && Math.abs(a - face.dataset.sa) > 8) { dragged = true; face.setPointerCapture(e.pointerId); }
    if (!dragged) return;
    let d = (a - ringRot) % 360; if (d > 180) d -= 360; if (d < -180) d += 360;
    ringRot += d; ring.style.transition = 'none'; ring.style.transform = `rotate(${ringRot}deg)`;
    const k = Math.round(((ringRot % 360) + 360) % 360 / 90) % 4;
    if (k !== i) { i = k; play('tick'); paintScreen(); opts.forEach((b, j) => b.classList.toggle('is-on', j === k)); }
  });
  const end = () => { if (!dragging) return; dragging = false; if (dragged) { ring.style.transition = ''; const k = i; i = -1; select(k); toCam(); setTimeout(() => (dragged = false), 0); } };
  face.addEventListener('pointerup', end); face.addEventListener('pointercancel', end);
  face.style.touchAction = 'none';

  // --- your photos: a thumbnail on the camera opens them, each can be downloaded or deleted ---
  const galBtn = el.querySelector('.ccam__gal');
  function syncGal() {
    galBtn.hidden = !SHOTS.length;
    if (!SHOTS.length) return;
    galBtn.querySelector('img').src = SHOTS[0].src;
    galBtn.querySelector('.ccam__gal-n').textContent = SHOTS.length;
    galBtn.setAttribute('aria-label', `Your photos (${SHOTS.length})`);
  }
  galBtn.addEventListener('click', () => openShots(0));
  function openShots(n) {
    play('photo');
    const box = h(`<div class="modal-backdrop shots" role="dialog" aria-modal="true" aria-label="Your photos">
      <button class="icon-btn icon-btn--pink shots__x" type="button" aria-label="Close your photos">${icon('close')}</button>
      <figure class="shots__fig polaroid"><img alt="Your photo"><figcaption class="cap"></figcaption></figure>
      <div class="shots__btns">
        <button class="btn btn--primary" type="button" data-dl data-sound="shutter">${icon('download')} Download</button>
        <button class="btn" type="button" data-del>${icon('close')} Delete</button>
      </div>
      <ol class="shots__thumbs" aria-label="All your photos"></ol>
      <p class="shots__note">Your photos stay on this page only. Nothing is uploaded or saved, and they are gone when you close the tab.</p>
    </div>`);
    document.getElementById('overlay-root').appendChild(box);
    const close = () => { release(); box.remove(); galBtn.hidden ? el.querySelector('.ccam__snap')?.focus() : galBtn.focus(); };
    const release = trapFocus(box, close);
    const fig = box.querySelector('.shots__fig'), list = box.querySelector('.shots__thumbs');
    let k = n;
    const paint = () => {
      if (!SHOTS.length) return close();
      k = Math.min(k, SHOTS.length - 1);
      fig.querySelector('img').src = SHOTS[k].src;
      fig.querySelector('figcaption').textContent = SHOTS[k].caption;
      list.hidden = SHOTS.length < 2;
      list.innerHTML = SHOTS.map((x, j) => `<li><button type="button" class="shots__thumb${j === k ? ' is-on' : ''}" data-j="${j}" aria-label="Photo ${j + 1}" ${j === k ? 'aria-current="true"' : ''}><img src="${x.src}" alt=""></button></li>`).join('');
      list.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { k = +b.dataset.j; paint(); }));
    };
    box.querySelector('[data-dl]').addEventListener('click', async () => { const r = await fetch(SHOTS[k].src); downloadBlob(await r.blob(), `photo-with-ashita-${k + 1}.jpg`); });
    box.querySelector('[data-del]').addEventListener('click', () => { SHOTS.splice(k, 1); syncGal(); announce('Photo deleted'); paint(); });
    box.querySelector('.shots__x').addEventListener('click', close);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    paint();
    box.querySelector('.shots__x').focus();
  }
  syncGal();

  select(i, { sound: false });
  return { el, title: 'Contact', destroy() { stopStream(); pol?.destroy(); document.removeEventListener('keydown', onEsc); } };
}
