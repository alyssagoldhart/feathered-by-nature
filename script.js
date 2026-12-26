// Menu button (tablet and mobile): toggles the collapsed navigation.
const menuButton = document.querySelector('.menu-button');
const nav = document.getElementById('site-nav');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

// Close after choosing a section, on Escape, or on a click outside.
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) setMenu(false);
});

// Header shadow once scrolled, and underline the nav link for the section in view.
const header = document.querySelector('.site-header');
const navLinks = [...nav.querySelectorAll('a[href^="#"]:not(.nav-cta)')];
const tracked = navLinks
  .map((link) => ({ link, section: document.querySelector(link.getAttribute('href')) }))
  .filter(({ section }) => section);

function onScroll() {
  header.classList.toggle('is-scrolled', window.scrollY > 8);

  // The active section is the last one whose top has passed 40% down the viewport.
  const line = window.innerHeight * 0.4;
  let current = null;
  tracked.forEach((item) => {
    if (item.section.getBoundingClientRect().top <= line) current = item;
  });
  // Past the gallery (follow, landscape, footer) nothing in the nav applies.
  if (current && current.section.getBoundingClientRect().bottom < line) current = null;

  tracked.forEach(({ link }) => {
    if (current && link === current.link) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
