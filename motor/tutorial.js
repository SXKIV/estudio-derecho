/* =========================================================
   tutorial.js — guía rápida de la página (igual para todas las materias).
   Aparece sola una vez: al crear el primer perfil en este navegador (ver app.js).
   Después se puede volver a ver desde el inicio («Ver la guía rápida»).
   Cada paso ilumina un elemento de la página y explica para qué sirve.
   Se puede saltar en todo momento: botón «Saltar», tecla Esc o clic fuera.
   ========================================================= */
(function () {
  var MOVIL = 960; // bajo este ancho la barra lateral es un menú que se abre (estilos.css)

  function pasos(E) {
    var unidades = E.unidades.filter(function (u) { return u.tipo !== 'casos'; });
    var casos = E.unidades.filter(function (u) { return u.tipo === 'casos'; })[0];
    var lista = [
      { titulo: 'Te damos la bienvenida', texto: 'En medio minuto te mostramos cómo funciona la página. Puedes saltar la guía cuando quieras.' },
      unidades[0] && { sel: ['.lateral a[href="#/u/' + unidades[0].id + '"]'], lateral: true, titulo: 'Unidades',
        texto: 'Cada unidad es un resumen en diapositivas, con ejemplos interactivos. Al final de cada diapositiva, «Comprueba lo que leíste» te pregunta por esa parte.' },
      { sel: ['.lateral a[href="#/repaso"]'], lateral: true, titulo: 'Repaso del día',
        texto: 'Te vuelve a preguntar lo que fallaste y lo que toca repasar hoy, como Anki.' },
      { sel: ['.lateral a[href="#/kahoot"]', '.lateral a[href="#/oral"]'], lateral: true, titulo: 'Kahoot y simulacro oral',
        texto: 'Preguntas contra el reloj, o practica el examen explicando en voz alta.' },
      { sel: ['.lateral a[href="#/examen"]'], lateral: true, titulo: 'Preguntas de examen',
        texto: 'Los temas que los profesores dijeron que preguntarían.' },
      { sel: ['.lateral a[href="#/glosario"]', '.lateral a[href="#/progreso"]'], lateral: true, titulo: 'Glosario y progreso',
        texto: 'Los conceptos clave con su fuente, y cuánto dominas de cada unidad.' },
      casos && { sel: ['.lateral a[href="#/u/' + casos.id + '"]'], lateral: true, titulo: casos.titulo || 'Casos',
        texto: 'Cada caso con su ficha, lo que dice el apunte y preguntas propias.' },
      { sel: ['.chat-burbuja'], titulo: 'Buscador',
        texto: 'Escribe un concepto y te muestra dónde está en la página. No usa IA ni envía nada a internet.' },
      { sel: ['.top-der'], titulo: 'Modo oscuro y perfil',
        texto: 'Tu progreso se guarda solo en este navegador. Para llevarlo a otro dispositivo, usa «Exportar progreso» en tu perfil.' }
    ];
    return lista.filter(Boolean);
  }

  function iniciar(E) {
    if (document.querySelector('.guia')) return;
    var lista = pasos(E), i = 0, abriLateral = false;
    var lateral = document.getElementById('lateral');

    var capa = document.createElement('div');
    capa.className = 'guia';
    capa.innerHTML = '<div class="guia-bloqueo"></div><div class="guia-foco"></div>' +
      '<div class="guia-tarjeta" role="dialog" aria-modal="true" aria-labelledby="guia-titulo">' +
      '<div class="guia-paso"></div><h3 id="guia-titulo"></h3><p class="guia-texto" aria-live="polite"></p>' +
      '<div class="guia-botones"><button type="button" class="guia-saltar">Saltar</button><span class="guia-esp"></span>' +
      '<button type="button" class="btn ghost guia-ant">Atrás</button><button type="button" class="btn guia-sig">Siguiente</button></div></div>';
    document.body.appendChild(capa);
    var foco = capa.querySelector('.guia-foco'), tarjeta = capa.querySelector('.guia-tarjeta');
    var bAnt = capa.querySelector('.guia-ant'), bSig = capa.querySelector('.guia-sig');

    function objetivos(p) {
      return (p.sel || []).map(function (s) { return document.querySelector(s); })
        .filter(function (n) { if (!n) return false; var r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
    }
    function rectDe(nodos) {
      var r = null;
      nodos.forEach(function (n) {
        var b = n.getBoundingClientRect();
        r = r ? { top: Math.min(r.top, b.top), left: Math.min(r.left, b.left), right: Math.max(r.right, b.right), bottom: Math.max(r.bottom, b.bottom) }
              : { top: b.top, left: b.left, right: b.right, bottom: b.bottom };
      });
      return r;
    }
    function limitar(x, min, max) { return Math.max(min, Math.min(x, max)); }

    function posicionar() {
      var p = lista[i], vw = window.innerWidth, vh = window.innerHeight, m = 16;
      var nodos = objetivos(p), r = nodos.length ? rectDe(nodos) : null;
      var w = tarjeta.offsetWidth, h = tarjeta.offsetHeight, top, left;
      if (!r) {
        foco.classList.add('sin-foco');
        foco.style.cssText = 'top:' + (vh / 2) + 'px;left:' + (vw / 2) + 'px;width:0;height:0';
        top = (vh - h) / 2; left = (vw - w) / 2;
      } else {
        var pad = 6;
        foco.classList.remove('sin-foco');
        foco.style.cssText = 'top:' + (r.top - pad) + 'px;left:' + (r.left - pad) + 'px;width:' + (r.right - r.left + 2 * pad) + 'px;height:' + (r.bottom - r.top + 2 * pad) + 'px';
        if (r.right + pad + 14 + w <= vw - m) { // a la derecha (barra lateral en el computador)
          left = r.right + pad + 14; top = limitar(r.top, m, vh - h - m);
        } else {
          left = limitar((r.left + r.right) / 2 - w / 2, m, vw - w - m);
          if (r.bottom + pad + 14 + h <= vh - m) top = r.bottom + pad + 14;      // abajo
          else if (r.top - pad - 14 - h >= m) top = r.top - pad - 14 - h;        // arriba
          else top = vh - h - m;
        }
      }
      tarjeta.style.top = Math.max(m, top) + 'px';
      tarjeta.style.left = Math.max(m, left) + 'px';
    }

    function mostrar() {
      var p = lista[i], ultimo = i === lista.length - 1;
      capa.querySelector('.guia-paso').textContent = 'Guía rápida · ' + (i + 1) + ' de ' + lista.length;
      capa.querySelector('#guia-titulo').textContent = p.titulo;
      capa.querySelector('.guia-texto').textContent = p.texto;
      bAnt.hidden = i === 0;
      bSig.textContent = i === 0 ? 'Empezar' : (ultimo ? 'Listo' : 'Siguiente');
      capa.querySelector('.guia-saltar').hidden = ultimo;
      // En el celular la barra lateral está escondida: se abre mientras se explican sus botones.
      var abrir = !!p.lateral && window.innerWidth <= MOVIL && lateral;
      var espera = 0;
      if (abrir && !lateral.classList.contains('abierto')) { lateral.classList.add('abierto'); abriLateral = true; espera = 240; }
      if (!abrir && abriLateral) { lateral.classList.remove('abierto'); abriLateral = false; espera = 240; }
      var nodos = objetivos(p);
      if (nodos[0] && nodos[0].scrollIntoView) nodos[0].scrollIntoView({ block: 'nearest' });
      posicionar();
      if (espera) setTimeout(posicionar, espera);
      bSig.focus({ preventScroll: true });
    }

    function terminar() {
      window.removeEventListener('keydown', teclado, true);
      window.removeEventListener('resize', posicionar);
      window.removeEventListener('scroll', posicionar, true);
      if (abriLateral && lateral) lateral.classList.remove('abierto');
      capa.remove();
    }
    function siguiente() { if (i < lista.length - 1) { i++; mostrar(); } else terminar(); }
    function anterior() { if (i > 0) { i--; mostrar(); } }
    // Captura: las flechas no mueven las diapositivas de atrás mientras la guía está abierta.
    function teclado(e) {
      var k = e.key;
      if (k === 'Escape') terminar();
      else if (k === 'ArrowRight' || k === 'Enter') siguiente();
      else if (k === 'ArrowLeft') anterior();
      else if (k === 'Tab') { e.preventDefault(); var bs = [].slice.call(tarjeta.querySelectorAll('button:not([hidden])')); var j = bs.indexOf(document.activeElement); bs[(j + (e.shiftKey ? -1 : 1) + bs.length) % bs.length].focus(); }
      else return;
      e.preventDefault(); e.stopPropagation();
    }

    bSig.onclick = siguiente;
    bAnt.onclick = anterior;
    capa.querySelector('.guia-saltar').onclick = terminar;
    capa.querySelector('.guia-bloqueo').onclick = terminar;
    window.addEventListener('keydown', teclado, true);
    window.addEventListener('resize', posicionar);
    window.addEventListener('scroll', posicionar, true);
    if (window.Almacen) Almacen.marcarTutorial();
    mostrar();
  }

  window.Tutorial = { iniciar: iniciar };
})();
