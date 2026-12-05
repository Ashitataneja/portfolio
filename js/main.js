import { route, start } from './router.js';
import { mountAccessibility } from './theme.js';
import './sound.js';
import { mountExitIntent } from './exit.js';
import { store } from './state.js';

mountAccessibility(document.getElementById('a11y-root'));

const S = name => () => import(`./screens/${name}.js`);
route('/', S('intro'), 'intro');
route('/intro', S('intro'), 'intro');
route('/home', S('home'), 'home');
route('/booth', S('booth'), 'booth');
route('/navigate', () => Promise.resolve({ render: (_, { go }) => { go('#/booth', { replace: true }); return { el: document.createElement('div'), noEnter: true }; } }), 'navigate');
route('/work', S('work'), 'work');
route('/work/:id', S('project'), 'project');
route('/work/:id/overview', () => Promise.resolve({ render: ({ id }, { go }) => { go(`#/work/${id}/case/1`, { replace: true }); return { el: document.createElement('div'), noEnter: true }; } }), 'overview');
route('/work/:id/case/:stage', S('case'), 'case');
route('/archive', S('archive'), 'archive');
route('/archive/:photo', S('filmroll'), 'filmroll');
route('/notes', S('journal'), 'journal');
route('/notes/:slug', S('article'), 'article');
route('/about', S('about'), 'about');
route('/about/profile', S('profile'), 'profile');
route('/contact', S('contact'), 'contact');
route('/postcard', S('postcard-choose'), 'postcard');
route('/postcard/:photo', S('postcard-preview'), 'postcard-preview');

// First visit of the session starts with the aperture intro; return visits land on home.
if ((!location.hash || location.hash === '#/') && store.get().introSeen) location.replace('#/home');

start();
mountExitIntent();

// The top bar gets a solid background once the page has scrolled under it.
const onScroll = () => document.documentElement.classList.toggle('is-scrolled', scrollY > 6);
addEventListener('scroll', onScroll, { passive: true });
addEventListener('hashchange', () => requestAnimationFrame(onScroll));
