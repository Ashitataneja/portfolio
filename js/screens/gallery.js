// Walkthrough gallery: a centred carousel of a project's screens with a film-strip of thumbnails.
// The current screen is large and sharp; neighbours sit either side, smaller and dimmed.
import { h, icon, esc, trapFocus, reducedMotion, announce } from '../ui.js';
import { play } from '../sound.js';

const src = n => `assets/img/${n}.jpg`;

export function galleryHTML(s) {
  const g = s.gallery;
  return `<div class="gal gal--${s.galleryBg || 'cream'} gal--${s.device || 'desktop'}" role="region" aria-roledescription="carousel" aria-label="Walkthrough: ${g.length} screens" tabindex="0">
    <div class="gal__stage">
      <button class="icon-btn gal__nav gal__nav--l" type="button" data-sound="none" aria-label="Previous screen">${icon('arrow-l')}</button>
      <div class="gal__viewport"><ul class="gal__track">${g.map((x, k) => `
        <li class="gal__slide" data-k="${k}" aria-roledescription="slide" aria-label="${k + 1} of ${g.length}: ${esc(x.name)}">
          <button type="button" class="gal__shot" data-sound="none" tabindex="-1" aria-label="${esc(x.name)}, view full size">
            <img src="${src(x.img)}" alt="${esc(x.name)} screen" loading="${k < 3 ? 'eager' : 'lazy'}" decoding="async"></button>
        </li>`).join('')}</ul></div>
      <button class="icon-btn gal__nav gal__nav--r" type="button" data-sound="none" aria-label="Next screen">${icon('arrow-r')}</button>
    </div>
    <div class="gal__meta"><b class="gal__name"></b><span class="gal__cap"></span><span class="gal__count"></span></div>
    <ol class="gal__thumbs" aria-label="All screens">${g.map((x, k) => `
      <li><button type="button" class="gal__thumb" data-k="${k}" data-sound="none" aria-label="Show ${esc(x.name)}"><img src="${src(x.thumb)}" alt="" loading="lazy"></button></li>`).join('')}</ol>
  </div>`;
}

export function mountGallery(root, s) {
  const g = s.gallery, el = root.querySelector('.gal');
  const track = el.querySelector('.gal__track'), slides = [...el.querySelectorAll('.gal__slide')], thumbs = [...el.querySelectorAll('.gal__thumb')];
  const prev = el.querySelector('.gal__nav--l'), next = el.querySelector('.gal__nav--r');
  let k = 0;
  function show(n, { sound = true, focusThumb = false } = {}) {
    n = Math.max(0, Math.min(g.length - 1, n));
    if (n !== k && sound) play('wind');
    k = n;
    slides.forEach((sl, j) => { sl.classList.toggle('is-on', j === k); sl.classList.toggle('is-near', Math.abs(j - k) === 1); sl.querySelector('.gal__shot').tabIndex = j === k ? 0 : -1; });
    thumbs.forEach((t, j) => { t.classList.toggle('is-on', j === k); t.setAttribute('aria-current', j === k); });
    const sl = slides[k], vp = el.querySelector('.gal__viewport');
    el.style.setProperty('--slide-h', Math.max(120, vp.clientHeight - 16) + 'px');
    track.style.transform = `translateX(${vp.clientWidth / 2 - (sl.offsetLeft + sl.offsetWidth / 2)}px)`;
    el.querySelector('.gal__name').textContent = g[k].name;
    el.querySelector('.gal__cap').textContent = g[k].caption;
    el.querySelector('.gal__count').textContent = `${k + 1} / ${g.length}`;
    prev.disabled = k === 0; next.disabled = k === g.length - 1;
    const th = thumbs[k].parentElement, strip = th.parentElement;
    strip.scrollTo({ left: th.offsetLeft - strip.clientWidth / 2 + th.offsetWidth / 2, behavior: reducedMotion() ? 'auto' : 'smooth' });
    if (focusThumb) thumbs[k].focus({ preventScroll: true });
  }
  prev.addEventListener('click', () => show(k - 1));
  next.addEventListener('click', () => show(k + 1));
  thumbs.forEach((t, j) => t.addEventListener('click', () => show(j)));
  slides.forEach((sl, j) => sl.querySelector('.gal__shot').addEventListener('click', () => (j === k ? lightbox() : show(j))));
  el.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); show(k + 1); announce(g[k].name); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); show(k - 1); announce(g[k].name); }
  });
  // swipe
  let sx = null;
  track.addEventListener('pointerdown', e => { sx = e.clientX; });
  let swiped = false;
  track.addEventListener('pointerup', e => { swiped = false; if (sx !== null && Math.abs(e.clientX - sx) > 40) { swiped = true; show(k + (e.clientX < sx ? 1 : -1)); } sx = null; });
  track.addEventListener('pointercancel', () => { sx = null; });
  track.addEventListener('click', e => { if (swiped) { e.stopPropagation(); e.preventDefault(); swiped = false; } }, true);

  // Full-size view: the screen and its caption centred on a dark backdrop, every other screen as a
  // thumbnail strip underneath (like a product gallery). Arrows, swipe, keys and thumbnails all move it.
  function lightbox() {
    play('shutter');
    const box = h(`<div class="modal-backdrop gal-lb gal-lb--${s.device || 'desktop'}" role="dialog" aria-modal="true" aria-label="Walkthrough, full size">
      <button class="icon-btn icon-btn--pink gal-lb__x" type="button" aria-label="Close full-size view">${icon('close')}</button>
      <div class="gal-lb__main">
        <button class="icon-btn gal-lb__nav gal-lb__nav--l" type="button" data-sound="none" aria-label="Previous screen">${icon('arrow-l')}</button>
        <figure class="gal-lb__fig"><div class="gal-lb__img"><img alt=""></div>
          <figcaption><b></b><span class="gal-lb__cap"></span><span class="gal-lb__count"></span></figcaption></figure>
        <button class="icon-btn gal-lb__nav gal-lb__nav--r" type="button" data-sound="none" aria-label="Next screen">${icon('arrow-r')}</button>
      </div>
      <ol class="gal-lb__thumbs" aria-label="All screens">${g.map((x, j) => `<li><button type="button" class="gal-lb__thumb" data-sound="none" aria-label="Show ${esc(x.name)}"><img src="${src(x.thumb)}" alt="" loading="lazy"></button></li>`).join('')}</ol>
    </div>`);
    document.getElementById('overlay-root').appendChild(box);
    const im = box.querySelector('.gal-lb__img img'), tb = [...box.querySelectorAll('.gal-lb__thumb')];
    const lp = box.querySelector('.gal-lb__nav--l'), ln = box.querySelector('.gal-lb__nav--r');
    const set = n => {
      n = Math.max(0, Math.min(g.length - 1, n));
      if (n !== k) play('wind');
      show(n, { sound: false });
      const x = g[k];
      im.src = src(x.img); im.alt = `${x.name} screen`;
      box.querySelector('figcaption b').textContent = x.name;
      box.querySelector('.gal-lb__cap').textContent = x.caption;
      box.querySelector('.gal-lb__count').textContent = `${k + 1} / ${g.length}`;
      tb.forEach((t, j) => { t.classList.toggle('is-on', j === k); t.setAttribute('aria-current', j === k); });
      lp.disabled = k === 0; ln.disabled = k === g.length - 1;
      const li = tb[k].parentElement, strip = li.parentElement;
      strip.scrollTo({ left: li.offsetLeft - strip.clientWidth / 2 + li.offsetWidth / 2, behavior: reducedMotion() ? 'auto' : 'smooth' });
      announce(x.name);
    };
    const close = () => { release(); box.remove(); document.removeEventListener('keydown', onKey, true); };
    const release = trapFocus(box, close);
    const onKey = e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); set(k + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); set(k - 1); }
    };
    document.addEventListener('keydown', onKey, true);
    lp.addEventListener('click', () => set(k - 1));
    ln.addEventListener('click', () => set(k + 1));
    tb.forEach((t, j) => t.addEventListener('click', () => set(j)));
    let x0 = null;
    const main = box.querySelector('.gal-lb__main');
    main.addEventListener('pointerdown', e => { x0 = e.clientX; });
    main.addEventListener('pointerup', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) set(k + (e.clientX < x0 ? 1 : -1)); x0 = null; });
    box.querySelector('.gal-lb__x').addEventListener('click', close);
    box.addEventListener('click', e => { if (e.target === box || e.target === main) close(); });
    set(k);
    box.querySelector('.gal-lb__x').focus();
  }
  const ro = new ResizeObserver(() => show(k, { sound: false }));
  ro.observe(el);
  requestAnimationFrame(() => { track.style.transition = 'none'; show(0, { sound: false }); requestAnimationFrame(() => (track.style.transition = '')); });
  return () => ro.disconnect();
}
