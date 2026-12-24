'use strict';
// Once-only entrances. Content stays visible when JS, IntersectionObserver
// or motion is unavailable: the hiding class is only added here.
(function () {
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  if (!motion.matches || !('IntersectionObserver' in window)) return;

  const sections = document.querySelectorAll('main section');
  sections.forEach(section => {
    const head = section.querySelector('.section-heading, .section-intro, h2');
    if (head && !head.closest('.hero') && !head.hasAttribute('data-reveal')) head.setAttribute('data-reveal', '');
    section.querySelectorAll('.egypt-copy, .experience-card, .benefits-grid > article, .price-card, .faq-list details')
      .forEach((el, i) => { el.setAttribute('data-reveal', ''); el.style.setProperty('--reveal-delay', (i % 3) * 60 + 'ms'); });
  });
  document.querySelectorAll('.orbit-connections path').forEach(p => p.setAttribute('pathLength', '1'));

  const targets = document.querySelectorAll('[data-reveal], .learning-orbit');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  // Anything already on screen shows at once; the rest waits for scroll.
  document.documentElement.classList.add('js-reveal');
  targets.forEach(t => io.observe(t));
  motion.addEventListener('change', () => {
    if (motion.matches) return;
    targets.forEach(t => t.classList.add('is-in'));
  });
})();
