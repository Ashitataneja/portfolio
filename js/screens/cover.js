// Project visual: the project's photograph if one is set, otherwise a typographic cover card.
import { img, esc } from '../ui.js';
export const projectVisual = (p, extra = '') => p.img
  ? img(p.img, `${p.title} project visual`, extra)
  : `<span class="cover cover--${p.cover}" role="img" aria-label="${esc(p.title)} cover"><b>${esc(p.short || p.title)}</b><small>${esc(p.category)}</small></span>`;
