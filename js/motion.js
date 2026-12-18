// Movimiento de la página: aparición al hacer scroll, cifras que cuentan y cabecera fija.
// Todo se desactiva si el sistema pide reducir el movimiento.
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var root = document.documentElement;

  // Cabecera: fondo negro al bajar
  var header = document.querySelector('.cabecera');
  function onScroll() {
    if (header) header.classList.toggle('fija', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Cifras: cuentan desde 0 al entrar en pantalla
  function countUp(el) {
    var end = parseInt(el.getAttribute('data-count'), 10);
    var from = end >= 1000 ? end - 30 : 0;     // los años cuentan solo los últimos números
    if (reduce.matches) { el.textContent = end; return; }
    var t0 = null, dur = 1400;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (end - from) * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var revealEls = document.querySelectorAll('[data-reveal]');
  var countEls = document.querySelectorAll('[data-count]');

  if (!('IntersectionObserver' in window)) {
    countEls.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
    return;
  }

  root.classList.add('con-movimiento');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      if (el.hasAttribute('data-count')) countUp(el);
      else el.classList.add('visible');
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });

  revealEls.forEach(function (el) { io.observe(el); });
  countEls.forEach(function (el) {
    if (!reduce.matches) {
      var end = parseInt(el.getAttribute('data-count'), 10);
      el.textContent = end >= 1000 ? end - 30 : 0;
    }
    io.observe(el);
  });
})();
