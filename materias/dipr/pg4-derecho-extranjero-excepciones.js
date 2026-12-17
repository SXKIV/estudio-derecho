/* Unidad 5 — Derecho extranjero, orden público y fraude a la ley (Parte General).
   Programa: puntos 2.5, 2.6.1 y 2.6.2.
   Fuentes: clases 9, 10 y 11 del curso (2026); Carlos y Gabriel Villarroel, Derecho Internacional Privado
   (2ª ed., 2015), caps. IX a XII (pp. 95-155); apuntes de Lukas y Tomás (08/09, 10/09 y 15/09). */
(function () {
  /* Ejercicio de clasificar: una pregunta por vez, con botones y explicación. */
  function clasificar(el, et, casos) {
    var i = 0, ok = 0;
    function pintar() {
      if (i >= casos.length) {
        el.innerHTML = '<div class="resultado ok"><b>Resultado: ' + ok + ' de ' + casos.length + '.</b> <button class="btn sec" data-re>Repetir</button></div>';
        el.querySelector('[data-re]').onclick = function () { i = 0; ok = 0; pintar(); };
        return;
      }
      var c = casos[i];
      el.innerHTML = '<p class="small">Pregunta ' + (i + 1) + ' de ' + casos.length + '</p><p style="font-size:18px;font-weight:700">' + c[0] + '</p><div class="opciones-chip">' +
        Object.keys(et).map(function (k) { return '<button data-v="' + k + '">' + et[k] + '</button>'; }).join('') + '</div><div data-fb></div>';
      el.querySelectorAll('[data-v]').forEach(function (b) {
        b.onclick = function () {
          var bien = b.dataset.v === c[1]; if (bien) ok++;
          el.querySelectorAll('[data-v]').forEach(function (x) { x.disabled = true; if (x.dataset.v === c[1]) x.classList.add('activo'); });
          el.querySelector('[data-fb]').innerHTML = '<div class="resultado ' + (bien ? 'ok' : 'mal') + '"><b>' + (bien ? '✓ Correcto.' : '✗ Era: ' + et[c[1]] + '.') + '</b> ' + c[2] + '<div style="margin-top:10px"><button class="btn" data-sig>Siguiente</button></div></div>';
          el.querySelector('[data-sig]').onclick = function () { i++; pintar(); };
        };
      });
    }
    pintar();
  }

  Estudio.registrarUnidad({
    id: 'pg4', numero: 5, bloque: 'Parte General',
    titulo: 'Derecho extranjero, orden público y fraude a la ley',
    resumen: 'Qué es el derecho extranjero para el juez chileno (hecho o derecho) y cómo se aplica: convenio con Uruguay, alegación y prueba, casación en el fondo y derecho que no se logra conocer. Las dos excepciones a su aplicación: el orden público (concepto, características y efectos) y el fraude a la ley (requisitos, nociones afines y sanción).',
    lecturas: 'Clases 9, 10 y 11 del curso. Villarroel y Villarroel, Derecho Internacional Privado (2ª ed., 2015), caps. IX a XII (pp. 95-155). Apuntes de clases de Lukas y Tomás (10/09 y 15/09). El orden y la numeración siguen el programa del curso (2.5 y 2.6).',

    glosario: [
      { termino: 'Vested rights', definicion: 'Teoría de hecho, propia de Estados Unidos e Inglaterra: el juez no aplica la ley extranjera, sino que reconoce un derecho ya adquirido bajo ella. No explica los casos en que la ley extranjera crea una situación nueva.', fuente: 'Clase 9; Villarroel, cap. IX', seccion: 'naturaleza', sub: 'nt-hecho', alias: ['derechos adquiridos', 'vested right'] },
      { termino: 'Teoría del uso jurídico', definicion: 'Teoría de Goldschmidt: al derecho extranjero hay que darle el tratamiento que, con el máximo grado asequible de probabilidad, le daría el juez del país al que pertenece. El juez lo imita; no lo crea.', fuente: 'Clase 9; Villarroel, cap. IX', seccion: 'naturaleza', sub: 'nt-hecho', alias: ['uso juridico', 'imitacion', 'teoria de la imitacion'] },
      { termino: 'Recepción material', definicion: 'Teoría de la incorporación por la que el contenido de la ley extranjera se integra al sistema del foro y pierde su carácter de extranjera.', fuente: 'Clase 9', seccion: 'naturaleza', sub: 'nt-derecho', alias: ['incorporacion material'] },
      { termino: 'Recepción formal', definicion: 'Teoría de la incorporación por la que la ley extranjera se integra al sistema del foro, pero conserva el sentido y el valor que le da su ordenamiento de origen.', fuente: 'Clase 9', seccion: 'naturaleza', sub: 'nt-derecho', alias: ['incorporacion formal', 'boa constrictor'] },
      { termino: 'Convenio con Uruguay (1984)', definicion: 'Convenio sobre aplicación e información del derecho extranjero, suscrito en Montevideo el 28 de junio de 1984 y publicado el 21 de octubre de 1985. Obliga a aplicar el derecho extranjero tal como lo harían los jueces del Estado al que pertenece.', fuente: 'Clase 9; Villarroel, cap. X', seccion: 'regimen-chile', sub: 'rc-convenio', alias: ['convenio con uruguay', 'tratado con uruguay', 'convenio uruguay'] },
      { termino: 'Hecho fuera de la causa', definicion: 'Hecho que no es materia del litigio, sino que sirve para resolverlo: consiste en una norma o puede producirla, e integra la premisa mayor del silogismo. También se llama hecho normativo (Micheli).', fuente: 'Clase 10; Villarroel, cap. X', seccion: 'consecuencias', sub: 'cs-fuera', alias: ['hecho normativo', 'hechos normativos', 'hechos fuera de la causa'] },
      { termino: 'Itraco', definicion: 'Fallo de la Corte de Casación francesa de 28 de junio de 2005: incumbe al juez que reconoce aplicable un derecho extranjero investigar su contenido, de oficio o a petición de parte.', fuente: 'Clase 10', seccion: 'contenido-derecho', sub: 'cd-comparado', alias: ['caso itraco', 'ital-draco'] },
      { termino: 'Teoría de la mayor probabilidad', definicion: 'Si no se logra conocer el derecho extranjero, el juez recurre al ordenamiento más próximo o emparentado. Es la solución de Cappelletti y Goldschmidt, y la que prefiere Villarroel.', fuente: 'Clase 10', seccion: 'derecho-inaccesible', sub: 'di-soluciones', alias: ['mayor probabilidad', 'derecho mas proximo', 'asimilacion'] },
      { termino: 'Orden público (excepción de)', definicion: 'Excepción a la aplicación del derecho extranjero designado por la norma de conflicto, porque su contenido atenta contra los principios de la lex fori: es contrario al derecho natural, a la convicción común de la sociedad o a la política legislativa del Estado.', fuente: 'Clase 11; Villarroel, cap. XI', seccion: 'orden-publico', sub: 'op-concepto', alias: ['excepcion de orden publico', 'orden publico internacional', 'valvula de seguridad'] },
      { termino: 'Efecto negativo del orden público', definicion: 'No se aplica el derecho extranjero declarado competente.', fuente: 'Clase 11', seccion: 'op-efectos', sub: 'op-negpos', alias: ['efecto negativo'] },
      { termino: 'Efecto positivo del orden público', definicion: 'Se aplica un derecho material en reemplazo del descartado, sea el de la lex fori o el propio derecho extranjero adaptado.', fuente: 'Clase 11', seccion: 'op-efectos', sub: 'op-negpos', alias: ['efecto positivo', 'sustitucion', 'adaptacion'] },
      { termino: 'Efecto atenuado del orden público', definicion: 'El orden público reacciona con menos fuerza cuando se trata de reconocer los efectos de un derecho ya adquirido en el extranjero que cuando se trata de adquirirlo en el foro.', fuente: 'Clase 11', seccion: 'op-efectos', sub: 'op-atenuado', alias: ['efecto atenuado', 'orden publico atenuado'] },
      { termino: 'Fraude a la ley (DIPr)', definicion: 'Alteración maliciosa del hecho que subyace en el factor de conexión, para eludir la aplicación de una ley imperativa. El cambio es lícito en sí mismo; lo que carece de sinceridad es la intención.', fuente: 'Clase 11; Villarroel, cap. XII', seccion: 'fraude', sub: 'fr-concepto', alias: ['fraude a la ley', 'fraus legis', 'fraus omnia corrumpit'] },
      { termino: 'Princesa de Bauffremont', definicion: 'Fallo de la Corte de Casación francesa de 18 de marzo de 1878. La princesa se naturalizó en Sajonia-Altenburgo para divorciarse y casarse con el príncipe Bibesco; esos actos fueron inoponibles a su marido francés.', fuente: 'Clase 11; Villarroel, cap. XII', seccion: 'fraude', sub: 'fr-bauffremont', alias: ['bauffremont', 'beauffremont', 'bofremont', 'bibesco'] },
      { termino: 'Expansión espacial y contracción temporal', definicion: 'Indicios de la intención fraudulenta según Goldschmidt: las partes actúan en un país donde no pueden justificar su presencia y lo hacen aceleradamente.', fuente: 'Clase 11', seccion: 'fraude-requisitos', sub: 'fr-intencion', alias: ['expansion espacial', 'contraccion temporal'] },
      { termino: 'Caso Caron', definicion: 'Fallo francés de 20 de marzo de 1985: un inmueble situado en Francia se aportó a una sociedad estadounidense, para convertirlo en acciones y desheredar a los hijos.', fuente: 'Clase 11', seccion: 'fraude-requisitos', sub: 'fr-alteracion', alias: ['caron'] }
    ],

    secciones: [
      {
        id: 'naturaleza', grupo: '2.5. El derecho extranjero', titulo: 'Naturaleza jurídica: ¿hecho o derecho?',
        html: `
<h3 data-sub="nt-problema">Por qué importa la pregunta</h3>
<p>La norma de conflicto designa una ley extranjera. ¿Qué es esa ley <b>para el juez del foro</b>? De la respuesta depende, tradicionalmente, todo su régimen procesal.</p>
<div class="grid dos">
  <div class="card"><b>Si es un hecho</b><ul><li>La parte debe alegarlo y probarlo.</li><li>El juez no está obligado a conocerlo.</li></ul></div>
  <div class="card"><b>Si es derecho</b><ul><li>Rige <i>iura novit curia</i>: el juez puede investigarlo.</li><li>Su infracción abre la casación en el fondo.</li></ul></div>
</div>
<div class="callout"><p><b>Caso para toda la unidad (clase 9).</b> Un alemán muere con último domicilio en Múnich y deja un inmueble y una cuenta en Chile. Dos hijos y una supuesta cónyuge reclaman aquí. El art. 955 CC remite a la ley alemana, pero <b>nadie la invoca y el juez no la conoce</b>.</p></div>
<h3 data-sub="nt-hecho">Teorías de hecho</h3>
<ul>
  <li><b>Vested rights</b> (EE. UU. e Inglaterra): el juez reconoce un <b>derecho adquirido</b>, no aplica la ley extranjera. <b>Crítica:</b> no explica las situaciones nuevas, como el reconocimiento de paternidad.</li>
  <li><b>Uso jurídico</b> (Goldschmidt): el juez <b>imita</b> la sentencia probable del juez extranjero. Del derecho propio somos «arquitectos»; del extranjero, «fotógrafos». Goldschmidt admite que, en su teoría, el derecho extranjero es un hecho.</li>
</ul>
<h3 data-sub="nt-derecho">Teorías de derecho</h3>
<table class="tabla"><thead><tr><th>Teoría</th><th>Qué dice</th><th>Crítica</th></tr></thead><tbody>
<tr><td><b>Del derecho extranjero</b></td><td>Se aplica porque la ley nacional lo dispone y <b>sigue siendo extranjero</b>. No se incorpora.</td><td>—</td></tr>
<tr><td><b>Recepción material</b></td><td>Se incorpora al foro y <b>pierde</b> su carácter extranjero.</td><td>Obliga a interpretarlo con los principios del foro: es artificial.</td></tr>
<tr><td><b>Recepción formal</b></td><td>Se incorpora, pero <b>conserva el sentido</b> que tiene en su país.</td><td>Excesiva complejidad: convierte al foro en una «boa constrictor» que digiere los sistemas del mundo (Loussouarn y Bourel).</td></tr>
</tbody></table>
<div class="callout green"><p><b>Convergencia.</b> El uso jurídico (hecho) y la recepción formal (derecho) llevan a <b>lo mismo</b>: aplicar la ley extranjera como se aplica en su país.</p></div>
<p class="small">Fuente: clase 9; Villarroel, cap. IX.</p>`
      },
      {
        id: 'regimen-chile', grupo: '2.5. El derecho extranjero', titulo: 'El régimen chileno',
        html: `
<h3 data-sub="rc-antes">Antes de 1985: la discusión</h3>
<p>La ley chilena no decía nada expreso. Quienes lo veían como un <b>hecho</b> daban tres argumentos, todos refutados:</p>
<table class="tabla"><thead><tr><th>Argumento</th><th>Refutación</th></tr></thead><tbody>
<tr><td><b>Art. 411 N.° 2 CPC:</b> permite oír peritos sobre derecho extranjero, y solo los hechos se prueban.</td><td>Dice «<b>podrá</b>»: es facultativo. No libera al juez de investigar.</td></tr>
<tr><td><b>Art. 160 CPC:</b> se falla según el mérito del proceso.</td><td>Se refiere a las acciones y excepciones, no a las normas con que se falla. Es una petición de principio.</td></tr>
<tr><td><b>José Bernardo Lira:</b> al juez no le consta la ley extranjera.</td><td>Valor relativo: sí debe conocer la ley <b>nacional</b> que le ordena aplicarla.</td></tr>
</tbody></table>
<p><b>Duncker, Guzmán, Fabres y Albónico</b> sostenían que es <b>derecho</b>. La jurisprudencia era vacilante.</p>
<h3 data-sub="rc-convenio">El convenio con Uruguay</h3>
<p>Suscrito en Montevideo el 28 de junio de 1984 y publicado en el Diario Oficial el 21 de octubre de 1985. Según la clase 9, es el único texto positivo chileno sobre la materia.</p>
<div class="cita">«Los jueces y autoridades de las partes, cuando así lo determinen sus normas de conflicto, estarán obligados a aplicar el derecho extranjero, tal como lo harían los jueces u órganos administrativos del Estado a cuyo ordenamiento éste pertenece».<span class="fuente">Convenio Chile–Uruguay sobre aplicación e información del derecho extranjero, art. 1</span></div>
<p>Está tomado del art. 2 de la Convención Interamericana sobre Normas Generales (Montevideo, 1979), inspirada en el <b>uso jurídico</b> de Goldschmidt.</p>
<h3 data-sub="rc-villarroel">¿Rige solo para el derecho uruguayo?</h3>
<p><b>Villarroel: no.</b> Fija el <b>sistema chileno</b> completo. Sería absurdo tener un régimen para el derecho uruguayo y otro, indeterminado, para los demás. Agrega que el Código de Bustamante (arts. 409 y 410) también busca el <b>«sentido»</b> del derecho extranjero. Así, Chile habría adoptado una <b>teoría de hecho</b>.</p>
<div class="callout yellow"><p><b>Ojo en el examen.</b> Lukas y Tomás (10/09) anotan que <b>el profesor discrepa</b>: extender el convenio a todo derecho extranjero rompería la unidad del sistema procesal y el carácter estricto de la casación. Para esa postura, la excepción vale <b>solo</b> respecto de Uruguay. Conviene exponer las dos.</p></div>`
      },
      {
        id: 'consecuencias', grupo: '2.5. El derecho extranjero', titulo: 'Las ocho consecuencias y el hecho fuera de la causa',
        html: `
<h3 data-sub="cs-ocho">Las ocho consecuencias de Cappelletti</h3>
<table class="tabla"><thead><tr><th></th><th>Si es un hecho de la causa</th><th>Si es derecho</th></tr></thead><tbody>
<tr><td><b>1. Alegación</b></td><td>Lo no alegado no existe para el proceso</td><td>Se aplica aunque nadie lo alegue</td></tr>
<tr><td><b>2. Iniciativa probatoria</b></td><td>De las partes, salvo medidas para mejor resolver</td><td>El juez investiga libremente</td></tr>
<tr><td><b>3. Acuerdo de las partes</b></td><td>Obliga al juez</td><td>No lo vincula</td></tr>
<tr><td><b>4. Medios de prueba</b></td><td>Sistema de prueba legal</td><td>Sin esas limitaciones</td></tr>
<tr><td><b>5. Hechos notorios</b></td><td>No se prueban, pero se alegan</td><td>Ni prueba ni alegación</td></tr>
<tr><td><b>6. Carga de la prueba</b></td><td>Lo no probado se tiene por inexistente</td><td>No hay carga</td></tr>
<tr><td><b>7. Preclusión</b></td><td>Precluye la oportunidad de alegar</td><td>Se puede invocar siempre</td></tr>
<tr><td><b>8. Casación en el fondo</b></td><td>No procede</td><td>Procede</td></tr>
</tbody></table>
<h3 data-sub="cs-fuera">La salida: un hecho fuera de la causa</h3>
<p>Si Chile sigue una teoría de hecho, ¿arrastra la columna izquierda? <b>No</b>. La doctrina italiana (<b>Micheli, Carnelutti</b>) distingue:</p>
<div class="grid dos">
  <div class="card"><b>Hechos de la causa</b><p>Son la materia del juicio. Integran la <b>premisa menor</b>. Se alegan y se prueban.</p></div>
  <div class="card"><b>Hechos fuera de la causa</b> (normativos)<p>Sirven para <b>resolver</b> el juicio. Integran la <b>premisa mayor</b>. Ejemplo: la costumbre mercantil (art. 4 CCom).</p></div>
</div>
<p>El derecho extranjero es de los segundos: hecho por su <b>naturaleza</b>, pero se aplica <b>como derecho</b>.</p>
<p class="small">Fuente: clase 10; Villarroel, cap. X.</p>`
      },
      {
        id: 'contenido-derecho', grupo: '2.5. El derecho extranjero', titulo: 'Alegación, prueba y contenido',
        html: `
<h3 data-sub="cd-alegacion">No requiere alegación ni prueba</h3>
<ul>
  <li>El juez lo aplica <b>de oficio</b>. El <i>iura novit curia</i> rige, pero <b>atenuado</b>: las partes colaboran y el juez investiga.</li>
  <li>El <b>acuerdo de las partes no lo obliga</b>. Si lo obligara, dos fallos podrían dar contenidos distintos a la misma ley extranjera.</li>
  <li>La remisión es al <b>sistema jurídico</b> extranjero completo, tal como se aplica allá, con su jurisprudencia y doctrina.</li>
  <li>Alegar y probar es una <b>facultad</b> de las partes, no una carga (Convención Interamericana, art. 2).</li>
</ul>
<h3 data-sub="cd-medios">Los medios del juez chileno</h3>
<table class="tabla"><thead><tr><th>Medio</th><th>Norma</th><th>Clave</th></tr></thead><tbody>
<tr><td>Informe de peritos</td><td>Art. 411 N.° 2 CPC</td><td>Facultativo</td></tr>
<tr><td>Certificación de dos abogados en ejercicio en el país</td><td>Art. 409 CDIPr</td><td>Acredita texto, vigencia y <b>sentido</b></td></tr>
<tr><td>Informe del Estado respectivo</td><td>Art. 410 CDIPr</td><td>Lo pide el tribunal</td></tr>
<tr><td>Información recíproca</td><td>Convenio con Uruguay</td><td>Entre las autoridades que designa</td></tr>
</tbody></table>
<h3 data-sub="cd-comparado">Francia y España</h3>
<ul>
  <li><b>Francia, Itraco</b> (Cass. com., 28 de junio de 2005): incumbe al <b>juez</b> investigar el contenido del derecho extranjero. Se anuló un fallo que rechazó la demanda porque la actora no probó la ley australiana.</li>
  <li><b>España, art. 281.2 LEC:</b> el derecho extranjero <b>debe probarse</b> en su contenido y vigencia, pero el tribunal puede usar todos los medios de averiguación que estime necesarios.</li>
</ul>
<p>Parten de puntos opuestos y llegan a un juez con <b>facultades propias de investigación</b>.</p>`
      },
      {
        id: 'casacion', grupo: '2.5. El derecho extranjero', titulo: 'La casación en el fondo',
        html: `
<h3 data-sub="ca-conflicto">1. Se infringe la norma de conflicto chilena</h3>
<p>Puede ocurrir de tres maneras: se aplica ley extranjera en vez de chilena, chilena en vez de extranjera, o una ley extranjera en vez de otra.</p>
<ul>
  <li><b>Norma con rango legal</b> (por ejemplo, art. 955 CC): <b>procede</b> sin duda. Se infringió una ley chilena.</li>
  <li><b>Mero principio de DIPr:</b> discutido. <b>Guzmán</b>, sí procede. La <b>Corte Suprema</b>, Duncker, Albónico y Villarroel, no: el <b>art. 767 CPC</b> exige infracción de «ley».</li>
</ul>
<h3 data-sub="ca-interpretacion">2. Se interpreta mal la ley extranjera</h3>
<p>El juez aplicó la ley correcta, pero la entendió mal. Ahí está la gran discusión:</p>
<div class="grid dos">
  <div class="card"><b>No procede</b><ul><li>El sentido de la ley extranjera es un asunto de hecho.</li><li>No se promulga ni se publica en Chile.</li><li>La Corte uniforma la ley <b>nacional</b>.</li></ul></div>
  <div class="card"><b>Procede</b><ul><li>Evita la denegación de justicia y las interpretaciones caprichosas.</li><li>El art. 767 no distingue entre ley nacional y extranjera (Albónico).</li><li>El <b>art. 412 CDIPr</b> lo admite.</li></ul></div>
</div>
<p>La jurisprudencia chilena es <b>contradictoria</b>. La Corte Suprema ha fallado que aplicar mal la ley extranjera infringe también la <b>ley nacional</b> que ordena aplicarla. En Francia no procede, salvo <b>desnaturalización</b> o falta de motivos suficientes.</p>
<div class="callout yellow"><p>La clase 10 pone a Duncker y Guzmán bajo «contra la procedencia». El manual recoge de ellos los argumentos de ambos lados (pp. 120-123) y concluye que en Chile <b>aceptan</b> el recurso Duncker y Albónico (p. 123).</p></div>
<h3 data-sub="ca-convenio">3. La solución del convenio</h3>
<p>El <b>art. 2 del convenio con Uruguay</b> hace procedentes todos los recursos de la ley del lugar del juicio. Para Villarroel vale para cualquier derecho extranjero, con un límite: la Corte controla el <b>respeto al uso extranjero</b>, no lo sustituye por su propia interpretación.</p>
<p>Según Lukas y Tomás, el profesor <b>no comparte</b> esa extensión: la excepción legal sería solo para Uruguay.</p>`
      },
      {
        id: 'derecho-inaccesible', grupo: '2.5. El derecho extranjero', titulo: 'Si no se logra conocer el derecho extranjero',
        html: `
<h3 data-sub="di-soluciones">Tres soluciones</h3>
<table class="tabla"><thead><tr><th>Solución</th><th>Quién</th><th>Razón o crítica</th></tr></thead><tbody>
<tr><td><b>Rechazar la demanda</b></td><td>Micheli, Morelli, Anzilotti</td><td>Falta el fundamento de derecho. Es muy severa.</td></tr>
<tr><td><b>Aplicar la lex fori</b></td><td>Jurisprudencia comparada; ley suiza, art. 16</td><td>Práctica, pero se aleja del derecho designado.</td></tr>
<tr><td><b>Mayor probabilidad</b></td><td>Cappelletti, Goldschmidt</td><td>Usar el derecho más <b>próximo</b>. Audit: la familia común no asegura soluciones iguales.</td></tr>
</tbody></table>
<h3 data-sub="di-chile">¿Y en Chile?</h3>
<p>El juez <b>no puede excusarse</b> de fallar. El art. 170 N.° 5 CPC le permite acudir a los <b>principios de equidad</b> a falta de ley.</p>
<div class="callout yellow"><p><b>No hay acuerdo entre las fuentes.</b> La clase 10 y <b>Villarroel</b> prefieren la <b>mayor probabilidad</b>, por ser la más fiel al convenio; la lex fori queda como último recurso. <b>Lukas y Tomás</b> prefieren la <b>lex fori o la equidad</b>, porque la asimilación tiene demasiado margen de error.</p></div>`
      },
      {
        id: 'orden-publico', grupo: '2.6.1. El orden público', titulo: 'Concepto y características',
        html: `
<h3 data-sub="op-concepto">Concepto</h3>
<p>La norma de conflicto designa una ley <b>sin conocer su contenido</b>: es un «salto en la oscuridad» (Raape). El orden público es la <b>válvula de seguridad</b>: permite no aplicar la ley extranjera competente si atenta contra los <b>principios</b> del foro.</p>
<p class="small">Lukas y Tomás atribuyen la expresión a Rabel; la clase 11 y el manual, a Raape.</p>
<h3 data-sub="op-principios">¿Disposiciones o principios?</h3>
<div class="grid dos">
  <div class="card"><b>Conjunto de disposiciones</b><p>Hay leyes del foro que descartan a la extranjera. Opera <b>a priori</b>. Se confunde con las <b>normas de policía</b>.</p></div>
  <div class="card"><b>Conjunto de principios</b> ✓<p>Importan los principios tras las leyes. Opera <b>a posteriori</b>: primero se averigua la ley extranjera y después se controla su resultado.</p></div>
</div>
<div class="callout"><p>El orden público <b>no es una lista de leyes</b>. Es un <b>juicio sobre el resultado</b> de aplicar la ley extranjera, aquí y ahora (clase 11).</p></div>
<h3 data-sub="op-caracteristicas">Características</h3>
<ol>
  <li><b>Exige perturbación del foro.</b> En Alemania (Kegel), tres requisitos: que afecte al foro, que sea <b>actual</b> y que sea <b>importante</b>. De ahí la fórmula «manifiestamente contrario».</li>
  <li><b>Es variable.</b> Se aprecia al momento del <b>litigio</b>. El divorcio en Francia: rechazado hasta 1884, solo por causales hasta 1975, luego por mutuo consentimiento.</li>
  <li><b>Es distinto del orden público interno</b> (Brocher). El interno limita la autonomía de la voluntad; el internacional frena normas extranjeras y es más <b>estrecho</b>.</li>
  <li><b>Se opone a actos de gobierno</b>, como nacionalizaciones sin indemnización.</li>
  <li><b>Procede en todas las materias.</b></li>
</ol>
<h3 data-sub="op-alcance">Alcance según Mayer</h3>
<ul>
  <li><b>Derecho natural:</b> principios universales. Ejemplo: leyes que privan de derechos por la raza.</li>
  <li><b>Fundamentos políticos y sociales del foro:</b> aunque no sean universales. Ejemplo: el carácter laico o religioso.</li>
  <li><b>Política legislativa:</b> contingente. Ejemplo: los plazos para investigar la paternidad.</li>
</ul>`
      },
      {
        id: 'op-efectos', grupo: '2.6.1. El orden público', titulo: 'Efectos',
        html: `
<h3 data-sub="op-negpos">Efecto negativo y efecto positivo</h3>
<div class="flow"><div class="node r">Efecto negativo<small>no se aplica la ley extranjera</small></div><div class="arrow">→</div><div class="node">¿Queda un vacío?</div><div class="arrow">→</div><div class="node y">Efecto positivo<small>se aplica otro derecho</small></div></div>
<p>A veces basta el negativo: si se rechaza la poligamia, no hay laguna que llenar. Otras veces hay que reemplazar. ¿Con qué?</p>
<table class="tabla"><thead><tr><th>Solución</th><th>Quién</th><th>Cómo opera</th></tr></thead><tbody>
<tr><td><b>Sustitución por la lex fori</b></td><td>Batiffol y Lagarde, Loussouarn y Bourel, Mayer</td><td>Rige la ley del foro. Se discute si solo en lo indispensable o en todo el litigio, para evitar un «traje de arlequín».</td></tr>
<tr><td><b>Adaptación del derecho extranjero</b></td><td>Tribunal alemán; <b>Villarroel</b></td><td>La ley suiza hacía <b>imprescriptible</b> una obligación. Se aplicó el plazo más largo del propio derecho suizo. Batiffol y Lagarde la llaman «bastarda».</td></tr>
</tbody></table>
<h3 data-sub="op-atenuado">Efecto atenuado</h3>
<p>No es lo mismo <b>adquirir</b> un derecho en el foro que <b>reconocer</b> uno ya adquirido en el extranjero. En el segundo caso, el orden público reacciona con menos fuerza.</p>
<p><b>Ejemplo:</b> un matrimonio poligámico no puede celebrarse en Chile, pero pueden reconocerse sus efectos en <b>alimentos y filiación</b>. La jurisprudencia chilena de exequátur usa este concepto.</p>
<p><b>Límite:</b> en Francia, la expropiación sin indemnización no recibe ni siquiera efecto atenuado.</p>
<h3 data-sub="op-tratados">Orden público y tratados</h3>
<p>Que la ley extranjera se aplique por un <b>tratado</b> no impide oponerle el orden público. Ningún Estado aceptó en bloque la legislación, presente y futura, de los demás.</p>`
      },
      {
        id: 'op-chile', grupo: '2.6.1. El orden público', titulo: 'El orden público en Chile',
        html: `
<h3 data-sub="op-cs">La definición de la Corte Suprema (1964)</h3>
<div class="cita">«Conjunto de disposiciones establecidas por el legislador en resguardo de los intereses superiores de la colectividad o de la moral social».<span class="fuente">Corte Suprema, 1964, citada en la clase 11</span></div>
<p><b>Crítica:</b> habla de <b>disposiciones</b> y no de principios. Así se confunde con las normas de policía.</p>
<h3 data-sub="op-leyes">Las normas</h3>
<ul>
  <li><b>Art. 83 inc. 3 LMC:</b> «En ningún caso tendrá valor en Chile el divorcio que no haya sido declarado por resolución judicial o que de otra manera se oponga al orden público chileno». Es una referencia legal <b>expresa</b>.</li>
  <li><b>Antiguos arts. 120 y 121 CC:</b> el divorcio extranjero se reconocía, pero no habilitaba para casarse en Chile si el matrimonio no hubiera podido disolverse según la ley chilena. Es un ejemplo de <b>efecto atenuado</b> anterior a 2004.</li>
  <li><b>Art. 5 de la Convención Interamericana sobre Normas Generales:</b> habla de ley «manifiestamente contraria a los <b>principios</b> de su orden público». Según Lukas y Tomás y el manual, no está ratificada por Chile.</li>
</ul>
<p>Otros usos en la Parte Especial: <a href="#/u/pe3">orden público permisivo y prohibitivo</a> en el matrimonio.</p>
<p>Lukas y Tomás agregan otro ejemplo de efecto atenuado: los matrimonios entre personas del mismo sexo celebrados en el extranjero, reconocidos como <b>acuerdo de unión civil</b> antes de la ley de matrimonio igualitario.</p>`
      },
      {
        id: 'fraude', grupo: '2.6.2. El fraude a la ley', titulo: 'Concepto y caso Bauffremont',
        html: `
<h3 data-sub="fr-concepto">Concepto y fundamento</h3>
<p>Es la <b>alteración maliciosa del hecho que subyace en el factor de conexión</b>, para <b>eludir una ley imperativa</b>. Cada acto es lícito; lo que falla es la sinceridad de la intención.</p>
<div class="grid dos">
  <div class="card"><b>Orden público</b><p>El reproche es a la <b>ley extranjera</b>.</p></div>
  <div class="card"><b>Fraude a la ley</b><p>El reproche es a la <b>conducta de las partes</b>.</p></div>
</div>
<p><b>Fundamento:</b> lo indisponible no puede volverse disponible. Si no, las leyes imperativas serían facultativas.</p>
<p>Es <b>excepcional</b>: la buena fe se presume. Es de elaboración francesa. Inglaterra y Alemania son reacias a sancionarlo.</p>
<h3 data-sub="fr-bauffremont">Princesa de Bauffremont (1878)</h3>
<div class="flow"><div class="node">Casada con un oficial francés<small>Francia no admite el divorcio</small></div><div class="arrow">→</div><div class="node">Se naturaliza en Sajonia-Altenburgo<small>1875</small></div><div class="arrow">→</div><div class="node">Se divorcia<small>y se casa con el príncipe Bibesco</small></div><div class="arrow">→</div><div class="node r">Casación francesa<small>actos inoponibles al marido</small></div></div>
<p>La Corte sostuvo que la naturalización se obtuvo «con el único fin de escapar a la prohibición de la ley francesa». La sanción fue la <b>inoponibilidad</b>, no la nulidad del cambio de nacionalidad.</p>
<p class="small">Cass. civ., 18 de marzo de 1878. Lukas y Tomás escriben «Bofremont».</p>`
      },
      {
        id: 'fraude-requisitos', grupo: '2.6.2. El fraude a la ley', titulo: 'Requisitos y nociones afines',
        html: `
<h3 data-sub="fr-alteracion">1. Alterar el hecho por un procedimiento regular</h3>
<p>El cambio es <b>lícito</b>. El factor debe depender de la voluntad:</p>
<ul>
  <li><b>Estatuto personal:</b> cambiar de nacionalidad o domicilio para divorciarse.</li>
  <li><b>Estatuto real:</b> solo <b>muebles</b>. Pero un inmueble puede «convertirse» en mueble: en el caso <b>Caron</b> (1985) se aportó a una sociedad estadounidense para tener acciones y desheredar a los hijos.</li>
  <li><b>Actos:</b> casarse fuera para eludir la publicidad (forma) o elegir una ley para escapar a prohibiciones (fondo).</li>
</ul>
<h3 data-sub="fr-intencion">2. Intención fraudulenta</h3>
<p>Es lo más difícil de probar, y prueba <b>quien alega</b>. Goldschmidt da dos indicios:</p>
<ul>
  <li><b>Expansión espacial:</b> actuar en un país donde no se puede justificar la presencia.</li>
  <li><b>Contracción temporal:</b> actuar aceleradamente.</li>
</ul>
<h3 data-sub="fr-imperativa">3. Ley defraudada imperativa</h3>
<p>Si la ley eludida es <b>supletoria</b>, no hay fraude. Puede ser la <b>lex fori</b> o una <b>ley extranjera</b>.</p>
<h3 data-sub="fr-afines">Nociones afines</h3>
<table class="tabla"><thead><tr><th>Noción</th><th>Diferencia con el fraude</th></tr></thead><tbody>
<tr><td><b>Orden público</b></td><td>Reprocha el contenido de la ley, no la conducta.</td></tr>
<tr><td><b>Simulación</b></td><td>El cambio no existe. En el fraude existe, pero no es sincero.</td></tr>
<tr><td><b>Abuso del derecho</b></td><td>Busca perjudicar a alguien. Si se define como eludir el fin social de la norma, se confunden (Maury).</td></tr>
<tr><td><b>Forum shopping</b></td><td>Busca una <b>sentencia</b>, usando los factores de jurisdicción. El fraude busca una <b>ley</b>.</td></tr>
</tbody></table>`
      },
      {
        id: 'fraude-efectos', grupo: '2.6.2. El fraude a la ley', titulo: 'Sanción, críticas y Chile',
        html: `
<h3 data-sub="fr-sancion">La sanción: inoponibilidad</h3>
<p>Su alcance depende de <b>quién mira</b>:</p>
<ul>
  <li><b>País víctima.</b> Dos tesis. Batiffol y Lagarde: se desconoce <b>todo</b>, también el cambio (acto medio); si no, quien se nacionaliza inglés para divorciarse sería el único inglés que no puede hacerlo. Goldschmidt: se reconoce el cambio y solo se elimina la <b>consecuencia buscada</b> (acto fin).</li>
  <li><b>País cuya ley se invoca.</b> Difícilmente dejará de aplicar su propia ley.</li>
  <li><b>Terceros países.</b> Si el fraude se une al orden público, se restablece la ley eludida solo cuando armoniza con el orden público del foro. Si es autónomo, se aplica en todo caso, con tal que no lo contraríe.</li>
</ul>
<h3 data-sub="fr-criticas">Críticas y subsidiariedad</h3>
<ul>
  <li>Los móviles humanos son una mezcla muy compleja (Lepaulle).</li>
  <li>Perturba los negocios, donde es normal buscar la ley más favorable.</li>
  <li>No está claro si alcanza al acto medio (Niederer).</li>
  <li>El mismo resultado se logra con otras instituciones.</li>
</ul>
<p><b>Villarroel:</b> si sirven ambos, es preferible el <b>orden público</b>, porque no exige probar la intención. El fraude es <b>subsidiario</b>.</p>
<h3 data-sub="fr-chile">El fraude en Chile</h3>
<p><b>Art. 83 inc. 4 LMC:</b> «Tampoco se reconocerá valor a las sentencias obtenidas en fraude a la ley». Presume fraude si el divorcio se declaró fuera de Chile pese a que los cónyuges tuvieron domicilio aquí:</p>
<ul>
  <li>en cualquiera de los <b>3 años</b> anteriores a la sentencia, si <b>concuerdan</b> en que la convivencia cesó a lo menos ese lapso;</li>
  <li>en cualquiera de los <b>5 años</b> anteriores, si <b>discrepan</b> sobre ese plazo.</li>
</ul>
<p>Lukas y Tomás recogen una crítica: lo que la ley describe es, en rigor, <b>forum shopping</b>. Más en <a href="#/u/pe3">Matrimonio transfronterizo</a>.</p>
<h3 data-sub="fr-caso">El caso de clases, en dos variantes</h3>
<table class="tabla"><thead><tr><th>Variante</th><th>Instrumento</th></tr></thead><tbody>
<tr><td><b>A.</b> La ley del último domicilio excluye a la <b>hija por su sexo</b>.</td><td><b>Orden público.</b> El reproche es al contenido. Después se discute el efecto positivo: lex fori o adaptación.</td></tr>
<tr><td><b>B.</b> Vivió 30 años en Chile y <b>diez meses antes de morir</b> se trasladó a un Estado con plena libertad de testar, dejando todos sus bienes aquí.</td><td><b>Fraude a la ley.</b> Hay expansión espacial y contracción temporal, y se eluden asignaciones forzosas. Antes conviene ver si el <b>art. 998 CC</b> ya lo resuelve.</td></tr>
</tbody></table>
<p class="small">Fuente: clase 11; Villarroel, cap. XII.</p>`
      }
    ],

    interactivos: [
      {
        id: 'hecho-derecho', titulo: '¿Hecho de la causa o derecho?', seccion: 'consecuencias',
        descripcion: 'Cada consecuencia procesal corresponde a una forma de entender el derecho extranjero. Clasifícala.',
        montar: function (el) {
          clasificar(el, { h: 'Si fuera hecho de la causa', d: 'Si fuera derecho' }, [
            ['El acuerdo de las partes sobre su contenido obliga al juez.', 'h', 'Los hechos solo se prueban si son controvertidos.'],
            ['El juez lo aplica aunque nadie lo invoque.', 'd', 'Iura novit curia.'],
            ['Si no se prueba, se tiene por inexistente.', 'h', 'Es la regla de la carga de la prueba.'],
            ['Las partes pueden invocarlo en cualquier momento del juicio.', 'd', 'No hay preclusión para las normas.'],
            ['Su errónea interpretación permite la casación en el fondo.', 'd', 'La casación no revisa los hechos.']
          ]);
        }
      },
      {
        id: 'op-o-fraude', titulo: '¿Orden público, fraude u otra figura?', seccion: 'fraude-requisitos',
        descripcion: 'Lee el caso y elige la figura que corresponde.',
        montar: function (el) {
          clasificar(el, { o: 'Orden público', f: 'Fraude a la ley', s: 'Simulación', j: 'Forum shopping' }, [
            ['La ley designada excluye a las hijas de la herencia.', 'o', 'El reproche es al contenido de la ley.'],
            ['Una persona cambia efectivamente de nacionalidad solo para poder divorciarse.', 'f', 'El cambio es real y regular, pero no sincero.'],
            ['Una persona declara un domicilio en otro país, pero nunca se trasladó.', 's', 'El cambio no existió.'],
            ['Las partes litigan en un país sin vínculos con ellas para obtener una sentencia favorable.', 'j', 'Maniobran con los factores de jurisdicción.'],
            ['Un inmueble se aporta a una sociedad extranjera para eludir la reserva de los hijos.', 'f', 'Es el caso Caron (1985).'],
            ['La ley extranjera priva de derechos por la raza.', 'o', 'Atenta contra principios de derecho natural (Mayer).']
          ]);
        }
      },
      {
        id: 'presuncion-83', titulo: 'La presunción de fraude del art. 83 LMC', seccion: 'fraude-efectos',
        descripcion: 'Indica si los cónyuges concuerdan en el cese de la convivencia y cuántos años antes de la sentencia extranjera tuvieron su último domicilio en Chile.',
        montar: function (el) {
          var acuerdo = true, anios = 4;
          function pintar() {
            var tope = acuerdo ? 3 : 5, hay = anios <= tope;
            el.innerHTML = '<div class="opciones-chip"><button data-a="1"' + (acuerdo ? ' class="activo"' : '') + '>Concuerdan</button><button data-a="0"' + (!acuerdo ? ' class="activo"' : '') + '>Discrepan</button></div>' +
              '<label style="display:block;margin:14px 0"><b>Domicilio en Chile hasta ' + anios + ' año' + (anios === 1 ? '' : 's') + ' antes de la sentencia</b><input type="range" min="1" max="7" value="' + anios + '" style="width:100%" data-n></label>' +
              '<div class="resultado ' + (hay ? 'mal' : 'ok') + '"><b>' + (hay ? 'Se presume el fraude.' : 'No opera esta presunción.') + '</b> Si ' + (acuerdo ? 'concuerdan' : 'discrepan') + ', la ley mira los ' + tope + ' años anteriores a la sentencia.</div><p class="small">Se supone que el divorcio se declaró en el extranjero y que los dos cónyuges tuvieron domicilio en Chile. El acuerdo es sobre que la convivencia cesó a lo menos ese lapso.</p>';
            el.querySelectorAll('[data-a]').forEach(function (b) { b.onclick = function () { acuerdo = b.dataset.a === '1'; pintar(); }; });
            el.querySelector('[data-n]').onchange = function () { anios = +this.value; pintar(); };
          }
          pintar();
        }
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'naturaleza', sub: 'nt-problema', enunciado: '¿Por qué importa saber si el derecho extranjero es hecho o derecho para el juez del foro?', opciones: ['Porque de ello depende, tradicionalmente, su régimen procesal: alegación, prueba y casación', 'Porque determina qué país es competente', 'Porque fija el factor de conexión', 'Porque define si hay reenvío'], correcta: 0, explicacion: 'Clase 9, lámina 4.' },
      { tipo: 'alternativas', seccion: 'naturaleza', sub: 'nt-hecho', enunciado: '¿Qué objeción se hace a la teoría de los vested rights?', opciones: ['No explica los casos en que la ley extranjera crea una situación nueva', 'Obliga al juez a nacionalizar la ley extranjera', 'Impide reconocer derechos adquiridos', 'Exige siempre informe de peritos'], correcta: 0, explicacion: 'El ejemplo es el reconocimiento de paternidad: no hay un derecho preexistente que reconocer (clase 9).' },
      { tipo: 'alternativas', seccion: 'naturaleza', sub: 'nt-hecho', enunciado: 'Según el uso jurídico de Goldschmidt, ¿qué hace el juez con el derecho extranjero?', opciones: ['Imita la sentencia probable del juez extranjero', 'Lo incorpora a la ley del foro', 'Lo interpreta con los principios del foro', 'Reconoce derechos adquiridos'], correcta: 0, explicacion: 'Somos «arquitectos» del derecho propio y «fotógrafos» del extranjero.' },
      { tipo: 'relacionar', seccion: 'naturaleza', sub: 'nt-derecho', enunciado: 'Relaciona cada teoría de derecho con su idea.', pares: [['Teoría del derecho extranjero', 'No se incorpora y sigue siendo extranjero'], ['Recepción material', 'Se incorpora y pierde su carácter extranjero'], ['Recepción formal', 'Se incorpora, pero conserva su sentido de origen']], explicacion: 'Clase 9, lámina 7.' },
      { tipo: 'alternativas', seccion: 'regimen-chile', sub: 'rc-antes', enunciado: '¿Cómo se refuta el argumento basado en el art. 411 N.° 2 CPC?', opciones: ['La norma dice «podrá»: oír peritos es facultativo y no libera al juez de investigar', 'La norma fue derogada en 1985', 'La norma solo se aplica al derecho uruguayo', 'Los peritos solo informan sobre hechos'], correcta: 0, explicacion: 'La comisión revisora cambió «deberá» por «podrá» (clase 9).' },
      { tipo: 'alternativas', seccion: 'regimen-chile', sub: 'rc-convenio', enunciado: '¿Qué ordena el art. 1 del convenio entre Chile y Uruguay?', opciones: ['Aplicar el derecho extranjero tal como lo harían los jueces del Estado al que pertenece', 'Aplicar el derecho extranjero solo si se prueba', 'Aplicar la lex fori si las partes callan', 'Pedir siempre un informe diplomático'], correcta: 0, explicacion: 'Recoge la teoría del uso jurídico, por medio del art. 2 de la Convención Interamericana.' },
      { tipo: 'alternativas', seccion: 'regimen-chile', sub: 'rc-villarroel', enunciado: '¿Qué sostiene Villarroel sobre el convenio con Uruguay?', opciones: ['Que fija el sistema chileno para todo derecho extranjero', 'Que rige solo para el derecho uruguayo', 'Que quedó sin efecto por el Código de Bustamante', 'Que adopta la recepción material'], correcta: 0, explicacion: 'Lo contrario dejaría un régimen para Uruguay y otro indeterminado para el resto. Según Lukas y Tomás, el profesor discrepa de esa extensión.' },
      { tipo: 'alternativas', seccion: 'consecuencias', sub: 'cs-ocho', enunciado: 'Si el derecho extranjero fuera un hecho de la causa, ¿qué pasaría si las partes acuerdan su contenido?', opciones: ['El acuerdo obligaría al juez', 'El acuerdo sería nulo', 'El juez debería pedir peritos', 'Procedería la casación en el fondo'], correcta: 0, explicacion: 'Es la tercera consecuencia del cuadro de Cappelletti.' },
      { tipo: 'alternativas', seccion: 'consecuencias', sub: 'cs-fuera', enunciado: '¿Qué es un hecho «fuera de la causa»?', opciones: ['Un hecho que sirve de norma para resolver el juicio e integra la premisa mayor', 'Un hecho ocurrido en el extranjero', 'Un hecho que las partes olvidaron alegar', 'Un hecho notorio'], correcta: 0, explicacion: 'Micheli lo llama hecho normativo. Ejemplo chileno: la costumbre mercantil (art. 4 CCom).' },
      { tipo: 'vf', seccion: 'consecuencias', sub: 'cs-fuera', enunciado: 'Para Villarroel, como el convenio sigue una teoría de hecho, el derecho extranjero debe alegarse y probarse en Chile como cualquier hecho del juicio.', respuesta: false, explicacion: 'Es un hecho fuera de la causa: se asimila al derecho en su forma de aplicación.' },
      { tipo: 'vf', seccion: 'contenido-derecho', sub: 'cd-alegacion', enunciado: 'Según la clase 10, la alegación del derecho extranjero es una facultad de las partes y no una carga.', respuesta: true, explicacion: 'Coincide con el art. 2 de la Convención Interamericana: «sin perjuicio de que las partes puedan alegar y probar».' },
      { tipo: 'alternativas', seccion: 'contenido-derecho', sub: 'cd-medios', enunciado: '¿Qué medio contempla el art. 409 del Código de Bustamante?', opciones: ['La certificación de dos abogados en ejercicio en el país de cuya legislación se trate', 'El informe de tres peritos chilenos', 'La confesión de la parte contraria', 'Un informe de la Corte Suprema'], correcta: 0, explicacion: 'Permite justificar texto, vigencia y sentido. El art. 410 permite pedir informe al Estado.' },
      { tipo: 'alternativas', seccion: 'contenido-derecho', sub: 'cd-comparado', enunciado: '¿Qué resolvió la Corte de Casación francesa en Itraco (2005)?', opciones: ['Que incumbe al juez investigar el contenido del derecho extranjero aplicable', 'Que el derecho extranjero lo prueba siempre quien lo invoca', 'Que debe aplicarse la ley francesa si falta prueba', 'Que procede siempre la casación por error en la ley extranjera'], correcta: 0, explicacion: 'Anuló un fallo que rechazó la demanda porque la actora no probó la ley australiana.' },
      { tipo: 'alternativas', seccion: 'casacion', sub: 'ca-conflicto', enunciado: 'El tribunal aplica la ley chilena a una sucesión que el art. 955 CC somete a la ley alemana. ¿Procede la casación en el fondo?', opciones: ['Sí, porque se infringió una norma de conflicto chilena con rango legal', 'No, porque la ley alemana es un hecho', 'No, porque la sucesión es materia de hecho', 'Solo si Alemania lo solicita'], correcta: 0, explicacion: 'Es el mismo ejemplo de la clase 10, lámina 10.' },
      { tipo: 'alternativas', seccion: 'casacion', sub: 'ca-conflicto', enunciado: 'Se infringe un mero principio de DIPr, sin rango legal. ¿Qué ha resuelto de modo uniforme la Corte Suprema?', opciones: ['Que no procede la casación en el fondo, porque exige infracción de ley', 'Que procede siempre', 'Que procede solo en materia contractual', 'Que debe resolverlo un árbitro'], correcta: 0, explicacion: 'Art. 767 CPC. Guzmán opina lo contrario; Duncker, Albónico y Villarroel comparten el criterio de la Corte.' },
      { tipo: 'alternativas', seccion: 'casacion', sub: 'ca-interpretacion', enunciado: '¿Cuál es un argumento para negar la casación por errónea interpretación de la ley extranjera?', opciones: ['Que la Corte fue instituida para uniformar la aplicación de la ley nacional', 'Que el art. 412 del Código de Bustamante la prohíbe', 'Que el art. 767 CPC menciona la ley extranjera', 'Que la ley extranjera siempre contraría el orden público'], correcta: 0, explicacion: 'También se dice que no se publica en Chile. El art. 412 CDIPr, en cambio, admite el recurso.' },
      { tipo: 'alternativas', seccion: 'casacion', sub: 'ca-convenio', enunciado: 'Según la solución que Villarroel extrae del convenio, ¿qué controla la Corte Suprema?', opciones: ['Que se haya respetado el uso extranjero', 'Que la ley extranjera sea justa', 'Que la ley extranjera esté traducida', 'Que su propia interpretación prevalezca sobre la extranjera'], correcta: 0, explicacion: 'Controla el respeto al uso extranjero, no lo sustituye (clase 10, lámina 12).' },
      { tipo: 'relacionar', seccion: 'derecho-inaccesible', sub: 'di-soluciones', enunciado: 'No se logra conocer el derecho extranjero. Relaciona solución y autor o norma.', pares: [['Rechazo de la demanda', 'Micheli y Morelli'], ['Lex fori', 'Ley suiza de DIPr, art. 16'], ['Mayor probabilidad', 'Cappelletti y Goldschmidt']], explicacion: 'Clase 10, lámina 13.' },
      { tipo: 'alternativas', seccion: 'derecho-inaccesible', sub: 'di-chile', enunciado: '¿Por qué Villarroel prefiere la mayor probabilidad?', opciones: ['Porque acerca la sentencia a la que dictaría el juez extranjero, como pide el convenio', 'Porque es la más rápida', 'Porque la ordena el art. 170 CPC', 'Porque las familias jurídicas tienen siempre las mismas reglas'], correcta: 0, explicacion: 'La lex fori queda como último recurso. Lukas y Tomás prefieren la lex fori o la equidad.' },
      { tipo: 'alternativas', seccion: 'orden-publico', sub: 'op-concepto', enunciado: '¿Qué quiere decir que la norma de conflicto es un «salto en la oscuridad»?', opciones: ['Que designa una ley sin conocer su contenido', 'Que no indica un factor de conexión', 'Que depende de la voluntad de las partes', 'Que carece de rango legal'], correcta: 0, explicacion: 'La expresión es de Raape según la clase 11. El orden público es la válvula de seguridad.' },
      { tipo: 'alternativas', seccion: 'orden-publico', sub: 'op-principios', enunciado: 'Si el orden público es un conjunto de principios, ¿cuándo opera?', opciones: ['A posteriori, después de averiguar el derecho extranjero', 'A priori, antes de consultar la norma de conflicto', 'Solo en el exequátur', 'Solo a petición del Estado extranjero'], correcta: 0, explicacion: 'Operar a priori es propio de las normas de policía.' },
      { tipo: 'alternativas', seccion: 'orden-publico', sub: 'op-caracteristicas', enunciado: '¿En qué momento se aprecia el orden público?', opciones: ['Al momento del litigio', 'Al celebrarse el acto', 'Al dictarse la ley extranjera', 'Al nacer las partes'], correcta: 0, explicacion: 'Es variable. El divorcio en Francia pasó de rechazado a admitido por mutuo consentimiento.' },
      { tipo: 'vf', seccion: 'orden-publico', sub: 'op-caracteristicas', enunciado: 'El orden público internacional es más amplio que el orden público interno.', respuesta: false, explicacion: 'Es más estrecho: solo frena las normas extranjeras que chocan con los principios del foro (Brocher).' },
      { tipo: 'relacionar', seccion: 'orden-publico', sub: 'op-alcance', enunciado: 'Relaciona los tres órdenes de principios de Mayer con su ejemplo.', pares: [['Derecho natural', 'Ley que priva de derechos por la raza'], ['Fundamentos políticos y sociales', 'Carácter laico o religioso del foro'], ['Política legislativa', 'Plazos para investigar la paternidad']], explicacion: 'Clase 11, lámina 7.' },
      { tipo: 'alternativas', seccion: 'op-efectos', sub: 'op-negpos', enunciado: 'Un tribunal alemán rechaza la imprescriptibilidad de la ley suiza y aplica el plazo más largo de la propia ley suiza. ¿Qué solución usó?', opciones: ['Adaptación del derecho extranjero', 'Sustitución por la lex fori', 'Efecto atenuado', 'Reenvío de primer grado'], correcta: 0, explicacion: 'Villarroel la prefiere; Batiffol y Lagarde la llaman «bastarda».' },
      { tipo: 'alternativas', seccion: 'op-efectos', sub: 'op-atenuado', enunciado: '¿Cuál es un ejemplo de efecto atenuado?', opciones: ['Reconocer alimentos derivados de un matrimonio poligámico celebrado en el extranjero', 'Celebrar en Chile un matrimonio poligámico', 'Negar todo efecto a una sentencia extranjera', 'Aplicar la lex fori a todo el litigio'], correcta: 0, explicacion: 'Reconocer lo ya adquirido perturba menos que constituirlo en el foro.' },
      { tipo: 'vf', seccion: 'op-efectos', sub: 'op-tratados', enunciado: 'Si la ley extranjera se aplica en virtud de un tratado, el juez no puede oponerle el orden público.', respuesta: false, explicacion: 'El tratado no supone aceptar en bloque la legislación de los demás Estados (clase 11).' },
      { tipo: 'alternativas', seccion: 'op-chile', sub: 'op-cs', enunciado: '¿Qué se critica a la definición de orden público de la Corte Suprema de 1964?', opciones: ['Que lo concibe como un conjunto de disposiciones y no de principios', 'Que lo limita al derecho de familia', 'Que niega su carácter excepcional', 'Que exige un tratado'], correcta: 0, explicacion: 'Así se confunde con las normas de policía.' },
      { tipo: 'alternativas', seccion: 'op-chile', sub: 'op-leyes', enunciado: '¿Qué norma chilena contiene una referencia expresa al orden público frente a un divorcio extranjero?', opciones: ['El art. 83 inc. 3 de la Ley de Matrimonio Civil', 'El art. 955 del Código Civil', 'El art. 411 N.° 2 del CPC', 'El art. 4 del Código de Comercio'], correcta: 0, explicacion: 'Niega valor al divorcio no declarado judicialmente o que se oponga al orden público chileno.' },
      { tipo: 'alternativas', seccion: 'fraude', sub: 'fr-concepto', enunciado: '¿Contra qué se dirige el reproche en el fraude a la ley?', opciones: ['Contra la conducta de las partes', 'Contra el contenido de la ley extranjera', 'Contra el juez extranjero', 'Contra la norma de conflicto'], correcta: 0, explicacion: 'En el orden público, el reproche es al ordenamiento extranjero.' },
      { tipo: 'alternativas', seccion: 'fraude', sub: 'fr-bauffremont', enunciado: '¿Qué sanción aplicó la Corte de Casación en el caso Bauffremont?', opciones: ['La inoponibilidad de los actos al primer marido', 'La nulidad de la naturalización sajona', 'La expulsión de la princesa', 'La aplicación de la ley rumana'], correcta: 0, explicacion: 'Los actos en fraude a la ley francesa no eran oponibles al príncipe de Bauffremont (1878).' },
      { tipo: 'alternativas', seccion: 'fraude-requisitos', sub: 'fr-alteracion', enunciado: 'En el caso Caron, ¿cómo se alteró el hecho que subyace en el factor de conexión?', opciones: ['Se aportó el inmueble a una sociedad, para convertirlo en acciones', 'Se trasladó el inmueble a otro país', 'Se cambió la nacionalidad de los hijos', 'Se falsificó el testamento'], correcta: 0, explicacion: 'Las acciones son muebles. Se buscaba desheredar a los hijos (Cass., 20 de marzo de 1985).' },
      { tipo: 'alternativas', seccion: 'fraude-requisitos', sub: 'fr-intencion', enunciado: '¿Qué significa la «contracción temporal» como indicio de fraude?', opciones: ['Que las partes actúan aceleradamente', 'Que actúan en un país sin justificación', 'Que el plazo de prescripción se acorta', 'Que la ley extranjera es reciente'], correcta: 0, explicacion: 'La presencia injustificada en otro país es la expansión espacial (Goldschmidt).' },
      { tipo: 'vf', seccion: 'fraude-requisitos', sub: 'fr-imperativa', enunciado: 'Puede haber fraude aunque la ley eludida sea supletoria de la voluntad de las partes.', respuesta: false, explicacion: 'La ley eludida debe ser imperativa. Si es supletoria, predomina la voluntad.' },
      { tipo: 'alternativas', seccion: 'fraude-requisitos', sub: 'fr-afines', enunciado: '¿Cómo se distingue la simulación del fraude a la ley?', opciones: ['En la simulación el cambio no se realiza; en el fraude existe, pero no es sincero', 'En la simulación el cambio es real; en el fraude no', 'La simulación solo afecta a inmuebles', 'El fraude no exige intención'], correcta: 0, explicacion: 'Clase 11, lámina 14.' },
      { tipo: 'alternativas', seccion: 'fraude-efectos', sub: 'fr-sancion', enunciado: 'Para Goldschmidt, ¿qué debe desconocer el país víctima del fraude?', opciones: ['Solo la consecuencia perseguida, no el cambio de nacionalidad', 'Todos los actos, incluida la naturalización', 'Nada, porque los actos son lícitos', 'La competencia del tribunal extranjero'], correcta: 0, explicacion: 'Ningún Estado puede negar validez a la naturalización otorgada por otro. Batiffol y Lagarde desconocen todo.' },
      { tipo: 'alternativas', seccion: 'fraude-efectos', sub: 'fr-criticas', enunciado: '¿Por qué Villarroel prefiere el orden público cuando ambas excepciones sirven?', opciones: ['Porque no exige probar la intención', 'Porque tiene una sanción más grave', 'Porque opera a priori', 'Porque el fraude fue derogado en Chile'], correcta: 0, explicacion: 'Por eso el fraude queda como subsidiario.' },
      { tipo: 'alternativas', seccion: 'fraude-efectos', sub: 'fr-chile', enunciado: 'Los cónyuges discrepan sobre el plazo del cese de la convivencia. ¿Cuántos años anteriores a la sentencia extranjera mira el art. 83 LMC para presumir el fraude?', opciones: ['Cinco', 'Uno', 'Tres', 'Diez'], correcta: 0, explicacion: 'Tres años si concuerdan; cinco si discrepan.' },
      { tipo: 'alternativas', seccion: 'fraude-efectos', sub: 'fr-caso', enunciado: 'Una persona vivió 30 años en Chile y, diez meses antes de morir, se trasladó a un país de plena libertad de testar, donde testó a favor de un tercero. Dejó todos sus bienes en Chile. ¿Qué excepción plantea el caso?', opciones: ['Fraude a la ley', 'Orden público por discriminación', 'Reenvío', 'Litispendencia internacional'], correcta: 0, explicacion: 'Hay expansión espacial y contracción temporal. Antes conviene revisar si el art. 998 CC ya resuelve el caso (clase 11).' },
      { tipo: 'oral', seccion: 'naturaleza', sub: 'nt-derecho', enunciado: '¿Cuál es la naturaleza del derecho extranjero? Explique las teorías.', puntos: ['Hecho: vested rights y su objeción.', 'Hecho: uso jurídico de Goldschmidt, imitación.', 'Derecho: teoría del derecho extranjero.', 'Incorporación material y formal, con sus críticas.', 'Convergencia entre uso jurídico y recepción formal.'], norma: 'Clase 9; Villarroel, cap. IX' },
      { tipo: 'oral', seccion: 'regimen-chile', sub: 'rc-convenio', enunciado: '¿Cómo aplica un juez chileno el derecho extranjero? ¿Debe alegarse y probarse?', puntos: ['Discusión anterior a 1985: arts. 411 N.° 2 y 160 CPC, y Lira.', 'Convenio con Uruguay: aplicar como lo haría el juez extranjero.', 'Villarroel lo extiende a todo derecho extranjero; según Lukas y Tomás, el profesor discrepa.', 'Hecho fuera de la causa: no requiere alegación ni prueba.', 'Medios: peritos, arts. 409 y 410 CDIPr, información del convenio.'], norma: 'Convenio Chile–Uruguay, arts. 1 y 2; art. 411 N.° 2 CPC; arts. 409-410 CDIPr' },
      { tipo: 'oral', seccion: 'casacion', sub: 'ca-interpretacion', enunciado: '¿Procede la casación en el fondo en materia de derecho extranjero?', puntos: ['Norma de conflicto con rango legal: procede.', 'Principio de DIPr: Guzmán sí; Corte Suprema no (art. 767 CPC).', 'Ley extranjera mal interpretada: argumentos a favor y en contra; art. 412 CDIPr.', 'Convenio, art. 2: control limitado al respeto del uso extranjero.', 'Discusión sobre si vale más allá de Uruguay.'], norma: 'Art. 767 CPC; art. 412 CDIPr; convenio, art. 2' },
      { tipo: 'oral', seccion: 'derecho-inaccesible', sub: 'di-soluciones', enunciado: '¿Qué hace el juez si no logra conocer el contenido del derecho extranjero?', puntos: ['Rechazo de la demanda: Micheli, Morelli, Anzilotti.', 'Lex fori: ley suiza.', 'Mayor probabilidad: Cappelletti y Goldschmidt; crítica de Audit.', 'Villarroel prefiere la mayor probabilidad; Lukas y Tomás, la lex fori o la equidad.', 'Art. 170 N.° 5 CPC: no puede excusarse de fallar.'], norma: 'Clase 10; art. 170 N.° 5 CPC' },
      { tipo: 'oral', seccion: 'orden-publico', sub: 'op-concepto', enunciado: 'Explique la excepción de orden público: concepto, características y efectos.', puntos: ['Excepción frente a una ley extranjera que atenta contra los principios del foro.', 'Principios y no disposiciones: opera a posteriori.', 'Perturbación actual e importante; variable; distinto del interno.', 'Efecto negativo y positivo: sustitución o adaptación.', 'Efecto atenuado.', 'Chile: Corte Suprema 1964 y art. 83 inc. 3 LMC.'], norma: 'Clase 11; Villarroel, cap. XI; art. 83 LMC' },
      { tipo: 'oral', seccion: 'fraude-requisitos', sub: 'fr-alteracion', enunciado: 'Explique el fraude a la ley: concepto, requisitos y sanción. Use el caso Bauffremont.', puntos: ['Alteración maliciosa del hecho que subyace en el factor de conexión.', 'Requisitos: cambio regular, intención y ley imperativa.', 'Indicios: expansión espacial y contracción temporal.', 'Bauffremont: naturalización, divorcio y nuevo matrimonio; inoponibilidad.', 'Dos tesis sobre el alcance: acto fin o también acto medio.', 'Chile: art. 83 inc. 4 LMC.'], norma: 'Clase 11; Villarroel, cap. XII; art. 83 LMC' },
      { tipo: 'oral', seccion: 'fraude-requisitos', sub: 'fr-afines', enunciado: 'Distinga el fraude a la ley del orden público, la simulación y el forum shopping.', puntos: ['Orden público: reproche a la ley; fraude: a la conducta.', 'Simulación: el cambio no existe.', 'Forum shopping: busca una sentencia, no una ley.', 'Subsidiariedad del fraude según Villarroel.'], norma: 'Clase 11, lámina 14' }
    ]
  });
})();
