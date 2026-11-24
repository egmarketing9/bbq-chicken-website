/* =====================================================
   BB.Q Chicken East Malaysia – Footer (ES module)
   Loaded automatically by main.js on every page.
   1. Current year in the copyright line
   2. Social links (Facebook, Instagram, TikTok) from data/site-data.js
   ===================================================== */

import { socialLinks } from '../data/site-data.js';


/* ---------- 1. Current year ---------- */

document.querySelectorAll('[data-current-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});


/* ---------- 2. Social links ---------- */

// Only real web addresses become links (placeholders stay as plain text)
function isRealUrl(value) {
  return typeof value === 'string' && /^https:\/\//i.test(value.trim());
}

document.querySelectorAll('[data-social]').forEach((item) => {
  const entry = socialLinks[item.dataset.social];
  if (!entry) return;

  const url = entry.url;

  // Show the name from site-data.js (the HTML text is only a fallback)
  const label = item.querySelector('[data-social-label]');
  if (label && entry.label) {
    label.textContent = entry.label;
  }

  if (isRealUrl(url)) {
    // Turn the plain-text item into a link that opens in a new tab
    const link = document.createElement('a');
    link.className = item.className;
    link.href = url.trim();
    link.target = '_blank';
    link.rel = 'noopener';
    link.append(...item.childNodes);

    const newTabNote = document.createElement('span');
    newTabNote.className = 'visually-hidden';
    newTabNote.textContent = ' (opens in a new tab)';
    link.append(newTabNote);

    item.replaceWith(link);
  } else {
    // Still a placeholder: keep plain text and show a small note
    const note = document.createElement('span');
    note.className = 'social-link__note';
    note.textContent = typeof url === 'string' && url.trim().startsWith('[PLACEHOLDER')
      ? url.trim()
      : '[Link must start with https://]';
    item.after(note);
  }
});
