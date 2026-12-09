/* =====================================================
   BB.Q Chicken East Malaysia – Menu (ES module)
   -----------------------------------------------------
   Builds the category filter buttons and menu cards from
   data/menu-data.js.

   HOW TO USE ON A PAGE
     <div data-menu-filters></div>                       (buttons)
     <div data-menu-items></div>                         (cards)
     <p class="visually-hidden" aria-live="polite" data-menu-status></p>
                                    (announces results to screen readers)

   LINKS TO A CATEGORY
   menu.html#rice-sets opens with that filter selected.

   HOMEPAGE BEST SELLERS
     <div data-best-sellers></div>
   is filled with the items marked bestSeller: true,
   in bestSellerOrder (no "Best Seller" label, with a "View Menu" link).
   ===================================================== */

import { categories, menuItems } from '../data/menu-data.js';

const ALL = 'all';
const ALL_LABEL = 'All';
const EMPTY_MESSAGE = 'Coming soon. Please check with your nearest outlet.';


/* ---------- Helpers (exported so other pages can reuse them) ---------- */

// All items, or only the items in one category
export function getItemsByCategory(categoryId, list = menuItems) {
  return categoryId === ALL ? list : list.filter((item) => item.category === categoryId);
}

// Only items marked bestSeller: true, sorted by bestSellerOrder (items without a number last)
export function getBestSellers(list = menuItems) {
  const order = (item) => (Number.isFinite(item.bestSellerOrder) ? item.bestSellerOrder : Infinity);
  return list
    .filter((item) => item.bestSeller === true)
    .map((item, index) => ({ item, index }))
    .sort((a, b) => order(a.item) - order(b.item) || a.index - b.index)
    .map(({ item }) => item);
}

// True only for a real number (null or text means "don't show a price")
export function hasPrice(price) {
  return typeof price === 'number' && Number.isFinite(price);
}

// 12.9 -> "RM 12.90"
export function formatPrice(price) {
  return `RM ${price.toFixed(2)}`;
}

function getCategoryLabel(categoryId) {
  if (categoryId === ALL) return ALL_LABEL;
  return categories.find((category) => category.id === categoryId)?.label ?? categoryId;
}

// Category from the address bar (e.g. #rice-sets), or "all" if unknown
function getCategoryFromHash() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  return categories.some((category) => category.id === id) ? id : ALL;
}


/* ---------- Building the HTML ---------- */

// Options: showBadge (default true) shows the "Best Seller" label;
// linkHref adds a "View Menu →" link to that address (used on the homepage);
// eager (default false) loads the photo straight away instead of lazily
// (used for the first card on the menu page, which is visible at once)
export function createMenuCard(item, { showBadge = true, linkHref = '', eager = false } = {}) {
  const card = document.createElement('li');
  card.className = 'card menu-card';

  // Image (grey placeholder shows if the photo is missing)
  const media = document.createElement('div');
  media.className = 'img-frame card__media';

  const label = document.createElement('span');
  label.className = 'img-frame__label';
  label.setAttribute('aria-hidden', 'true');
  label.textContent = 'Photo coming soon';
  media.append(label);

  if (item.image) {
    const img = document.createElement('img');
    img.alt = item.name;
    img.width = 800;
    img.height = 600;
    if (!eager) img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', () => media.classList.add('is-missing'), { once: true });
    img.src = item.image;
    media.append(img);
  } else {
    media.classList.add('is-missing');
  }

  // Small "Best Seller" label on the photo
  if (showBadge && item.bestSeller === true) {
    const badge = document.createElement('span');
    badge.className = 'menu-card__badge';
    badge.textContent = 'Best Seller';
    media.append(badge);
  }

  // Text
  const body = document.createElement('div');
  body.className = 'card__body';

  const title = document.createElement('h3');
  title.className = 'card__title';
  title.textContent = item.name;

  const description = document.createElement('p');
  description.className = 'card__text';
  description.textContent = item.description;

  body.append(title);

  // Sizes line, e.g. "5 pcs · 9 pcs" (only if the item has sizes)
  if (item.sizes) {
    const sizes = document.createElement('p');
    sizes.className = 'menu-card__sizes';
    sizes.textContent = item.sizes;
    body.append(sizes);
  }

  body.append(description);

  if (hasPrice(item.price)) {
    const price = document.createElement('p');
    price.className = 'menu-card__price';
    price.textContent = formatPrice(item.price);
    body.append(price);
  }

  if (linkHref) {
    const link = document.createElement('a');
    link.className = 'card__link';
    link.href = linkHref;
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    link.append('View Menu ', arrow);
    body.append(link);
  }

  card.append(media, body);
  return card;
}

// Homepage: fill a box with the best sellers (same look as the original homepage cards)
export function renderBestSellers(container) {
  const grid = document.createElement('ul');
  grid.className = 'card-grid';
  getBestSellers().forEach((item) => {
    grid.append(createMenuCard(item, { showBadge: false, linkHref: 'menu.html' }));
  });
  container.replaceChildren(grid);
}

// Fill the cards box for one category (or "all"); returns how many items are shown
export function renderMenuItems(container, categoryId = ALL) {
  const items = getItemsByCategory(categoryId);

  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = EMPTY_MESSAGE;
    container.replaceChildren(empty);
  } else {
    const grid = document.createElement('ul');
    grid.className = 'card-grid';
    // Only the first card's photo loads straight away; the rest load as you scroll
    items.forEach((item, index) => grid.append(createMenuCard(item, { eager: index === 0 })));
    container.replaceChildren(grid);
  }

  // Restart the fade-in (turned off for reduced motion in style.css)
  container.classList.remove('menu-items--fade');
  void container.offsetWidth;
  container.classList.add('menu-items--fade');

  return items.length;
}


/* ---------- Filters ---------- */

export function setUpMenu({ filtersEl, itemsEl, statusEl }) {
  const options = [{ id: ALL, label: ALL_LABEL }, ...categories];

  const buttons = options.map((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'menu-filter';
    button.dataset.category = option.id;
    button.textContent = option.label;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => select(option.id, { announce: true, updateAddress: true }));
    return button;
  });
  filtersEl.replaceChildren(...buttons);

  function select(categoryId, { announce = false, updateAddress = false } = {}) {
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.category === categoryId));
    });

    const count = renderMenuItems(itemsEl, categoryId);

    // Tell screen-reader users what changed
    if (announce && statusEl) {
      const label = getCategoryLabel(categoryId);
      statusEl.textContent = count === 0
        ? `${label}: ${EMPTY_MESSAGE}`
        : `Showing ${count} ${count === 1 ? 'item' : 'items'} in ${label}`;
    }

    // Update the address bar (e.g. menu.html#sides) without adding Back-button steps
    if (updateAddress) {
      const url = categoryId === ALL
        ? window.location.pathname + window.location.search
        : `#${categoryId}`;
      history.replaceState(null, '', url);
    }

    revealSelectedButton();
  }

  // On small phones, scroll the button row so the selected button is visible
  function revealSelectedButton() {
    const active = buttons.find((button) => button.getAttribute('aria-pressed') === 'true');
    if (active && filtersEl.scrollWidth > filtersEl.clientWidth) {
      filtersEl.scrollLeft = active.offsetLeft - (filtersEl.clientWidth - active.offsetWidth) / 2;
    }
  }

  // Start with the category in the address bar, or "All"
  select(getCategoryFromHash());

  // The web font can finish loading after this runs, making the buttons wider.
  // Scroll the row again once fonts are ready so the selected button stays in view.
  document.fonts?.ready.then(revealSelectedButton);

  // Follow links to another category on the same page (e.g. menu.html#sides)
  window.addEventListener('hashchange', () => select(getCategoryFromHash()));
}


/* ---------- Run automatically on the homepage (best sellers) ---------- */

document.querySelectorAll('[data-best-sellers]').forEach((container) => {
  renderBestSellers(container);
});


/* ---------- Run automatically on a page with a menu ---------- */

const filtersEl = document.querySelector('[data-menu-filters]');
const itemsEl = document.querySelector('[data-menu-items]');

if (filtersEl && itemsEl) {
  setUpMenu({
    filtersEl,
    itemsEl,
    statusEl: document.querySelector('[data-menu-status]'),
  });
}
