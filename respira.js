// Guía de respiración: 6 ciclos de 4 s inspirando y 6 s soltando el aire (1 minuto).
(function () {
  var circulo = document.getElementById('circulo');
  var fase = document.getElementById('fase');
  var contador = document.getElementById('contador');
  var boton = document.getElementById('botonRespira');
  var CICLOS = 6, INSPIRA = 4, ESPIRA = 6;
  var temporizadores = [];
  var activo = false;

  function limpiar() {
    temporizadores.forEach(clearTimeout);
    temporizadores = [];
  }

  function parar(mensaje) {
    limpiar();
    activo = false;
    circulo.style.transitionDuration = '1s';
    circulo.style.transform = 'scale(1)';
    fase.textContent = mensaje;
    contador.textContent = '';
    boton.textContent = 'Empezar';
  }

  function empezar() {
    activo = true;
    boton.textContent = 'Parar';
    var t = 0;
    for (var i = 0; i < CICLOS; i++) {
      (function (n, inicio) {
        temporizadores.push(setTimeout(function () {
          circulo.style.transitionDuration = INSPIRA + 's';
          circulo.style.transform = 'scale(2.2)';
          fase.textContent = 'Inspira por la nariz…';
          contador.textContent = 'Respiración ' + (n + 1) + ' de ' + CICLOS;
        }, inicio * 1000));
        temporizadores.push(setTimeout(function () {
          circulo.style.transitionDuration = ESPIRA + 's';
          circulo.style.transform = 'scale(1)';
          fase.textContent = 'Suelta el aire despacio…';
        }, (inicio + INSPIRA) * 1000));
      })(i, t);
      t += INSPIRA + ESPIRA;
    }
    temporizadores.push(setTimeout(function () {
      parar('Bien hecho. ¿Notas alguna diferencia?');
    }, t * 1000));
  }

  boton.addEventListener('click', function () {
    if (activo) { parar('Pausado. Puedes volver a empezar cuando quieras.'); }
    else { empezar(); }
  });
})();
