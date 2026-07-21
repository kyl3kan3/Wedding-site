document.querySelectorAll('button').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.classList.contains('menu')) {
      document.querySelector('.site-header nav').classList.toggle('mobile-open');
      return;
    }
    if (button.classList.contains('text-button')) return;
    document.querySelector('#how').scrollIntoView({ behavior: 'smooth' });
  });
});
