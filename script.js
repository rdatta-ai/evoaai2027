/* Optional, accessible mobile navigation. The website is fully readable without JS. */
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav || !window.matchMedia) return;
  const mobile = window.matchMedia('(max-width: 60em)');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  const syncLayout = () => {
    const wasInside = nav.contains(document.activeElement);
    const wasToggle = document.activeElement === toggle;
    toggle.hidden = !mobile.matches;
    setMenu(false);
    if (mobile.matches && wasInside) toggle.focus();
    if (!mobile.matches && wasToggle) nav.querySelector('a').focus();
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || !mobile.matches) return;
    const hash = link.getAttribute('href');
    if (hash && hash.startsWith('#')) {
      const target = document.getElementById(hash.slice(1));
      setMenu(false);
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    } else {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  // Close the menu when a keyboard or pointer user moves outside the header.
  document.addEventListener('focusin', (event) => {
    if (toggle.getAttribute('aria-expanded') === 'true' && !nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener('click', (event) => {
    if (toggle.getAttribute('aria-expanded') === 'true' && !nav.contains(event.target) && !toggle.contains(event.target)) {
      const inside = nav.contains(document.activeElement);
      setMenu(false);
      if (inside) toggle.focus();
    }
  });
  if (mobile.addEventListener) mobile.addEventListener('change', syncLayout);
  else if (mobile.addListener) mobile.addListener(syncLayout);
  document.documentElement.classList.add('js');
  syncLayout();
  // A wrapped, unusually tall header must not cover content when text is enlarged.
  const header = document.querySelector('.site-header');
  if (header && 'ResizeObserver' in window) {
    new ResizeObserver(() => {
      if (toggle.getAttribute('aria-expanded') !== 'true') {
        header.classList.toggle('is-tall', header.offsetHeight > 110);
      }
    }).observe(header);
  }
})();
