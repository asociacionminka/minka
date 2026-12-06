// Menú móvil
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('menu');

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('is-open', !open);
});

nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }
});

// Año del footer
document.getElementById('year').textContent = new Date().getFullYear();

// Animaciones de aparición al hacer scroll
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion && 'IntersectionObserver' in window) {
  const groups = [
    // [selector de elementos, efecto]
    ['.section .eyebrow, .section h2, .section-intro, .mission-text', 'up'],
    ['.purpose > .card', 'up'],
    ['.values .value', 'right'],
    ['.about-photo', 'left'],
    ['.about-text > p, .value-chips, .about-subtitle, .checks li', 'up'],
    ['.board-title, .board-intro', 'up'],
    ['.board-grid > .member', 'zoom'],
    ['#cursos .card', 'up'],
    ['.cta', 'zoom'],
    ['.contact-list > .card', 'up'],
  ];

  const targets = [];
  groups.forEach(([selector, effect]) => {
    document.querySelectorAll(selector).forEach((el) => {
      if (el.closest('.hero') || el.classList.contains('reveal')) return;
      el.classList.add('reveal', `reveal-${effect}`);
      // Escalonado: cada hermano animado entra un poco después del anterior
      const siblings = [...el.parentElement.children].filter((s) => s.classList.contains('reveal'));
      el.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(el), 5) * 90}ms`);
      targets.push(el);
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add('is-visible');
        observer.unobserve(el);
        // Al terminar la entrada, se quita el retardo para que los hovers respondan al instante
        setTimeout(() => el.style.removeProperty('--reveal-delay'), 1200);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach((el) => observer.observe(el));
}

// Sombra en el encabezado al bajar
const header = document.querySelector('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}
