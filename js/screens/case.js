// Screen 10 — Case study stages. Back arrow + stage index on top; shutter (next) and Evidence
// sit in fixed positions at the bottom on every stage. Finishing opens a celebration.
import { h, title, icon, img, esc, logo, shutter, announce, reducedMotion } from '../ui.js';
import { PROJECTS } from '../content.js';
import { store } from '../state.js';
import { play } from '../sound.js';
import { celebrate } from './celebrate.js';

const apertureIcon = `<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46" fill="var(--c-paper)" stroke="var(--c-ink)" stroke-width="6"/>${Array.from({ length: 6 }, (_, i) =>
  `<path transform="rotate(${i * 60})" d="M-6 -12 L 8 -42 A42 42 0 0 1 34 -24 L 12 -4 Z" fill="var(--c-ink)"/>`).join('')}<circle r="10" fill="var(--c-paper)"/></svg>`;

function stageBody(s) {
  const card = [];
  if (s.facts) card.push(`<ul class="cs-facts">${s.facts.map(f => `<li>${icon(f.icon)}<b>${esc(f.label)}</b><span>${esc(f.value)}</span></li>`).join('')}</ul>`);
  if (s.tags) card.push(`<ul class="cs-tags">${s.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`);
  if (s.stats) card.push(`<ul class="cs-stats">${s.stats.map(x => `<li><b>${esc(x.value)}</b><strong>${esc(x.label)}</strong><span>${esc(x.text)}</span></li>`).join('')}</ul>`);
  if (s.points) card.push(`<ol class="cs-points">${s.points.map(x => `<li>${x.n ? `<i aria-hidden="true">${x.n}</i>` : ''}<div><b>${esc(x.label)}</b><span>${esc(x.text)}</span></div></li>`).join('')}</ol>`);
  if (s.quote) card.push(`<blockquote class="cs-quote">${esc(s.quote)}</blockquote>`);
  return card.join('');
}

export async function render({ id, stage }, { go }) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) { go('#/work', { replace: true }); return { el: h('<div></div>') }; }
  const STAGES = p.stages;
  let i = Math.min(STAGES.length - 1, Math.max(0, (parseInt(stage, 10) || 1) - 1));
  store.set(s => ({ selectedProject: p.id, caseStage: { ...s.caseStage, [p.id]: i } }));

  const el = h(`<section class="screen case bg-grid" aria-labelledby="case-h">
    ${logo()}
    <div class="case__top">
      <a class="icon-btn icon-btn--sm case__back" href="#/work/${p.id}" aria-label="Back to ${esc(p.title)}">${icon('arrow-l')}</a>
      <nav class="case__index" aria-label="${esc(p.title)} stages">
        <ol>${STAGES.map((s, k) => `<li><a href="#/work/${p.id}/case/${k + 1}" data-k="${k}" class="case__chip" data-sound="none"><span class="n">${k + 1}</span>${esc(s.name)}</a></li>`).join('')}</ol>
      </nav>
    </div>
    <div class="case__stage" aria-live="polite"></div>
    <div class="case__controls">
      <span></span>
      <div class="case__shutter-wrap">
        <button class="case__shutter" type="button" data-sound="none">${apertureIcon}<span class="sr-only">Next stage</span></button>
        <span class="case__shutter-label" aria-hidden="true">Next</span>
      </div>
      <div class="case__evidence-slot"></div>
    </div>
    <div class="stripes stripes--bottom" aria-hidden="true"></div>
  </section>`);

  const stageEl = el.querySelector('.case__stage');
  const chips = [...el.querySelectorAll('.case__chip')];
  const shutterBtn = el.querySelector('.case__shutter');
  const evSlot = el.querySelector('.case__evidence-slot');
  let evOpen = false, busy = false;

  function paint() {
    const s = STAGES[i];
    chips.forEach((c, k) => {
      c.classList.toggle('is-current', k === i);
      c.classList.toggle('is-done', k < i);
      k === i ? c.setAttribute('aria-current', 'step') : c.removeAttribute('aria-current');
    });
    const body = stageBody(s);
    const visual = s.img ? `<figure class="cs-visual"><span class="case__frame">${img(s.img, `${s.name} stage visual`, 'loading="eager"')}</span></figure>` : '';
    stageEl.className = `case__stage ${body ? '' : 'is-single'} ${s.img ? 'has-img' : ''}`;
    stageEl.innerHTML = `
      <div class="case__left">
        ${title(`${String(i + 1).padStart(2, '0')}. ${s.name}`, { tag: 'h1', id: 'case-h', cls: 'case__title' })}
        ${s.title ? `<p class="case__sub">${esc(s.title)}</p>` : ''}
        ${s.lead && (s.img || body) ? `<p class="case__lead">${esc(s.lead)}</p>` : ''}
        ${visual}
      </div>
      ${body || (s.lead && !s.img) ? `<article class="case__card"><span class="case__clip" aria-hidden="true"></span>
        ${body ? body : `<p class="case__lead-card">${esc(s.lead)}</p>`}</article>` : ''}`;
    const last = i === STAGES.length - 1;
    shutterBtn.querySelector('.sr-only').textContent = last ? `Finish the ${p.title} case study` : `Next stage: ${STAGES[i + 1].name}`;
    el.querySelector('.case__shutter-label').textContent = last ? 'Finish' : 'Next';
    evOpen = false; renderEvidence();
    stageEl.scrollTop = 0;
    store.set(st => ({ caseStage: { ...st.caseStage, [p.id]: i } }));
    history.replaceState(null, '', `#/work/${p.id}/case/${i + 1}`);
    document.title = `${s.name} · ${p.title} · Ashita Taneja`;
  }

  function renderEvidence() {
    const ev = STAGES[i].evidence;
    if (!ev) { evSlot.innerHTML = ''; return; }
    evSlot.innerHTML = evOpen
      ? `<aside class="case__evidence" id="evidence" aria-label="Evidence for ${esc(STAGES[i].name)}">
          <span class="case__ev-icon">${icon('camera')}</span>
          <div><h3>Evidence</h3><p>${esc(ev)}</p></div>
          <button class="case__ev-x" type="button" aria-label="Close evidence">${icon('close')}</button>
         </aside>`
      : `<button class="case__ev-open" type="button" aria-expanded="false" aria-controls="evidence" data-sound="focus">
          <span class="case__ev-icon">${icon('camera')}</span><span><b>Evidence</b><small>See research material</small></span></button>`;
    evSlot.querySelector('.case__ev-open')?.addEventListener('click', () => toggleEv(true));
    evSlot.querySelector('.case__ev-x')?.addEventListener('click', () => toggleEv(false));
  }
  function toggleEv(open) {
    if (!STAGES[i].evidence) return;
    evOpen = open; renderEvidence();
    (open ? evSlot.querySelector('.case__ev-x') : evSlot.querySelector('.case__ev-open')).focus();
    announce(open ? `Evidence: ${STAGES[i].evidence}` : 'Evidence closed');
  }

  async function goTo(n, withShutter) {
    if (busy || n === i || n < 0) return;
    if (n >= STAGES.length) return finish();
    busy = true;
    if (withShutter) await shutter();
    else { play('wind'); if (!reducedMotion()) { stageEl.classList.add('is-flip'); await new Promise(r => setTimeout(r, 160)); } }
    i = n; paint();
    stageEl.classList.remove('is-flip');
    stageEl.classList.add('is-develop');
    setTimeout(() => stageEl.classList.remove('is-develop'), 700);
    announce(`Stage ${i + 1}: ${STAGES[i].name}`);
    busy = false;
  }
  async function finish() {
    busy = true;
    await shutter();
    store.set(st => ({ caseStage: { ...st.caseStage, [p.id]: 0 } }));
    celebrate(p, () => go('#/work'));
    busy = false;
  }

  shutterBtn.addEventListener('click', () => {
    shutterBtn.classList.remove('is-click'); void shutterBtn.offsetWidth; shutterBtn.classList.add('is-click');
    goTo(i + 1, true);
  });
  chips.forEach(c => c.addEventListener('click', e => { e.preventDefault(); goTo(+c.dataset.k, true); }));
  const onKey = e => {
    if (e.target.closest('input, textarea') || document.querySelector('.modal-backdrop, .a11y:not([hidden])')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(i + 1, true); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(i - 1, false); }
    else if (/^[1-9]$/.test(e.key) && +e.key <= STAGES.length) goTo(+e.key - 1, true);
    else if (e.key.toLowerCase() === 'e') toggleEv(!evOpen);
    else if (e.key === 'Escape' && evOpen) toggleEv(false);
  };
  document.addEventListener('keydown', onKey);
  paint();

  return { el, title: `${STAGES[i].name}, ${p.title}`, destroy: () => document.removeEventListener('keydown', onKey) };
}
