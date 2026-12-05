// Screen 13 — Memory film roll: frames of the selected memory, main view, prev / next, lightbox.
import { h, title, deco, icon, img, esc, logo, announce, trapFocus, reducedMotion } from '../ui.js';
import { PHOTOS, MEMORY_LABEL } from '../content.js';
import { store } from '../state.js';
import { play } from '../sound.js';

export async function render({ photo }, { go }) {
  let i = Math.max(0, PHOTOS.findIndex(p => p.id === photo));
  store.set({ archivePhoto: PHOTOS[i].id });
  const holes = n => `<span class="film__holes" aria-hidden="true">${'<i></i>'.repeat(n)}</span>`;
  const el = h(`<section class="screen filmroll bg-grid" aria-labelledby="fr-h">
    ${logo()}
    <header class="filmroll__head">
      <h1 id="fr-h" class="filmroll__title">${title('Memory', { tag: 'span' })}<br>${title('Film roll', { tag: 'span', cls: 'title--hot' })}</h1>
      <p class="tag filmroll__tag">A collection of moments</p>
    </header>
    ${deco('burst', 'burst', 'left:41%;top:3%;transform:rotate(-10deg)')}
    <p class="note filmroll__note">A glimpse into<br>some special memories.</p>
    <div class="film" role="region" aria-roledescription="film roll" aria-label="${esc(MEMORY_LABEL)}, ${PHOTOS.length} photographs">
      ${holes(40)}
      <ol class="film__track">${PHOTOS.map((p, k) => `
        <li class="film__cell"><button class="film__frame" type="button" data-sound="none" data-k="${k}" aria-label="${esc(p.alt)}">
          ${img(p.img, '')}</button></li>`).join('')}</ol>
      ${holes(40)}
    </div>
    <div class="film__ctrls"><button class="icon-btn film__nav film__nav--l" type="button" data-sound="none" aria-label="Previous frame">${icon('chev-l')}</button>
      <button class="icon-btn film__nav film__nav--r" type="button" data-sound="none" aria-label="Next frame">${icon('chev-r')}</button></div>
    <p class="filmroll__caption sr-only"></p>
    <p class="filmroll__label btn btn--primary btn--lg" aria-hidden="true">${icon('pin')} ${esc(MEMORY_LABEL)}</p>
    <div class="stripes stripes--br" aria-hidden="true"></div>
  </section>`);

  const track = el.querySelector('.film__track');
  const frames = [...el.querySelectorAll('.film__frame')];
  const cap = el.querySelector('.filmroll__caption');
  const navL = el.querySelector('.film__nav--l'), navR = el.querySelector('.film__nav--r');

  function show(n, announceIt = true) {
    if (announceIt) play('photo');
    i = Math.max(0, Math.min(PHOTOS.length - 1, n));                 // the roll has a beginning and an end
    navL.disabled = i === 0; navR.disabled = i === PHOTOS.length - 1;
    frames.forEach((f, k) => { f.classList.toggle('is-active', k === i); f.setAttribute('aria-current', k === i); });
    const f = frames[i];
    // centre the active frame inside the film
    const film = el.querySelector('.film');
    const offset = f.parentElement.offsetLeft + f.parentElement.offsetWidth / 2 - film.clientWidth / 2;
    track.style.transform = `translateX(${-Math.max(0, offset)}px)`;
    
    cap.textContent = `Photo ${i + 1} of ${PHOTOS.length}: ${PHOTOS[i].alt}.`;
    store.set({ archivePhoto: PHOTOS[i].id });
    history.replaceState(null, '', `#/archive/${PHOTOS[i].id}`);
    if (announceIt) announce(`Frame ${i + 1} of ${PHOTOS.length}: ${PHOTOS[i].alt}`);
  }
  frames.forEach((f, k) => f.addEventListener('click', () => (k === i ? lightbox() : show(k))));
  navL.addEventListener('click', () => { if (i > 0) show(i - 1); });
  navR.addEventListener('click', () => { if (i < PHOTOS.length - 1) show(i + 1); });
  el.querySelector('.film').addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' && i < PHOTOS.length - 1) { e.preventDefault(); show(i + 1); frames[i].focus(); }
    if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); show(i - 1); frames[i].focus(); }
  });
  // swipe on touch
  let sx = null;
  track.addEventListener('pointerdown', e => { sx = e.clientX; });
  let swiped = false;
  track.addEventListener('pointerup', e => { swiped = false; if (sx !== null && Math.abs(e.clientX - sx) > 40) { swiped = true; const n = i + (e.clientX < sx ? 1 : -1); if (n >= 0 && n < PHOTOS.length) show(n); } sx = null; });
  track.addEventListener('pointercancel', () => { sx = null; });
  track.addEventListener('click', e => { if (swiped) { e.stopPropagation(); e.preventDefault(); swiped = false; } }, true);

  let closeLightbox = null;
  function lightbox() {
    play('shutter');
    const p = PHOTOS[i];
    const box = h(`<div class="modal-backdrop lightbox" role="dialog" aria-modal="true" aria-label="Photo ${i + 1}: ${esc(p.caption)}">
      <div class="lightbox__wrap">
        <figure class="lightbox__fig polaroid">
          <span class="lightbox__ph">${img(p.img, p.alt, 'loading="eager"')}</span>
          <figcaption>${esc(p.caption)}</figcaption>
        </figure>
        <a class="btn btn--primary lightbox__dl" href="assets/img/${p.img}.jpg" download="Ashita-Taneja-${p.id}.jpg" data-sound="shutter">${icon('download')} Download photo</a>
      </div>
      <button class="icon-btn icon-btn--pink lightbox__x" type="button" aria-label="Close">${icon('close')}</button>
    </div>`);
    document.getElementById('overlay-root').appendChild(box);
    const close = () => { release(); box.remove(); closeLightbox = null; };
    closeLightbox = close;
    const release = trapFocus(box, close);
    box.querySelector('.lightbox__x').addEventListener('click', close);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    box.querySelector('.lightbox__x').focus();
  }

  const onResize = () => show(i, false);
  addEventListener('resize', onResize);
  return {
    el, title: 'Memory film roll', skipVT: true, noEnter: true,
    mounted() {
      track.style.transition = 'none'; show(i, false); requestAnimationFrame(() => { track.style.transition = ''; });
      const fly = window.__photoHandoff; window.__photoHandoff = null;
      if (store.get().filmArrive && !reducedMotion()) {
        el.querySelector('.film').classList.add('is-arriving'); play('wind');
        if (fly) {
          // the full-screen photo shrinks into its frame while the roll slides in underneath
          const target = frames[i].querySelector('img');
          target.style.visibility = 'hidden';
          setTimeout(async () => {
            const b = target.getBoundingClientRect();
            await fly.animate([
              { left: '0px', top: '0px', width: innerWidth + 'px', height: innerHeight + 'px', borderRadius: '0px', transform: 'rotate(0deg)' },
              { left: (b.left + b.width / 2 - target.offsetWidth / 2) + 'px', top: (b.top + b.height / 2 - target.offsetHeight / 2) + 'px', width: target.offsetWidth + 'px', height: target.offsetHeight + 'px', borderRadius: '12px', transform: 'rotate(-4deg)' },
            ], { duration: 700, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' }).finished;
            target.style.visibility = ''; fly.remove();
          }, 1100);
        }
      } else fly?.remove();
      store.set({ filmArrive: false });
    },
    destroy() { removeEventListener('resize', onResize); closeLightbox?.(); },
  };
}
