const menu = document.querySelector('.menu');
const nav = document.querySelector('#main-navigation');

function setMenuOpen(open) {
  nav.classList.toggle('mobile-open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => {
  setMenuOpen(menu.getAttribute('aria-expanded') !== 'true');
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a, button')) setMenuOpen(false);
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menu.focus();
  }
});

document.querySelectorAll('button:not(.menu)').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.classList.contains('text-button')) return;
    document.querySelector('#how').scrollIntoView({ behavior: 'smooth' });
  });
});
