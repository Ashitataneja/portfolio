// Screen 09 — Case study introduction.
import { h, title, icon, esc, logo } from '../ui.js';
import { PROJECTS } from '../content.js';
import { store } from '../state.js';
import { projectVisual } from './cover.js';
import { metaList } from './project.js';

export async function render({ id }, { go }) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) { go('#/work', { replace: true }); return { el: h('<div></div>') }; }
  store.set(s => ({ selectedProject: p.id, caseStage: { ...s.caseStage, [p.id]: 0 } }));
  const first = p.stages[0];
  const el = h(`<section class="screen overview bg-grid" aria-labelledby="ov-h">
    ${logo()}
    <div class="overview__grid">
      <div class="overview__text">
        <div class="overview__top"><a class="icon-btn icon-btn--sm" href="#/work/${p.id}" aria-label="Back to project">${icon('arrow-l')}</a>
        <p class="tag overview__kicker">Case study · ${esc(p.category)}</p></div>
        ${title(p.title, { id: 'ov-h', cls: 'overview__title' })}
        <div class="overview__card">
          <h2>Overview</h2>
          <p>${esc(first.lead || p.description)}</p>
          ${metaList(p, 'overview__meta')}
        </div>
        <a class="btn btn--primary btn--lg overview__enter" href="#/work/${p.id}/case/1">Enter case study ${icon('arrow-r')}</a>
      </div>
      <figure class="overview__visual"><span class="polaroid"><span class="ph">${projectVisual(p, 'loading="eager"')}</span></span></figure>
    </div>
    <div class="stripes stripes--bottom" aria-hidden="true"></div>
  </section>`);
  return { el, title: `${p.title} case study` };
}
