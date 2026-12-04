const { chromium } = require('playwright');
const SP = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 810 }, acceptDownloads: true });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) errs.push(m.text()); });
  const ok = (name, cond) => console.log((cond ? 'PASS ' : 'FAIL ') + name);
  const hash = () => p.evaluate(() => location.hash);
  let autoShown = 0;
  const exitLoc = p.locator('.exit__card');
  await p.addLocatorHandler(exitLoc, async () => { autoShown++; await p.evaluate(() => document.querySelector('.exit__btns [data-later]')?.click()); await p.waitForTimeout(350); });
  await p.goto('http://localhost:8765/');
  // 01-03 intro: wait for print, click photo
  await p.waitForSelector('.fc-photo.is-ready', { timeout: 9000 });
  ok('intro prints photo and waits', (await hash()) === '' || (await hash()) === '#/');
  await p.click('.fc-photo', { force: true }); await p.waitForTimeout(1800);
  ok('photo click -> home', (await hash()) === '#/home');
  // 04 dial: keyboard rotate then Enter
  await p.focus('.dial__label.is-selected'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(700);
  ok('dial rotates to Archive', await p.$eval('.dial__label.is-selected b', e => e.textContent) === 'Archive');
  await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(700);
  // direct click on Contact segment label = rotate + open
  await p.click('.dial__label[data-i="4"]'); await p.waitForTimeout(1600);
  ok('direct click Contact opens contact', (await hash()) === '#/contact');
  // 18 contact dial
  await p.focus('.cdial__opt.is-on'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(600);
  ok('contact -> LinkedIn screen', /LinkedIn/.test(await p.textContent('.ccam__screen')));
  const lhref = await p.getAttribute('.ccam__direct', 'href'); ok('LinkedIn link is the real profile', lhref === 'https://www.linkedin.com/in/ashita-taneja-2000/');
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(500);
  ok('contact -> Say Hello mailto', /^mailto:taneja\.ashita@gmail\.com\?subject=/.test(await p.getAttribute('.ccam__direct', 'href')));
  // navigate screen via home camera
  await p.goto('http://localhost:8765/#/navigate'); await p.waitForTimeout(900);
  await p.waitForTimeout(200);
  ok("old navigate link opens the photo booth", (await hash()) === "#/booth");
  await p.goto('http://localhost:8765/#/work'); await p.waitForTimeout(900);
  // 06-08 work → unclip → project
  await p.click('.hang[data-id="03"]'); await p.waitForTimeout(3400);
  ok('unclip -> project 03', (await hash()) === '#/work/03');
  ok('project 03 is Aangan (Thesis moved last)', /Aangan/.test(await p.textContent('.project__title')));
  ok('no project numbers on the page', !(await p.$('.project__num')));
  ok('project visual is the real Figma screen', (await p.getAttribute('.project__card img', 'src') || '').includes('proj_aangan'));
  await p.click('text=Back to work'); await p.waitForTimeout(1200);
  ok('back to work: one clothesline, nothing pre-highlighted', await p.$$eval('.line', l => l.length) === 1 && !(await p.$('.hang.is-hi, .hang.is-sel')));
  await p.goto('http://localhost:8765/#/work/03'); await p.waitForTimeout(900);
  await p.click('text=Open case study'); await p.waitForTimeout(1100);
  ok('open case study -> overview', (await hash()) === '#/work/03/overview');
  await p.click('.overview__enter'); await p.waitForTimeout(1100);
  ok('enter -> stage 1', (await hash()) === '#/work/03/case/1');
  await p.click('.case__shutter'); await p.waitForTimeout(1100);
  ok('shutter -> stage 2 (Problem)', (await hash()) === '#/work/03/case/2' && /Problem/.test(await p.textContent('.case__title')));
  ok('no Previous button; back arrow on top', !(await p.$('.case__prev')) && !!(await p.$('.case__top .case__back')));
  await p.click('.case__chip[data-k="3"]'); await p.waitForTimeout(1000);
  await p.click('.case__chip[data-k="5"]'); await p.waitForTimeout(1100);
  ok('process index jumps to Decisions', /Decisions/.test(await p.textContent('.case__title')));
  const y1 = await p.$eval('.case__shutter', e => e.getBoundingClientRect().top);
  await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(700);
  ok('keyboard previous -> Insights', /Insights/.test(await p.textContent('.case__title')));
  ok('shutter stays put between stages', Math.abs(y1 - await p.$eval('.case__shutter', e => e.getBoundingClientRect().top)) < 1);
  await p.evaluate(() => { const c = document.querySelectorAll('.case__chip'); c[c.length - 1].click(); }); await p.waitForTimeout(1000);
  await p.click('.case__shutter'); await p.waitForTimeout(1500);
  ok('finish shows Hooray celebration', !!(await p.$('.celebrate__card')));
  await p.waitForSelector('.celebrate [data-dl]:not([disabled])', { timeout: 8000 });
  await p.click('.celebrate [data-done]'); await p.waitForTimeout(1000);
  ok('celebration returns to Work', (await hash()) === '#/work');
  await p.goto('http://localhost:8765/#/work/03/overview'); await p.waitForTimeout(800);
  ok('overview always enters at stage 1 (no Resume)', /case\/1$/.test(await p.getAttribute('.overview__enter', 'href')) && !/Resume/.test(await p.textContent('.overview__enter')));
  // 12-13 archive
  await p.goto('http://localhost:8765/#/archive'); await p.waitForTimeout(900);
  await p.waitForTimeout(800); if (await p.$('.exit__card')) { autoShown++; await p.evaluate(() => document.querySelector('.exit__btns [data-later]')?.click()); await p.waitForTimeout(400); }
  await p.click('.pile__photo[data-id="flowers"]', { force: true }); await p.waitForTimeout(1600);
  ok('pile click -> film roll flowers', (await hash()) === '#/archive/flowers');
  ok('flowers frame active', await p.$eval('.film__frame.is-active img', e => e.src.includes('flowers')));
  await p.click('.film__nav--r'); await p.waitForTimeout(700);
  ok('next frame -> park', (await hash()) === '#/archive/park');
  for (let k = 0; k < 4; k++) { if (!(await p.$eval('.film__nav--r', e => e.disabled))) await p.click('.film__nav--r'); await p.waitForTimeout(450); }
  ok('film roll stops at the last photo', await p.$eval('.film__nav--r', e => e.disabled) && (await hash()) === '#/archive/cat');
  ok('no frame numbers', !(await p.$('.film__num')));
  await p.click('.film__nav--l'); await p.waitForTimeout(600);
  await p.click('.film__frame.is-active'); await p.waitForTimeout(400);
  ok('active frame opens lightbox', !!(await p.$('.lightbox')));
  await p.keyboard.press('Escape');
  await p.click('text=Back to gallery'); await p.waitForTimeout(900);
  ok('back to gallery marks last viewed', await p.$eval('.pile__photo.is-last', e => e.dataset.id) === 'college');
  // 14-15 journal
  await p.goto('http://localhost:8765/#/notes'); await p.waitForTimeout(900);
  await p.click('.book__cover'); await p.waitForTimeout(900);
  ok('journal opens', await p.$eval('.book', e => e.classList.contains('is-open')));
  const nb1 = await p.$eval('.nb', e => [Math.round(e.getBoundingClientRect().width), Math.round(e.getBoundingClientRect().height)].join());
  await p.click('.entry[data-slug="the-thing-about-feedback"]'); await p.waitForTimeout(1300);
  ok('entry -> article', (await hash()) === '#/notes/the-thing-about-feedback');
  ok('notebook keeps the same size', nb1 === await p.$eval('.nb', e => [Math.round(e.getBoundingClientRect().width), Math.round(e.getBoundingClientRect().height)].join()));
  ok('links to the real post', (await p.getAttribute('.sheet__read', 'href')).startsWith('https://medium.com/@taneja.ashita/'));
  await p.click('.sheet__turn--next'); await p.waitForTimeout(900);
  ok('next page -> not-an-about-me', (await hash()) === '#/notes/not-an-about-me');
  await p.click('.journal__back'); await p.waitForTimeout(1100);
  ok('back to journal: open, last entry marked', await p.$eval('.book', e => e.classList.contains('is-open')) && await p.$eval('.entry.is-last', e => e.dataset.slug) === 'not-an-about-me');
  // 16 about scratch: mouse scratch first tile, keyboard the rest
  await p.goto('http://localhost:8765/#/about'); await p.waitForTimeout(1000);
  const bx = await (await p.$('.tile[data-id="education"] canvas')).boundingBox();
  await p.mouse.move(bx.x + 2, bx.y + 4); await p.mouse.down();
  for (let row = 0; row < 7; row++) for (let k = 0; k <= 10; k++) await p.mouse.move(bx.x + (row % 2 ? 10 - k : k) * bx.width / 10, bx.y + row * bx.height / 6, { steps: 2 });
  await p.mouse.up(); await p.waitForTimeout(400);
  ok('mouse scratch reveals Education', await p.$eval('.tile[data-id="education"]', e => e.classList.contains('is-revealed')));
  for (const id of ['me', 'do', 'like', 'experience', 'facts']) { await p.focus(`.tile[data-id="${id}"] .tile__media`); await p.keyboard.press('Enter'); await p.waitForTimeout(650); }
  await p.waitForTimeout(1500);
  ok('all revealed -> emoji rain', !!(await p.$('.emoji-rain')));
  await p.waitForSelector('.keepsake [data-dl]:not([disabled])', { timeout: 8000 });
  await p.screenshot({ path: SP + '/e2e-keepsake.png' });
  const [kd] = await Promise.all([p.waitForEvent('download'), p.click('.keepsake [data-dl]')]);
  await kd.saveAs(SP + '/keepsake.png'); ok('keepsake downloads', /keepsake\.png$/.test(kd.suggestedFilename()));
  await p.click('.keepsake [data-close]');
  // accessibility panel (top-right) — colour vision persists, other settings apply
  ok('no bottom colour bar', !(await p.$('.cbar')));
  await p.click('.a11y-btn'); await p.waitForTimeout(200);
  ok('a11y panel opens', await p.$eval('#a11y-panel', e => !e.hidden));
  await p.click('.a11y__mode[data-mode="tritanopia"]'); await p.waitForTimeout(200);
  const pinkT = await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--c-pink').trim());
  ok('tritan mode at 100% maps pink -> #e46fec', pinkT.toLowerCase() === '#e46fec');
  await p.$eval('#a11y-cvd-range', e => { e.value = 50; e.dispatchEvent(new Event('input', { bubbles: true })); }); await p.waitForTimeout(200);
  await p.click('[data-step="10"]'); await p.click('[data-step="10"]');
  ok('text size 120% scales headings', await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--text-scale').trim()) === '1.2');
  await p.$eval('#a11y-bright', e => { e.value = 80; e.dispatchEvent(new Event('input', { bubbles: true })); });
  ok('brightness applies', /brightness\(0\.8\)/.test(await p.evaluate(() => getComputedStyle(document.documentElement).filter)));
  await p.click('.a11y__switch[data-key="readable"]');
  ok('readable font on', await p.evaluate(() => document.documentElement.classList.contains('a11y-readable')));
  await p.keyboard.press('Escape'); await p.waitForTimeout(150);
  ok('Esc closes panel', await p.$eval('#a11y-panel', e => e.hidden));
  await p.goto('http://localhost:8765/#/postcard'); await p.waitForTimeout(900);
  ok('settings persist across screens/reload', await p.$eval('#a11y-cvd-range', e => e.value) === '50' && await p.evaluate(() => document.documentElement.classList.contains('a11y-readable')));
  await p.click('.a11y-btn'); await p.click('.a11y__reset'); await p.waitForTimeout(200); await p.keyboard.press('Escape');
  ok('reset restores original pink + 100% text', (await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--c-pink').trim())).toLowerCase() === '#f996d8' && await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--text-scale').trim()) === '1');
  // 20-21 postcard
  ok('continue disabled without selection', await p.getAttribute('.pchoose__go', 'aria-disabled') === 'true');
  await p.click('.pchoose__ph[data-id="cat"]'); await p.waitForTimeout(700);
  ok('cat selected + counter', await p.textContent('.pchoose__count') .then(t => /1 selected/.test(t)));
  await p.click('.pchoose__go'); await p.waitForTimeout(1600);
  ok('continue -> preview cat', (await hash()) === '#/postcard/cat');
  await p.waitForSelector('[data-dl]:not([disabled])');
  const [pd] = await Promise.all([p.waitForEvent('download'), p.click('[data-dl]')]);
  await pd.saveAs(SP + '/postcard.png'); ok('postcard downloads', /postcard-cat\.png$/.test(pd.suggestedFilename()));
  await p.click('text=Choose another photo'); await p.waitForTimeout(900);
  ok('choose another keeps cat selected', await p.$eval('.pchoose__ph.is-sel', e => e.dataset.id) === 'cat');
  await p.click('.pchoose__back'); await p.waitForTimeout(900);
  ok('back to website returns to last page (about)', (await hash()) === '#/about');
  // photo booth (camera button on Home)
  await p.goto('http://localhost:8765/#/booth'); await p.waitForTimeout(900);
  await p.evaluate(() => document.querySelector('.exit__btns [data-later]')?.click()); await p.waitForTimeout(300);
  await p.click('[data-me]'); await p.waitForTimeout(400);
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300);
  ok('booth: arrow keys change filter', /Puppy/.test(await p.textContent('.booth__name')));
  await p.waitForTimeout(1500); await p.evaluate(() => document.querySelector('.exit__btns [data-later]')?.click()); await p.waitForTimeout(300);
  await p.click('.booth__shutter'); await p.waitForSelector('.booth-result', { timeout: 6000 });
  ok('booth: photo taken with download', !!(await p.$('.booth-result [data-dl]')));
  await p.click('.booth-result [data-again]'); await p.waitForTimeout(300);
  ok('invitation appeared on its own at a screen change', autoShown >= 1);
  await p.removeLocatorHandler(exitLoc);
  await p.evaluate(() => { const k = 'at-portfolio:session'; const s = JSON.parse(sessionStorage.getItem(k)); Object.assign(s, { exitCount: 0, exitBlocked: false, navCount: 0, exitNextAt: null }); sessionStorage.setItem(k, JSON.stringify(s)); });
  await p.reload(); await p.waitForTimeout(800);
  await p.goto('http://localhost:8765/#/work/01/case/4'); await p.waitForTimeout(900);
  ok('evidence shown inside the stage card (ClearCase research)', !!(await p.$('.cs-evidence')));
  ok('no scattered stage photos', !(await p.$('.cs-visual')));
  await p.goto('http://localhost:8765/#/work/02/case/7'); await p.waitForTimeout(1200);
  ok('walkthrough gallery before outcome', !!(await p.$('.gal')) && /Walkthrough/.test(await p.textContent('.case__title')));
  await p.click('.gal__nav--r'); await p.waitForTimeout(600);
  ok('gallery next moves to screen 2', (await p.textContent('.gal__count')).trim() === '2 / 9');
  await p.click('.gal__thumb[data-k="8"]'); await p.waitForTimeout(600);
  ok('gallery stops at last screen', await p.$eval('.gal__nav--r', e => e.disabled));
  await p.click('.gal__slide.is-on .gal__shot'); await p.waitForTimeout(400);
  ok('gallery opens full-size view', !!(await p.$('.gal-lb')));
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  // 19 exit intent: crossing the top edge
  await p.evaluate(() => document.documentElement.dispatchEvent(new MouseEvent('mouseout', { clientY: -2, bubbles: true, relatedTarget: null })));
  await p.waitForTimeout(600);
  ok('crossing the browser edge shows invitation', !!(await p.$('.exit__card')));
  await p.screenshot({ path: SP + '/e2e-exit.png' });
  await p.click('text=Maybe later'); await p.waitForTimeout(400);
  await p.evaluate(() => document.documentElement.dispatchEvent(new MouseEvent('mouseout', { clientY: -2, bubbles: true })));
  await p.waitForTimeout(400);
  ok('"Maybe later" snoozes it', !(await p.$('.exit__card')));
  for (const r of ['work', 'archive', 'notes', 'contact', 'home', 'about']) { await p.goto('http://localhost:8765/#/' + r); await p.waitForTimeout(500); }
  await p.waitForTimeout(2400);
  ok('re-appears at a screen change after a few screens', !!(await p.$('.exit__card')));
  await p.click('.exit__btns [data-close]'); await p.waitForTimeout(300);
  for (const r of ['work', 'archive', 'notes', 'contact', 'home', 'about', 'work', 'notes']) { await p.goto('http://localhost:8765/#/' + r); await p.waitForTimeout(300); }
  await p.evaluate(() => document.documentElement.dispatchEvent(new MouseEvent('mouseout', { clientY: -2, bubbles: true })));
  await p.waitForTimeout(1200);
  ok('"Close" stops it for the session', !(await p.$('.exit__card')));
  ok('viewfinder overlay exists for camera transitions', !!(await p.$('.finder')));
  console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no page errors');
  await b.close();
})();
