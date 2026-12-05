// Sticker illustration set: one outline weight, flat fills from the palette, hard offset shadow (CSS).
// Every drawing uses a 120 × 120 box so they sit together at any size.
const K = 'var(--c-ink)', P = 'var(--c-pink)', Y = 'var(--c-yellow)', H = 'var(--c-hot)', C = 'var(--c-cream)', W = 'var(--c-paper)', B = 'var(--c-bg)';
const svg = (body, label = '') => `<svg class="art" viewBox="0 0 120 120" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><g stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
const shine = d => `<path d="${d}" stroke="${W}" stroke-width="3.5" fill="none"/>`;
const star = (x, y, r, f = Y) => `<path d="M${x} ${y - r}Q${x + r * .18} ${y - r * .18} ${x + r} ${y}Q${x + r * .18} ${y + r * .18} ${x} ${y + r}Q${x - r * .18} ${y + r * .18} ${x - r} ${y}Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z" fill="${f}" stroke-width="3"/>`;

export const ART = {
  // Mortarboard over a rolled diploma
  cap: () => svg(`
    <g transform="rotate(-16 60 92)"><rect x="16" y="82" width="88" height="20" rx="10" fill="${W}"/><ellipse cx="26" cy="92" rx="6" ry="10" fill="${C}"/><rect x="60" y="80" width="11" height="24" rx="2" fill="${H}"/></g>
    <path d="M34 50v17c0 6 12 11 26 11s26-5 26-11V50" fill="${B}"/>
    <path d="M60 22 108 42 60 62 12 42Z" fill="${P}"/>${shine('M32 40 52 32')}
    <path d="M60 42 95 51v19" fill="none"/><path d="M90 70h10l3 15H87z" fill="${Y}"/><circle cx="60" cy="42" r="4.5" fill="${K}"/>
    ${star(104, 16, 8)}`),
  // Laptop with a little dashboard on screen
  laptop: () => svg(`
    <rect x="18" y="18" width="84" height="60" rx="7" fill="${K}"/>
    <rect x="24" y="24" width="72" height="48" rx="3" fill="${W}" stroke-width="0"/>
    <rect x="24" y="24" width="72" height="9" fill="${P}" stroke-width="2.5"/>
    <g stroke-width="2.5"><rect x="32" y="50" width="9" height="16" fill="${Y}"/><rect x="46" y="42" width="9" height="24" fill="${P}"/><rect x="60" y="54" width="9" height="12" fill="${H}"/><rect x="74" y="38" width="9" height="28" fill="${B}"/></g>
    <path d="M8 80h104l-7 14H15z" fill="${C}"/><path d="M50 80h20" />
    ${star(108, 14, 8)}`),
  // Sketchbook with a pencil
  sketch: () => svg(`
    <g transform="rotate(-7 50 64)"><rect x="12" y="20" width="72" height="84" rx="6" fill="${W}"/>
      <circle cx="24" cy="66" r="9" fill="${P}" stroke-width="3"/><rect x="40" y="57" width="18" height="18" rx="3" fill="${Y}" stroke-width="3"/>
      <path d="M22 44c8-10 16 6 24-4s16 6 26-2" fill="none" stroke="${B}" stroke-width="3.5"/><path d="M22 88h46" stroke-width="3"/>
      ${[22, 34, 46, 58, 70].map(x => `<path d="M${x} 14v12" stroke-width="4"/>`).join('')}</g>
    <g transform="rotate(38 88 62)"><rect x="80" y="14" width="18" height="70" fill="${Y}"/><path d="M89 14v70" stroke-width="2.5"/>
      <path d="M80 84 89 104 98 84Z" fill="${C}"/><path d="M85.5 96 89 104 92.5 96Z" fill="${K}"/>
      <rect x="80" y="2" width="18" height="12" rx="3" fill="${P}"/></g>`),
  // Pen tool on a curve, with swatches
  pen: () => svg(`
    <path d="M12 84C30 30 90 30 108 84" fill="none"/>
    <path d="M12 84 30 40M108 84 90 40" stroke-width="2.5" fill="none"/>
    <circle cx="30" cy="40" r="5" fill="${P}" stroke-width="3"/><circle cx="90" cy="40" r="5" fill="${P}" stroke-width="3"/>
    <rect x="6" y="78" width="12" height="12" fill="${W}" stroke-width="3"/><rect x="102" y="78" width="12" height="12" fill="${W}" stroke-width="3"/>
    <path d="M60 36 76 68 68 90H52L44 68Z" fill="${Y}"/><path d="M60 36v28" stroke-width="3"/><circle cx="60" cy="68" r="4.5" fill="${K}"/>
    <rect x="50" y="90" width="20" height="16" rx="3" fill="${B}"/>${shine('M50 60 56 48')}
    <circle cx="96" cy="14" r="7" fill="${H}" stroke-width="3"/><circle cx="110" cy="22" r="6" fill="${P}" stroke-width="3"/><circle cx="96" cy="28" r="5" fill="${Y}" stroke-width="3"/>`),
  // Open notebook with a bookmark and a pen
  book: () => svg(`
    <path d="M6 34v66c20-4 40-4 54 4 14-8 34-8 54-4V34" fill="${P}"/>
    <path d="M60 30C46 22 26 22 12 26v64c14-4 34-4 48 4Z" fill="${W}"/>
    <path d="M60 30c14-8 34-8 48-4v64c-14-4-34-4-48 4Z" fill="${C}"/>
    <g stroke="${B}" stroke-width="3">${[40, 50, 60, 70].map(y => `<path d="M22 ${y}c8-2 18-2 28 0"/>`).join('')}${[58, 68].map(y => `<path d="M70 ${y}c8-2 18-2 28 0"/>`).join('')}</g>
    <path d="M84 24v26l6-6 6 6V24" fill="${H}"/>
    <g transform="rotate(-40 98 102)"><rect x="70" y="96" width="44" height="11" rx="5" fill="${Y}"/><path d="M114 96l9 5.5-9 5.5Z" fill="${C}"/></g>`),
  // Retro camera
  camera: () => svg(`
    <rect x="20" y="22" width="26" height="14" rx="4" fill="${K}"/><rect x="80" y="24" width="16" height="11" rx="3" fill="${H}"/>
    <rect x="8" y="32" width="104" height="70" rx="13" fill="${P}"/>
    <path d="M8 52h104" stroke-width="4"/><rect x="86" y="40" width="16" height="7" rx="2" fill="${B}" stroke-width="3"/>
    <circle cx="58" cy="68" r="25" fill="${Y}"/><circle cx="58" cy="68" r="16" fill="${K}"/><circle cx="51" cy="61" r="5" fill="${W}" stroke-width="0"/>
    ${shine('M16 44h14')}`),
  // Receipt and a stack of coins (commerce)
  coins: () => svg(`
    <path d="M18 12h54v86l-6-5-7 5-7-5-7 5-6-5-7 5-7-5-7 5Z" fill="${W}"/>
    <g stroke-width="3"><path d="M28 28h34M28 40h22M28 52h30M28 64h18"/><path d="M52 64h10M52 76h10" stroke="${B}"/></g>
    ${[0, 1, 2].map(k => { const y = 98 - k * 13; return `<path d="M64 ${y}v6c0 4 10 7 22 7s22-3 22-7v-6" fill="${Y}"/><ellipse cx="86" cy="${y}" rx="22" ry="7" fill="${Y}"/>`; }).join('')}
    <path d="M80 72h12M80 76h12M84 72c6 0 6 8 0 8l8 6" stroke-width="2.5" fill="none"/>
    ${star(104, 26, 8, P)}`),
  // Thought cloud with a heart (psychology)
  mind: () => {
    const cl = [[40, 46, 20], [62, 36, 22], [84, 46, 20], [74, 66, 18], [48, 66, 18]];
    return svg(`${cl.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${W}"/>`).join('')}${cl.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 2}" fill="${W}" stroke="none"/>`).join('')}
      <circle cx="30" cy="92" r="7" fill="${W}"/><circle cx="18" cy="106" r="4.5" fill="${W}"/>
      <path d="M62 74C44 62 42 46 52 42c5-2 10 2 10 6 0-4 5-8 10-6 10 4 8 20-10 32Z" fill="${P}"/>${shine('M50 50c0-2 1-3 3-3')}
      ${star(104, 18, 8)}${star(14, 30, 6, H)}`);
  },
  // Ledger under a magnifier (audit)
  audit: () => svg(`
    <rect x="10" y="12" width="66" height="88" rx="6" fill="${W}"/>
    <g stroke-width="3">${[30, 46, 62, 78].map(y => `<path d="M22 ${y}h24"/><path d="M56 ${y - 4}l4 4 7-8" stroke="${B}"/>`).join('')}</g>
    <path d="M90 82 108 100" stroke-width="16"/><path d="M90 82 108 100" stroke="${H}" stroke-width="8"/>
    <circle cx="74" cy="66" r="24" fill="${C}"/><circle cx="74" cy="66" r="17" fill="${Y}" opacity=".35" stroke="none"/>${shine('M62 58c2-5 6-8 11-8')}`),
  // Megaphone (campaigns)
  megaphone: () => svg(`
    <path d="M38 70 44 94h12l-6-22" fill="${K}"/>
    <path d="M30 48 84 24v72L30 72Z" fill="${Y}"/>
    <rect x="16" y="46" width="16" height="28" rx="5" fill="${P}"/>
    <ellipse cx="84" cy="60" rx="9" ry="36" fill="${H}"/>
    <g fill="none" stroke-width="4"><path d="M102 44c4 10 4 22 0 32"/><path d="M112 36c6 16 6 32 0 48"/></g>
    ${shine('M42 50 70 38')}`),
};
