// Project visual: the project's photograph if one is set, otherwise a graphic cover with the project's name.
// Captions underneath carry only the category (handwritten), so nothing is repeated.
import { img, esc, icon } from '../ui.js';
const GLYPH = { thesis: 'search', clearcase: 'check', 'co-bid': 'users', aangan: 'heart', 'karnival-bi': 'image' };
export const projectVisual = (p, extra = '') => p.img
  ? img(p.img, `${p.title} project visual`, extra)
  : `<span class="cover cover--${p.cover}" role="img" aria-label="${esc(p.title)}">${icon(GLYPH[p.slug] || 'sparkle', 'cover__glyph')}<b>${esc(p.short || p.title)}</b></span>`;
