// Case-study finish: "Hooray!" overlay with a postcard of the stage trail, then back to Work.
import { h, icon, esc, trapFocus, loadImage, cssVar, downloadBlob, announce } from '../ui.js';
import { play } from '../sound.js';
import { emojiRain, stickerText, roundRect } from './about.js';

async function drawTrail(p) {
  await document.fonts.ready;
  const W = 2400, H = 1500, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), col = k => cssVar('--c-' + k);
  const [bg, me] = await Promise.all([loadImage(`assets/img/${p.img || 'sunset'}.jpg`), loadImage('assets/img/portrait_cutout.png')]);
  // card + full-bleed photo
  x.save(); roundRect(x, 0, 0, W, H, 48); x.clip();
  const s = Math.max(W / bg.width, H / bg.height);
  x.drawImage(bg, W / 2 - bg.width * s / 2, H / 2 - bg.height * s / 2, bg.width * s, bg.height * s);
  x.fillStyle = 'rgba(17,17,17,.28)'; x.fillRect(0, 0, W, H);
  x.restore();
  x.lineWidth = 14; x.strokeStyle = col('ink'); roundRect(x, 7, 7, W - 14, H - 14, 44); x.stroke();
  // cream panel for the trail
  x.fillStyle = col('cream'); roundRect(x, 120, 520, W - 240, 760, 40); x.fill(); x.lineWidth = 8; x.stroke();
  stickerText(x, '', 150, 260, 200, col, -0.04, ['HOORAY!']);
  x.font = '800 64px Outfit'; x.fillStyle = '#fff'; x.fillText(`You explored ${p.title}, from start to finish.`, 170, 420);
  // the trail
  const st = p.stages, n = st.length, x0 = 330, x1 = W - 330, y = 820;
  x.setLineDash([26, 22]); x.lineWidth = 10; x.strokeStyle = col('ink');
  x.beginPath(); for (let k = 0; k < n; k++) { const X = n === 1 ? W / 2 : x0 + (x1 - x0) * k / (n - 1), Y = y + (k % 2 ? 90 : -40); k ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); x.setLineDash([]);
  st.forEach((sg, k) => {
    const X = n === 1 ? W / 2 : x0 + (x1 - x0) * k / (n - 1), Y = y + (k % 2 ? 90 : -40);
    x.beginPath(); x.arc(X, Y, 62, 0, 7); x.fillStyle = col(['pink', 'yellow', 'hot'][k % 3]); x.fill(); x.lineWidth = 8; x.strokeStyle = col('ink'); x.stroke();
    x.strokeStyle = col('ink'); x.lineWidth = 14; x.lineCap = 'round'; x.lineJoin = 'round';
    x.beginPath(); x.moveTo(X - 26, Y + 2); x.lineTo(X - 6, Y + 24); x.lineTo(X + 28, Y - 22); x.stroke();
    x.fillStyle = col('ink'); x.font = '800 44px Outfit'; x.textAlign = 'center';
    x.fillText(sg.name, X, Y + (k % 2 ? 130 : -95));
    x.textAlign = 'left';
  });
  // portrait sticker + note
  x.save(); x.translate(W - 470, 1010);
  x.beginPath(); x.ellipse(150, 190, 175, 205, 0, 0, 7); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 8; x.strokeStyle = col('ink'); x.stroke();
  x.save(); x.beginPath(); x.ellipse(150, 190, 162, 192, 0, 0, 7); x.clip();
  const ms = 390 / me.height; x.drawImage(me, 150 - me.width * ms / 2, 6, me.width * ms, me.height * ms); x.restore();
  x.restore();
  x.fillStyle = col('ink'); x.font = '700 72px Caveat'; x.fillText('Thanks for reading! Ashita ♥', 180, 1210);
  x.fillStyle = col('ink'); roundRect(x, 170, 1330, 150, 90, 45); x.fill();
  x.fillStyle = col('paper'); x.font = '64px "Titan One"'; x.textAlign = 'center'; x.fillText('AT', 245, 1398); x.textAlign = 'left';
  x.fillStyle = '#fff'; x.font = '700 46px Outfit'; x.fillText(`${p.title} · ${p.category}`, 350, 1392);
  return c;
}

export async function celebrate(p, onDone) {
  play('chime'); emojiRain();
  const back = h(`<div class="modal-backdrop celebrate" role="dialog" aria-modal="true" aria-labelledby="cel-h">
    <div class="celebrate__card">
      <h2 id="cel-h" class="celebrate__h">Hooray! 🎉</h2>
      <p>You followed ${esc(p.title)} through all ${p.stages.length} stage${p.stages.length > 1 ? 's' : ''}. Here’s a postcard of the trail.</p>
      <div class="celebrate__preview"><span>Developing…</span></div>
      <div class="celebrate__btns">
        <button class="btn" type="button" data-dl data-sound="shutter" disabled>${icon('download')} Save postcard</button>
        <button class="btn btn--primary" type="button" data-done>Back to work ${icon('arrow-r')}</button>
      </div>
    </div>
  </div>`);
  document.getElementById('overlay-root').appendChild(back);
  const done = () => { release(); back.remove(); onDone(); };
  const release = trapFocus(back, done);
  back.querySelector('[data-done]').addEventListener('click', done);
  back.querySelector('[data-done]').focus();
  announce(`Hooray! You finished the ${p.title} case study.`);
  const c = await drawTrail(p);
  const im = new Image(); im.alt = `Postcard: the ${p.title} case study trail, ${p.stages.map(s => s.name).join(', ')}`; im.src = c.toDataURL('image/jpeg', .88);
  back.querySelector('.celebrate__preview').replaceChildren(im);
  const dl = back.querySelector('[data-dl]'); dl.disabled = false;
  dl.addEventListener('click', () => c.toBlob(b => downloadBlob(b, `ashita-taneja-${p.slug}-trail.png`), 'image/png'));
}
