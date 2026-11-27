/* =====================================================
   BB.Q Chicken East Malaysia – Announcement banner (ES module)
   -----------------------------------------------------
   Shows the first announcement from data/announcement-data.js
   that is active today (Malaysia time) as a slim bar at the top
   of the page, above the navbar. If none is active – or the
   visitor already closed it – nothing is added to the page.

   Loaded in the <head> of every page with blocking="render", so
   the bar is in place BEFORE the page is first drawn and nothing
   jumps down (no layout shift).
   ===================================================== */

import { announcements } from '../data/announcement-data.js';
// Reuse the promotions date logic: it works for any list with startDate/endDate.
import { getActivePromotions as getActiveItems } from './promotions.js';

const STORAGE_PREFIX = 'bbq-announcement-dismissed-';


/* ---------- Remembering "closed" (never breaks the page) ---------- */

function wasDismissed(id) {
  try {
    return localStorage.getItem(STORAGE_PREFIX + id) === '1';
  } catch {
    return false; // storage blocked (e.g. private mode): just show it
  }
}

function rememberDismissed(id) {
  try {
    localStorage.setItem(STORAGE_PREFIX + id, '1');
  } catch {
    // storage blocked: the bar still closes, it just may come back next page
  }
}


/* ---------- Only allow safe links ---------- */

// Accept page names like 'promotions.html' and http(s) addresses.
// Reject anything else (e.g. 'javascript:' links).
// Page names are read from the site's top folder, so the link also works
// on the 404 page when it is shown at a deep address like /old/page.
function getSafeHref(url) {
  if (typeof url !== 'string' || url.trim() === '') return null;
  try {
    const resolved = new URL(url.trim(), `${location.origin}/`);
    return resolved.protocol === 'https:' || resolved.protocol === 'http:' ? resolved.href : null;
  } catch {
    return null;
  }
}


/* ---------- Building the bar (safe DOM methods only) ---------- */

function createBanner(item) {
  const banner = document.createElement('div');
  banner.className = 'announcement';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Announcement');

  const inner = document.createElement('div');
  inner.className = 'announcement__inner container';

  const text = document.createElement('p');
  text.className = 'announcement__text';
  text.textContent = item.message;

  const href = getSafeHref(item.linkUrl);
  if (href && item.linkText) {
    const link = document.createElement('a');
    link.className = 'announcement__link';
    link.href = href;
    link.textContent = item.linkText;
    text.append(' ', link);
  }

  const close = document.createElement('button');
  close.className = 'announcement__close';
  close.type = 'button';
  close.setAttribute('aria-label', 'Close announcement');
  close.textContent = '✕';
  close.addEventListener('click', () => {
    rememberDismissed(item.id);
    banner.remove();
  });

  inner.append(text, close);
  banner.append(inner);
  return banner;
}


/* ---------- Show it ---------- */

const active = getActiveItems(announcements).find((item) => item.message);

if (active && !wasDismissed(active.id)) {
  const banner = createBanner(active);
  // After the skip link (keyboard users still reach it first), before the header
  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.after(banner);
  } else {
    document.body.prepend(banner);
  }
}
