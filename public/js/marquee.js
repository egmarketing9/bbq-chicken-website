/* =====================================================
   BB.Q Chicken East Malaysia – Scrolling phrases (homepage)
   -----------------------------------------------------
   Fills <section data-marquee> with the phrases from
   data/site-data.js (marqueePhrases). The movement itself
   is pure CSS (style.css, section 29); this script only:
   1. builds the strip (repeated so there is never a gap),
   2. sets the speed so it is the same on every screen.
   Screen readers read the phrases once, from a hidden list;
   the moving strip is aria-hidden.
   ===================================================== */

// Imported as a whole (not by name), so an older copy of site-data.js without
// marqueePhrases cannot stop this script with an error: the strip is hidden instead
import * as siteData from '../data/site-data.js';

const SPEED = 50; // pixels per second (slow and readable)
const STYLES = ['marquee__item--outline', 'marquee__item--beige', 'marquee__item--solid'];

const section = document.querySelector('[data-marquee]');
if (section) setUpMarquee(section);

function setUpMarquee(marquee) {
  const phrases = (Array.isArray(siteData.marqueePhrases) ? siteData.marqueePhrases : [])
    .map((phrase) => String(phrase).trim())
    .filter(Boolean);

  if (!phrases.length) {
    marquee.hidden = true;
    return;
  }

  const textList = marquee.querySelector('[data-marquee-text]');
  const viewport = marquee.querySelector('[data-marquee-viewport]');
  const track = marquee.querySelector('[data-marquee-track]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Phrases for screen readers, once
  textList.replaceChildren(...phrases.map((phrase) => {
    const item = document.createElement('li');
    item.textContent = phrase;
    return item;
  }));

  // One set of phrases; the three styles take turns
  function createSet() {
    return phrases.map((phrase, index) => {
      const item = document.createElement('span');
      item.className = `marquee__item ${STYLES[index % STYLES.length]}`;
      item.textContent = phrase;
      return item;
    });
  }

  let builtForWidth = 0;

  function build() {
    const group = document.createElement('div');
    group.className = 'marquee__group';
    group.append(...createSet());
    track.replaceChildren(group);

    if (reduceMotion.matches) {
      // No movement: just the phrases, standing still
      marquee.classList.add('is-static');
      builtForWidth = viewport.clientWidth;
      return;
    }
    marquee.classList.remove('is-static');

    // Repeat the set until one group is wider than the screen, then copy the
    // group once: the CSS moves the strip by exactly one group, which loops seamlessly
    const setWidth = group.getBoundingClientRect().width || 1;
    const repeats = Math.max(1, Math.ceil(viewport.clientWidth / setWidth));
    for (let i = 1; i < repeats; i += 1) group.append(...createSet());
    track.append(group.cloneNode(true));

    const distance = group.getBoundingClientRect().width;
    track.style.setProperty('--marquee-duration', `${(distance / SPEED).toFixed(1)}s`);
    builtForWidth = viewport.clientWidth;
  }

  build();

  // Rebuild once the heading font has loaded (widths change), when the screen
  // width changes, or when the reduced-motion setting changes
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (viewport.clientWidth !== builtForWidth) build();
    }, 200);
  });
  reduceMotion.addEventListener('change', build);
}
