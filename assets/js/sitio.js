(function () {
  'use strict';

  // Menú móvil
  var boton = document.getElementById('la-burger');
  var menu = document.getElementById('la-mobile-menu');
  if (boton && menu) {
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('open');
      boton.classList.toggle('open', abierto);
      boton.setAttribute('aria-expanded', String(abierto));
    });
  }

  // Aviso de cookies
  var CLAVE = 'la_cookie_consent';
  var aviso = document.getElementById('la-cookie-bar');

  function leer() {
    try { return localStorage.getItem(CLAVE); } catch (e) { return null; }
  }
  function responder(valor) {
    try { localStorage.setItem(CLAVE, valor); } catch (e) { /* almacenamiento no disponible */ }
    aviso.style.display = 'none';
  }
  function mostrarCookies() {
    if (aviso && !leer()) aviso.style.display = 'flex';
  }

  if (aviso) {
    document.getElementById('la-cb-accept').addEventListener('click', function () { responder('accepted'); });
    document.getElementById('la-cb-reject').addEventListener('click', function () { responder('rejected'); });
  }

  // Avisos de juego seguro (BOE-A-2026-20745). Cada elemento es una línea del modelo oficial.
  // El emergente copia el bloque del pie; el aviso de cookies espera a que se cierre.
  var MENSAJES = [
    ['La ludopatía es', 'un riesgo', 'del juego'],
    ['La probabilidad de ser un', 'jugador que pierde dinero', 'es del 75 %'],
    ['Las pérdidas del total de', 'jugadores superan en', '4 veces sus ganancias']
  ];
  var pie = document.querySelector('.aviso-juego-pie');
  if (!pie) { mostrarCookies(); return; }

  var emergente = document.createElement('dialog');
  emergente.className = 'aviso-emergente';
  emergente.setAttribute('role', 'dialog');
  emergente.setAttribute('aria-label', 'Aviso de juego seguro');
  var cerrar = document.createElement('button');
  cerrar.type = 'button';
  cerrar.className = 'aviso-emergente-cerrar';
  cerrar.textContent = 'Cerrar ✕';
  cerrar.setAttribute('aria-label', 'Cerrar aviso');
  var recuadro = pie.cloneNode(true);
  recuadro.classList.remove('aviso-juego-pie');
  emergente.appendChild(cerrar);
  emergente.appendChild(recuadro);
  document.body.appendChild(emergente);

  function escribir(bloque, n) {
    var riesgo = bloque.querySelector('.aviso-juego-riesgo');
    riesgo.textContent = '';
    MENSAJES[n].forEach(function (linea, i) {
      var span = document.createElement('span');
      span.textContent = i < 2 ? linea + ' ' : linea;
      riesgo.appendChild(span);
    });
    bloque.setAttribute('data-mensaje', String(n + 1));
  }
  function avisar() {
    var n = Math.floor(Math.random() * MENSAJES.length);
    escribir(pie, n);
    escribir(recuadro, n);
    if (aviso) aviso.style.display = 'none';
    emergente.showModal();
    cerrar.focus();
  }

  cerrar.addEventListener('click', function () { emergente.close(); });
  emergente.addEventListener('close', mostrarCookies);
  // Al volver con «Atrás» el navegador puede recuperar la página sin cargarla de nuevo
  window.addEventListener('pageshow', function (e) {
    if (e.persisted && !emergente.open) avisar();
  });
  avisar();
})();
