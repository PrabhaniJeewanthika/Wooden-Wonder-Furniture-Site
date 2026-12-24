// Mobile menu, and closing dialogs with the close button or a click outside.
const menuButton = document.querySelector('.menu-button');
const siteNav = document.getElementById('site-nav');
menuButton.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
siteNav.addEventListener('keydown', event => {
  if (event.key === 'Escape' && siteNav.classList.contains('open')) {
    menuButton.click();
    menuButton.focus();
  }
});

document.addEventListener('click', event => {
  const dialog = event.target.closest('dialog');
  if (dialog && (event.target === dialog || event.target.closest('[data-close]'))) dialog.close();
});
