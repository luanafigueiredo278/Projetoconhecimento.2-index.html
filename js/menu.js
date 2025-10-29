// menu.js — toggle mobile menu e submenu
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelectorAll('.menu-toggle');
  const nav = document.querySelector('.nav');
  const submenuBtns = document.querySelectorAll('.submenu-toggle');

  menuToggle.forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if(nav) nav.classList.toggle('open');
    });
  });

  submenuBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      const parent = btn.closest('.has-submenu');
      if(parent) parent.classList.toggle('open');
      const submenu = parent.querySelector('.submenu');
      if(submenu) submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
    });
  });

  // fechar nav ao clicar fora (mobile)
  document.addEventListener('click', (e) => {
    const isClickInsideNav = e.target.closest('.nav') || e.target.closest('.menu-toggle');
    if(!isClickInsideNav && nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      document.querySelectorAll('.menu-toggle').forEach(bt => bt.setAttribute('aria-expanded','false'));
    }
  });
});
