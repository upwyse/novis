// Menú móvil: abrir, cerrar con botón, con Escape y al elegir un enlace.
(function () {
  'use strict';
  var panel = document.getElementById('panel-menu');
  var abrir = document.querySelector('.btn-menu');
  if (!panel || !abrir) return;
  var cerrar = panel.querySelector('.cerrar');

  function abrirMenu() {
    panel.classList.add('abierto');
    panel.removeAttribute('aria-hidden');
    abrir.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('menu-abierto');
    cerrar.focus();
  }
  function cerrarMenu() {
    panel.classList.remove('abierto');
    panel.setAttribute('aria-hidden', 'true');
    abrir.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('menu-abierto');
    abrir.focus();
  }

  abrir.addEventListener('click', abrirMenu);
  cerrar.addEventListener('click', cerrarMenu);
  panel.addEventListener('click', function (e) {
    if (e.target.closest('a')) cerrarMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.classList.contains('abierto')) cerrarMenu();
  });
})();

// Formulario de vista previa: no envía; muestra un aviso.
(function () {
  'use strict';
  var form = document.querySelector('.formulario');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var aviso = form.querySelector('.aviso-form');
    if (aviso) aviso.hidden = false;
  });
})();
