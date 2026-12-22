(() => {
  'use strict';
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  let theme = 'dark';
  try { theme = localStorage.getItem('portfolio-theme') || theme; } catch (_) {}
  function applyTheme(next) {
    theme = next === 'light' ? 'light' : 'dark';
    root.dataset.theme = theme;
    themeButton.querySelector('span').textContent = theme === 'dark' ? '☀' : '☾';
    themeButton.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0b1020' : '#f4f7ff';
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
  }
  applyTheme(theme);
  themeButton.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

  const start = new Date(2019, 7, 1);
  const now = new Date();
  const years = now.getFullYear() - start.getFullYear() - (now.getMonth() < start.getMonth() ? 1 : 0);
  document.getElementById('experience-years').textContent = years + '+';
  document.getElementById('years-stat').textContent = years + '+';
  document.getElementById('year').textContent = now.getFullYear();

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navlinks');
  function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
  menu.addEventListener('click', () => { const isOpen = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(isOpen)); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  const revealElements = [...document.querySelectorAll('.reveal')];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !prefersReduced) {
    root.classList.add('js');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -16px 0px' });
    revealElements.forEach(el => observer.observe(el));
  } else revealElements.forEach(el => el.classList.add('visible'));

  const filters = [...document.querySelectorAll('.filter')];
  const projects = [...document.querySelectorAll('.project')];
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(b => { const selected = b === button; b.classList.toggle('active', selected); b.setAttribute('aria-pressed', String(selected)); });
    projects.forEach(project => {
      const show = filter === 'all' || project.dataset.category === filter;
      project.hidden = !show;
      if (show) project.classList.add('visible');
    });
  }));

  const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        navLinks.forEach(link => { const active = link.hash === '#' + entry.target.id; link.classList.toggle('active', active); if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
      }
    }, { rootMargin: '-15% 0px -55% 0px' });
    sections.forEach(section => { if (section) navObserver.observe(section); });
  }

  const copy = document.getElementById('copy-email');
  const status = document.getElementById('copy-status');
  copy.addEventListener('click', async () => {
    const email = 'hijbullahmahmud14@gmail.com';
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(email);
      status.textContent = 'Email address copied.';
      copy.textContent = 'Copied!';
    } catch (_) {
      status.textContent = 'Email: ' + email;
    }
    window.setTimeout(() => { status.textContent = ''; copy.textContent = 'Copy email'; }, 3000);
  });
})();
