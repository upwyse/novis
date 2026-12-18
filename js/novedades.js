// Novedades: buscador, filtro por categoría y por fecha, y paginación.
(function () {
  'use strict';
  var POR_PAGINA = 9;
  var lista = document.getElementById('lista-noticias');
  if (!lista) return;
  var tarjetas = Array.prototype.slice.call(lista.querySelectorAll('.noticia'));
  var buscar = document.getElementById('f-buscar');
  var categoria = document.getElementById('f-categoria');
  var fecha = document.getElementById('f-fecha');
  var limpiar = document.getElementById('f-limpiar');
  var resultados = document.getElementById('resultados');
  var vacio = document.getElementById('sin-resultados');
  var pag = document.getElementById('paginacion');
  var pagina = 1;
  var filtradas = tarjetas;

  function normalizar(t) {
    return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  tarjetas.forEach(function (t) { t._texto = normalizar(t.getAttribute('data-texto')); });

  function filtrar() {
    var q = normalizar(buscar.value.trim());
    var c = categoria.value;
    var f = fecha.value;
    filtradas = tarjetas.filter(function (t) {
      if (q && t._texto.indexOf(q) === -1) return false;
      if (c && t.getAttribute('data-cats').split('|').indexOf(c) === -1) return false;
      if (f && t.getAttribute('data-mes') !== f) return false;
      return true;
    });
    pagina = 1;
    mostrar(false);
  }

  function mostrar(desplazar) {
    var total = Math.max(1, Math.ceil(filtradas.length / POR_PAGINA));
    if (pagina > total) pagina = total;
    var desde = (pagina - 1) * POR_PAGINA;
    var visibles = filtradas.slice(desde, desde + POR_PAGINA);
    tarjetas.forEach(function (t) {
      var ver = visibles.indexOf(t) !== -1;
      t.hidden = !ver;
      if (ver) t.classList.add('visible');
    });
    // Mantener el orden original
    visibles.forEach(function (t) { lista.appendChild(t); });

    var n = filtradas.length;
    resultados.textContent = n === 1 ? '1 publicación' : n + ' publicaciones';
    vacio.hidden = n !== 0;
    dibujarPaginacion(total, n);
    if (desplazar) lista.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  function boton(texto, destino, etiqueta, actual, deshabilitado) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = texto;
    if (etiqueta) b.setAttribute('aria-label', etiqueta);
    if (actual) { b.setAttribute('aria-current', 'page'); b.className = 'actual'; }
    if (deshabilitado) b.disabled = true;
    else b.addEventListener('click', function () { pagina = destino; mostrar(true); });
    return b;
  }

  function dibujarPaginacion(total, n) {
    pag.innerHTML = '';
    if (n <= POR_PAGINA) { pag.hidden = true; return; }
    pag.hidden = false;
    pag.appendChild(boton('← Anterior', pagina - 1, 'Página anterior', false, pagina === 1));
    var nums = document.createElement('div');
    nums.className = 'numeros';
    for (var i = 1; i <= total; i++) {
      nums.appendChild(boton(String(i), i, 'Página ' + i, i === pagina, false));
    }
    pag.appendChild(nums);
    pag.appendChild(boton('Siguiente →', pagina + 1, 'Página siguiente', false, pagina === total));
  }

  var espera;
  buscar.addEventListener('input', function () { clearTimeout(espera); espera = setTimeout(filtrar, 180); });
  categoria.addEventListener('change', filtrar);
  fecha.addEventListener('change', filtrar);
  limpiar.addEventListener('click', function () { setTimeout(filtrar, 0); });

  filtrar();
})();
