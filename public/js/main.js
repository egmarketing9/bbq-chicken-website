/* =====================================================
   BB.Q Chicken East Malaysia – Main script (ES module)
   1. Mobile hamburger menu
   2. Navbar shadow on scroll
   3. Image fallback (show placeholder if a photo is missing)
   ===================================================== */

// Footer (year + Facebook links) – loaded on every page that uses main.js
import './footer.js';

const header = document.querySelector('.site-header');
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('primary-menu');

// Must match the breakpoint in style.css
const desktopQuery = window.matchMedia('(min-width: 900px)');


/* ---------- 1. Mobile hamburger menu ---------- */

function setMenuOpen(isOpen) {
  menu.classList.toggle('is-open', isOpen);
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

function isMenuOpen() {
  return toggle.getAttribute('aria-expanded') === 'true';
}

if (toggle && menu) {
  // Open / close when the hamburger is clicked
  toggle.addEventListener('click', () => {
    setMenuOpen(!isMenuOpen());
  });

  // Close when a menu link is clicked
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  // Close on Escape and return focus to the hamburger button
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen()) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  // Reset the menu if the window is widened to desktop size
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) {
      setMenuOpen(false);
    }
  });
}


/* ---------- 2. Navbar shadow on scroll ---------- */

function updateHeaderShadow() {
  header.classList.toggle('is-scrolled', window.scrollY > 8);
}

if (header) {
  updateHeaderShadow(); // set the correct state on page load
  window.addEventListener('scroll', updateHeaderShadow, { passive: true });
}


/* ---------- 3. Image fallback ---------- */

// If a photo inside an .img-frame can't load (e.g. the file doesn't exist yet),
// add .is-missing to the frame. The CSS then hides the broken image
// and shows the grey placeholder box underneath.
function markImageMissing(img) {
  img.closest('.img-frame')?.classList.add('is-missing');
}

document.querySelectorAll('.img-frame img').forEach((img) => {
  if (img.complete && img.naturalWidth === 0) {
    // Already failed before this script ran
    markImageMissing(img);
  } else {
    // Not loaded yet (e.g. lazy-loaded further down the page)
    img.addEventListener('error', () => markImageMissing(img), { once: true });
  }
});
