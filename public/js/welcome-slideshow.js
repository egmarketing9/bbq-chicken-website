/* =====================================================
   BB.Q Chicken East Malaysia – Welcome photo slideshow (homepage)
   -----------------------------------------------------
   The first outlet photo is already in index.html (so it also
   shows without JavaScript). This script adds the other outlet
   photos from data/outlets-data.js (image field, same order as
   the Outlets page) and crossfades to the next one every 3 s.
   - The fade itself is a CSS transition (style.css, section 11).
   - Each photo loads one step before it is needed.
   - Runs only while the box is on screen, the mouse is not over
     it and the browser tab is visible.
   - "Reduce motion" switched on: only the first photo, no rotation.
   - Screen readers only see the visible photo; changes are not announced.
   ===================================================== */

import { outlets } from '../data/outlets-data.js';

const INTERVAL = 3000; // ms between photo changes

const box = document.querySelector('[data-slideshow]');
if (box) setUpSlideshow(box);

function altText(outlet) {
  return `BB.Q Chicken outlet at ${outlet.name}`;
}

function setUpSlideshow(frame) {
  const list = outlets.filter((outlet) => typeof outlet.image === 'string' && outlet.image.trim() !== '');
  const firstSlide = frame.querySelector('.slideshow__slide');
  if (!list.length || !firstSlide) return;

  // The photo already in the HTML: keep it in step with the data file
  const firstImg = firstSlide.querySelector('img');
  const firstLabel = firstSlide.querySelector('.slideshow__label');
  if (firstImg.getAttribute('src') !== list[0].image.trim()) firstImg.src = list[0].image.trim();
  firstImg.alt = altText(list[0]);
  if (firstLabel) firstLabel.textContent = list[0].name;

  const slides = [{ el: firstSlide, img: firstImg, src: list[0].image.trim(), requested: true, failed: false }];
  slides[0].ready = new Promise((resolve) => {
    if (firstImg.complete && firstImg.naturalWidth > 0) resolve(true);
    else {
      firstImg.addEventListener('load', () => resolve(true), { once: true });
      firstImg.addEventListener('error', () => { slides[0].failed = true; resolve(false); }, { once: true });
    }
  });

  // The other photos: added hidden, without a src yet (loaded later)
  list.slice(1).forEach((outlet) => {
    const el = document.createElement('div');
    el.className = 'slideshow__slide';
    el.setAttribute('aria-hidden', 'true');

    const img = document.createElement('img');
    img.alt = altText(outlet);
    img.width = 800;
    img.height = 600;
    img.decoding = 'async';

    const label = document.createElement('span');
    label.className = 'slideshow__label';
    label.setAttribute('aria-hidden', 'true');
    label.textContent = outlet.name;

    el.append(img, label);
    frame.append(el);
    slides.push({ el, img, src: outlet.image.trim(), requested: false, failed: false });
  });

  if (slides.length < 2) return;

  // Start loading a photo (once); resolves true when it can be shown
  function load(slide) {
    if (!slide.requested) {
      slide.requested = true;
      slide.ready = new Promise((resolve) => {
        slide.img.addEventListener('load', () => resolve(true), { once: true });
        slide.img.addEventListener('error', () => { slide.failed = true; resolve(false); }, { once: true });
        slide.img.src = slide.src;
      });
    }
    return slide.ready;
  }

  // Next photo that has not failed to load
  function nextIndex(from) {
    for (let step = 1; step <= slides.length; step += 1) {
      const index = (from + step) % slides.length;
      if (!slides[index].failed) return index;
    }
    return from;
  }

  let current = 0;
  let timer = null;
  let inView = false;
  let hovering = false;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function show(index) {
    if (index === current) return;
    slides[current].el.classList.remove('is-active');
    slides[current].el.setAttribute('aria-hidden', 'true');
    slides[index].el.classList.add('is-active');
    slides[index].el.removeAttribute('aria-hidden');
    current = index;
  }

  function shouldRun() {
    return inView && !hovering && !document.hidden && !reduceMotion.matches;
  }

  function stop() {
    clearTimeout(timer);
    timer = null;
  }

  function schedule() {
    stop();
    if (!shouldRun()) return;
    load(slides[nextIndex(current)]); // get the next photo ready during the wait
    timer = setTimeout(async () => {
      timer = null;
      const index = nextIndex(current);
      const ok = await load(slides[index]);
      if (!shouldRun()) return;          // paused while waiting for the photo
      if (ok) show(index);
      schedule();
    }, INTERVAL);
  }

  // Reduced motion: always back to the first photo, standing still
  function applyMotionSetting() {
    if (reduceMotion.matches) {
      stop();
      show(0);
    } else {
      schedule();
    }
  }

  frame.addEventListener('mouseenter', () => { hovering = true; stop(); });
  frame.addEventListener('mouseleave', () => { hovering = false; schedule(); });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : schedule()));
  reduceMotion.addEventListener('change', applyMotionSetting);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      if (inView) schedule(); else stop();
    }).observe(frame);
  } else {
    inView = true;
    schedule();
  }
}
