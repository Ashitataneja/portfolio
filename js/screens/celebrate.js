// Case-study finish: "Hooray!" overlay with a postcard of the stage trail, then back to Work.
import { h, icon, esc, trapFocus, loadImage, cssVar, downloadBlob, announce } from '../ui.js';
import { play } from '../sound.js';
import { emojiRain, stickerText, roundRect } from './about.js';

// Retro contact sheet: each stage is a frame on a strip of film, date-stamped, with an
// illustration of Ashita beside it. A quick photographic snapshot of the design process.
function wrap(x, text, maxW) {
  const words = String(text).split(' '), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur); return lines;
}
async function drawTrail(p) {
  await Promise.all(['600 30px Outfit', '700 30px Outfit', '800 30px Outfit', '700 64px Caveat', '64px "Titan One"'].map(f => document.fonts.load(f).catch(() => {})));
  const W = 2400, H = 1500, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), col = k => cssVar('--c-' + k);
  const me = await loadImage('assets/img/ashita_illustration.png');
  // warm paper with grain and a soft vignette
  x.fillStyle = '#F3E6CF'; roundRect(x, 0, 0, W, H, 48); x.fill();
  x.save(); roundRect(x, 0, 0, W, H, 48); x.clip();
  for (let k = 0; k < 26000; k++) { x.fillStyle = `rgba(90,60,30,${Math.random() * .07})`; x.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
  const v = x.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .95); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(70,40,10,.28)');
  x.fillStyle = v; x.fillRect(0, 0, W, H); x.restore();
  x.lineWidth = 14; x.strokeStyle = col('ink'); roundRect(x, 7, 7, W - 14, H - 14, 44); x.stroke();

  stickerText(x, '', 120, 230, 170, col, -0.04, ['HOORAY!']);
  x.fillStyle = col('ink'); x.font = '800 58px Outfit';
  x.fillText(`A quick snapshot of how ${p.title} was designed.`, 130, 350);

  // film strip(s)
  const st = p.stages, n = st.length, perRow = n > 4 ? Math.ceil(n / 2) : n, rows = Math.ceil(n / perRow);
  const gap = 26, fh = rows === 1 ? 520 : 350, top0 = rows === 1 ? 470 : 410;
  const fw = Math.min((1680 - 80 - gap * (perRow - 1)) / perRow, 440);
  const sw = 80 + perRow * fw + gap * (perRow - 1), sx = 110 + (1680 - sw) / 2;
  const stamp = new Date(); const ds = `'${String(stamp.getFullYear()).slice(2)}  ${stamp.getMonth() + 1}  ${stamp.getDate()}`;
  const tones = ['pink', 'yellow', 'hot'];
  for (let r = 0; r < rows; r++) {
    const inRow = st.slice(r * perRow, r * perRow + perRow).length, rw = 80 + inRow * fw + gap * (inRow - 1);
    const y = top0 + r * (fh + 110), skew = r % 2 ? 0.012 : -0.01;
    x.save(); x.translate(sx + sw / 2, y + fh / 2 + 40); x.rotate(skew); x.translate(-(sx + sw / 2), -(y + fh / 2 + 40));
    x.fillStyle = '#1b1714'; roundRect(x, sx, y, rw, fh + 80, 10); x.fill();
    x.fillStyle = '#F3E6CF';
    for (let hx = sx + 24; hx < sx + rw - 30; hx += 58) { roundRect(x, hx, y + 12, 30, 20, 5); x.fill(); roundRect(x, hx, y + fh + 48, 30, 20, 5); x.fill(); }
    st.slice(r * perRow, r * perRow + perRow).forEach((sg, j) => {
      const k = r * perRow + j, fx = sx + 40 + j * (fw + gap), fy = y + 40;
      // the "photograph": a faded, warm-toned print of the stage
      const g = x.createLinearGradient(fx, fy, fx + fw, fy + fh);
      g.addColorStop(0, col(tones[k % 3])); g.addColorStop(1, '#F7E9CF');
      x.fillStyle = g; x.fillRect(fx, fy, fw, fh);
      x.fillStyle = 'rgba(120,70,20,.18)'; x.fillRect(fx, fy, fw, fh);           // sepia wash
      for (let q = 0; q < 900; q++) { x.fillStyle = `rgba(0,0,0,${Math.random() * .08})`; x.fillRect(fx + Math.random() * fw, fy + Math.random() * fh, 2, 2); }
      x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = 2; x.strokeRect(fx + 8, fy + 8, fw - 16, fh - 16);
      // contents
      x.fillStyle = col('ink');
      x.font = `${Math.min(140, fh * .3)}px "Titan One"`; x.fillText(String(k + 1).padStart(2, '0'), fx + 26, fy + Math.min(140, fh * .3) + 14);
      { let fs = Math.round(Math.min(48, fw * .13)); x.font = `800 ${fs}px Outfit`; while (fs > 14 && x.measureText(sg.name.toUpperCase()).width > fw - 56) { fs--; x.font = `800 ${fs}px Outfit`; } x.fillText(sg.name.toUpperCase(), fx + 28, fy + fh * .55); }
      x.font = `600 ${Math.round(Math.min(30, fw * .085))}px Outfit`;
      ((l, m) => l.length > m ? [...l.slice(0, m - 1), l[m - 1].replace(/[\s,.;:]*$/, '') + '…'] : l)(wrap(x, sg.title || '', fw - 56), rows === 1 ? 6 : 3).forEach((ln, li) => x.fillText(ln, fx + 28, fy + fh * .55 + 46 + li * Math.min(36, fw * .1)));
      // orange date stamp, bottom right, like an old point-and-shoot
      x.fillStyle = '#FF7A1A'; x.shadowColor = '#FF7A1A'; x.shadowBlur = 8; x.font = '700 26px "Courier New", monospace'; x.textAlign = 'right';
      x.fillText(ds, fx + fw - 18, fy + fh - 18); x.shadowBlur = 0; x.textAlign = 'left';
      // frame number on the film edge
      x.fillStyle = '#E9A23B'; x.font = '700 22px Outfit'; x.fillText(`${k + 1}A ▸`, fx + fw / 2 - 20, y + fh + 66);
    });
    x.restore();
  }
  // the illustration, peeking in beside the strip, plus a handwritten note
  const iw = 560, ih = iw * me.height / me.width;
  x.drawImage(me, W - iw - 70, H - ih - 30, iw, ih);
  x.save(); x.translate(W - 600, 330); x.rotate(-0.06);
  x.fillStyle = '#fff'; roundRect(x, 0, 0, 470, 210, 36); x.fill(); x.lineWidth = 7; x.strokeStyle = col('ink'); x.stroke();
  x.fillStyle = col('ink'); x.font = '700 64px Caveat'; x.fillText('Thanks for', 40, 86); x.fillText('reading along! ♥', 40, 160);
  x.restore();
  x.fillStyle = col('ink'); roundRect(x, 130, H - 130, 150, 90, 45); x.fill();
  x.fillStyle = '#fff'; x.font = '64px "Titan One"'; x.textAlign = 'center'; x.fillText('AT', 205, H - 62); x.textAlign = 'left';
  x.fillStyle = col('ink'); x.font = '700 44px Outfit'; x.fillText(`${p.title} · ${p.category}`, 310, H - 70);
  return c;
}

export async function celebrate(p, onDone) {
  play('chime'); emojiRain();
  const back = h(`<div class="modal-backdrop celebrate" role="dialog" aria-modal="true" aria-labelledby="cel-h">
    <div class="celebrate__card">
      <h2 id="cel-h" class="celebrate__h">Hooray! 🎉</h2>
      <p>You followed ${esc(p.title)} through all ${p.stages.length} stage${p.stages.length > 1 ? 's' : ''}. Here’s a snapshot of the journey.</p>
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
  const im = new Image(); im.alt = `Postcard: a retro contact sheet of the ${p.title} design process, ${p.stages.map(s => s.name).join(', ')}, with an illustration of Ashita`; im.src = c.toDataURL('image/jpeg', .88);
  back.querySelector('.celebrate__preview').replaceChildren(im);
  const dl = back.querySelector('[data-dl]'); dl.disabled = false;
  dl.addEventListener('click', () => c.toBlob(b => downloadBlob(b, `ashita-taneja-${p.slug}-trail.png`), 'image/png'));
}
