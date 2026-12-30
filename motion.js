// motion.js — design de mouvement du Templo Árvore da Vida.
// Progressif : si JavaScript est absent, si le navigateur ne supporte pas
// IntersectionObserver, ou si le visiteur demande moins d'animations
// (prefers-reduced-motion), la page reste parfaitement lisible et statique.
(function () {
  'use strict';

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) { /* ignore */ }

  var canObserve = typeof IntersectionObserver === 'function';
  if (reduceMotion || !canObserve) return;

  var root = document.documentElement;
  root.classList.add('js-motion');

  /* ---------- Éléments révélés au défilement ---------- */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  var SELECTORS = '.section-head, .card, .schedule-item, .announcement, .chip, ' +
    '.gallery-card, .identity-row, .panel, .stat-card, .poster, .donation-card';

  function reveal(container) {
    var scope = container || document;
    var nodes = Array.prototype.slice.call(scope.querySelectorAll(SELECTORS));
    nodes.forEach(function (node, index) {
      if (node.classList.contains('reveal')) return;
      node.classList.add('reveal');
      // décalage en cascade par petits groupes (max 5 crans)
      node.style.setProperty('--reveal-delay', (Math.min(index % 6, 5) * 70) + 'ms');
      observer.observe(node);
    });
  }

  /* ---------- Défilement : barre de progression, en-tête, retour en haut ---------- */
  function initScrollUi() {
    var bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    var toTop = document.createElement('button');
    toTop.type = 'button';
    toTop.className = 'to-top';
    toTop.setAttribute('aria-label', 'Voltar ao topo');
    toTop.innerHTML = '↑';
    toTop.addEventListener('click', function () {
      try {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      } catch (e) { window.scrollTo(0, 0); }
    });
    document.body.appendChild(toTop);

    var header = document.querySelector('.site-header');
    var ticking = false;

    function update() {
      ticking = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      bar.style.transform = 'scaleX(' + ratio.toFixed(3) + ')';
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
      toTop.classList.toggle('is-visible', window.scrollY > 420);
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  function init() {
    reveal(document);
    initScrollUi();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Exposé pour que site.js / admin.js puissent révéler du contenu injecté.
  window.Motion = {
    reveal: reveal,
    enabled: true
  };
})();
