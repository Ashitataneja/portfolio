// A cute flat illustration of Ashita (long dark hair, bindi, black top, arms crossed), drawn as SVG.
// Used on the case-study celebration postcard. Colours come from the live theme tokens.
export function ashitaSVG({ ink = '#111', pink = '#F996D8', yellow = '#FADF05' } = {}) {
  const skin = '#E9B48C', skinShade = '#D79A72', hair = '#1E1A1A', top = '#151515';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 380" width="640" height="760">
  <g stroke="${ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <!-- hair, back -->
    <path d="M86 150c-6-78 42-118 76-118s84 30 78 116c-2 40 10 92 20 128-40 20-150 22-190 0 10-34 18-80 16-126z" fill="${hair}"/>
    <!-- body: black top with sheer, dotted sleeves -->
    <path d="M58 380c0-62 28-104 102-110 74 6 102 48 102 110z" fill="${top}"/>
    <path d="M58 380c0-40 10-70 34-88 6 30 6 60 2 88zM262 380c0-40-10-70-34-88-6 30-6 60-2 88z" fill="#3a3434"/>
    <path d="M118 286c14 14 70 14 84 0" fill="none" stroke-width="3"/>
    <!-- neck -->
    <path d="M140 232v38c8 10 32 10 40 0v-38z" fill="${skin}"/>
    <path d="M128 272c14 22 50 22 64 0" fill="none" stroke-width="3"/>
    <!-- face -->
    <path d="M160 92c40 0 60 30 60 70 0 46-26 82-60 82s-60-36-60-82c0-40 20-70 60-70z" fill="${skin}"/>
    <!-- ears -->
    <ellipse cx="100" cy="168" rx="9" ry="14" fill="${skin}"/>
    <ellipse cx="220" cy="168" rx="9" ry="14" fill="${skin}"/>
    <!-- hair, front: centre parting with long side locks -->
    <path d="M160 74c-44 0-72 34-70 92 4 36 0 80-14 120 14 4 26 0 32-6 8-40 6-86 10-118 10-30 26-54 42-62z" fill="${hair}"/>
    <path d="M160 74c44 0 72 34 70 92-4 36 0 80 14 120-14 4-26 0-32-6-8-40-6-86-10-118-10-30-26-54-42-62z" fill="${hair}"/>
  </g>
  <!-- features -->
  <g fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round">
    <path d="M132 162q10-10 20 0"/><path d="M168 162q10-10 20 0"/>
    <path d="M128 148q12-8 24-2"/><path d="M168 146q12-6 24 2"/>
    <path d="M157 172q-4 12 4 14"/>
  </g>
  <path d="M138 196q22 26 44 0z" fill="#fff" stroke="${ink}" stroke-width="4.5" stroke-linejoin="round"/>
  <circle cx="160" cy="132" r="3.6" fill="${ink}"/>
  <circle cx="167" cy="184" r="3.2" fill="none" stroke="#C9C9C9" stroke-width="2"/>
  <ellipse cx="130" cy="184" rx="11" ry="7" fill="${pink}" opacity=".75"/>
  <ellipse cx="190" cy="184" rx="11" ry="7" fill="${pink}" opacity=".75"/>
  <!-- necklace -->
  <path d="M138 266q22 16 44 0" fill="none" stroke="${yellow}" stroke-width="3"/>
  <circle cx="160" cy="276" r="4" fill="#fff" stroke="${ink}" stroke-width="2"/>
  <!-- little sparkles -->
  <path d="M262 70l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="${yellow}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M52 110l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="${pink}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
</svg>`;
}
export const svgToImage = svg => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
