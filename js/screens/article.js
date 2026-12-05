// Screen 15 — Journal article: the same notebook, opened to a spread. Pages turn in place.
import { h, title, icon, img, esc, logo, announce } from '../ui.js';
import { ARTICLES } from '../content.js';
import { store } from '../state.js';
import { bookTabs, journalHead, turnPage, dropLeaf } from './journal.js';

const spread = a => {
  const i = ARTICLES.indexOf(a), prev = ARTICLES[i - 1], next = ARTICLES[i + 1];
  return `
  <div class="nb__left">
    ${title(a.title, { tag: 'h2', cls: 'is-case sheet__title' })}
    <p class="sheet__meta">${a.date ? `<span>${icon('calendar')} <time>${esc(a.date)}</time></span>` : ''}${a.read ? `<span>${icon('clock')} ${esc(a.read)}</span>` : ''}<span>${icon('notes')} ${esc(a.source)}</span></p>
    <figure class="sheet__fig">${img(a.img, '', 'loading="eager"')}</figure>
  </div>
  <div class="nb__right">
    <p class="sheet__sub">${esc(a.subtitle)}</p>
    <div class="sheet__excerpt">${(a.body || []).map(t => `<p class="sheet__p">${esc(t)}</p>`).join('')}</div>
    <a class="btn btn--primary sheet__read" href="${esc(a.url)}" target="_blank" rel="noopener">Read the full post on ${esc(a.source)} ${icon('arrow-r')}<span class="sr-only"> (opens in a new tab)</span></a>
    <nav class="sheet__pager" aria-label="More entries">
      ${prev ? `<a class="sheet__turn sheet__turn--prev" href="#/notes/${prev.slug}" data-dir="-1" data-sound="none">${icon('arrow-l')} Previous<span class="sr-only">: ${esc(prev.title)}</span></a>` : '<span></span>'}
      ${next ? `<a class="sheet__turn sheet__turn--next" href="#/notes/${next.slug}" data-dir="1" data-sound="none">Next ${icon('arrow-r')}<span class="sr-only">: ${esc(next.title)}</span></a>` : '<span></span>'}
    </nav>
  </div>`;
};

export async function render({ slug }, { go }) {
  let a = ARTICLES.find(x => x.slug === slug);
  if (!a) { go('#/notes', { replace: true }); return { el: h('<div></div>') }; }
  store.set({ journalLast: a.slug, journalOpen: true });
  const el = h(`<section class="screen article journal bg-grid" aria-labelledby="art-h">
    ${logo()}
    ${journalHead(false)}
    <h1 id="art-h" class="sr-only"></h1>
    <article class="nb sheet">
      <div class="nb__page nb__spread">${spread(a)}</div>
      ${bookTabs()}
    </article>
    <div class="stripes stripes--bottom" aria-hidden="true"></div>
  </section>`);
  const page = el.querySelector('.nb__spread');
  const setTitle = () => { el.querySelector('#art-h').textContent = a.title; document.title = `${a.title} · Ashita Taneja`; };
  setTitle();

  // Page turns stay inside the notebook: no screen transition, the content swaps under a folding leaf.
  page.addEventListener('click', async e => {
    const link = e.target.closest('.sheet__turn'); if (!link) return;
    e.preventDefault();
    const dir = +link.dataset.dir;
    const target = ARTICLES[ARTICLES.indexOf(a) + dir]; if (!target) return;
    const turning = turnPage(page, dir);              // copy of the current spread folds away…
    a = target;
    page.innerHTML = spread(a);                       // …revealing the next spread underneath
    history.pushState(null, '', `#/notes/${a.slug}`);
    store.set({ journalLast: a.slug });
    setTitle(); announce(a.title);
    await turning;
    page.querySelector(`.sheet__turn--${dir > 0 ? 'next' : 'prev'}`)?.focus({ preventScroll: true }) || page.querySelector('.sheet__read').focus({ preventScroll: true });
  });
  return { el, title: a.title, noEnter: true, skipVT: true, mounted() { dropLeaf(page.parentElement); } };
}
