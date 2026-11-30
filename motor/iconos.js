/* =========================================================
   iconos.js — íconos SVG propios, de un solo color (toman el color del texto con currentColor,
   así que se adaptan solos al modo oscuro). Reemplazan a los emojis, que se ven distinto en cada
   sistema operativo.
   Uso: Icono('libro') devuelve el <svg> como texto. Icono.de(valor) acepta un nombre de esta
   lista o un emoji conocido (p. ej. el campo icono:'⚖️' de una unidad) y, si no lo conoce,
   devuelve el texto tal cual (escapado).
   ========================================================= */
(function () {
  'use strict';
  // Trazos sobre una grilla de 24 × 24 (línea de 2, puntas redondeadas).
  var TRAZOS = {
    inicio: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5.5h4V20"/>',
    repaso: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4.5v5h-5"/>',
    rayo: '<path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z"/>',
    microfono: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/><path d="M8.5 21h7"/>',
    libro: '<path d="M5 18.5V5.5A2.5 2.5 0 0 1 7.5 3H19v15.5H7.5A2.5 2.5 0 0 0 5 21h14"/><path d="M9 7.5h6"/>',
    libros: '<path d="M4 4h4v16H4z"/><path d="M10 4h4v16h-4z"/><path d="m16 5.2 3.8-1 3 14.5-3.8 1z"/>',
    grafico: '<path d="M3.5 20.5h17"/><path d="M6.5 17v-5"/><path d="M11.5 17V7"/><path d="M16.5 17v-8"/>',
    balanza: '<path d="M12 3.5v17"/><path d="M8 20.5h8"/><path d="M5 7h14"/><path d="M5 7 2.5 13a2.5 2.5 0 0 0 5 0z"/><path d="m19 7-2.5 6a2.5 2.5 0 0 0 5 0z"/>',
    abierto: '<path d="M2.5 5h6A3.5 3.5 0 0 1 12 8.5V20a2.5 2.5 0 0 0-2.5-2.5h-7z"/><path d="M21.5 5h-6A3.5 3.5 0 0 0 12 8.5V20a2.5 2.5 0 0 1 2.5-2.5h7z"/>',
    matraz: '<path d="M9 3h6"/><path d="M10 3v6.5L4.4 18.6A1.6 1.6 0 0 0 5.8 21h12.4a1.6 1.6 0 0 0 1.4-2.4L14 9.5V3"/><path d="M7 15.5h10"/>',
    lapiz: '<path d="M15.5 4.5 19.5 8.5 8.5 19.5H4.5v-4z"/><path d="m13.5 6.5 4 4"/>',
    alternativas: '<circle cx="5.5" cy="7" r="2"/><circle cx="5.5" cy="17" r="2"/><path d="M10.5 7h10"/><path d="M10.5 17h10"/>',
    vf: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
    enlace: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
    ubicacion: '<path d="M12 21.5s6.5-6.2 6.5-11.5a6.5 6.5 0 0 0-13 0c0 5.3 6.5 11.5 6.5 11.5z"/><circle cx="12" cy="10" r="2.3"/>',
    candado: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
    chat: '<path d="M20.5 11.5a8 8 0 0 1-11.7 7.1L3.5 20.5l1.7-4.9A8 8 0 1 1 20.5 11.5z"/>',
    fuego: '<path d="M12 21.5a6.5 6.5 0 0 0 6.5-6.5c0-4-3-5.5-3.5-9-1.6 1.3-2.4 3-2.5 4.5C11 9 9.5 7.6 9.5 5.5 7 7.5 5.5 10.6 5.5 15a6.5 6.5 0 0 0 6.5 6.5z"/>',
    reloj: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4.2l2.6 1.8"/><path d="M9.5 2.5h5"/>',
    diana: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    trofeo: '<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5a3 3 0 0 0 3 4"/><path d="M16.5 6h3a3 3 0 0 1-3 4"/><path d="M12 13.5V17"/><path d="M8.5 20.5h7l-1-3.5h-5z"/>'
  };
  // Emojis que pueden venir del contenido (campo icono de una unidad) → nombre del ícono.
  var EMOJI = { '⚖️': 'balanza', '⚖': 'balanza', '📖': 'abierto', '📘': 'libro', '📚': 'libros', '🧪': 'matraz' };

  function Icono(nombre, clase) {
    var t = TRAZOS[nombre]; if (!t) return '';
    return '<svg class="icono' + (clase ? ' ' + clase : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + t + '</svg>';
  }
  Icono.de = function (valor, clase) {
    if (!valor) return '';
    if (TRAZOS[valor]) return Icono(valor, clase);
    if (EMOJI[valor]) return Icono(EMOJI[valor], clase);
    return String(valor).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };
  window.Icono = Icono;
})();
