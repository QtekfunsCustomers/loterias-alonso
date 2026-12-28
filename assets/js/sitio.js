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
  if (!aviso) return;

  function leer() {
    try { return localStorage.getItem(CLAVE); } catch (e) { return null; }
  }
  function responder(valor) {
    try { localStorage.setItem(CLAVE, valor); } catch (e) { /* almacenamiento no disponible */ }
    aviso.style.display = 'none';
  }

  if (!leer()) aviso.style.display = 'flex';
  document.getElementById('la-cb-accept').addEventListener('click', function () { responder('accepted'); });
  document.getElementById('la-cb-reject').addEventListener('click', function () { responder('rejected'); });
})();
