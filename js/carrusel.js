/* Carrusel horizontal: flechas, barra de progreso y arrastre con el mouse */
(function () {
  document.querySelectorAll('[data-carrusel]').forEach(function (c) {
    var pista = c.querySelector('[data-pista]');
    var prev = c.querySelector('[data-anterior]');
    var next = c.querySelector('[data-siguiente]');
    var barra = c.querySelector('.carrusel-barra span');
    if (!pista) return;

    function paso() {
      var item = pista.children[0];
      var gap = parseFloat(getComputedStyle(pista).columnGap) || 0;
      return item ? item.getBoundingClientRect().width + gap : pista.clientWidth;
    }
    function actualizar() {
      var max = pista.scrollWidth - pista.clientWidth;
      var p = max > 0 ? pista.scrollLeft / max : 0;
      var vis = pista.scrollWidth ? pista.clientWidth / pista.scrollWidth : 1;
      if (barra) {
        // El tamaño y la posición de la barra se pasan como variables CSS
        barra.style.setProperty('--visible', (vis * 100) + '%');
        barra.style.setProperty('--avance', (p * (1 / vis - 1) * 100) + '%');
      }
      if (prev) prev.disabled = pista.scrollLeft <= 2;
      if (next) next.disabled = pista.scrollLeft >= max - 2;
    }
    if (prev) prev.addEventListener('click', function () { pista.scrollBy({ left: -paso(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { pista.scrollBy({ left: paso(), behavior: 'smooth' }); });
    pista.addEventListener('scroll', actualizar, { passive: true });
    window.addEventListener('resize', actualizar);

    // Arrastre con el mouse (en pantallas táctiles el desplazamiento es nativo)
    var abajo = false, x0 = 0, s0 = 0, movido = false;
    pista.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      abajo = true; movido = false; x0 = e.clientX; s0 = pista.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!abajo) return;
      var dx = e.clientX - x0;
      if (!movido && Math.abs(dx) > 5) { movido = true; pista.classList.add('arrastrando'); }
      if (movido) pista.scrollLeft = s0 - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!abajo) return;
      abajo = false;
      if (movido) {
        pista.classList.remove('arrastrando');
        var p = paso();
        pista.scrollTo({ left: Math.round(pista.scrollLeft / p) * p, behavior: 'smooth' });
      }
    });
    pista.addEventListener('click', function (e) { if (movido) { e.preventDefault(); movido = false; } }, true);
    actualizar();
  });
})();
