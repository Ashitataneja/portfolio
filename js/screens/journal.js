// Screen 14 — Journal: a notebook of fixed size. Closed → open; entries on the right page.
import { h, title, icon, img, esc, logo, reducedMotion, announce, wait } from '../ui.js';
import { ARTICLES } from '../content.js';
import { store } from '../state.js';
import { play } from '../sound.js';

export const bookTabs = () => `<span class="book__tabs" aria-hidden="true"><i></i><i></i><i></i></span>`;
export const journalHead = (h1 = true) => `
  <header class="journal__head">
    ${title('Journal', { tag: h1 ? 'h1' : 'p', id: h1 ? 'j-h' : '', cls: 'tilt-l' })}
    <p class="tag journal__tag">Ideas, thoughts and more.</p>
  </header>`;

/** Turns a page inside the notebook: a copy of `page` folds away at the spine (left edge). */
export async function turnPage(page, dir = 1) {
  if (reducedMotion()) return;
  play('page');
  const leaf = page.cloneNode(true);
  leaf.classList.add('leaf', dir > 0 ? 'leaf--next' : 'leaf--prev');
  leaf.removeAttribute('id'); leaf.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
  leaf.setAttribute('aria-hidden', 'true'); leaf.inert = true;
  page.parentElement.appendChild(leaf);
  await wait(620);
  leaf.remove();
}

// Opening an entry: the list page is copied, the article renders underneath, then the copy folds away.
let carried = null;
export function carryLeaf(page) {
  if (reducedMotion()) return;
  const leaf = page.cloneNode(true), top = page.scrollTop;
  leaf.removeAttribute('id'); leaf.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
  leaf.setAttribute('aria-hidden', 'true'); leaf.inert = true;
  carried = { leaf, top };
}
export function dropLeaf(host) {
  if (!carried) return; const { leaf, top } = carried; carried = null;
  play('page');
  host.appendChild(leaf); leaf.scrollTop = top;
  leaf.classList.add('leaf', 'leaf--next');
  setTimeout(() => leaf.remove(), 640);
}

export async function render(_, { go }) {
  const st = store.get();
  const open = st.journalOpen;
  const el = h(`<section class="screen journal bg-grid" aria-labelledby="j-h">
    ${logo()}
    ${journalHead()}
    <div class="nb book ${open ? 'is-open' : ''}">
      <button class="book__cover" type="button" aria-expanded="${open}" aria-controls="journal-entries" data-sound="none">
        <span class="book__pages" aria-hidden="true"></span>
        <span class="book__face">
          <span class="book__star" aria-hidden="true">★</span>
          <span class="book__label">My<br>Journal</span>
          <span class="book__x" aria-hidden="true"><svg viewBox="0 0 100 100"><path d="M22 8l28 28 28-28 14 14-28 28 28 28-14 14-28-28-28 28L8 78l28-28L8 22z" fill="var(--c-pink)" stroke="var(--c-ink)" stroke-width="6" stroke-linejoin="round"/></svg></span>
          <span class="book__band" aria-hidden="true"></span>
        </span>
        <span class="book__cta"><span class="sr-only">${open ? 'Journal open' : 'Open the journal'}</span><span aria-hidden="true">${open ? '' : 'Tap to open'}</span></span>
      </button>
      <div class="book__spread" id="journal-entries" ${open ? '' : 'hidden'}>
        <div class="book__page nb__page">
          <h2 class="sr-only">Entries</h2>
          <ul class="entries">${ARTICLES.map(a => `
            <li><a class="entry" href="#/notes/${a.slug}" data-slug="${a.slug}" data-sound="none">
              <span class="entry__img">${img(a.img, '')}</span>
              <span class="entry__txt"><b>${esc(a.title)}</b><span>${esc(a.subtitle)}</span><small>${[a.date, a.read, a.source].filter(Boolean).map(esc).join(' • ')}</small></span>
              <span class="entry__go" aria-hidden="true">${icon('chev-r')}</span>
            </a></li>`).join('')}</ul>
          <button class="btn btn--sm entries__more" type="button" aria-expanded="false">View ${ARTICLES.length - 2} more entries ${icon('chev-r')}</button>
        </div>
        ${bookTabs()}
      </div>
    </div>
    <div class="stripes stripes--bottom" aria-hidden="true"></div>
  </section>`);

  const book = el.querySelector('.book');
  const cover = el.querySelector('.book__cover');
  const spread = el.querySelector('.book__spread');
  const list = el.querySelector('.book__page');
  async function openBook() {
    if (book.classList.contains('is-open')) return;
    play('page');
    spread.hidden = false;
    void spread.offsetWidth;
    book.classList.add('is-open');
    cover.setAttribute('aria-expanded', 'true');
    cover.querySelector('.book__cta').innerHTML = '<span class="sr-only">Journal open</span>';
    store.set({ journalOpen: true });
    announce(`Journal opened. ${ARTICLES.length} entries.`);
    await wait(700);
    el.querySelector('.entry').focus({ preventScroll: true });
  }
  const more = el.querySelector('.entries__more');
  if (st.journalAll) { list.classList.add('is-all'); more.hidden = true; }
  more.addEventListener('click', () => {
    list.classList.add('is-all'); more.hidden = true; more.setAttribute('aria-expanded', 'true');
    store.set({ journalAll: true });
    list.querySelectorAll('.entry')[2]?.focus();
  });
  cover.addEventListener('click', () => { book.classList.contains('is-open') ? el.querySelector('.entry').focus() : openBook(); });

  el.querySelectorAll('.entry').forEach(a => a.addEventListener('click', async e => {
    e.preventDefault();
    store.set({ journalLast: a.dataset.slug, journalScroll: list.scrollTop, journalOpen: true });
    carryLeaf(list);
    go(a.getAttribute('href'));
  }));

  return {
    el, title: 'Journal', noEnter: open, skipVT: true, keepFocus: !!st.journalLast,
    mounted() {
      if (open) list.scrollTop = st.journalScroll || 0;
      if (open && st.journalLast) el.querySelector(`.entry[data-slug="${st.journalLast}"]`)?.focus({ preventScroll: true });
    },
  };
}
