// Hash router. Each screen module exports `render(params, ctx)` → { el, mounted?(), destroy?() , title }.
import { store } from './state.js';
import { announce, reducedMotion } from './ui.js';
import { play } from './sound.js';

const routes = [];
let current = null, navToken = 0, currentKey = null;

// How "deep" each screen sits. Going deeper zooms the lens in; going back zooms out.
const DEPTH = { intro: 0, home: 1, navigate: 1, booth: 2, work: 2, archive: 2, journal: 2, about: 2, contact: 2, postcard: 2,
  project: 3, filmroll: 3, article: 3, profile: 3, 'postcard-preview': 3, overview: 4, case: 5 };
const direction = (from, to) => (DEPTH[to] ?? 2) > (DEPTH[from] ?? 2) ? 'in' : (DEPTH[to] ?? 2) < (DEPTH[from] ?? 2) ? 'out' : 'side';

// Viewfinder overlay: corner brackets, rule-of-thirds grid, an AF point and an exposure readout.
let finder = null;
function viewfinder() {
  if (finder) return finder;
  finder = document.createElement('div');
  finder.className = 'finder'; finder.setAttribute('aria-hidden', 'true');
  finder.innerHTML = `<i class="finder__c finder__c--tl"></i><i class="finder__c finder__c--tr"></i><i class="finder__c finder__c--bl"></i><i class="finder__c finder__c--br"></i>
    <i class="finder__grid"></i><i class="finder__af"></i>
    <span class="finder__read"><b>f/2.8</b><b>1/250</b><b>ISO 100</b><b class="finder__ok">●</b></span>`;
  document.body.appendChild(finder);
  return finder;
}

export function route(pattern, loader, key) {
  const names = [];
  const re = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, n) => (names.push(n), '([^/]+)')) + '/?$');
  routes.push({ re, names, loader, key });
}
export const go = (hash, { replace = false } = {}) => {
  if (location.hash === hash) return resolve();
  replace ? location.replace(hash) : (location.hash = hash);
};

async function resolve() {
  const token = ++navToken;
  const path = location.hash.replace(/^#/, '') || '/';
  let match = null, params = {};
  for (const r of routes) {
    const m = path.match(r.re);
    if (m) { match = r; r.names.forEach((n, i) => (params[n] = decodeURIComponent(m[i + 1]))); break; }
  }
  if (!match) return go('#/home', { replace: true });
  const mod = await match.loader();
  if (token !== navToken) return;
  const stage = document.getElementById('main');
  const swap = async () => {
    current?.destroy?.();
    const view = await mod.render(params, { go });
    if (token !== navToken) return;
    stage.replaceChildren(view.el);
    if (!view.noEnter && !viewTransition) view.el.classList.add('screen-enter');
    current = view;
    window.scrollTo(0, view.scrollTo ?? 0);
    document.title = (view.title ? view.title + ' · ' : '') + 'Ashita Taneja';
    view.mounted?.();
    // Move focus to the screen heading for keyboard and screen-reader users
    const focusTarget = view.el.querySelector('[data-autofocus]') || view.el.querySelector('h1') ;
    if (focusTarget && !view.keepFocus) { focusTarget.tabIndex = -1; focusTarget.focus({ preventScroll: true }); }
    announce(view.title || '');
  };
  store.set(s => ({ visited: s.visited.includes(match.key) ? s.visited : [...s.visited, match.key],
    lastRoute: match.key.startsWith('postcard') || match.key === 'intro' ? s.lastRoute : location.hash }));
  const root = document.documentElement;
  const dir = direction(currentKey, match.key);
  const viewTransition = !!(document.startViewTransition && !reducedMotion() && current && !current.skipVT && !current.noCamera);
  root.dataset.nav = dir;
  if (viewTransition) {
    // Camera move: shutter on the old frame, viewfinder locks focus, new frame pulls into focus.
    const f = viewfinder();
    play('shutter');
    const vt = document.startViewTransition(async () => { await swap(); root.classList.add('vt-live'); f.classList.add('is-on'); });
    vt.ready.catch(() => {}); vt.updateCallbackDone.catch(() => {});
    vt.ready.then(() => setTimeout(() => play('focus'), 330)).catch(() => {});
    await vt.finished.catch(() => {});
    root.classList.remove('vt-live'); f.classList.remove('is-on');
  } else {
    await swap();
    if (!document.startViewTransition && current?.el?.classList.contains('screen-enter') && !reducedMotion()) {
      // Browsers without View Transitions still get the focus pull, plus the viewfinder.
      const f = viewfinder(); f.classList.add('is-on', 'is-solo'); play('shutter');
      setTimeout(() => f.classList.remove('is-on', 'is-solo'), 700);
    }
  }
  currentKey = match.key;
  window.dispatchEvent(new CustomEvent('routechange', { detail: { key: match.key, params } }));
}

export function start() {
  addEventListener('hashchange', resolve);
  resolve();
}
