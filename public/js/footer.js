/* =====================================================
   BB.Q Chicken East Malaysia – Footer (ES module)
   Loaded automatically by main.js on every page.
   1. Current year in the copyright line
   2. Social links (Facebook, Instagram, TikTok) from data/site-data.js
   3. Outlet phone list (footer + Contact page) from data/outlets-data.js
   ===================================================== */

import { socialLinks } from '../data/site-data.js';
import { outlets } from '../data/outlets-data.js';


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


/* ---------- 3. Outlet phone list ---------- */
// Fills every <dd data-outlet-phones> with one tap-to-call line per outlet,
// e.g. "Miri Times Square – 011-1076 8633". The numbers come only from
// data/outlets-data.js; the <noscript> text in the HTML is the fallback.

function isRealPhone(value) {
  return typeof value === 'string' && value.trim() !== ''
    && !value.includes('[PLACEHOLDER') && !value.includes('[TO CONFIRM');
}

// '+60 11-1076 8633' -> '011-1076 8633' (how Malaysians usually write it)
function toLocalFormat(phone) {
  return phone.trim().replace(/^\+60\s?/, '0');
}

function createPhoneList() {
  const list = document.createElement('ul');
  list.className = 'phone-list';

  outlets.filter((outlet) => isRealPhone(outlet.phone)).forEach((outlet) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = `tel:${outlet.phone.replace(/[^\d+]/g, '')}`;

    // Name and number each stay on one line; on small phones the line may
    // break only between them (after the dash)
    const name = document.createElement('span');
    name.className = 'phone-list__name';
    name.textContent = outlet.shortName || outlet.name;

    const number = document.createElement('span');
    number.className = 'phone-list__number';
    number.textContent = toLocalFormat(outlet.phone);

    link.append(name, ' – ', number);
    item.append(link);
    list.append(item);
  });

  return list;
}

document.querySelectorAll('[data-outlet-phones]').forEach((element) => {
  const list = createPhoneList();
  if (list.children.length) element.replaceChildren(list);
});
