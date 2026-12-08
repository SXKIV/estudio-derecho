/* =========================================================
   app.js — el motor: carga la materia, dibuja la página y lleva el progreso.
   No hay que tocar este archivo para agregar una materia nueva:
   basta con crear materias/<id>/materia.js y sus unidades (ver CLAUDE.md).
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- utilidades ---------------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, raiz) { return (raiz || document).querySelector(sel); }
  function $$(sel, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(sel)); }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
  function toast(msg) {
    var t = el('<div class="toast">' + esc(msg) + '</div>');
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2600);
  }
  function modal(html, alCerrar) {
    var v = el('<div class="velo"><div class="modal" role="dialog" aria-modal="true">' + html + '</div></div>');
    document.body.appendChild(v);
    function cerrar() { v.remove(); if (alCerrar) alCerrar(); }
    v.addEventListener('click', function (e) { if (e.target === v) cerrar(); });
    return { nodo: v, cerrar: cerrar };
  }
  function cargarScript(src) {
    return new Promise(function (ok, mal) {
      var s = document.createElement('script');
      s.src = src; s.onload = ok; s.onerror = function () { mal(new Error('No se pudo cargar ' + src)); };
      document.body.appendChild(s);
    });
  }
  // Nombre visible de una unidad: «9. Mercado de valores II». Las unidades sin número
  // (p. ej. la de casos, tipo:'casos') muestran solo su ícono y título.
  // Texto plano (para <option>, el chat, etc.). nombreUnidadHtml agrega el ícono de la unidad (SVG).
  function nombreUnidad(u) { return (u.numero != null ? u.numero + '. ' : '') + u.titulo; }
  function nombreUnidadHtml(u) { return (u.icono ? Icono.de(u.icono) + ' ' : '') + esc(nombreUnidad(u)); }
  function hoy() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

  /* ---------------- registro de contenido ---------------- */
  var E = window.Estudio = {
    materia: null,
    unidades: [],
    util: { esc: esc, $: $, $$: $$, el: el, toast: toast, modal: modal },
    nombreUnidad: nombreUnidad,
    registrarMateria: function (cfg) { E.materia = cfg; },
    registrarUnidad: function (u) {
      u.secciones = u.secciones || []; u.interactivos = u.interactivos || []; u.preguntas = u.preguntas || [];
      u.preguntas.forEach(function (q, i) { if (!q.id) q.id = u.id + '-q' + (i + 1); q.unidad = u.id; });
      u.glosario = u.glosario || [];
      generarPreguntasGlosario(u);
      E.unidades.push(u);
    },
    glosario: function () {
      return E.unidades.reduce(function (a, u) { return a.concat(u.glosario.map(function (g) { g.unidad = u; return g; })); }, [])
        .sort(function (x, y) { return x.termino.localeCompare(y.termino, 'es'); });
    },
    unidad: function (id) { return E.unidades.filter(function (u) { return u.id === id; })[0]; },
    todasLasPreguntas: function () { return E.unidades.reduce(function (a, u) { return a.concat(u.preguntas); }, []); },
    datos: function () { return Almacen.datos(E.materia.id); },
    registrarRespuesta: function (qid, resultado) {
      var d = E.datos(); if (!d) return;
      d.preguntas[qid] = SRS.responder(d.preguntas[qid], resultado);
      var k = hoy(); d.actividad[k] = (d.actividad[k] || 0) + 1;
      Almacen.guardar(E.materia.id, d);
      pintarLateral();
    },
    guardarRecord: function (clave, valor) {
      var d = E.datos(); if (!d) return false;
      var nuevo = !d.records[clave] || valor > d.records[clave];
      if (nuevo) { d.records[clave] = valor; Almacen.guardar(E.materia.id, d); }
      return nuevo;
    }
  };

  /* ---------------- glosario: preguntas automáticas ---------------- */
  function slug(t) { return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  E.slug = slug;
  function generarPreguntasGlosario(u) {
    var g = u.glosario;
    g.forEach(function (t, i) {
      t.id = u.id + '-g-' + slug(t.termino);
      // 1) definición → concepto (alternativas), si hay suficientes términos para distractores
      if (g.length >= 4) {
        var otros = g.filter(function (x) { return x !== t; });
        var distractores = [];
        for (var k = 0; distractores.length < 3 && k < otros.length; k++) distractores.push(otros[(i * 7 + k * 3) % otros.length].termino);
        distractores = distractores.filter(function (d, j, arr) { return arr.indexOf(d) === j; });
        while (distractores.length < 3) { var cand = otros[(distractores.length * 5 + i) % otros.length].termino; if (distractores.indexOf(cand) < 0) distractores.push(cand); else break; }
        u.preguntas.push({ id: t.id + '-a', unidad: u.id, seccion: t.seccion, sub: t.sub, glosario: true, tipo: 'alternativas',
          enunciado: '¿Qué concepto se define así? «' + t.definicion + '»', opciones: [t.termino].concat(distractores), correcta: 0,
          explicacion: t.termino + (t.fuente ? ' (' + t.fuente + ').' : '.') });
      }
      // 2) concepto → definición (tarjeta: defínelo y autoevalúate)
      u.preguntas.push({ id: t.id + '-d', unidad: u.id, seccion: t.seccion, sub: t.sub, glosario: true, tipo: 'definicion',
        enunciado: 'Define: ' + t.termino, termino: t.termino, definicion: t.definicion, fuente: t.fuente, literal: t.literal });
    });
  }

  /* ---------------- arranque ---------------- */
  function parametro(n) { var m = new RegExp('[?&]' + n + '=([^&#]+)').exec(location.search); return m ? decodeURIComponent(m[1]) : null; }

  // Acento de la materia: "color" (modo claro) y "colorOscuro" (modo oscuro, opcional; si falta, se usa
  // "color"). Quedan como --acento-claro / --acento-oscuro, y estilos.css elige según data-theme, así el
  // botón 🌙/☀️ cambia el acento sin recargar. --sobre-acento-* es el texto encima (blanco u oscuro).
  function textoSobre(hex) {
    var m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex || '').trim()); if (!m) return null;
    var h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
    var lum = [0, 2, 4].map(function (i) {
      var c = parseInt(h.substr(i, 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    var L = 0.2126 * lum[0] + 0.7152 * lum[1] + 0.0722 * lum[2];
    // contraste con blanco (L=1) contra contraste con el fondo oscuro de la página (#0f1722, L≈0,008)
    return (1.05 / (L + 0.05)) >= ((L + 0.05) / 0.058) ? '#fff' : '#0f1722';
  }
  function aplicarAcento(claro, oscuro) {
    var raiz = document.documentElement.style;
    [['claro', claro], ['oscuro', oscuro]].forEach(function (par) {
      if (!par[1]) return;
      raiz.setProperty('--acento-' + par[0], par[1]);
      var t = textoSobre(par[1]); if (t) raiz.setProperty('--sobre-acento-' + par[0], t);
    });
  }

  function iniciar() {
    var id = parametro('m');
    var reg = (window.REGISTRO_MATERIAS || []).filter(function (m) { return m.id === id; })[0];
    if (!reg || !reg.activa) { location.href = 'index.html'; return; } // las inactivas no se abren ni por link
    var base = 'materias/' + reg.id + '/';
    cargarScript(base + 'materia.js').then(function () {
      var archivos = E.materia.unidades.filter(function (u) { return u.archivo; }).map(function (u) { return base + u.archivo; });
      return archivos.reduce(function (p, src) { return p.then(function () { return cargarScript(src); }); }, Promise.resolve());
    }).then(function () {
      // ordenar unidades según materia.js
      var orden = E.materia.unidades.map(function (u) { return u.id; });
      E.unidades.sort(function (a, b) { return orden.indexOf(a.id) - orden.indexOf(b.id); });
      aplicarAcento(E.materia.color, E.materia.colorOscuro);
      document.title = E.materia.nombre + ' · Derecho al Estudio';
      $('#nombre-materia').textContent = E.materia.nombre;
      asegurarPerfil(function () {
        pintarPerfil(); pintarLateral();
        window.addEventListener('hashchange', enrutar);
        enrutar();
        if (window.Chat) Chat.iniciar(E);
      });
    }).catch(function (e) {
      $('#vista').innerHTML = '<div class="callout red"><p><b>No se pudo cargar la materia.</b> ' + esc(e.message) + '</p></div>';
    });
  }

  /* ---------------- perfiles ---------------- */
  function asegurarPerfil(listo) {
    if (Almacen.perfilActivo() && Almacen.avisoVisto()) return listo();
    abrirPerfiles(listo, true);
  }
  function textoPrivacidad() {
    return '<div class="aviso-privacidad"><b>' + Icono('candado') + ' Privacidad:</b> esta página no recopila, no envía y no guarda en internet ningún dato personal. ' +
      'Tu perfil y tu progreso se guardan solo en este navegador y en este dispositivo. ' +
      'Usa un apodo como nombre de perfil. Para pasar tu avance a otro dispositivo, usa <b>Exportar progreso</b> e <b>Importar</b>.</div>';
  }
  function abrirPerfiles(listo, obligatorio) {
    var perfiles = Almacen.perfiles(), act = Almacen.perfilActivo();
    var html = '<div class="kicker">Perfiles</div><h2>' + (perfiles.length ? '¿Quién está estudiando?' : 'Crea tu perfil') + '</h2>' +
      textoPrivacidad() +
      '<div class="lista-perfiles">' + perfiles.map(function (p) {
        return '<button class="perfil-item' + (act && act.id === p.id ? ' activo' : '') + '" data-id="' + p.id + '"><span class="avatar" style="background:' + p.color + '">' + esc(p.nombre.charAt(0).toUpperCase()) + '</span>' + esc(p.nombre) + '</button>';
      }).join('') + '</div>' +
      '<form id="f-perfil" style="display:flex;gap:8px;margin-top:6px"><input id="nuevo-perfil" maxlength="24" placeholder="Apodo para un perfil nuevo" style="flex:1;border:1px solid var(--line);border-radius:9px;padding:10px;font-size:15px;font-family:inherit"><button class="btn">Crear</button></form>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><label class="btn ghost" style="display:inline-block">Importar progreso<input type="file" accept=".json,application/json" id="imp" hidden></label>' +
      (act ? '<button class="btn ghost" id="exp">Exportar progreso</button><button class="btn peligro" id="del">Eliminar perfil actual</button>' : '') + '</div>';
    var m = modal(html);
    function elegir(id) { Almacen.activar(id); Almacen.marcarAviso(); m.nodo.remove(); if (listo) listo(); else { pintarPerfil(); pintarLateral(); enrutar(); } }
    $$('.perfil-item', m.nodo).forEach(function (b) { b.onclick = function () { elegir(b.dataset.id); }; });
    $('#f-perfil', m.nodo).onsubmit = function (e) {
      e.preventDefault();
      // Guía rápida (tutorial.js): una vez por navegador, al crear un perfil (aunque ya hubiera otros).
      var guia = !Almacen.tutorialVisto();
      var p = Almacen.crearPerfil($('#nuevo-perfil', m.nodo).value);
      if (p) { elegir(p.id); if (guia && window.Tutorial) Tutorial.iniciar(E); }
    };
    $('#imp', m.nodo).onchange = function (e) {
      if (!e.target.files[0]) return;
      Almacen.importar(e.target.files[0], function (err, p) {
        if (err) { toast('Ese archivo no es un progreso válido'); return; }
        toast('Progreso importado: ' + p.nombre); elegir(p.id);
      });
    };
    if (act) {
      $('#exp', m.nodo).onclick = function () { Almacen.exportar(); toast('Archivo descargado'); };
      $('#del', m.nodo).onclick = function () {
        if (confirm('¿Eliminar el perfil "' + act.nombre + '" y todo su progreso en este navegador? No se puede deshacer.')) {
          Almacen.eliminarPerfil(act.id); m.nodo.remove(); abrirPerfiles(listo, true);
        }
      };
    }
    if (obligatorio && !perfiles.length) setTimeout(function () { $('#nuevo-perfil', m.nodo).focus(); }, 50);
  }
  E.abrirPerfiles = function () { abrirPerfiles(null, false); };

  function pintarPerfil() {
    var p = Almacen.perfilActivo(); if (!p) return;
    $('#chip-perfil').innerHTML = '<span class="avatar" style="background:' + p.color + '">' + esc(p.nombre.charAt(0).toUpperCase()) + '</span>' + esc(p.nombre);
  }

  /* ---------------- barra lateral ---------------- */
  function minibarra(res) {
    if (!res.total) return '';
    return '<div class="minibar"><i class="dom" style="width:' + (100 * res.dominada / res.total) + '%"></i><i class="apr" style="width:' + (100 * (res.bien + res.aprendiendo) / res.total) + '%"></i></div>';
  }
  function pintarLateral() {
    var d = E.datos(); if (!d) return;
    var ruta = location.hash, nExamen = preguntasExamen().length;
    var html = '<a class="lat-link' + (ruta === '' || ruta === '#/inicio' ? ' activo' : '') + '" href="#/inicio">' + Icono('inicio') + ' Inicio</a>' +
      '<a class="lat-link' + (ruta === '#/repaso' ? ' activo' : '') + '" href="#/repaso">' + Icono('repaso') + ' Repaso del día<span class="sub" id="lat-pend"></span></a>' +
      '<a class="lat-link' + (ruta === '#/kahoot' ? ' activo' : '') + '" href="#/kahoot">' + Icono('rayo') + ' Modo Kahoot</a>' +
      '<a class="lat-link' + (ruta === '#/oral' ? ' activo' : '') + '" href="#/oral">' + Icono('microfono') + ' Simulacro oral</a>' +
      '<a class="lat-link' + (ruta === '#/examen' ? ' activo' : '') + '" href="#/examen">' + Icono('diana') + ' Preguntas de examen' + (nExamen ? '<span class="sub">' + nExamen + (nExamen === 1 ? ' marcada' : ' marcadas') + '</span>' : '') + '</a>' +
      '<a class="lat-link' + (ruta.indexOf('#/glosario') === 0 ? ' activo' : '') + '" href="#/glosario">' + Icono('libro') + ' Glosario<span class="sub">' + E.glosario().length + ' conceptos</span></a>' +
      '<a class="lat-link' + (ruta === '#/progreso' ? ' activo' : '') + '" href="#/progreso">' + Icono('grafico') + ' Mi progreso</a>';
    // Las unidades especiales de casos (tipo:'casos') van arriba, justo después de «Mi progreso»;
    // el resto sigue el orden de materia.js. Solo cambia la barra lateral.
    var bloque = null;
    var metas = E.materia.unidades.filter(function (m) { return m.tipo === 'casos'; })
      .concat(E.materia.unidades.filter(function (m) { return m.tipo !== 'casos'; }));
    metas.forEach(function (meta) {
      if (meta.tipo === 'casos') html += '<div class="lat-sep" aria-hidden="true"></div>';
      else if (meta.bloque !== bloque) { bloque = meta.bloque; html += '<div class="lat-titulo">' + esc(bloque) + '</div>'; }
      var u = E.unidad(meta.id);
      if (!u) { html += '<span class="lat-link pronto">' + nombreUnidadHtml(meta) + '<span class="sub">Próximamente</span></span>'; return; }
      // El dominio y la barra se ven solo en la unidad abierta; en las demás, al pasar el mouse (title).
      var res = SRS.resumen(u.preguntas, d.preguntas);
      var activo = ruta === '#/u/' + u.id || ruta.indexOf('#/u/' + u.id + '/') === 0;
      var detalle = res.porcentaje + '% dominio · ' + res.total + ' preguntas';
      html += '<a class="lat-link' + (activo ? ' activo' : '') + '" href="#/u/' + u.id + '"' + (activo ? ' aria-current="page"' : ' title="' + esc(detalle) + '"') + '>' + nombreUnidadHtml(u) +
        (activo ? '<span class="sub">' + detalle + '</span>' + minibarra(res) : '') + '</a>';
    });
    $('#lateral').innerHTML = html;
    var pend = SRS.resumen(E.todasLasPreguntas(), d.preguntas).vencidas;
    $('#lat-pend').textContent = pend ? pend + ' pendientes para hoy' : 'Al día';
  }

  /* ---------------- enrutador ---------------- */
  var limpieza = [];
  function enrutar() {
    limpieza.forEach(function (fn) { try { fn(); } catch (e) { /* nada */ } }); limpieza = [];
    var partes = (location.hash || '#/inicio').slice(2).split('/');
    var vista = $('#vista');
    $('#lateral').classList.remove('abierto');
    pintarLateral();
    window.scrollTo(0, 0);
    if (partes[0] === 'u' && E.unidad(partes[1])) return vistaUnidad(vista, E.unidad(partes[1]), partes[2] || 'contenido', partes[3], partes[4]);
    if (partes[0] === 'repaso') return vistaRepaso(vista);
    if (partes[0] === 'kahoot') return vistaKahoot(vista);
    if (partes[0] === 'oral') return vistaOral(vista);
    if (partes[0] === 'examen') return vistaExamen(vista);
    if (partes[0] === 'progreso') return vistaProgreso(vista);
    if (partes[0] === 'glosario') return vistaGlosario(vista, decodeURIComponent(partes[1] || ''));
    return vistaInicio(vista);
  }
  E.alSalir = function (fn) { limpieza.push(fn); };

  /* ---------------- vistas ---------------- */
  function barraGrande(res) {
    var t = res.total || 1;
    return '<div class="barra"><i class="dom" style="width:' + (100 * res.dominada / t) + '%"></i><i class="apr" style="width:' + (100 * (res.bien + res.aprendiendo) / t) + '%"></i></div>' +
      '<div class="leyenda"><span style="--c:var(--green)">Dominadas ' + res.dominada + '</span><span style="--c:#f2b632">En proceso ' + (res.bien + res.aprendiendo) + '</span><span style="--c:var(--pista)">Sin ver ' + res.nueva + '</span></div>';
  }

  function vistaInicio(v) {
    var d = E.datos(), todas = E.todasLasPreguntas(), res = SRS.resumen(todas, d.preguntas);
    var p = Almacen.perfilActivo();
    // «Seguir donde quedé»: la sección abierta más recientemente, de cualquier unidad.
    var seguir = E.unidades.map(function (u) { return ultimaSeccion(u, d); }).filter(Boolean)
      .sort(function (a, b) { return b.t - a.t; })[0];
    var html = '<div class="kicker">' + esc(E.materia.curso || '') + '</div><h1>Hola, ' + esc(p.nombre) + '</h1>' +
      '<p class="lead">' + esc(E.materia.descripcion || '') + '</p>' +
      // Campo opcional de materia.js: agradecimiento: 'Gracias a … por …' (texto plano).
      (E.materia.agradecimiento ? '<p class="agradecimiento">' + esc(E.materia.agradecimiento) + '</p>' : '') +
      (seguir ? '<div class="seguir-fila">' + botonSeguir(seguir, true) + '</div>' : '') +
      '<div class="grid dos" style="margin:20px 0"><div class="panel"><div class="kicker">Dominio de la materia</div><div class="big">' + res.porcentaje + '%</div>' + barraGrande(res) + '</div>' +
      '<div class="panel"><div class="kicker">Para hoy</div><div class="big">' + (res.vencidas + Math.min(res.nueva, 15)) + '</div><p class="muted">' + res.vencidas + ' preguntas por repasar y ' + res.nueva + ' sin ver todavía.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="#/repaso" style="text-decoration:none">Empezar repaso</a><a class="btn sec" href="#/kahoot" style="text-decoration:none">Modo Kahoot</a><a class="btn sec" href="#/oral" style="text-decoration:none">Simulacro oral</a></div></div></div>' +
      mapaAvance(d) +
      '<h2 style="margin-top:28px">Unidades</h2><div class="grid">';
    E.materia.unidades.forEach(function (meta) {
      var u = E.unidad(meta.id);
      if (!u) {
        html += '<div class="card" style="opacity:.6"><div class="kicker">' + esc(meta.bloque) + '</div><h3 style="margin-top:0">' + nombreUnidadHtml(meta) + '</h3><span class="etiqueta">Próximamente</span></div>';
        return;
      }
      var r = SRS.resumen(u.preguntas, d.preguntas);
      var leidas = u.secciones.filter(function (s) { return d.leidas[u.id + ':' + s.id]; }).length;
      html += '<a class="card materia-card" href="#/u/' + u.id + '"><div class="kicker">' + esc(meta.bloque) + '</div><h3 style="margin-top:0">' + nombreUnidadHtml(u) + '</h3>' +
        '<p class="small">' + leidas + ' de ' + u.secciones.length + ' secciones leídas · ' + r.porcentaje + '% dominio</p>' + minibarra(r) + '</a>';
    });
    html += '</div><div class="callout yellow" style="margin-top:26px"><p><b>Cómo estudiar con esta página:</b> lee la sección, prueba el ejemplo interactivo, practica las preguntas y explica en voz alta en el modo oral. El repaso del día te vuelve a preguntar lo que fallaste, como Anki.</p>' +
      (window.Tutorial ? '<p><button type="button" class="btn sec" id="ver-guia">Ver la guía rápida</button></p>' : '') + '</div>';
    v.innerHTML = html;
    var bGuia = $('#ver-guia', v);
    if (bGuia) bGuia.onclick = function () { Tutorial.iniciar(E); };
    conectarMapaAvance(v);
  }

  /* Mapa de avance (inicio). Arriba, un gráfico radial con el dominio y lo leído de cada unidad
     numerada (anillos en 40 % = débil y 75 % = lo manejo) y lo que conviene reforzar. Abajo,
     plegado, el detalle: una fila por unidad con un cuadrito por sección, coloreado según su estado;
     al abrir la fila se ve la lista de secciones. Los filtros (se recuerdan en este navegador)
     muestran solo las unidades por empezar, en proceso, con temas débiles o que ya se manejan. */
  var ESTADOS_SECCION = {
    sin: 'Sin empezar', leida: 'Leída, sin practicar', debil: 'Débil', proceso: 'En proceso', manejo: 'Lo manejo'
  };
  var CLASE_ETIQUETA = { sin: '', leida: 'azul', debil: 'roja', proceso: 'amarilla', manejo: 'verde' };
  var CLAVE_FILTRO_MAPA = 'ed:filtro-mapa';
  function filtroMapa() { try { return localStorage.getItem(CLAVE_FILTRO_MAPA) || 'todas'; } catch (e) { return 'todas'; } }
  function guardarFiltroMapa(f) { try { localStorage.setItem(CLAVE_FILTRO_MAPA, f); } catch (e) { /* sin almacenamiento */ } }
  function estadoSeccion(rs, leida) {
    if (!rs.total) return leida ? 'leida' : 'sin';
    if (rs.porcentaje >= 75) return 'manejo';
    if (rs.nueva === rs.total) return leida ? 'leida' : 'sin';
    return rs.porcentaje < 40 ? 'debil' : 'proceso';
  }
  function avanceUnidades(d) {
    return E.materia.unidades.map(function (meta) { return E.unidad(meta.id); }).filter(Boolean).map(function (u) {
      var r = SRS.resumen(u.preguntas, d.preguntas);
      var secs = u.secciones.map(function (s) {
        var leida = !!d.leidas[u.id + ':' + s.id];
        var rs = SRS.resumen(u.preguntas.filter(function (q) { return q.seccion === s.id; }), d.preguntas);
        return { s: s, leida: leida, rs: rs, e: estadoSeccion(rs, leida) };
      });
      var leidas = secs.filter(function (x) { return x.leida; }).length;
      var debiles = secs.filter(function (x) { return x.e === 'debil'; }).length;
      return {
        u: u, r: r, secs: secs, leidas: leidas, debiles: debiles,
        pctLeido: secs.length ? Math.round(100 * leidas / secs.length) : 0,
        estado: r.nueva === r.total && !leidas ? 'sin' : r.porcentaje >= 75 ? 'manejo' : 'proceso'
      };
    });
  }
  // Gráfico radial: un eje por unidad numerada (la de casos no lleva número y queda fuera).
  function radialAvance(lista) {
    var n = lista.length; if (n < 3) return '';
    var cx = 160, cy = 150, R = 100;
    function punto(i, pct, extra) {
      var a = -Math.PI / 2 + 2 * Math.PI * i / n, r = R * pct / 100 + (extra || 0);
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    }
    function f1(z) { return z.toFixed(1); }
    function poligono(pcts) { return pcts.map(function (p, i) { return punto(i, p).map(f1).join(','); }).join(' '); }
    // La grilla y los anillos son circunferencias; la figura de datos sigue con lados rectos
    // (el valor real está solo en los ejes: curvarla inventaría valores entre unidades).
    function anillo(p, clase) { return '<circle class="' + clase + '" cx="' + cx + '" cy="' + cy + '" r="' + f1(R * p / 100) + '"/>'; }
    // Zona como corona entre dos radios (fill-rule evenodd), para el fondo de débil y de lo manejo.
    function circulo(r) { return 'M' + f1(cx - r) + ' ' + cy + 'a' + f1(r) + ' ' + f1(r) + ' 0 1 0 ' + f1(2 * r) + ' 0a' + f1(r) + ' ' + f1(r) + ' 0 1 0 ' + f1(-2 * r) + ' 0'; }
    function zona(desde, hasta, clase) { return '<path class="rad-zona ' + clase + '" fill-rule="evenodd" d="' + circulo(R * hasta / 100) + (desde ? circulo(R * desde / 100) : '') + '"/>'; }
    var svg = '<svg viewBox="0 0 320 300" class="radial" role="img" aria-labelledby="radial-desc">' +
      '<desc id="radial-desc">Dominio por unidad: ' + esc(lista.map(function (x) { return 'unidad ' + x.u.numero + ', ' + x.r.porcentaje + ' %'; }).join('; ')) + '.</desc>' +
      zona(0, 40, 'debil') + zona(75, 100, 'manejo') +
      [25, 50, 100].map(function (p) { return anillo(p, 'rad-grilla'); }).join('') +
      anillo(40, 'rad-umbral debil') + anillo(75, 'rad-umbral manejo') +
      lista.map(function (x, i) { var p = punto(i, 100); return '<line class="rad-eje" x1="' + cx + '" y1="' + cy + '" x2="' + f1(p[0]) + '" y2="' + f1(p[1]) + '"/>'; }).join('') +
      '<text class="rad-marca" x="' + (cx - 5) + '" y="' + f1(cy - R * 0.4 - 3) + '" text-anchor="end">40</text>' +
      '<text class="rad-marca" x="' + (cx - 5) + '" y="' + f1(cy - R * 0.75 - 3) + '" text-anchor="end">75</text>' +
      '<polygon class="rad-leido" points="' + poligono(lista.map(function (x) { return x.pctLeido; })) + '"/>' +
      '<polygon class="rad-dominio" points="' + poligono(lista.map(function (x) { return x.r.porcentaje; })) + '"/>' +
      lista.map(function (x, i) {
        var p = punto(i, x.r.porcentaje), t = punto(i, 100, 16);
        var ancla = Math.abs(t[0] - cx) < 8 ? 'middle' : t[0] > cx ? 'start' : 'end';
        var etiqueta = nombreUnidad(x.u) + ': ' + x.r.porcentaje + ' % de dominio, ' + x.pctLeido + ' % leído';
        return '<g class="rad-u" data-u="' + x.u.id + '" tabindex="0" role="button" aria-label="' + esc(etiqueta + '. Ver detalle') + '"><title>' + esc(etiqueta) + '</title>' +
          '<line class="rad-hit" x1="' + cx + '" y1="' + cy + '" x2="' + f1(t[0]) + '" y2="' + f1(t[1]) + '"/>' +
          '<circle class="rad-punto" cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="4.5"/>' +
          '<text class="rad-num" x="' + f1(t[0]) + '" y="' + f1(t[1] + 4) + '" text-anchor="' + ancla + '">' + esc(x.u.numero) + '</text></g>';
      }).join('') + '</svg>';
    // Qué reforzar: unidades ya empezadas bajo 40 %, de la más baja a la más alta.
    var reforzar = lista.filter(function (x) { return x.estado !== 'sin' && x.r.porcentaje < 40; })
      .sort(function (a, b) { return a.r.porcentaje - b.r.porcentaje; });
    var sinEmpezar = lista.filter(function (x) { return x.estado === 'sin'; });
    var fuertes = lista.filter(function (x) { return x.r.porcentaje >= 75; });
    function enlaces(xs) {
      return '<div class="rad-links">' + xs.map(function (x) {
        return '<button type="button" class="rad-link" data-u="' + x.u.id + '">' + esc(nombreUnidad(x.u)) + ' <b>' + x.r.porcentaje + '%</b></button>';
      }).join('') + '</div>';
    }
    var texto = '<div class="radial-texto">' +
      (reforzar.length ? '<div class="kicker">Para reforzar (bajo 40 %)</div>' + enlaces(reforzar) : '') +
      (fuertes.length ? '<div class="kicker">Lo manejas (75 % o más)</div>' + enlaces(fuertes) : '') +
      (!reforzar.length && sinEmpezar.length < lista.length ? '<p class="small">Ninguna unidad empezada está bajo 40 %.</p>' : '') +
      (sinEmpezar.length ? '<p class="small">' + (sinEmpezar.length === lista.length ? 'Todavía no empiezas ninguna unidad.' : 'Sin empezar: ' + (sinEmpezar.length === 1 ? 'unidad ' : 'unidades ') + sinEmpezar.map(function (x) { return x.u.numero; }).join(', ') + '.') + '</p>' : '') +
      '<div class="leyenda rad-leyenda"><span class="ley-dominio">Dominio</span><span class="ley-leido">Leído</span><span class="ley-umbral">Anillos: 40 % débil · 75 % lo manejo</span></div>' +
      '<p class="small muted">Cada eje es una unidad. Toca un número para ver su detalle.</p></div>';
    return '<div class="radial-fila"><figure class="radial-fig">' + svg + '</figure>' + texto + '</div>';
  }
  function mapaAvance(d) {
    var lista = avanceUnidades(d); if (!lista.length) return '';
    var cuenta = { todas: 0, sin: 0, proceso: 0, debil: 0, manejo: 0 }, filtro = filtroMapa();
    var filas = lista.map(function (x) {
      var u = x.u, etiquetas = ['todas', x.estado].concat(x.debiles ? ['debil'] : []);
      etiquetas.forEach(function (k) { cuenta[k]++; });
      // Siguiente paso sugerido: la primera sección débil; si no hay, la primera sin leer o sin practicar.
      var sig = x.secs.filter(function (y) { return y.e === 'debil'; })[0] ||
        x.secs.filter(function (y) { return y.e === 'sin' || y.e === 'leida'; })[0];
      return '<details class="mapa-u" data-u="' + u.id + '" data-f="' + etiquetas.join(' ') + '"><summary>' +
        '<span class="mapa-nombre">' + nombreUnidadHtml(u) + '</span>' +
        '<span class="mapa-datos">' + x.leidas + '/' + x.secs.length + ' leídas · <b>' + x.r.porcentaje + '%</b>' +
        (x.debiles ? ' · <span class="mapa-debil">' + x.debiles + (x.debiles === 1 ? ' débil' : ' débiles') + '</span>' : '') + '</span>' +
        '<span class="mapa-celdas" aria-hidden="true">' + x.secs.map(function (y) {
          return '<i class="c-' + y.e + '" title="' + esc(y.s.titulo + ' — ' + ESTADOS_SECCION[y.e] + (y.rs.total ? ' (' + y.rs.porcentaje + '%)' : '')) + '"></i>';
        }).join('') + '</span></summary>' +
        '<ul class="mapa-secs">' + x.secs.map(function (y) {
          return '<li><i class="c-' + y.e + '" aria-hidden="true"></i><a href="' + rutaSec(u, y.s) + '">' + esc(y.s.titulo) + '</a>' +
            '<span class="etiqueta ' + CLASE_ETIQUETA[y.e] + '">' + ESTADOS_SECCION[y.e] + (y.rs.total && y.e !== 'sin' && y.e !== 'leida' ? ' · ' + y.rs.porcentaje + '%' : '') + '</span></li>';
        }).join('') + '</ul>' +
        '<div class="mapa-acciones">' +
        (sig ? '<a class="btn" href="' + rutaSec(u, sig.s) + '">Siguiente: ' + esc(sig.s.titulo) + '</a>' : '') +
        '<a class="btn sec" href="#/u/' + u.id + '/practicar">Practicar la unidad</a></div></details>';
    });
    var filtros = [['todas', 'Todas'], ['sin', 'Por empezar'], ['proceso', 'En proceso'], ['debil', 'Con temas débiles'], ['manejo', 'Lo manejo']];
    return '<section class="mapa-avance panel" aria-labelledby="mapa-titulo">' +
      '<h2 id="mapa-titulo">Tu avance por unidad</h2>' +
      radialAvance(lista.filter(function (x) { return x.u.numero != null; })) +
      // El detalle parte cerrado en cada visita; el filtro elegido sí se recuerda.
      '<details class="mapa-detalle"><summary>Detalle por unidad <span class="small muted">· qué te falta en cada sección</span></summary>' +
      '<div class="mapa-filtros" role="group" aria-label="Filtrar unidades">' + filtros.map(function (f) {
        return '<button type="button" data-filtro="' + f[0] + '" aria-pressed="' + (filtro === f[0]) + '"' + (!cuenta[f[0]] && f[0] !== 'todas' ? ' disabled' : '') + '>' + f[1] + ' <span>' + cuenta[f[0]] + '</span></button>';
      }).join('') + '</div>' +
      '<div class="mapa-leyenda">' + Object.keys(ESTADOS_SECCION).map(function (k) { return '<span><i class="c-' + k + '"></i>' + ESTADOS_SECCION[k] + '</span>'; }).join('') + '</div>' +
      '<p class="small mapa-vacio" hidden>No hay unidades en este grupo.</p>' +
      '<div class="mapa-filas">' + filas.join('') + '</div><p class="small mapa-ayuda">Cada cuadrito es una sección. Toca una unidad para ver qué te falta.</p></details></section>';
  }
  function conectarMapaAvance(v) {
    var mapa = $('.mapa-avance', v); if (!mapa) return;
    var filtro = filtroMapa();
    function aplicar() {
      var vis = 0;
      $$('.mapa-u', mapa).forEach(function (f) {
        var si = filtro === 'todas' || f.dataset.f.split(' ').indexOf(filtro) >= 0;
        f.hidden = !si; if (si) vis++;
      });
      $$('.mapa-filtros button', mapa).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filtro === filtro)); });
      $('.mapa-vacio', mapa).hidden = vis > 0;
    }
    $$('.mapa-filtros button', mapa).forEach(function (b) {
      b.onclick = function () { filtro = filtro === b.dataset.filtro ? 'todas' : b.dataset.filtro; guardarFiltroMapa(filtro); aplicar(); };
    });
    // Un filtro guardado que hoy no tiene unidades se muestra como «Todas» (sin borrarlo).
    var bf = $('.mapa-filtros button[data-filtro="' + filtro + '"]', mapa);
    if (!bf || bf.disabled) filtro = 'todas';
    aplicar();
    // Tocar una unidad en el gráfico abre el detalle en esa unidad (aunque el filtro la oculte).
    function irAUnidad(uid) {
      var fila = $('.mapa-u[data-u="' + uid + '"]', mapa); if (!fila) return;
      $('.mapa-detalle', mapa).open = true;
      if (fila.hidden) { filtro = 'todas'; aplicar(); }
      fila.open = true;
      fila.scrollIntoView({ behavior: 'smooth', block: 'start' });
      $('summary', fila).focus({ preventScroll: true });
    }
    $$('.rad-u, .rad-link', mapa).forEach(function (g) {
      g.addEventListener('click', function () { irAUnidad(g.getAttribute('data-u')); });
      if (g.tagName !== 'BUTTON') g.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); irAUnidad(g.getAttribute('data-u')); }
      });
    });
  }

  function vistaUnidad(v, u, pestana, ancla, sub) {
    var d = E.datos();
    var r = SRS.resumen(u.preguntas, d.preguntas);
    var orales = u.preguntas.filter(function (q) { return q.tipo === 'oral'; });
    // Cabecera completa solo al entrar a la unidad (primera diapositiva o vista de lista); en el
    // resto, una línea con el nombre y el dominio, para que la materia quede arriba.
    var primera = !ancla || (u.secciones[0] && ancla === u.secciones[0].id);
    var completa = pestana === 'contenido' && (primera || modoVista() === 'lista');
    var bloque = esc(u.bloque || (u.profesor ? 'Prof. ' + u.profesor : ''));
    // Al entrar a la unidad sin elegir sección: botón para volver a la última vista (si no es la primera).
    var seguir = pestana === 'contenido' && !ancla && ultimaSeccion(u, d);
    if (seguir && seguir.s === u.secciones[0]) seguir = null;
    var html = completa
      ? '<div class="kicker">' + bloque + '</div>' +
        '<h1>' + nombreUnidadHtml(u) + '</h1><p class="lead">' + esc(u.resumen || '') + '</p>' +
        '<div style="max-width:520px;margin-top:10px">' + barraGrande(r) + '</div>' +
        (seguir ? '<div class="seguir-fila">' + botonSeguir(seguir) + '</div>' : '')
      : '<div class="cab-compacta"><h1>' + nombreUnidadHtml(u) + '</h1>' +
        '<span class="cab-dominio" title="Dominadas ' + r.dominada + ' · En proceso ' + (r.bien + r.aprendiendo) + ' · Sin ver ' + r.nueva + '">' +
        '<span class="barra"><i class="dom" style="width:' + (100 * r.dominada / (r.total || 1)) + '%"></i><i class="apr" style="width:' + (100 * (r.bien + r.aprendiendo) / (r.total || 1)) + '%"></i></span>' +
        r.porcentaje + '% dominio</span></div>';
    // Pestañas: una sola fila (se desliza en el celular, con nombres cortos).
    html += '<nav class="tabs">' +
      [['contenido', 'abierto', 'Contenido', ''], ['interactivos', 'matraz', 'Ejemplos interactivos', 'Ejemplos', u.interactivos.length], ['practicar', 'lapiz', 'Practicar', '', u.preguntas.length - orales.length], ['oral', 'microfono', 'Oral', '', orales.length]].map(function (t) {
        var nombre = t[3] ? '<span class="tab-largo">' + t[2] + '</span><span class="tab-corto">' + t[3] + '</span>' : t[2];
        return '<a class="tab' + (pestana === t[0] ? ' activo' : '') + '" href="#/u/' + u.id + '/' + t[0] + '"' + (pestana === t[0] ? ' aria-current="page"' : '') + '>' + Icono(t[1]) + ' ' + nombre + (t[4] != null ? ' (' + t[4] + ')' : '') + '</a>';
      }).join('') + '</nav><div id="cuerpo-unidad"></div>';
    v.innerHTML = html;
    var tabs = $('.tabs', v), activa = $('.tab.activo', v);
    if (tabs && activa && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = activa.offsetLeft - tabs.offsetLeft - 16;
    var c = $('#cuerpo-unidad');
    if (pestana === 'interactivos') return pintarInteractivos(c, u, ancla);
    if (pestana === 'practicar') return Quiz.selector(c, u.preguntas.filter(function (q) { return q.tipo !== 'oral'; }), { titulo: u.numero != null ? 'Practicar la unidad ' + u.numero : 'Practicar: ' + u.titulo });
    if (pestana === 'oral') return Quiz.oral(c, orales, {});
    pintarContenido(c, u, ancla, sub);
  }

  /* ---------------- contenido: diapositivas o lista ----------------
     Ruta: #/u/<unidad>/contenido/<sección>[/<subsección>]
     Subsecciones: en el html de la sección, un título con data-sub="<id>"
       (p. ej. <h3 data-sub="dinero-funciones">1.1.2. Funciones…</h3>).
     Preguntas: campo opcional sub:'<id>' para agruparlas bajo esa subsección. */
  var CLAVE_VISTA = 'estudio-vista-contenido';
  function modoVista() { try { return localStorage.getItem(CLAVE_VISTA) === 'lista' ? 'lista' : 'diapositivas'; } catch (e) { return 'diapositivas'; } }
  function guardarModoVista(m) { try { localStorage.setItem(CLAVE_VISTA, m); } catch (e) { /* sin almacenamiento */ } }
  var ultimaDiapo = { u: null, i: -1 };

  function subseccionesDe(s) {
    var t = document.createElement('template'); t.innerHTML = s.html;
    return $$('[data-sub]', t.content).map(function (h) { return { id: h.getAttribute('data-sub'), titulo: h.textContent.trim() }; });
  }
  function rutaSec(u, s, sub) { return '#/u/' + u.id + '/contenido/' + s.id + (sub ? '/' + sub : ''); }
  /* «Seguir donde quedé»: la última sección abierta de cada unidad se guarda en el progreso del
     perfil (datos.ultima, ver almacen.js). Solo cuenta si se abrió por su ruta (#/u/<u>/contenido/<s>):
     entrar a la unidad sin sección muestra la primera y no borra lo guardado. */
  function recordarSeccion(u, sid) {
    var d = E.datos(); if (!d) return;
    d.ultima[u.id] = { s: sid, t: Date.now() };
    Almacen.guardar(E.materia.id, d);
  }
  function ultimaSeccion(u, d) {
    var x = d.ultima[u.id];
    var s = x && u.secciones.filter(function (y) { return y.id === x.s; })[0];
    return s ? { u: u, s: s, t: x.t || 0 } : null;
  }
  function botonSeguir(x, conUnidad) {
    return '<a class="btn seguir" href="' + rutaSec(x.u, x.s) + '">' + Icono('abierto') + ' <span>Seguir: ' + esc(x.s.titulo) +
      (conUnidad ? ' <span class="seguir-unidad">· ' + esc(nombreUnidad(x.u)) + '</span>' : '') + '</span></a>';
  }
  // Campo opcional de la sección: grupo:'1. Dinero' (punto principal del apunte). Agrupa el índice
  // y se muestra sobre el título de la diapositiva.
  /* Índice compacto: una línea con «dónde estoy», una barra de avance (un segmento por ítem) y un
     botón que abre el índice completo. Abierto, los puntos principales (grupo) van en una fila y
     debajo las secciones del punto elegido. Sirve para el contenido y para los ejemplos.
     items: [{ id, titulo, href, grupo, leida, actual, nota }] */
  function barraIndice(o) {
    var items = o.items, actual = items.filter(function (x) { return x.actual; })[0];
    var grupos = [];
    items.forEach(function (x) {
      var g = grupos[grupos.length - 1];
      if (!g || g.nombre !== (x.grupo || '')) grupos.push(g = { nombre: x.grupo || '', items: [] });
      g.items.push(x);
    });
    var gActual = Math.max(0, grupos.findIndex(function (g) { return g.items.indexOf(actual) >= 0; }));
    var conGrupos = grupos.length > 1;
    var donde = dondeIndice(actual, o.sinActual);
    function enlace(x) {
      return '<a href="' + x.href + '" data-item="' + esc(x.id) + '" class="' + (x.leida ? 'leida' : '') + (x.actual ? ' actual' : '') + '"' + (x.actual ? ' aria-current="page"' : '') +
        (x.nota ? ' title="' + esc(x.nota) + '"' : '') + '>' + (x.leida ? '✓ ' : '') + esc(x.titulo) + '</a>';
    }
    function cuenta(g) {
      if (!o.conLeidas) return g.items.length;
      return g.items.filter(function (x) { return x.leida; }).length + '/' + g.items.length;
    }
    return '<div class="nav-indice' + (o.fijo ? ' fijo' : '') + '">' +
      '<div class="ni-fila"><div class="ni-donde">' + donde + '</div>' +
        '<div class="ni-acciones"><span class="small ni-pos"' + (actual ? '>' + (items.indexOf(actual) + 1) + ' de ' + items.length : ' hidden>') + '</span>' +
        '<button type="button" class="ni-abrir" aria-expanded="false">☰ ' + esc(o.etiqueta || 'Índice') + ' <span class="ni-flecha" aria-hidden="true">▾</span></button>' + (o.extra || '') + '</div></div>' +
      '<div class="ni-avance" aria-hidden="true">' + items.map(function (x) {
        return '<a href="' + x.href + '" tabindex="-1" data-item="' + esc(x.id) + '" title="' + esc(x.titulo) + '" class="' + (x.leida ? 'leida' : '') + (x.actual ? ' actual' : '') + '"></a>';
      }).join('') + '</div>' +
      '<div class="ni-panel" hidden>' +
        (conGrupos ? '<div class="ni-grupos" role="tablist">' + grupos.map(function (g, k) {
          return '<button type="button" role="tab" data-g="' + k + '" aria-selected="' + (k === gActual) + '"' + (k === gActual ? ' class="activo"' : '') + '>' + esc(g.nombre || 'Otros') + ' <span class="ni-cuenta">' + cuenta(g) + '</span></button>';
        }).join('') + '</div>' : '') +
        grupos.map(function (g, k) {
          return '<div class="ni-lista" data-g="' + k + '"' + (k === gActual ? '' : ' hidden') + '>' + g.items.map(enlace).join('') + '</div>';
        }).join('') +
      '</div></div>';
  }
  function dondeIndice(actual, sinActual) {
    return actual
      ? (actual.grupo ? '<span class="ni-grupo">' + esc(actual.grupo) + '</span><span class="ni-sep" aria-hidden="true">›</span>' : '') + '<b>' + esc(actual.titulo) + '</b>'
      : '<b>' + esc(sinActual || '') + '</b>';
  }
  // Índice abierto: muestra las secciones del grupo k (pestaña horizontal).
  function elegirGrupoIndice(nav, k) {
    $$('.ni-grupos button', nav).forEach(function (x) { var si = x.dataset.g === String(k); x.classList.toggle('activo', si); x.setAttribute('aria-selected', String(si)); });
    $$('.ni-lista', nav).forEach(function (l) { l.hidden = l.dataset.g !== String(k); });
  }
  function conectarBarraIndice(c) {
    var nav = $('.nav-indice', c); if (!nav) return;
    var abrir = $('.ni-abrir', nav), panel = $('.ni-panel', nav);
    function mostrar(si) { panel.hidden = !si; abrir.setAttribute('aria-expanded', String(si)); nav.classList.toggle('abierto', si); }
    abrir.onclick = function () { mostrar(panel.hidden); };
    nav.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { mostrar(false); abrir.focus(); } });
    $$('.ni-grupos button', nav).forEach(function (b) {
      b.onclick = function () { elegirGrupoIndice(nav, b.dataset.g); };
    });
    // Al elegir un ítem, el índice se cierra (la vista se vuelve a dibujar igual; esto cubre la vista de lista).
    $$('.ni-lista a', nav).forEach(function (a) { a.addEventListener('click', function () { mostrar(false); }); });
  }
  function barraContenido(u, d, actual, extra, fijo) {
    return barraIndice({
      conLeidas: true, extra: extra, fijo: fijo, sinActual: u.secciones.length + ' secciones',
      items: u.secciones.map(function (s) {
        return { id: s.id, titulo: s.titulo, href: rutaSec(u, s), grupo: s.grupo, leida: !!d.leidas[u.id + ':' + s.id], actual: actual === s.id };
      })
    });
  }
  function materialBase(u) {
    return u.lecturas ? '<details class="material-base"><summary>' + Icono('libros') + ' Material base</summary><p>' + u.lecturas + '</p></details>' : '';
  }
  // enLista: en la vista de lista (sin barra de «dónde estoy») el punto principal va sobre el título
  // y el botón «Marcar como leída» al lado del título. En diapositivas, el punto se ve en el índice
  // compacto y la marca va al final, en «✓ Leída y seguir» (ver navDiapositiva).
  function botonLeida(s, leida, extra) {
    return '<button type="button" class="marcar-leida' + (leida ? ' si' : '') + (extra ? ' ' + extra : '') + '" data-sec="' + s.id + '">' + (leida ? '✓ Leída' : 'Marcar como leída') + '</button>';
  }
  function cabeceraSeccion(u, s, d, enLista) {
    var leida = d.leidas[u.id + ':' + s.id];
    return (s.grupo && enLista ? '<div class="kicker grupo-seccion">' + esc(s.grupo) + '</div>' : '') + '<h2><span>' + esc(s.titulo) + '</span>' + (enLista ? botonLeida(s, leida) : '') + '</h2>';
  }
  /* Pie de la diapositiva. Si la sección no está leída: «Seguir sin marcar» y «✓ Leída y seguir: …»
     (marca y avanza en un clic). Si ya está leída: «✓ Leída» (para desmarcar) y «… →».
     Se dibujan ambas variantes y la clase .leida del <nav> elige cuál se ve. */
  function navDiapositiva(u, s, ant, sig, leida) {
    var der;
    if (sig) {
      der = '<span class="diapo-sig">' +
        botonLeida(s, true, 'si-leida') +
        '<a class="seguir-sin-marcar si-no-leida" href="' + rutaSec(u, sig) + '">Seguir sin marcar</a>' +
        '<a class="btn si-no-leida" data-marcar="' + s.id + '" href="' + rutaSec(u, sig) + '">✓ Leída y seguir: ' + esc(sig.titulo) + ' →</a>' +
        '<a class="btn si-leida" href="' + rutaSec(u, sig) + '">' + esc(sig.titulo) + ' →</a></span>';
    } else {
      der = '<span class="diapo-fin">' + botonLeida(s, leida) + '<a class="btn" href="#/u/' + u.id + '/practicar">Practicar esta unidad</a><a class="btn sec" href="#/u/' + u.id + '/oral">Preguntas orales</a></span>';
    }
    return '<nav class="diapo-nav' + (leida ? ' leida' : '') + '" data-sec="' + s.id + '">' +
      (ant ? '<a class="btn sec" href="' + rutaSec(u, ant) + '">← ' + esc(ant.titulo) + '</a>' : '<span></span>') + der + '</nav>';
  }
  /* ---------------- ejemplos interactivos ----------------
     Cada interactivo lleva seccion:'<id>'. Se ordenan según el orden de las secciones de la
     unidad (el del apunte), y se muestran en dos lugares:
       - dentro de la diapositiva de su sección, antes de «Comprueba lo que leíste»;
       - en la pestaña «Ejemplos interactivos», como diapositivas (#/u/<unidad>/interactivos/<id>). */
  function interactivosOrdenados(u) {
    var orden = u.secciones.map(function (s) { return s.id; });
    function pos(i) { var k = orden.indexOf(i.seccion); return k < 0 ? orden.length : k; }
    return u.interactivos.map(function (i, k) { return { i: i, k: k }; })
      .sort(function (a, b) { return pos(a.i) - pos(b.i) || a.k - b.k; })
      .map(function (x) { return x.i; });
  }
  function rutaInt(u, i) { return '#/u/' + u.id + '/interactivos/' + i.id; }
  function bloqueInteractivos(u, s) {
    var todos = interactivosOrdenados(u);
    return todos.filter(function (i) { return i.seccion === s.id; }).map(function (i) {
      return '<div class="interactivo en-seccion" data-int="' + esc(i.id) + '"><div class="kicker">' + Icono('matraz') + ' Ejemplo interactivo</div><h3>' + esc(i.titulo) + '</h3>' +
        (i.descripcion ? '<p class="muted">' + i.descripcion + '</p>' : '') + '<div class="int-cuerpo"></div>' +
        '<p class="small" style="margin:14px 0 0"><a href="' + rutaInt(u, i) + '">Ver en «Ejemplos interactivos» (' + (todos.indexOf(i) + 1) + ' de ' + todos.length + ') →</a></p></div>';
    }).join('');
  }
  function montarInteractivos(c, u) {
    $$('[data-int]', c).forEach(function (caja) {
      var i = u.interactivos.filter(function (x) { return x.id === caja.getAttribute('data-int'); })[0];
      var cuerpo = $('.int-cuerpo', caja);
      if (!i || !cuerpo) return;
      try { i.montar(cuerpo, E.util); }
      catch (e) { cuerpo.innerHTML = '<p class="small">Error al cargar el ejemplo: ' + esc(e.message) + '</p>'; }
    });
  }
  /* ---------------- casos ----------------
     Una sección puede llevar una ficha (pensada para la unidad de casos, tipo:'casos'):
       ficha: {
         datos: [['Año', '2011'], ['Órgano', 'SVS (hoy CMF)']],              // filas libres
         enLaMateria: [{ u: 'u9', seccion: '<id>', sub: '<data-sub>', nota: '…' }], // dónde se menciona
         fuentes: [{ titulo: '…', url: 'https://…' }]                        // links externos
       }
     El motor dibuja los datos sobre el html de la sección; «Dónde se ve en la materia» y las
     fuentes van al final, en desplegables cerrados (<details>), para no cortar la lectura.
     En cada sección nombrada en enLaMateria aparece un aviso «Caso relacionado» que lleva
     de vuelta al caso. */
  function buscarSeccion(uid, sid) {
    var u = E.unidad(uid), s = u && u.secciones.filter(function (x) { return x.id === sid; })[0];
    return s ? { u: u, s: s } : null;
  }
  function fichaCaso(s) {
    var f = s.ficha; if (!f) return '';
    if (!f.datos || !f.datos.length) return '';
    return '<div class="ficha-caso"><dl class="ficha-datos">' + f.datos.map(function (p) { return '<div><dt>' + esc(p[0]) + '</dt><dd>' + esc(p[1]) + '</dd></div>'; }).join('') + '</dl></div>';
  }
  function pieCaso(s) {
    var f = s.ficha; if (!f) return '';
    function desplegable(titulo, items) {
      return '<details class="ficha-desplegable"><summary>' + titulo + ' <span class="small">(' + items.length + ')</span></summary><ul>' + items.join('') + '</ul></details>';
    }
    var refs = (f.enLaMateria || []).map(function (r) {
      var x = buscarSeccion(r.u, r.seccion); if (!x) return '';
      var sub = r.sub && subseccionesDe(x.s).filter(function (y) { return y.id === r.sub; })[0];
      return '<li><a href="' + rutaSec(x.u, x.s, sub && sub.id) + '">' + esc(nombreUnidad(x.u)) + ' › ' + esc(x.s.titulo) + (sub ? ' › ' + esc(sub.titulo) : '') + '</a>' +
        (r.nota ? ' <span class="small">— ' + esc(r.nota) + '</span>' : '') + '</li>';
    }).filter(Boolean);
    var fuentes = (f.fuentes || []).filter(function (x) { return /^https:\/\//.test(x.url || ''); }).map(function (x) {
      return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + esc(x.titulo) + ' ↗</a></li>';
    });
    if (!refs.length && !fuentes.length) return '';
    return '<div class="ficha-pie">' +
      (refs.length ? desplegable(Icono('ubicacion') + ' Dónde se ve en la materia', refs) : '') +
      (fuentes.length ? desplegable(Icono('enlace') + ' Para saber más: fuentes externas', fuentes) : '') + '</div>';
  }
  function avisoCasos(u, s) {
    var links = [];
    E.unidades.forEach(function (cu) {
      if (cu === u) return;
      cu.secciones.forEach(function (cs) {
        var refs = (cs.ficha && cs.ficha.enLaMateria) || [];
        if (refs.some(function (r) { return r.u === u.id && r.seccion === s.id; })) links.push('<a href="' + rutaSec(cu, cs) + '">' + esc(cs.titulo) + '</a>');
      });
    });
    return links.length ? '<div class="callout caso-relacionado"><p>' + Icono('balanza') + ' ' + (links.length === 1 ? 'Caso relacionado: ' : 'Casos relacionados: ') + links.join(' · ') + '</p></div>' : '';
  }
  function conectarLeidas(c, u) {
    function marcar(sec, si) {
      var d2 = E.datos(), k = u.id + ':' + sec;
      if (si) d2.leidas[k] = d2.leidas[k] || Date.now(); else delete d2.leidas[k];
      Almacen.guardar(E.materia.id, d2);
      $$('.marcar-leida[data-sec="' + sec + '"]:not(.si-leida)', c).forEach(function (b) { b.classList.toggle('si', si); b.textContent = si ? '✓ Leída' : 'Marcar como leída'; });
      $$('.diapo-nav[data-sec="' + sec + '"]', c).forEach(function (n) { n.classList.toggle('leida', si); });
      $$('.nav-indice [data-item="' + sec + '"]', c).forEach(function (a) {
        a.classList.toggle('leida', si);
        if (a.textContent) a.textContent = (si ? '✓ ' : '') + a.textContent.replace(/^✓ /, '');
      });
      $$('.ni-lista', c).forEach(function (l) {
        var t = $('.ni-grupos button[data-g="' + l.dataset.g + '"] .ni-cuenta', c);
        if (t) t.textContent = $$('a.leida', l).length + '/' + $$('a', l).length;
      });
    }
    $$('.marcar-leida', c).forEach(function (b) {
      // El botón «✓ Leída» del pie (.si-leida) solo desmarca; los demás alternan.
      b.onclick = function () { marcar(b.dataset.sec, b.classList.contains('si-leida') ? false : !E.datos().leidas[u.id + ':' + b.dataset.sec]); };
    });
    // «✓ Leída y seguir»: marca y deja que el link lleve a la diapositiva siguiente.
    $$('[data-marcar]', c).forEach(function (a) { a.addEventListener('click', function () { marcar(a.dataset.marcar, true); }); });
  }
  function botonModo(modo) {
    return modo === 'lista'
      ? '<button type="button" class="ni-modo" id="cambiar-vista" data-modo="diapositivas">Ver como diapositivas</button>'
      : '<button type="button" class="ni-modo" id="cambiar-vista" data-modo="lista">Ver todo como lista</button>';
  }
  function irAlElemento(el, suave) {
    if (el) setTimeout(function () { el.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' }); }, 30);
  }

  function pintarContenido(c, u, ancla, sub) {
    if (ancla && u.secciones.some(function (s) { return s.id === ancla; })) recordarSeccion(u, ancla);
    if (modoVista() === 'lista') pintarLista(c, u, ancla, sub); else pintarDiapositivas(c, u, ancla, sub);
    var b = $('#cambiar-vista', c);
    if (b) b.onclick = function () { guardarModoVista(b.dataset.modo); ultimaDiapo = { u: null, i: -1 }; pintarContenido(c, u, ancla, sub); };
  }

  function pintarLista(c, u, ancla, sub) {
    var d = E.datos();
    var html = '';
    html += barraContenido(u, d, null, botonModo('lista'), true) + materialBase(u);
    u.secciones.forEach(function (s) {
      html += '<section class="seccion" id="sec-' + s.id + '">' + cabeceraSeccion(u, s, d, true) + fichaCaso(s) + s.html + avisoCasos(u, s) + pieCaso(s) + bloqueInteractivos(u, s) + '</section>';
    });
    html += '<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn" style="text-decoration:none" href="#/u/' + u.id + '/practicar">Practicar esta unidad</a><a class="btn sec" style="text-decoration:none" href="#/u/' + u.id + '/oral">Preguntas orales</a></div>';
    c.innerHTML = html;
    conectarLeidas(c, u); conectarBarraIndice(c); fijarIndiceLista(c, u);
    montarInteractivos(c, u);
    if (ancla) {
      var s = $('#sec-' + ancla, c);
      irAlElemento((sub && s && $('[data-sub="' + sub + '"]', s)) || s, true);
    }
  }

  /* Vista de lista: el índice compacto queda fijo arriba (bajo la cabecera de la página) y sigue
     la sección que se está leyendo: «dónde estoy», «N de M», la barra de avance y, con el índice
     cerrado, la pestaña de su grupo. --margen-fijo deja los saltos a secciones y subsecciones
     debajo del índice (ver estilos.css). */
  function fijarIndiceLista(c, u) {
    var nav = $('.nav-indice.fijo', c); if (!nav) return;
    var cab = $('header.top'), panel = $('.ni-panel', nav), pos = $('.ni-pos', nav);
    var secs = u.secciones.map(function (s) { return { s: s, el: $('#sec-' + s.id, c) }; }).filter(function (x) { return x.el; });
    var actual = null, pendiente = false;
    function medir() {
      var alto = cab ? cab.offsetHeight : 0;
      nav.style.top = alto + 'px';
      if (panel.hidden) c.style.setProperty('--margen-fijo', (alto + nav.offsetHeight + 12) + 'px');
    }
    function mostrar(x) {
      $('.ni-donde', nav).innerHTML = dondeIndice(x && x.s, u.secciones.length + ' secciones');
      pos.hidden = !x; pos.textContent = x ? (u.secciones.indexOf(x.s) + 1) + ' de ' + u.secciones.length : '';
      $$('[data-item]', nav).forEach(function (a) {
        var si = !!x && a.dataset.item === x.s.id;
        a.classList.toggle('actual', si);
        if (a.closest('.ni-lista')) { if (si) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); }
      });
      var enlace = x && $$('.ni-lista a', nav).filter(function (a) { return a.dataset.item === x.s.id; })[0];
      if (enlace && panel.hidden) elegirGrupoIndice(nav, enlace.closest('.ni-lista').dataset.g);
    }
    function revisar() {
      pendiente = false;
      if (!nav.isConnected) return soltar(); // «Ver como diapositivas» redibuja sin pasar por enrutar()
      // Cuenta como visible la última sección cuyo inicio ya llegó (casi) al borde del índice;
      // el margen cubre el salto por el índice, que deja el título 12-20 px más abajo.
      var r = nav.getBoundingClientRect(), linea = r.bottom + 40, x = null;
      secs.forEach(function (o) { if (o.el.getBoundingClientRect().top <= linea) x = o; });
      if (x !== actual) { actual = x; mostrar(x); }
      nav.classList.toggle('pegado', window.scrollY > 0 && r.top <= parseFloat(nav.style.top) + 1);
    }
    function alMover() { if (!pendiente) { pendiente = true; requestAnimationFrame(revisar); } }
    function alCambiarTamano() { if (nav.isConnected) medir(); alMover(); }
    function soltar() { window.removeEventListener('scroll', alMover); window.removeEventListener('resize', alCambiarTamano); }
    medir(); revisar();
    window.addEventListener('scroll', alMover, { passive: true });
    window.addEventListener('resize', alCambiarTamano);
    E.alSalir(soltar);
  }

  function pintarDiapositivas(c, u, ancla, sub) {
    var d = E.datos(), secs = u.secciones;
    if (!secs.length) { c.innerHTML = '<p class="muted">Esta unidad todavía no tiene contenido.</p>'; return; }
    var i = Math.max(0, secs.map(function (s) { return s.id; }).indexOf(ancla));
    var s = secs[i], ant = secs[i - 1], sig = secs[i + 1];
    var dir = ultimaDiapo.u === u.id && ultimaDiapo.i !== i ? (i > ultimaDiapo.i ? 'der' : 'izq') : '';
    ultimaDiapo = { u: u.id, i: i };
    var subs = subseccionesDe(s);

    function flecha(x, lado) {
      return '<div class="diapo-lado ' + lado + '">' + (x
        ? '<a class="flecha" href="' + rutaSec(u, x) + '" aria-label="' + (lado === 'izq' ? 'Anterior: ' : 'Siguiente: ') + esc(x.titulo) + '" title="' + esc(x.titulo) + '">' + (lado === 'izq' ? '‹' : '›') + '</a>'
        : '') + '</div>';
    }
    var html = '';
    html += barraContenido(u, d, s.id, botonModo('diapositivas')) + (i === 0 ? materialBase(u) : '');
    html += '<div class="carrusel" id="carrusel">' + flecha(ant, 'izq') +
      '<section class="seccion diapo' + (dir ? ' entra-' + dir : '') + '" id="sec-' + s.id + '">' + cabeceraSeccion(u, s, d) + fichaCaso(s) +
      (subs.length ? '<nav class="subindice" aria-label="Subsecciones">' + subs.map(function (x) { return '<a href="' + rutaSec(u, s, x.id) + '">' + esc(x.titulo) + '</a>'; }).join('') + '</nav>' : '') +
      s.html + avisoCasos(u, s) + pieCaso(s) + bloqueInteractivos(u, s) +
      '<div class="comprueba" id="comprueba"></div>' +
      navDiapositiva(u, s, ant, sig, !!d.leidas[u.id + ':' + s.id]) +
      '</section>' + flecha(sig, 'der') + '</div>';
    c.innerHTML = html;
    conectarLeidas(c, u); conectarBarraIndice(c);
    montarInteractivos(c, u);
    pintarComprueba($('#comprueba', c), u, s, subs);

    // Al cambiar de diapositiva, llevar al inicio de la diapositiva (o a la subsección pedida).
    if (sub) irAlElemento($('[data-sub="' + sub + '"]', $('#sec-' + s.id, c)), true);
    else if (ancla) irAlElemento($('#carrusel', c), false);

    navegarConTecladoYDedo($('#sec-' + s.id, c), ant, sig, function (x) { return rutaSec(u, x); });
  }

  // Teclado (← →) y deslizar con el dedo, para cualquier carrusel de diapositivas.
  function navegarConTecladoYDedo(diapo, ant, sig, ruta) {
    function ir(x) { if (x) location.hash = ruta(x); }
    function alTeclado(e) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '') || (e.target && e.target.isContentEditable)) return;
      if (document.querySelector('.velo') || document.querySelector('.chat-panel:not(.oculto)')) return;
      if (e.key === 'ArrowLeft') ir(ant); else if (e.key === 'ArrowRight') ir(sig);
    }
    document.addEventListener('keydown', alTeclado);
    E.alSalir(function () { document.removeEventListener('keydown', alTeclado); });
    var x0 = null, y0 = null;
    diapo.addEventListener('touchstart', function (e) {
      if (e.target.closest('.tabla, .subindice, .comprueba, .interactivo, .int-cuerpo, input, select, textarea, figure')) { x0 = null; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }, { passive: true });
    diapo.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 70 && Math.abs(dy) < 50) ir(dx < 0 ? sig : ant);
    }, { passive: true });
  }

  /* Cuestionario al final de cada diapositiva: preguntas de esa sección, agrupadas por subsección. */
  function pintarComprueba(caja, u, s, subs) {
    var d = E.datos();
    var orden = subs.map(function (x) { return x.id; });
    var propias = u.preguntas.filter(function (q) { return q.seccion === s.id && q.tipo !== 'oral'; });
    var orales = u.preguntas.filter(function (q) { return q.seccion === s.id && q.tipo === 'oral'; });
    var grupos = subs.map(function (x) { return { id: x.id, titulo: x.titulo, preguntas: [] }; });
    var general = { id: '', titulo: subs.length ? s.titulo + ' · general' : 'Toda la sección', preguntas: [] };
    propias.forEach(function (q) { var k = orden.indexOf(q.sub); (k >= 0 ? grupos[k] : general).preguntas.push(q); });
    // Dentro de cada grupo: primero las preguntas escritas, después las del glosario.
    function ordenar(lista) { return lista.filter(function (q) { return !q.glosario; }).concat(lista.filter(function (q) { return q.glosario; })); }
    var todos = grupos.concat(general.preguntas.length ? [general] : []).filter(function (g) { return g.preguntas.length; });
    var lista = todos.reduce(function (a, g) { return a.concat(ordenar(g.preguntas)); }, []);

    function inicio() {
      if (!lista.length) {
        caja.innerHTML = '<div class="kicker">Comprueba lo que leíste</div><p class="muted" style="margin:0">Esta sección todavía no tiene preguntas propias.</p>';
        return;
      }
      var res = SRS.resumen(lista, d.preguntas);
      var html = '<div class="kicker">Comprueba lo que leíste</div><h3 style="margin-top:0">' + lista.length + (lista.length === 1 ? ' pregunta' : ' preguntas') + ' sobre esta sección</h3>' +
        '<p class="small" style="margin-top:0">' + res.dominada + ' dominadas · ' + (res.bien + res.aprendiendo) + ' en proceso · ' + res.nueva + ' sin ver</p>';
      if (todos.length > 1 || (todos.length === 1 && todos[0].id)) {
        html += '<div class="comprueba-grupos">' + todos.map(function (g, k) {
          var r = SRS.resumen(g.preguntas, d.preguntas);
          return '<div class="comprueba-grupo"><span><b>' + esc(g.titulo) + '</b><span class="small"> · ' + g.preguntas.length + (g.preguntas.length === 1 ? ' pregunta · ' : ' preguntas · ') + r.porcentaje + '% dominio</span></span>' +
            '<button class="btn ghost" data-grupo="' + k + '">Practicar</button></div>';
        }).join('') + '</div>';
      }
      html += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn" id="comp-todas">Empezar (' + lista.length + ')</button>' +
        (orales.length ? '<a class="btn sec" href="#/u/' + u.id + '/oral">' + Icono('microfono') + ' ' + 'Modo oral (' + orales.length + (orales.length === 1 ? ' pregunta' : ' preguntas') + ' de esta sección)</a>' : '') + '</div>';
      caja.innerHTML = html;
      $('#comp-todas', caja).onclick = function () { empezar(lista, 'Sección: ' + s.titulo); };
      $$('[data-grupo]', caja).forEach(function (b) {
        b.onclick = function () { var g = todos[+b.dataset.grupo]; empezar(ordenar(g.preguntas), g.titulo); };
      });
    }
    function empezar(qs, titulo) {
      caja.innerHTML = '<div class="comprueba-zona"></div>';
      Quiz.sesion($('.comprueba-zona', caja), qs, { titulo: titulo, alVolver: function () { d = E.datos(); inicio(); } });
      caja.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    inicio();
  }

  /* Pestaña «Ejemplos interactivos»: una diapositiva por ejemplo, en el orden de la materia.
     El índice agrupa los ejemplos bajo el título de su sección. */
  var ultimaInter = { u: null, i: -1 };
  function pintarInteractivos(c, u, ancla) {
    var lista = interactivosOrdenados(u);
    if (!lista.length) { c.innerHTML = '<p class="muted">Esta unidad todavía no tiene ejemplos interactivos.</p>'; return; }
    var k = Math.max(0, lista.map(function (i) { return i.id; }).indexOf(ancla));
    var it = lista[k], ant = lista[k - 1], sig = lista[k + 1];
    var dir = ultimaInter.u === u.id && ultimaInter.i !== k ? (k > ultimaInter.i ? 'der' : 'izq') : '';
    ultimaInter = { u: u.id, i: k };
    function seccionDe(i) { return u.secciones.filter(function (s) { return s.id === i.seccion; })[0]; }
    var sec = seccionDe(it);

    // Agrupados por el punto principal (grupo) de su sección; en «dónde estoy» se ve la sección.
    var indice = barraIndice({
      etiqueta: 'Ejemplos',
      items: lista.map(function (i) {
        var s = seccionDe(i);
        return { id: i.id, titulo: i.titulo, href: rutaInt(u, i), grupo: s ? (s.grupo || s.titulo) : 'Otros ejemplos', nota: s ? s.titulo : '', actual: i === it };
      })
    });
    function flecha(x, lado) {
      return '<div class="diapo-lado ' + lado + '">' + (x
        ? '<a class="flecha" href="' + rutaInt(u, x) + '" aria-label="' + (lado === 'izq' ? 'Anterior: ' : 'Siguiente: ') + esc(x.titulo) + '" title="' + esc(x.titulo) + '">' + (lado === 'izq' ? '‹' : '›') + '</a>'
        : '') + '</div>';
    }
    c.innerHTML = indice +
      '<div class="carrusel" id="carrusel">' + flecha(ant, 'izq') +
      '<section class="seccion diapo' + (dir ? ' entra-' + dir : '') + '" id="int-' + esc(it.id) + '" data-int="' + esc(it.id) + '">' +
        '<div class="kicker grupo-seccion">' + Icono('matraz') + ' Ejemplo interactivo</div>' +
        '<h2><span>' + esc(it.titulo) + '</span></h2>' +
        (sec ? '<p class="small" style="margin-top:0"><a href="' + rutaSec(u, sec) + '">' + Icono('abierto') + ' Leer la sección: ' + esc(sec.titulo) + '</a></p>' : '') +
        (it.descripcion ? '<p class="muted">' + it.descripcion + '</p>' : '') + '<div class="int-cuerpo"></div>' +
        '<nav class="diapo-nav">' +
          (ant ? '<a class="btn sec" href="' + rutaInt(u, ant) + '">← ' + esc(ant.titulo) + '</a>' : '<span></span>') +
          (sig ? '<a class="btn" href="' + rutaInt(u, sig) + '">' + esc(sig.titulo) + ' →</a>'
               : '<span class="diapo-fin"><a class="btn" href="#/u/' + u.id + '/practicar">Practicar esta unidad</a><a class="btn sec" href="#/u/' + u.id + '/oral">Preguntas orales</a></span>') +
        '</nav></section>' + flecha(sig, 'der') + '</div>';
    montarInteractivos(c, u); conectarBarraIndice(c);
    if (ancla) irAlElemento($('#carrusel', c), false);
    navegarConTecladoYDedo($('#int-' + it.id, c), ant, sig, function (x) { return rutaInt(u, x); });
  }

  function vistaRepaso(v) {
    var preguntas = E.todasLasPreguntas().filter(function (q) { return q.tipo !== 'oral'; });
    v.innerHTML = '<div class="kicker">Repaso espaciado</div><h1>Repaso del día</h1><p class="lead">Mezcla las preguntas de todas las unidades: primero las que te tocan hoy, después las nuevas. Lo que falles vuelve en unos minutos; lo que aciertes, en unos días.</p><div id="rep"></div>';
    Quiz.selector($('#rep'), preguntas, { titulo: 'Repaso', soloSrs: true });
  }
  function vistaKahoot(v) {
    var preguntas = E.todasLasPreguntas().filter(function (q) { return q.tipo === 'alternativas' || q.tipo === 'vf'; });
    var opciones = E.unidades.map(function (u) { return '<option value="' + u.id + '">' + esc(nombreUnidad(u)) + '</option>'; }).join('');
    v.innerHTML = '<div class="kicker">Juego</div><h1>Modo Kahoot</h1><p class="lead">20 segundos por pregunta. Más rápido, más puntos; las rachas suman bonus. Tu récord queda guardado en tu perfil.</p>' +
      '<div class="interactivo"><div class="fila"><div class="campo"><label>Unidades</label><select id="k-uni"><option value="">Todas las unidades</option>' + opciones + '</select></div>' +
      '<div class="campo"><label>Preguntas</label><select id="k-n"><option>10</option><option selected>15</option><option>25</option></select></div><button class="btn" id="k-ir">¡Jugar!</button></div>' +
      '<p class="small" id="k-rec"></p></div><div id="k-juego"></div>';
    var rec = E.datos().records.kahoot;
    $('#k-rec').textContent = rec ? 'Tu récord: ' + rec + ' puntos' : 'Aún no tienes récord.';
    $('#k-ir').onclick = function () {
      var uni = $('#k-uni').value;
      var lista = preguntas.filter(function (q) { return !uni || q.unidad === uni; });
      Quiz.kahoot($('#k-juego'), SRS.mezclar(lista.slice()).slice(0, +$('#k-n').value), {});
      $('#k-juego').scrollIntoView({ behavior: 'smooth' });
    };
  }
  function vistaOral(v) {
    var orales = E.todasLasPreguntas().filter(function (q) { return q.tipo === 'oral'; });
    v.innerHTML = '<div class="kicker">Examen oral</div><h1>Simulacro oral</h1><p class="lead">Preguntas abiertas de todas las unidades, al azar. Responde en voz alta con el cronómetro, después compara con la pauta y evalúate con honestidad.</p><div id="or"></div>';
    Quiz.oral($('#or'), SRS.mezclar(orales.slice()), { simulacro: true });
  }

  /* ---------------- preguntas de examen ----------------
     Una pregunta puede llevar examen: { profesor: 'Gaspar', nota: 'Nota al pie del punto 7.3' }
     (los temas que los profesores dijeron que preguntarían). La vista #/examen las agrupa por
     unidad, en el orden de materia.js, con el tema, el profesor y la nota. */
  function preguntasExamen() { return E.todasLasPreguntas().filter(function (q) { return q.examen; }); }
  function vistaExamen(v) {
    var d = E.datos(), todas = preguntasExamen();
    var html = '<div class="kicker">Examen</div><h1>Preguntas de examen</h1>' +
      '<p class="lead">Los temas que los profesores dijeron que preguntarían, cada uno con una pregunta para responder.</p>';
    if (!todas.length) { v.innerHTML = html + '<p class="muted">Esta materia todavía no marca preguntas de examen.</p>'; return; }
    var res = SRS.resumen(todas, d.preguntas);
    var orales = todas.filter(function (q) { return q.tipo === 'oral'; }), otras = todas.filter(function (q) { return q.tipo !== 'oral'; });
    html += '<div class="panel" style="margin:18px 0"><div class="kicker">Dominio de estas preguntas</div><div class="big">' + res.porcentaje + '%</div>' + barraGrande(res) +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">' +
      (orales.length ? '<button class="btn" id="ex-orales">' + Icono('microfono') + ' Simulacro con las orales (' + orales.length + ')</button>' : '') +
      (otras.length ? '<button class="btn sec" id="ex-otras">Practicar las demás (' + otras.length + ')</button>' : '') +
      '</div><div class="examen-zona" id="ex-zona"></div></div>';
    var lista = [];
    E.unidades.forEach(function (u) {
      var qs = u.preguntas.filter(function (q) { return q.examen; });
      if (!qs.length) return;
      var r = SRS.resumen(qs, d.preguntas);
      html += '<h2 class="examen-unidad" style="margin-top:26px"><a href="#/u/' + u.id + '">' + nombreUnidadHtml(u) + '</a></h2>' +
        '<p class="small" style="margin-top:0">' + qs.length + (qs.length === 1 ? ' pregunta · ' : ' preguntas · ') + r.porcentaje + '% dominio</p>' + minibarra(r);
      qs.forEach(function (q) {
        var s = u.secciones.filter(function (x) { return x.id === q.seccion; })[0];
        var sub = s && q.sub && subseccionesDe(s).filter(function (y) { return y.id === q.sub; })[0];
        var tema = s ? '<a href="' + rutaSec(u, s, sub && sub.id) + '">' + esc(nombreUnidad(u)) + ' › ' + esc(s.titulo) + (sub ? ' › ' + esc(sub.titulo) : '') + '</a>' : esc(nombreUnidad(u));
        var e = SRS.estado(d.preguntas[q.id]);
        var etq = e === 'dominada' ? '<span class="etiqueta verde">Dominada</span>' : e === 'nueva' ? '<span class="etiqueta">Sin ver</span>' : '<span class="etiqueta amarilla">En proceso</span>';
        html += '<div class="card examen-item" style="margin-top:10px"><div class="examen-cab"><span class="small">' + tema + '</span>' + etq + '</div>' +
          '<p style="margin:8px 0"><b>' + esc(q.enunciado) + '</b></p>' +
          '<p class="small" style="margin:0">' + (q.examen.profesor ? 'Prof. ' + esc(q.examen.profesor) + ' · ' : '') + esc(q.examen.nota || '') + '</p>' +
          '<div style="margin-top:10px"><button class="btn ghost" data-q="' + lista.length + '">' + (q.tipo === 'oral' ? Icono('microfono') + ' Responder en voz alta' : 'Responder') + '</button></div>' +
          '<div class="examen-zona"></div></div>';
        lista.push(q);
      });
    });
    v.innerHTML = html;
    // Cada pregunta se responde en su propia tarjeta; los botones de arriba, en el panel.
    function abrir(zona, qs, titulo) {
      $$('.examen-zona', v).forEach(function (z) { if (z !== zona) z.innerHTML = ''; });
      if (qs[0].tipo === 'oral') Quiz.oral(zona, qs, { simulacro: true });
      else Quiz.sesion(zona, qs, { titulo: titulo, alVolver: function () { zona.innerHTML = ''; } });
      zona.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    $$('[data-q]', v).forEach(function (b) {
      b.onclick = function () { abrir($('.examen-zona', b.closest('.examen-item')), [lista[+b.dataset.q]], 'Pregunta de examen'); };
    });
    if ($('#ex-orales', v)) $('#ex-orales', v).onclick = function () { abrir($('#ex-zona', v), SRS.mezclar(orales.slice()), 'Preguntas de examen'); };
    if ($('#ex-otras', v)) $('#ex-otras', v).onclick = function () { abrir($('#ex-zona', v), SRS.mezclar(otras.slice()), 'Preguntas de examen'); };
  }

  function vistaGlosario(v, foco) {
    var d = E.datos(), todos = E.glosario();
    var html = '<div class="kicker">Definiciones</div><h1>Glosario</h1><p class="lead">Los conceptos definidos en los apuntes, las diapositivas y las normas del curso. Las definiciones entre comillas son textuales de la norma o de la fuente citada; las demás son síntesis del material.</p>' +
      '<div class="interactivo" style="padding:16px 18px"><div class="fila" style="margin:0"><div class="campo" style="flex:1;min-width:220px"><label>Buscar concepto</label><input id="g-buscar" placeholder="Ej: anatocismo, prenda, OCD…" autocomplete="off"></div>' +
      '<div class="campo"><label>Unidad</label><select id="g-uni"><option value="">Todas</option>' + E.unidades.filter(function (u) { return u.glosario.length; }).map(function (u) { return '<option value="' + u.id + '">' + esc(nombreUnidad(u)) + '</option>'; }).join('') + '</select></div>' +
      '<button class="btn" id="g-def">Practicar definiciones</button><button class="btn sec" id="g-alt">Adivina el concepto</button></div><div class="indice" id="g-letras" style="margin:12px 0 0"></div></div><div id="g-zona"></div><div id="g-lista"></div>';
    v.innerHTML = html;
    function estadoDe(t) {
      var r1 = d.preguntas[t.id + '-d'], r2 = d.preguntas[t.id + '-a'];
      var c = Math.max(r1 && r1.c || 0, r2 && r2.c || 0);
      return c >= 4 ? '<span class="etiqueta verde">Lo manejo</span>' : c >= 1 ? '<span class="etiqueta amarilla">En proceso</span>' : '';
    }
    function pintar() {
      var q = $('#g-buscar').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
      var uni = $('#g-uni').value;
      var lista = todos.filter(function (t) {
        if (uni && t.unidad.id !== uni) return false;
        if (!q) return true;
        var txt = (t.termino + ' ' + (t.alias || []).join(' ') + ' ' + t.definicion).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        return txt.indexOf(q) >= 0;
      });
      var letras = {}; lista.forEach(function (t) { letras[t.termino.charAt(0).toUpperCase()] = 1; });
      $('#g-letras').innerHTML = Object.keys(letras).sort().map(function (l) { return '<a href="javascript:void 0" data-l="' + l + '">' + l + '</a>'; }).join('');
      $$('#g-letras a').forEach(function (a) { a.onclick = function () { var x = $('[data-letra="' + a.dataset.l + '"]'); if (x) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
      var actual = '';
      $('#g-lista').innerHTML = lista.length ? lista.map(function (t) {
        var l = t.termino.charAt(0).toUpperCase(), cab = '';
        if (l !== actual) { actual = l; cab = '<h2 data-letra="' + l + '" style="margin:22px 0 10px;scroll-margin-top:90px">' + l + '</h2>'; }
        return cab + '<div class="card glosa" id="g-' + t.id + '" style="margin-bottom:10px;scroll-margin-top:90px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><h3 style="margin:0">' + esc(t.termino) + '</h3>' + estadoDe(t) + '</div>' +
          '<p style="margin:8px 0">' + (t.literal ? '«' + esc(t.definicion) + '»' : esc(t.definicion)) + '</p>' +
          '<p class="small" style="margin:0">' + (t.fuente ? '<span class="norma">' + esc(t.fuente) + '</span> · ' : '') + '<a href="#/u/' + t.unidad.id + '/contenido/' + t.seccion + '">' + esc(nombreUnidad(t.unidad)) + ' →</a></p></div>';
      }).join('') : '<p class="muted">No hay conceptos que coincidan.</p>';
    }
    function practicar(tipo) {
      var uni = $('#g-uni').value;
      var qs = E.todasLasPreguntas().filter(function (x) { return x.glosario && x.tipo === tipo && (!uni || x.unidad === uni); });
      Quiz.sesion($('#g-zona'), SRS.seleccionar(qs, d.preguntas, 15), { titulo: tipo === 'definicion' ? 'Definiciones' : 'Adivina el concepto', alVolver: function () { $('#g-zona').innerHTML = ''; } });
      $('#g-zona').scrollIntoView({ behavior: 'smooth' });
    }
    $('#g-buscar').oninput = pintar; $('#g-uni').onchange = pintar;
    $('#g-def').onclick = function () { practicar('definicion'); };
    $('#g-alt').onclick = function () { practicar('alternativas'); };
    pintar();
    if (foco) { var x = $('#g-' + foco); if (x) setTimeout(function () { x.scrollIntoView({ behavior: 'smooth', block: 'start' }); x.style.boxShadow = '0 0 0 3px var(--yellow)'; }, 50); }
  }

  function vistaProgreso(v) {
    var d = E.datos(), p = Almacen.perfilActivo();
    var todas = E.todasLasPreguntas(), res = SRS.resumen(todas, d.preguntas);
    var html = '<div class="kicker">Perfil: ' + esc(p.nombre) + '</div><h1>Mi progreso</h1>' +
      '<div class="panel" style="margin-bottom:18px"><div class="big">' + res.porcentaje + '%</div>' + barraGrande(res) + '</div>' +
      '<table class="tabla"><tr><th>Unidad / tema</th><th>Preguntas</th><th>Dominio</th><th>Estado</th></tr>';
    E.unidades.forEach(function (u) {
      var r = SRS.resumen(u.preguntas, d.preguntas);
      html += '<tr><td><b><a href="#/u/' + u.id + '">' + nombreUnidadHtml(u) + '</a></b></td><td>' + r.total + '</td><td>' + r.porcentaje + '%</td><td style="min-width:160px">' + minibarra(r) + '</td></tr>';
      u.secciones.forEach(function (s) {
        var qs = u.preguntas.filter(function (q) { return q.seccion === s.id; });
        if (!qs.length) return;
        var rs = SRS.resumen(qs, d.preguntas);
        var etq = rs.porcentaje >= 75 ? '<span class="etiqueta verde">Lo manejo</span>' : rs.nueva === rs.total ? '<span class="etiqueta">Sin practicar</span>' : rs.porcentaje < 40 ? '<span class="etiqueta roja">Débil</span>' : '<span class="etiqueta amarilla">En proceso</span>';
        html += '<tr><td style="padding-left:26px"><a href="#/u/' + u.id + '/contenido/' + s.id + '">' + esc(s.titulo) + '</a></td><td>' + rs.total + '</td><td>' + rs.porcentaje + '%</td><td>' + etq + '</td></tr>';
      });
    });
    html += '</table>';
    var falladas = todas.filter(function (q) { var r = d.preguntas[q.id]; return r && r.ko > 0 && r.c < 3; })
      .sort(function (a, b) { return d.preguntas[b.id].ko - d.preguntas[a.id].ko; }).slice(0, 12);
    if (falladas.length) {
      html += '<h2 style="margin-top:26px">Preguntas que más te cuestan</h2><div class="card"><ul>' + falladas.map(function (q) {
        return '<li>' + esc(q.enunciado) + ' <span class="small">(' + d.preguntas[q.id].ko + ' errores)</span></li>';
      }).join('') + '</ul><button class="btn" id="rep-fall">Practicar solo estas</button></div>';
    }
    var dias = Object.keys(d.actividad).sort().slice(-14);
    if (dias.length) {
      var max = Math.max.apply(null, dias.map(function (k) { return d.actividad[k]; }));
      html += '<h2 style="margin-top:26px">Respuestas por día</h2><div class="card" style="display:flex;gap:8px;align-items:flex-end;height:150px">' + dias.map(function (k) {
        return '<div style="flex:1;text-align:center"><div style="background:var(--acento);border-radius:6px 6px 0 0;height:' + Math.max(4, 100 * d.actividad[k] / max) + 'px"></div><div class="small">' + k.split('-').slice(1).reverse().join('/') + '</div></div>';
      }).join('') + '</div>';
    }
    html += '<h2 style="margin-top:26px">Respaldo</h2><div class="card">' + textoPrivacidad() +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn" id="p-exp">Exportar progreso</button><button class="btn ghost" id="p-perf">Cambiar o importar perfil</button><button class="btn peligro" id="p-reset">Reiniciar progreso de esta materia</button></div></div>';
    v.innerHTML = html;
    $('#p-exp').onclick = function () { Almacen.exportar(); toast('Archivo descargado'); };
    $('#p-perf').onclick = E.abrirPerfiles;
    $('#p-reset').onclick = function () {
      if (confirm('¿Borrar todo tu progreso en ' + E.materia.nombre + '? No se puede deshacer.')) {
        Almacen.guardar(E.materia.id, { preguntas: {}, leidas: {}, records: {}, actividad: {} }); enrutar();
      }
    };
    if ($('#rep-fall')) $('#rep-fall').onclick = function () {
      v.innerHTML = '<div class="kicker">Refuerzo</div><h1>Preguntas difíciles</h1><div id="rf"></div>';
      Quiz.sesion($('#rf'), falladas, { titulo: 'Refuerzo' });
    };
  }

  /* ---------------- conexión de la cabecera ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    $('#chip-perfil').onclick = E.abrirPerfiles;
    $('#menu-movil').onclick = function () { $('#lateral').classList.toggle('abierto'); };
    iniciar();
  });
})();
