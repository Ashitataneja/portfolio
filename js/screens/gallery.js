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
  track.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 50) show(k + (e.clientX < sx ? 1 : -1)); sx = null; });

  function lightbox() {
    play('shutter');
    const x = g[k];
    const box = h(`<div class="modal-backdrop gal-lb" role="dialog" aria-modal="true" aria-label="${esc(x.name)}">
      <figure class="gal-lb__fig gal-lb__fig--${s.device || 'desktop'}"><img src="${src(x.img)}" alt="${esc(x.name)} screen"><figcaption><b>${esc(x.name)}</b> ${esc(x.caption)}</figcaption></figure>
      <button class="icon-btn icon-btn--pink gal-lb__x" type="button" aria-label="Close">${icon('close')}</button>
    </div>`);
    document.getElementById('overlay-root').appendChild(box);
    const close = () => { release(); box.remove(); };
    const release = trapFocus(box, close);
    box.querySelector('.gal-lb__x').addEventListener('click', close);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    box.querySelector('.gal-lb__x').focus();
  }
  const ro = new ResizeObserver(() => show(k, { sound: false }));
  ro.observe(el);
  requestAnimationFrame(() => { track.style.transition = 'none'; show(0, { sound: false }); requestAnimationFrame(() => (track.style.transition = '')); });
  return () => ro.disconnect();
}
