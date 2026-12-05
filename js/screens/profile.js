// Screen 17 — About details with section navigation and resume download.
import { h, title, deco, icon, esc, logo, announce, reducedMotion } from '../ui.js';
import { ABOUT_SECTIONS, PROFILE } from '../content.js';
import { wireResume } from '../resume.js';
import { ART } from '../art.js';

const SIDE = { education: 'cap', experience: 'laptop', practice: 'sketch', skills: 'pen', research: 'book', beyond: 'camera' };
const side = id => `<div class="pc__side" aria-hidden="true">${ART[SIDE[id]]()}</div>`;

export async function render() {
  const S = Object.fromEntries(ABOUT_SECTIONS.map(s => [s.id, s]));
  const head = s => `<h2 class="pc__h"><span class="pc__n" aria-hidden="true">${s.n}</span><span class="pc__name">${esc(s.name)}</span></h2>`;
  const el = h(`<section class="screen profile bg-grid" aria-labelledby="pr-h">
    ${logo()}
    <header class="profile__head">
      ${title(PROFILE.name, { id: 'pr-h', cls: 'tilt-l' })}
      <p class="tag profile__tag">${esc(PROFILE.aboutTagline)}</p>
      <a class="btn btn--case btn--sm profile__resume" href="#">${icon('doc')} <span data-label>Download resume</span></a>
    </header>
    ${deco('burst', 'burst', 'left:48%;top:2%;transform:rotate(-10deg)')}
    <nav class="profile__nav" aria-label="About sections">
      <ul>${ABOUT_SECTIONS.map(s => `<li><a href="#pc-${s.id}" data-id="${s.id}"><span>${s.n}</span><b>${esc(s.name)}</b>${icon('chev-r')}</a></li>`).join('')}</ul>
    </nav>
    <div class="profile__cards">
      <article class="pc pc--intro" id="pc-introduction" tabindex="-1">${head(S.introduction)}
        <figure class="pc__photo"><img src="assets/img/ashita_portrait.jpg" alt="Portrait of Ashita Taneja" loading="lazy"></figure>
        <div class="pc__body"><p>${esc(PROFILE.bio)}</p></div>
      </article>
      <article class="pc pc--edu" id="pc-education" tabindex="-1">${head(S.education)}
        <div class="pc__body">${S.education.items.map(it => `<div class="pc__item"><b>${esc(it.title)}</b><span>${esc(it.meta)}</span></div>`).join('')}</div>${side('education')}
      </article>
      <article class="pc pc--exp" id="pc-experience" tabindex="-1">${head(S.experience)}
        <div class="pc__body">${S.experience.items.map(it => `<div class="pc__item"><b>${esc(it.title)}</b><span>${esc(it.meta)}</span>${it.text ? `<p>${esc(it.text)}</p>` : ''}</div>`).join('')}</div>${side('experience')}
      </article>
      ${['practice', 'skills', 'research', 'beyond'].map(id => `
      <article class="pc pc--${id}" id="pc-${id}" tabindex="-1">${head(S[id])}<div class="pc__body"><p>${esc(S[id].text)}</p>${S[id].link ? `<a class="pc__link" href="${S[id].link.href}" target="_blank" rel="noopener">${esc(S[id].link.label)} ${icon('arrow-r')}</a>` : ''}</div>${side(id)}</article>`).join('')}
    </div>
    ${deco('burst', 'burst', 'right:2%;bottom:calc(var(--bar-h) + 30px);transform:rotate(160deg)')}
    <div class="stripes stripes--bottom" aria-hidden="true"></div>
  </section>`);

  wireResume(el.querySelector('.profile__resume'));
  const links = [...el.querySelectorAll('.profile__nav a')];
  const setActive = id => links.forEach(a => { const on = a.dataset.id === id; a.classList.toggle('is-active', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  setActive('introduction');
  // Highlight follows the reading position: the section nearest the top of the view is active,
  // and on phones the tab strip scrolls so the active tab stays in sight.
  let lock = 0;
  const nav = el.querySelector('.profile__nav');
  const cards = [...el.querySelectorAll('.pc')];
  const spy = () => {
    if (Date.now() < lock) return;
    const line = innerHeight * 0.35;
    let cur = cards[0];
    for (const c of cards) if (c.getBoundingClientRect().top <= line) cur = c;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = cards.reduce((a, c) => (c.getBoundingClientRect().top > a.getBoundingClientRect().top ? c : a));
    const id = cur.id.replace('pc-', '');
    if (!links.find(a => a.dataset.id === id)?.classList.contains('is-active')) {
      setActive(id);
      const a = links.find(x => x.dataset.id === id);
      if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: a.parentElement.offsetLeft - 16, behavior: 'smooth' });
    }
  };
  addEventListener('scroll', spy, { passive: true });
  links.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const card = el.querySelector('#pc-' + a.dataset.id);
    setActive(a.dataset.id); lock = Date.now() + 900;
    card.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'center' });
    card.focus({ preventScroll: true });
    card.classList.remove('is-flash'); void card.offsetWidth; card.classList.add('is-flash');
    announce(a.dataset.id);
  }));
  el.querySelector('.profile__nav').addEventListener('keydown', e => {
    const i = links.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); links[(i + 1) % links.length].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); links[(i - 1 + links.length) % links.length].focus(); }
  });
  return { el, title: 'Profile', destroy: () => removeEventListener('scroll', spy) };
}
