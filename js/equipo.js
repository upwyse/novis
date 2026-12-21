// Nuestro Equipo: buscador por nombre.
(function () {
  'use strict';
  var input = document.getElementById('f-equipo');
  var lista = document.getElementById('lista-equipo');
  var vacio = document.getElementById('equipo-vacio');
  if (!input || !lista) return;
  var norm = function (t) { return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var personas = Array.prototype.slice.call(lista.querySelectorAll('.persona'));
  personas.forEach(function (p) { p._n = norm(p.querySelector('strong').textContent); });
  input.addEventListener('input', function () {
    var q = norm(input.value.trim());
    var n = 0;
    personas.forEach(function (p) { var ok = !q || p._n.indexOf(q) !== -1; p.hidden = !ok; if (ok) n++; });
    vacio.hidden = n !== 0;
  });
})();
