/* Carrusel infinito de servicios: avanza solo a velocidad constante y se detiene
   mientras el cursor está sobre la sección (o al tocarlo en el celular). */
(function () {
  var VELOCIDAD = 45; // píxeles por segundo
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('[data-carrusel]').forEach(function (c) {
    var pista = c.querySelector('[data-pista]');
    if (!pista || pista.children.length < 2) return;

    // Una copia decorativa de las tarjetas para que el recorrido no tenga fin
    Array.prototype.slice.call(pista.children).forEach(function (el) {
      var k = el.cloneNode(true);
      k.removeAttribute('data-reveal');
      k.setAttribute('aria-hidden', 'true');
      k.setAttribute('tabindex', '-1');
      pista.appendChild(k);
    });
    var primeraCopia = pista.children[pista.children.length / 2];

    // Recorrido de un ciclo = distancia hasta la primera copia; la duración mantiene la velocidad
    function medir() {
      var periodo = primeraCopia.offsetLeft - pista.firstElementChild.offsetLeft;
      pista.style.setProperty('--periodo', periodo + 'px');
      pista.style.setProperty('--duracion', (periodo / VELOCIDAD) + 's');
    }
    medir();
    pista.classList.add('en-marcha');
    window.addEventListener('resize', medir);
    window.addEventListener('load', medir);

    // En pantallas táctiles: tocar pausa y volver a tocar reanuda
    pista.addEventListener('touchstart', function () { pista.classList.toggle('pausado'); }, { passive: true });
  });
})();
