/* =====================================================
   BB.Q Chicken East Malaysia – Outlets (ES module)
   -----------------------------------------------------
   Shows one card per outlet from data/outlets-data.js.

   HOW TO USE ON A PAGE
   Add a box with data-outlets; this script fills it:
     <div data-outlets></div>                      (all outlets)
     <div data-outlets data-state="Sabah"></div>   (one state only)
   Photo strip (outlets.html): <ul data-outlet-photos></ul> gets one
   photo per outlet (image field), each linking to that outlet's card.
   ===================================================== */

import { outlets } from '../data/outlets-data.js';


/* ---------- Helpers ---------- */

// True while a field still says "[PLACEHOLDER: ...]" (or is empty)
export function isPlaceholder(value) {
  return !value || String(value).trim().startsWith('[PLACEHOLDER');
}

// Verified Google Maps link if there is one, otherwise a Google Maps search
export function getDirectionsUrl(outlet) {
  if (outlet.mapsUrl && /^https:\/\//i.test(outlet.mapsUrl)) {
    return outlet.mapsUrl;
  }
  const query = `BB.Q Chicken ${outlet.name} ${outlet.city}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

// Only the outlets in one state, e.g. getOutletsByState('Sabah')
export function getOutletsByState(state, list = outlets) {
  return list.filter((outlet) => outlet.state === state);
}


/* ---------- Building the HTML ---------- */

// One "label + value" row, e.g. Address / [PLACEHOLDER: outlet address]
function createDetail(labelText, value, { isPhone = false } = {}) {
  const row = document.createElement('div');

  const label = document.createElement('dt');
  label.textContent = labelText;

  const content = document.createElement('dd');

  if (isPlaceholder(value)) {
    content.className = 'is-placeholder';
    content.textContent = value || `[PLACEHOLDER: ${labelText.toLowerCase()}]`;
  } else if (isPhone && !String(value).includes('[TO CONFIRM')) {
    // Real, confirmed number: make it tap-to-call (keep only digits and +).
    // A number marked "[TO CONFIRM]" falls through to plain text below.
    const link = document.createElement('a');
    link.href = `tel:${value.replace(/[^\d+]/g, '')}`;
    link.textContent = value;
    content.append(link);
  } else {
    content.textContent = value;
  }

  row.append(label, content);
  return row;
}

function createOutletCard(outlet) {
  const card = document.createElement('li');
  card.className = 'outlet-card';
  card.id = `outlet-${outlet.id}`;  // target of the photo strip links

  const state = document.createElement('span');
  state.className = 'outlet-card__state';
  state.textContent = outlet.state;

  const name = document.createElement('h3');
  name.className = 'outlet-card__name';
  name.textContent = outlet.name;

  const location = document.createElement('p');
  location.className = 'outlet-card__location';
  location.textContent = `${outlet.city}, ${outlet.state}`;

  const details = document.createElement('dl');
  details.className = 'outlet-card__details';
  details.append(
    createDetail('Address', outlet.address),
    createDetail('Opening hours', outlet.openingHours),
    createDetail('Phone', outlet.phone, { isPhone: true })
  );

  const directions = document.createElement('a');
  directions.className = 'btn btn--primary btn--small outlet-card__btn';
  directions.href = getDirectionsUrl(outlet);
  directions.target = '_blank';
  directions.rel = 'noopener';
  directions.textContent = 'Get Directions';
  directions.setAttribute('aria-label', `Get Directions to ${outlet.name} (opens in a new tab)`);

  card.append(state, name, location, details, directions);
  return card;
}


/* ---------- Rendering ---------- */

export function renderOutlets(container, list = outlets) {
  const grid = document.createElement('ul');
  grid.className = 'outlet-grid';
  list.forEach((outlet) => grid.append(createOutletCard(outlet)));
  container.replaceChildren(grid);
}


/* ---------- Run automatically on any page with data-outlets ---------- */

document.querySelectorAll('[data-outlets]').forEach((container) => {
  // Optional data-state="..." shows only that state's outlets
  const { state } = container.dataset;
  renderOutlets(container, state ? getOutletsByState(state) : outlets);
});


/* ---------- Photo strip (outlets.html) ---------- */

// One tile: the photo (or a grey tile with the name if there is no photo yet),
// linking to the outlet's card further down the page
function createPhotoTile(outlet) {
  const item = document.createElement('li');

  const link = document.createElement('a');
  link.className = 'outlet-photo';
  link.href = `#outlet-${outlet.id}`;

  const name = document.createElement('span');
  name.className = 'outlet-photo__name';
  name.textContent = outlet.name;

  if (typeof outlet.image === 'string' && outlet.image.trim() !== '') {
    const img = document.createElement('img');
    img.src = outlet.image.trim();
    img.alt = `BB.Q Chicken shopfront at ${outlet.name}`;
    img.width = 800;   // real size of the file: keeps the space reserved (no jumping)
    img.height = 600;
    img.decoding = 'async';
    // The alt text already names the outlet, so screen readers skip the label
    name.setAttribute('aria-hidden', 'true');
    link.append(img, name);
  } else {
    link.classList.add('outlet-photo--empty');
    link.append(name);
  }

  item.append(link);
  return item;
}

document.querySelectorAll('[data-outlet-photos]').forEach((strip) => {
  strip.replaceChildren(...outlets.map(createPhotoTile));
});
