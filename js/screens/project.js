// Screen 08 — Selected project: visual, title, one-liner, key facts, two actions.
import { h, title, icon, esc, logo } from '../ui.js';
import { PROJECTS } from '../content.js';
import { store } from '../state.js';
import { projectVisual } from './cover.js';

export const starburst = (text, cls = '') => `<span class="starburst ${cls}"><svg viewBox="-50 -50 100 100" aria-hidden="true"><polygon points="${Array.from({ length: 36 }, (_, i) => { const r = i % 2 ? 40 : 49, a = i * Math.PI / 18; return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a) * .72).toFixed(1)}`; }).join(' ')}" fill="var(--c-yellow)" stroke="var(--c-ink)" stroke-width="2.6" stroke-linejoin="round"/></svg><b>${text}</b></span>`;
export const metaList = (p, cls = 'project__meta') => `<ul class="${cls}">${p.meta.map(m => `<li>${icon(m.icon)}<span><small>${esc(m.label)}</small>${esc(m.value)}</span></li>`).join('')}</ul>`;

export async function render({ id }, { go }) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) { go('#/work', { replace: true }); return { el: h('<div></div>') }; }
  store.set({ selectedProject: p.id });
  const el = h(`<section class="screen project bg-grid" aria-labelledby="proj-h">
    ${logo()}
    <figure class="project__photo">
      <span class="project__back" aria-hidden="true"></span>
      <span class="polaroid project__card"><span class="ph">${projectVisual(p, 'loading="eager"')}</span></span>
      ${starburst(p.year, 'project__year')}
    </figure>
    <div class="project__info">
      <p class="project__num" aria-hidden="true">${p.id}</p>
      ${title(p.title, { id: 'proj-h', cls: 'project__title' })}
      <p class="tag project__cat">${esc(p.category)}</p>
      <p class="project__desc">${esc(p.description)}</p>
      ${metaList(p)}
      <div class="project__actions">
        <a class="btn btn--primary btn--lg" href="#/work/${p.id}/overview">Open case study ${icon('arrow-r')}</a>
        <a class="btn btn--lg btn--light" href="#/work">${icon('arrow-l')} Back to work</a>
      </div>
    </div>
    <div class="stripes stripes--bottom" aria-hidden="true"></div>
  </section>`);
  return { el, title: p.title };
}
