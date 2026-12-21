/* Carrusel infinito: copias de las tarjetas a cada lado, salto invisible al llegar a una copia,
   flechas, barra de progreso, arrastre con el mouse y avance automático (se pausa al interactuar). */
(function () {
  var reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-carrusel]').forEach(function (c) {
    var pista = c.querySelector('[data-pista]');
    if (!pista) return;
    var prev = c.querySelector('[data-anterior]');
    var next = c.querySelector('[data-siguiente]');
    var barra = c.querySelector('.carrusel-barra span');
    var originales = Array.prototype.slice.call(pista.children);
    var total = originales.length;
    if (total < 2) return;

    // Copias decorativas antes y después de las originales
    function copia(el) {
      var k = el.cloneNode(true);
      k.removeAttribute('data-reveal');
      k.setAttribute('aria-hidden', 'true');
      k.setAttribute('tabindex', '-1');
      k.classList.add('copia');
      return k;
    }
    originales.forEach(function (el) { pista.appendChild(copia(el)); });
    originales.slice().reverse().forEach(function (el) { pista.insertBefore(copia(el), pista.firstChild); });

    function paso() {
      var gap = parseFloat(getComputedStyle(pista).columnGap) || 0;
      return originales[0].getBoundingClientRect().width + gap;
    }
    function inicio() { return originales[0].offsetLeft - pista.firstElementChild.offsetLeft; }
    function bloque() { return paso() * total; }

    function saltar(x) {
      pista.classList.add('sin-animacion');
      pista.scrollLeft = x;
      pista.offsetWidth; // aplica el salto antes de volver a animar
      pista.classList.remove('sin-animacion');
    }
    // Si se llegó a las copias, volver a la tarjeta equivalente del grupo original
    function recolocar() {
      var a = inicio(), b = bloque();
      if (pista.scrollLeft < a - paso() / 2) saltar(pista.scrollLeft + b);
      else if (pista.scrollLeft >= a + b - paso() / 2) saltar(pista.scrollLeft - b);
    }
    function actualizar() {
      if (!barra) return;
      var i = Math.round((pista.scrollLeft - inicio()) / paso());
      i = ((i % total) + total) % total;
      barra.style.setProperty('--visible', (100 / total) + '%');
      barra.style.setProperty('--avance', (i * 100) + '%');
    }

    var espera;
    pista.addEventListener('scroll', function () {
      actualizar();
      clearTimeout(espera);
      espera = setTimeout(recolocar, 140);
    }, { passive: true });

    function mover(dir) {
      recolocar();
      pista.scrollBy({ left: dir * paso(), behavior: reducir ? 'auto' : 'smooth' });
    }
    if (prev) prev.addEventListener('click', function () { mover(-1); reiniciar(); });
    if (next) next.addEventListener('click', function () { mover(1); reiniciar(); });

    // Avance automático
    var reloj = null, pausado = false;
    function reiniciar() {
      clearInterval(reloj);
      if (reducir) return;
      reloj = setInterval(function () { if (!pausado && !document.hidden) mover(1); }, 4500);
    }
    c.addEventListener('mouseenter', function () { pausado = true; });
    c.addEventListener('mouseleave', function () { pausado = false; });
    c.addEventListener('focusin', function () { pausado = true; });
    c.addEventListener('focusout', function () { pausado = false; });
    pista.addEventListener('touchstart', function () { pausado = true; }, { passive: true });
    pista.addEventListener('touchend', function () { pausado = false; reiniciar(); }, { passive: true });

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
        var p = paso(), base = inicio();
        pista.scrollTo({ left: base + Math.round((pista.scrollLeft - base) / p) * p, behavior: 'smooth' });
      }
    });
    pista.addEventListener('click', function (e) { if (movido) { e.preventDefault(); movido = false; } }, true);

    window.addEventListener('resize', function () { saltar(inicio()); actualizar(); });
    saltar(inicio());
    actualizar();
    reiniciar();
  });
})();
