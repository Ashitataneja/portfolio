// Screen 06 — Work: projects pegged on clotheslines. Screen 07 — unclipping transition.
import { h, title, deco, icon, esc, logo, wait, reducedMotion, announce } from '../ui.js';
import { PROJECTS } from '../content.js';
import { store } from '../state.js';
import { play } from '../sound.js';
import { projectVisual } from './cover.js';

// Rope path in a 1000 × 60 box: endpoints at y=14 and y=10, sagging to ~38 in the middle.
const ROPE_D = 'M-10 14 Q500 62 1010 10';
const ropeY = f => (1 - f) ** 2 * 14 + 2 * f * (1 - f) * 62 + f * f * 10;   // f: 0..1 across the line

export const rope = (cls = '', d = ROPE_D) => `<svg class="rope ${cls}" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
  <defs><pattern id="twist" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="22" height="22" fill="var(--c-yellow)"/><rect width="5" height="22" fill="var(--c-ink)" opacity=".9"/></pattern></defs>
  <path d="${d}" fill="none" stroke="var(--c-ink)" stroke-width="17" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="url(#twist)" stroke-width="11" stroke-linecap="round"/>
</svg>`;
// Clothes-peg: two jaws and a spring. The rope passes through the spring, the photo sits in the lower jaw.
export const clip = c => `<span class="peg peg--${c}" aria-hidden="true"><i></i><b></b><s></s></span>`;

const card = (p, i, n) => {
  const f = (i + 0.5) / n;
  return `<li class="line__item" style="--tilt:${p.tilt}deg;--sag:${((ropeY(f) - 12) / 60).toFixed(3)}">
    <button class="hang" type="button" data-id="${p.id}" data-sound="none" aria-label="${esc(`${p.id}. ${p.title}, ${p.category}. Open project`)}">
      ${clip(p.clip)}
      <span class="polaroid hang__card">
        <span class="ph">${projectVisual(p)}</span>
        <span class="cap"><b>${p.id}. ${esc(p.title)}</b><span>${esc(p.category)}</span></span>
      </span>
    </button>
  </li>`;
};

/** Moves a fixed-position element onto the target found on the next screen, then removes it. */
export async function landOn(fly, selector, cover) {
  let target = null;
  for (let k = 0; k < 40 && !target; k++) { await new Promise(r => requestAnimationFrame(r)); target = document.querySelector(`#main ${selector}`); }
  if (!target) { fly.remove(); cover?.remove(); return; }
  target.style.visibility = 'hidden';
  const a = fly.getBoundingClientRect(), b = target.getBoundingClientRect();
  const rot = getComputedStyle(target.closest('figure') || target).transform;
  await fly.animate([
    { transform: getComputedStyle(fly).transform },
    { transform: `translate(${b.left - a.left + (b.width - a.width) / 2}px, ${b.top - a.top + (b.height - a.height) / 2}px) scale(${b.width / a.width}) ${rot === 'none' ? '' : 'rotate(-6deg)'}` },
  ], { duration: 450, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' }).finished;
  if (cover) { await cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).finished; cover.remove(); }
  target.style.visibility = '';
  fly.remove();
}

export async function render(_, { go }) {
  const sel = store.get().selectedProject;
  const rows = [PROJECTS];   // one clothesline, five projects
  const el = h(`<section class="screen work bg-grid" aria-labelledby="work-h">
    ${logo()}
    <a class="btn btn--sm work__back" href="#/home">${icon('arrow-l')} Back to home</a>
    <header class="work__head">
      ${title('Work', { id: 'work-h' })}
      <p class="note work__tag tilt-l">Designing for people,<br>one project at a time.</p>
    </header>
    ${deco('sparkle twinkle', 'sparkle', 'right:16%;top:11%')}
    <div class="lines" role="region" aria-label="Projects">
      ${rows.map((r, k) => `<div class="line line--${k + 1} line--n${r.length}">${rope()}<ul class="line__items">${r.map((p, i) => card(p, i, r.length)).join('')}</ul></div>`).join('')}
    </div>
    <button class="icon-btn icon-btn--yellow work__arrow work__arrow--l" type="button" data-sound="tick" aria-label="Previous project">${icon('arrow-l')}</button>
    <button class="icon-btn icon-btn--yellow work__arrow work__arrow--r" type="button" data-sound="tick" aria-label="Next project">${icon('arrow-r')}</button>
    <div class="stripes stripes--bottom" aria-hidden="true"></div>
  </section>`);

  const btns = [...el.querySelectorAll('.hang')];
  // Only the card row scrolls (on narrow screens); never the page itself.
  const scrollRowTo = (b, instant) => {
    const row = b.closest('.line__items');
    if (row.scrollWidth <= row.clientWidth + 1) return;
    const li = b.parentElement;
    row.scrollTo({ left: li.offsetLeft - (row.clientWidth - li.offsetWidth) / 2, behavior: instant || reducedMotion() ? 'auto' : 'smooth' });
  };
  const prevA = el.querySelector('.work__arrow--l'), nextA = el.querySelector('.work__arrow--r');
  let hi = Math.max(0, PROJECTS.findIndex(p => p.id === sel));
  const syncArrows = () => { prevA.disabled = hi <= 0; nextA.disabled = hi >= btns.length - 1; };
  const highlight = (i, focus = true) => {
    hi = Math.max(0, Math.min(btns.length - 1, i));          // no wrapping: the ends are the ends
    btns.forEach((b, k) => b.classList.toggle('is-hi', k === hi));
    const b = btns[hi];
    if (focus) b.focus({ preventScroll: true });
    scrollRowTo(b);
    syncArrows();
    announce(`${PROJECTS[hi].id}. ${PROJECTS[hi].title}, ${PROJECTS[hi].category}`);
  };
  if (sel) btns[hi].classList.add('is-hi', 'is-sel');
  syncArrows();
  prevA.addEventListener('click', () => highlight(hi - 1, false));
  nextA.addEventListener('click', () => highlight(hi + 1, false));
  el.addEventListener('keydown', e => {
    const b = e.target.closest('.hang'); if (!b) return;
    const i = btns.indexOf(b);
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d) { e.preventDefault(); highlight(i + d); }
  });
  btns.forEach(b => {
    b.addEventListener('mouseenter', () => btns.forEach(x => x.classList.toggle('is-hi', x === b)));
    b.addEventListener('focus', () => { hi = btns.indexOf(b); btns.forEach(x => x.classList.toggle('is-hi', x === b)); syncArrows(); });
    b.addEventListener('click', () => unclip(b));
  });

  let busy = false;
  async function unclip(b) {
    if (busy) return; busy = true;
    const p = PROJECTS.find(x => x.id === b.dataset.id);
    store.set({ selectedProject: p.id });
    announce(`${p.title} unclipped`);
    if (reducedMotion()) return go(`#/work/${p.id}`);

    // 07a — lift the photo off the line and bring it forward, still held by its peg
    const cardEl = b.querySelector('.hang__card');
    const r = cardEl.getBoundingClientRect();
    const W = Math.min(innerWidth * 0.36, innerHeight * 0.62), L = (innerWidth - W) / 2;
    const pegW = Math.max(30, Math.min(W * 0.11, 54)), pegH = pegW * 2.5;
    const S = Math.max(70, innerHeight * 0.13);            // y of the rope through the peg's spring
    const T = S + pegH * 0.24;                              // card top sits inside the lower jaw
    const stage = h(`<div class="unclip bg-grid" aria-hidden="true">
      ${rope('unclip__rope', 'M-10 30 Q500 36 1010 28')}
      <p class="note unclip__bubble">Project<br>unclipped!</p>
      <div class="stripes stripes--bottom"></div>
    </div>`);
    stage.querySelector('.unclip__rope').style.top = (S - 30) + 'px';
    const peg = h(`<span class="unclip__peg" aria-hidden="true" style="--tilt:0deg">${clip(p.clip)}</span>`);
    Object.assign(peg.style, { left: innerWidth / 2 - pegW / 2 + 'px', top: S - pegH * 0.5 + 'px', width: pegW + 'px', height: pegH + 'px' });
    const fly = cardEl.cloneNode(true);
    fly.classList.add('unclip__card');
    Object.assign(fly.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px' });
    document.body.append(stage, fly, peg);
    b.classList.add('is-lifted');
    play('photo');
    stage.classList.add('is-on');
    await fly.animate([
      { transform: `rotate(${p.tilt}deg)` },
      { left: L + 'px', top: T + 'px', width: W + 'px', transform: 'rotate(-3deg)' },
    ], { duration: 700, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' }).finished;
    peg.classList.add('is-in');
    play('snap');
    await wait(450);
    // 07b — the peg opens and releases the photo
    peg.classList.add('is-open');
    play('snap');
    await fly.animate([{ top: T + 'px', transform: 'rotate(-3deg)' }, { top: T + 46 + 'px', transform: 'rotate(4deg)' }],
      { duration: 380, easing: 'cubic-bezier(.3,1.4,.6,1)', fill: 'forwards' }).finished;
    stage.querySelector('.unclip__bubble').classList.add('is-on');
    await wait(650);
    // Hand-off: open the project page underneath, then land the photo exactly on its card.
    peg.remove();
    stage.querySelector('.unclip__bubble').classList.remove('is-on');
    go(`#/work/${p.id}`);
    await landOn(fly, '.project__card', stage);
    busy = false;
  }
  return { el, title: 'Work', skipVT: true, mounted() { if (sel) scrollRowTo(btns[hi], true); } };
}
