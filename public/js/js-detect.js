/* Tell CSS that JavaScript is available (used for the mobile menu).
   Loaded in <head> as a normal script, so the class is set before
   the page is drawn (no flicker). Kept in its own file, not inline,
   so the Content-Security-Policy can block all inline scripts. */
document.documentElement.classList.add('js');
