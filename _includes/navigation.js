const theme = document.querySelector('.theme-toggle');
const root = document.documentElement;
theme.hidden = false;
theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
theme.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', dark);
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch {
    // The theme still works for this page when storage is disabled.
  }
});

const menu = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');
menu.hidden = false;
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
  menu.focus();
});
header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
