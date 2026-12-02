/* =====================================================
   BB.Q Chicken East Malaysia – Promotions (ES module)
   -----------------------------------------------------
   Shows promotions from data/promotions-data.js that are
   active today (Malaysia time). If none are active, shows
   a friendly empty state – never fake offers.

   HOW TO USE ON A PAGE
   Add a box with data-promotions; this script fills it:
     <div data-promotions></div>                 (all active)
     <div data-promotions data-limit="3"></div>  (max 3)
     <div data-promotions data-date-style="range"></div>
       (cards say "Valid 1 Dec 2026 – 31 Dec 2026" instead of "Ends 31 Dec 2026")
   Optional: an element with data-promotions-more in the same
   <section> is shown only when there are active promotions.
   ===================================================== */

import { promotions } from '../data/promotions-data.js';
import { socialLinks } from '../data/site-data.js';

const TIME_ZONE = 'Asia/Kuala_Lumpur';
// Empty-state text; "Follow us on Facebook" links to the East Malaysia page (data/site-data.js)
const EMPTY_TEXT_BEFORE = 'No promotions at the moment. ';
const EMPTY_LINK_TEXT = 'Follow us on Facebook';
const EMPTY_TEXT_AFTER = ' for the latest updates.';


/* ---------- Date helpers ---------- */

// Today's date in Malaysia as 'YYYY-MM-DD'
export function getTodayInMalaysia() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const get = (type) => parts.find((part) => part.type === type).value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

function isValidDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

// '2026-12-31' -> '31 December 2026'
function formatDate(value) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${value}T00:00:00Z`));
}


/* ---------- Filtering ---------- */

// Keep promotions where startDate <= today <= endDate.
// Dates in YYYY-MM-DD format can be compared as text.
export function getActivePromotions(list = promotions, today = getTodayInMalaysia()) {
  return list.filter((promo) =>
    isValidDate(promo.startDate) &&
    isValidDate(promo.endDate) &&
    promo.startDate <= today &&
    today <= promo.endDate
  );
}


/* ---------- Building the HTML ---------- */

function createPromotionCard(promo, { dateStyle } = {}) {
  const card = document.createElement('li');
  card.className = 'card';

  // Image (grey placeholder shows if the photo is missing)
  const media = document.createElement('div');
  media.className = 'img-frame card__media';

  const label = document.createElement('span');
  label.className = 'img-frame__label';
  label.setAttribute('aria-hidden', 'true');
  label.textContent = '[PLACEHOLDER: promotion photo]';
  media.append(label);

  if (promo.image) {
    const img = document.createElement('img');
    img.alt = promo.title;
    img.width = 800;
    img.height = 600;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', () => media.classList.add('is-missing'), { once: true });
    img.src = promo.image;
    media.append(img);
  } else {
    media.classList.add('is-missing');
  }

  // Text
  const body = document.createElement('div');
  body.className = 'card__body';

  const title = document.createElement('h3');
  title.className = 'card__title';
  title.textContent = promo.title;

  const description = document.createElement('p');
  description.className = 'card__text';
  description.textContent = promo.description;

  const dates = document.createElement('p');
  dates.className = 'promo-card__dates';
  dates.textContent = dateStyle === 'range'
    ? `Valid ${formatDate(promo.startDate)} – ${formatDate(promo.endDate)}`
    : `Ends ${formatDate(promo.endDate)}`;

  body.append(title, description, dates);
  card.append(media, body);
  return card;
}

function createEmptyState() {
  const box = document.createElement('p');
  box.className = 'empty-state';

  const url = socialLinks.facebookEastMalaysia?.url;
  if (typeof url === 'string' && /^https:\/\//i.test(url.trim())) {
    // Real Facebook link: opens in a new tab
    const link = document.createElement('a');
    link.href = url.trim();
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = EMPTY_LINK_TEXT;
    const newTabNote = document.createElement('span');
    newTabNote.className = 'visually-hidden';
    newTabNote.textContent = ' (opens in a new tab)';
    link.append(newTabNote);
    box.append(EMPTY_TEXT_BEFORE, link, EMPTY_TEXT_AFTER);
  } else {
    // No valid link yet: plain text only
    box.textContent = EMPTY_TEXT_BEFORE + EMPTY_LINK_TEXT + EMPTY_TEXT_AFTER;
  }
  return box;
}


/* ---------- Rendering ---------- */

// Fills the container and returns how many promotions are active
export function renderPromotions(container, { limit, dateStyle } = {}) {
  const active = getActivePromotions();
  const shown = limit ? active.slice(0, limit) : active;

  container.replaceChildren();

  if (shown.length === 0) {
    container.append(createEmptyState());
    return 0;
  }

  const list = document.createElement('ul');
  list.className = 'card-grid';
  shown.forEach((promo) => list.append(createPromotionCard(promo, { dateStyle })));
  container.append(list);

  return active.length;
}


/* ---------- Run automatically on any page with data-promotions ---------- */

document.querySelectorAll('[data-promotions]').forEach((container) => {
  const limit = Number(container.dataset.limit) || undefined;
  const dateStyle = container.dataset.dateStyle; // e.g. "range" on promotions.html
  const activeCount = renderPromotions(container, { limit, dateStyle });

  // Show the "View Promotions" button only when there is something to see
  const moreButton = container.closest('section')?.querySelector('[data-promotions-more]');
  if (moreButton) {
    moreButton.hidden = activeCount === 0;
  }
});
