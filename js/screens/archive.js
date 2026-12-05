// Screen 12 — Photography: a pile of photographs; lift one to open its memory.
import { h, title, deco, icon, img, esc, logo, reducedMotion, announce } from '../ui.js';
import { PHOTOS } from '../content.js';
import { store } from '../state.js';
import { play } from '../sound.js';

// Pile layout echoes the design: [left%, top%, width%, rotation, z]
const PILE = {
  lake: [2, 4, 29, -8, 1], mountains: [33, 0, 31, 4, 3], meadow: [66, 3, 30, 7, 2],
  daffodils: [0, 40, 30, -10, 4], pines: [24, 30, 24, -5, 5], peak: [46, 34, 22, 6, 6], autumn: [66, 38, 31, 9, 7],
};

export async function render(_, { go }) {
  const last = store.get().archivePhoto;
  const el = h(`<section class="screen archive bg-grid" aria-labelledby="arc-h">
    ${logo()}
    <header class="archive__head">
      ${title('Photography', { id: 'arc-h', cls: 'tilt-l' })}
      <p class="tag archive__tag">Moments, captured.</p>
    </header>
    ${deco('burst', 'burst', 'left:59%;top:4%;transform:rotate(-10deg)')}
    <p class="note archive__tip tilt-r">Click on a photograph<br>to explore the memory.</p>
    <span class="archive__cam" aria-hidden="true">${camSticker()}</span>
    <ul class="pile" aria-label="Photographs. Choose one to open its memory">
      ${PHOTOS.map((p, i) => { const [l, t, w, r, z] = PILE[p.id]; return `
        <li class="pile__item" style="left:${l}%;top:${t}%;width:${w}%;--r:${r}deg;z-index:${z}">
          <button data-sound="none" class="pile__photo polaroid${p.id === last ? ' is-last' : ''}" type="button" data-id="${p.id}" aria-label="Open memory: ${esc(p.alt)}">
            <span class="ph">${img(p.img, '', i > 3 ? '' : 'loading="eager"')}</span>
          </button>
        </li>`; }).join('')}
    </ul>
    <a class="archive__explore" href="#/archive/${last || PHOTOS[0].id}" aria-label="Explore memories in the film roll">
      <svg viewBox="-50 -50 100 100" aria-hidden="true"><polygon points="${Array.from({ length: 40 }, (_, i) => { const r = i % 2 ? 41 : 48, a = i * Math.PI / 20; return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a) * .78).toFixed(1)}`; }).join(' ')}" fill="var(--c-yellow)" stroke="var(--c-ink)" stroke-width="2.4"/></svg>
      <b>Explore<br>memories</b>
    </a>
    ${deco('deco-cursor archive__cursor', 'cursor', '')}
    <div class="stripes stripes--bottom" aria-hidden="true"></div>
  </section>`);

  let busy = false;
  el.querySelectorAll('.pile__photo').forEach(b => b.addEventListener('click', async () => {
    if (busy) return; busy = true;
    const id = b.dataset.id;
    store.set({ archivePhoto: id });
    announce('Opening memory');
    if (reducedMotion()) return go(`#/archive/${id}`);
    const li = b.parentElement;
    el.querySelector('.pile').classList.add('is-lifting');
    li.classList.add('is-lifted'); play('photo');
    await new Promise(r => setTimeout(r, 320));
    // The photograph alone grows until it fills the screen; the film roll then takes it over.
    const im = b.querySelector('img'), r = im.getBoundingClientRect();
    const fly = im.cloneNode(); fly.className = 'pile__fly'; fly.alt = '';
    Object.assign(fly.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.appendChild(fly);
    b.style.visibility = 'hidden';
    await fly.animate([
      { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '6px', transform: `rotate(${li.style.getPropertyValue('--r')})` },
      { left: '0px', top: '0px', width: innerWidth + 'px', height: innerHeight + 'px', borderRadius: '0px', transform: 'rotate(0deg)' },
    ], { duration: 650, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' }).finished;
    window.__photoHandoff = fly;          // picked up by the film roll
    store.set({ filmArrive: true });
    go(`#/archive/${id}`);
  }));
  return { el, title: 'Photography', skipVT: true };
}

export const camSticker = () => `<svg viewBox="0 0 120 90"><g stroke="var(--c-ink)" stroke-width="4" stroke-linejoin="round"><rect x="14" y="8" width="26" height="14" rx="4" fill="var(--c-pink)"/><rect x="4" y="16" width="112" height="70" rx="14" fill="var(--c-hot)"/><rect x="4" y="16" width="112" height="22" rx="10" fill="var(--c-cream)"/><circle cx="62" cy="50" r="27" fill="var(--c-yellow)"/><circle cx="62" cy="50" r="17" fill="var(--c-ink)"/></g><circle cx="56" cy="44" r="5" fill="#fff"/></svg>`;
