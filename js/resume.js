// Resume: opens the CV hosted on Google Drive (from Ashita's site).
import { CONTACT } from './content.js';
export function resumeInfo() {
  return Promise.resolve({ available: true, href: CONTACT.resume, external: true, label: 'Download Resume' });
}
export async function wireResume(a) {
  const r = await resumeInfo();
  a.href = r.href; a.target = '_blank'; a.rel = 'noopener';
  const lab = a.querySelector('[data-label]'); if (lab) lab.textContent = r.label;
  return r;
}
