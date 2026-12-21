/* Banda infinita de servicios: se desliza siempre de forma continua y suave.
   Al pasar el cursor por una tarjeta frena con suavidad hasta detenerse, y retoma igual al salir. */
(function () {
  var VELOCIDAD = 32;   // píxeles por segundo en marcha
  var SUAVIDAD = 3.2;   // qué tan rápido acelera o frena (mayor = más rápido)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('[data-carrusel]').forEach(function (c) {
    var pista = c.querySelector('[data-pista]');
    if (!pista || pista.children.length < 2) return;

    // Copias decorativas de las tarjetas: las suficientes para cubrir la pantalla y que la banda no tenga fin
    var originales = Array.prototype.slice.call(pista.children);
    function copiar() {
      originales.forEach(function (el) {
        var k = el.cloneNode(true);
        k.removeAttribute('data-reveal');
        k.setAttribute('aria-hidden', 'true');
        k.setAttribute('tabindex', '-1');
        pista.appendChild(k);
      });
    }
    copiar();
    var primeraCopia = pista.children[originales.length];
    var periodo = 0;
    function medir() {
      periodo = primeraCopia.offsetLeft - pista.firstElementChild.offsetLeft;
      while (periodo > 0 && pista.scrollWidth < c.clientWidth + periodo + 2) copiar();
    }
    medir();
    window.addEventListener('resize', medir);
    window.addEventListener('load', medir);

    // Frenar solo sobre una tarjeta (o con el foco del teclado dentro)
    var detener = false;
    pista.addEventListener('mouseover', function (e) { detener = !!e.target.closest('.area'); });
    pista.addEventListener('mouseleave', function () { detener = false; });
    pista.addEventListener('focusin', function () { detener = true; });
    pista.addEventListener('focusout', function () { detener = false; });
    pista.addEventListener('touchstart', function () { detener = true; }, { passive: true });
    pista.addEventListener('touchend', function () { setTimeout(function () { detener = false; }, 1200); }, { passive: true });

    // Animar solo cuando la sección está en pantalla
    var visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(c);
    }

    var x = 0, v = VELOCIDAD, antes = performance.now();
    function cuadro(ahora) {
      var dt = Math.min((ahora - antes) / 1000, 0.05);
      antes = ahora;
      if (visible && periodo > 0) {
        var meta = detener ? 0 : VELOCIDAD;
        v += (meta - v) * (1 - Math.exp(-SUAVIDAD * dt));
        x -= v * dt;
        if (x <= -periodo) x += periodo;
        pista.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      }
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);
  });
})();
