/* Unidad 4 — Cuestión previa, dépeçage y conflicto móvil (Parte General).
   Programa: puntos 2.4.3 a 2.4.6.
   Fuentes: clases 7 y 8 del curso (2026); Carlos y Gabriel Villarroel, Derecho Internacional Privado
   (2ª ed., 2015), caps. VII y VIII; apuntes de Lukas y Tomás (01/09 y 03/09). Dépeçage: Villarroel, p. 47,
   y apunte oficial, párrs. 384-388. Ordenamientos plurilegislativos: solo menciones en Villarroel
   (pp. 17, 49, 140 y 195); no se trató como tema propio en el material recibido. */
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
    id: 'pg6', numero: 4, bloque: 'Parte General',
    titulo: 'Cuestión previa, dépeçage y conflicto móvil',
    resumen: 'Los demás problemas de aplicación de la norma de conflicto. Cuestión previa: presupuestos, equivalencia y jerarquización, críticas y el caso Ponnoucannamalle. Dépeçage o desmembramiento. Ordenamientos plurilegislativos (lo que trae el material). Problemas temporales: cambio de la norma de conflicto, cambio de la lex causae y conflicto móvil, con sus soluciones.',
    lecturas: 'Clases 7 y 8 del curso. Villarroel y Villarroel, Derecho Internacional Privado (2ª ed., 2015), cap. VII (pp. 83-87) y cap. VIII (pp. 88-94); dépeçage, p. 47. Apuntes de clases de Lukas y Tomás (01/09 y 03/09). Apunte oficial, párrs. 384-388 (fraccionamiento de la elección de ley). El orden y la numeración siguen el programa del curso (2.4.3 a 2.4.6). El material recibido casi no trata los ordenamientos plurilegislativos (2.4.5).',

    glosario: [
      { termino: 'Cuestión previa', definicion: 'Problema que aparece cuando un caso de DIPr contiene cuestiones vinculadas, de modo que la solución de una (condicionante) condiciona la de otra (condicionada), y cada una tiene su propia norma de conflicto. Ejemplo: la validez de un matrimonio o de una adopción, para resolver una pretensión hereditaria.', fuente: 'Villarroel, cap. VII, p. 83; clase 7', seccion: 'previa-concepto', sub: 'cp-concepto', alias: ['cuestion previa', 'cuestion incidental', 'cuestion preliminar'] },
      { termino: 'Cuestión condicionante', definicion: 'En la cuestión previa, aquella de cuya solución depende la de otra. Es «previa» en la lógica del caso, no en el tiempo.', fuente: 'Clase 7', seccion: 'previa-concepto', sub: 'cp-concepto', alias: ['condicionante', 'condicionada'] },
      { termino: 'Teoría de la equivalencia', definicion: 'Cada cuestión, sola o vinculada con otras, se rige por su propio derecho: el que elige para ella la norma de conflicto de la lex fori.', fuente: 'Villarroel, p. 83', seccion: 'previa-teorias', sub: 'cp-equivalencia', alias: ['equivalencia', 'aplicacion independiente'] },
      { termino: 'Teorías de la jerarquización', definicion: 'Someten la cuestión incidental al derecho que rige la cuestión principal, para dar al caso la misma solución que daría el juez extranjero.', fuente: 'Villarroel, p. 84', seccion: 'previa-teorias', sub: 'cp-jerarquizacion', alias: ['jerarquizacion', 'teoria de la absorcion'] },
      { termino: 'Criterio ideal', definicion: 'Criterio para jerarquizar: es principal la cuestión que, desde el punto de vista lógico, es condición de otra. Ejemplo: el matrimonio respecto de los derechos hereditarios.', fuente: 'Villarroel, p. 84', seccion: 'previa-teorias', sub: 'cp-jerarquizacion', alias: ['ideal'] },
      { termino: 'Criterio real', definicion: 'Criterio para jerarquizar: es principal la pretensión de la demanda, e incidentales todas las cuestiones accesorias a ella. Es el preferido por los partidarios de la jerarquización.', fuente: 'Villarroel, p. 84', seccion: 'previa-teorias', sub: 'cp-jerarquizacion', alias: ['real'] },
      { termino: 'Ponnoucannamalle c. Nadimoutoupoulle', definicion: 'Fallo de la Corte de Casación francesa (1931) que negó efecto a una adopción hecha en la India, porque la juzgó según la ley francesa que regía la sucesión. El hijo del adoptado quedó fuera de la herencia. Ejemplo clásico de jerarquización.', fuente: 'Clase 7; Lukas y Tomás, 01/09', seccion: 'previa-caso', sub: 'cp-caso', alias: ['ponnoucannamalle', 'nadimoutoupoulle', 'soccalingam', 'sookalingam'] },
      { termino: 'Desmembramiento (método analítico)', definicion: 'En sentido amplio, el dépeçage propio de la norma de conflicto: separa el caso en partes (forma, capacidad, requisitos de fondo, efectos) y cada una puede quedar sujeta a un derecho distinto.', fuente: 'Villarroel, p. 47', seccion: 'depecage', sub: 'dp-metodo', alias: ['desmembramiento', 'despedazamiento', 'depecage de la norma de conflicto'] },
      { termino: 'Ordenamiento plurilegislativo', definicion: 'Estado en que coexisten varios sistemas jurídicos. El ejemplo del manual son los Estados federales, que tienen tantos sistemas jurídicos como estados forman la unión.', fuente: 'Programa, 2.4.5; Villarroel, p. 17', seccion: 'plurilegislativos', sub: 'pl-concepto', alias: ['plurilegislativos', 'estado federal', 'estados federales'] },
      { termino: 'Derecho transitorio de las reglas de conflicto', definicion: 'Nombre que recibe en el derecho francés el problema del cambio de la norma de conflicto del foro. Se resuelve con las normas de la lex fori sobre conflictos de leyes en el tiempo.', fuente: 'Villarroel, p. 88', seccion: 'temporales', sub: 'tp-norma', alias: ['derecho transitorio'] },
      { termino: 'Petrificación del derecho', definicion: 'Efecto de aplicar un derecho extranjero congelado en una versión que ya no rige en ninguna parte, como ocurrió en Alemania con los matrimonios de refugiados de los Sudetes.', fuente: 'Villarroel, p. 90', seccion: 'temporales', sub: 'tp-petrificacion', alias: ['petrificacion', 'sudetes'] },
      { termino: 'Elemento continuado y variable', definicion: 'Única clase de hecho subyacente que puede producir un conflicto móvil: se constituye bajo un sistema jurídico y luego puede cambiar. Son la nacionalidad, el domicilio y la situación de los bienes muebles.', fuente: 'Villarroel, p. 91; clase 8', seccion: 'movil', sub: 'mv-elemento', alias: ['elemento variable', 'elemento instantaneo', 'elemento permanente'] },
      { termino: 'Cornelissen', definicion: 'Fallo de la Corte de Casación francesa de 20 de febrero de 2007. Con él terminó la exigencia de que el derecho extranjero se hubiera adquirido conforme a la ley que señalaba la norma de conflicto francesa.', fuente: 'Villarroel, pp. 92, 432 y 436', seccion: 'movil-soluciones', sub: 'mv-antigua', alias: ['caso cornelissen'] }
    ],

    secciones: [
      {
        id: 'previa-concepto', grupo: '2.4.3. La cuestión previa', titulo: 'Concepto y presupuestos',
        html: `
<h3 data-sub="cp-concepto">Cuando el caso trae más de una cuestión</h3>
<p>Una persona muere con su último domicilio en Francia y deja bienes en Chile. Pide la herencia quien dice ser su cónyuge, por un matrimonio celebrado en un tercer país. Antes de decidir sobre la herencia hay que saber <b>si ese matrimonio es válido</b>.</p>
<div class="flow"><div class="node">Cuestión condicionante<small>¿es válido el matrimonio (o la adopción)?</small></div><div class="arrow">→</div><div class="node y">Cuestión condicionada<small>¿tiene derecho a la herencia?</small></div></div>
<p>Cada una tiene su <b>propia norma de conflicto</b>. La pregunta es si ambas se aplican por separado o si una ley manda sobre las dos.</p>
<div class="callout"><p>«Previa» no significa anterior en el tiempo. Significa <b>condicionante en la lógica</b> del caso. La plantearon primero los alemanes <b>Melchior y Wengler</b>.</p></div>
<h3 data-sub="cp-presupuestos">Los tres presupuestos (copulativos)</h3>
<ol>
  <li>La <b>cuestión principal</b> se rige por un <b>derecho material extranjero</b>, según la norma de conflicto del foro.</li>
  <li>La <b>cuestión previa</b> tiene su <b>propia norma de conflicto</b> en el foro, independiente de la anterior.</li>
  <li>Aplicar ambas normas por separado lleva a un <b>resultado distinto</b> del que se obtiene usando solo la norma de la cuestión principal.</li>
</ol>
<p>Si falta alguno, el problema no se plantea. Sin el tercero, la discusión es puramente teórica.</p>
<p class="small">Fuente: clase 7; Lukas y Tomás, 01/09; Villarroel, p. 83.</p>`
      },
      {
        id: 'previa-teorias', grupo: '2.4.3. La cuestión previa', titulo: 'Equivalencia y jerarquización',
        html: `
<h3 data-sub="cp-equivalencia">Teoría de la equivalencia</h3>
<p><b>Cada cuestión se rige por su propio derecho</b>, el que le asigna la norma de conflicto del foro. Que estén vinculadas no cambia nada.</p>
<p>En el ejemplo: la herencia, por la ley del último domicilio; el matrimonio, por la ley que la norma chilena señala para el matrimonio.</p>
<p>Su mérito y su costo son el mismo: respeta por completo el sistema del foro, aunque el resultado pueda ser distinto del que daría el juez del país cuya ley rige la herencia.</p>
<h3 data-sub="cp-jerarquizacion">Teorías de la jerarquización</h3>
<p>Buscan la <b>armonía internacional</b>: que el caso se resuelva como lo haría el juez extranjero. Por eso <b>la cuestión previa sigue al derecho de la principal</b>.</p>
<p>¿Cuál es la principal? Hay dos criterios, y dan resultados <b>invertidos</b>:</p>
<div class="grid dos">
  <div class="card"><b>Criterio ideal</b><p>Es principal la que, en la <b>lógica</b>, condiciona a la otra: el <b>matrimonio</b>.</p></div>
  <div class="card"><b>Criterio real</b><p>Es principal la <b>pretensión de la demanda</b>: la <b>herencia</b>. Es el preferido, porque el juez extranjero también tendría que resolver esa pretensión.</p></div>
</div>
<h3 data-sub="cp-alternativas">¿Qué parte del derecho de la cuestión principal?</h3>
<p>Aceptada la jerarquización, queda otra pregunta:</p>
<table class="tabla"><thead><tr><th>Alternativa</th><th>Qué se aplica a la cuestión previa</th></tr></thead><tbody>
<tr><td><b>Primera</b></td><td>El <b>derecho material</b> del país cuya ley rige la cuestión principal.</td></tr>
<tr><td><b>Segunda</b></td><td>El derecho que designe la <b>norma de conflicto</b> de ese país.</td></tr>
</tbody></table>
<p>Para <b>Villarroel</b>, la segunda calza mejor con el objetivo: el juez extranjero usaría su propia norma de conflicto. Y la conecta con el <b>reenvío</b>: quien lo acepta, aceptando que la remisión incluye las normas de conflicto, debería aceptar también esta alternativa.</p>`
      },
      {
        id: 'previa-derecho', grupo: '2.4.3. La cuestión previa', titulo: 'Críticas, derecho comparado y Chile',
        html: `
<h3 data-sub="cp-criticas">Críticas a la jerarquización</h3>
<ol>
  <li><b>Es injusta</b> (Goldschmidt). El legislador eligió un derecho para la sucesión y <b>otro</b> para el matrimonio. No quiso que el primero se aplicara a ambos.</li>
  <li><b>No funciona donde hay casación.</b> El juez no puede dejar de aplicar la norma de conflicto que rige la cuestión previa: su fallo podría ser casado. Lukas y Tomás lo vinculan al <b>art. 767 CPC</b> (infracción de ley).</li>
</ol>
<p>Como salida, algunos proponen proclamar la vigencia internacional de los <b>derechos adquiridos</b>, como hace el art. 21 del Convenio del <b>Benelux</b>. Mientras eso no ocurra, el juez debe aplicar todas sus normas de conflicto.</p>
<h3 data-sub="cp-compromiso">Una regla de compromiso</h3>
<p>En principio, el foro cede ante el derecho extranjero, <b>salvo</b> que la situación «viva» sobre todo en el foro. El foro no puede declarar nulo lo que él mismo constituyó como válido, ni validar lo que considera nulo. Ahí prima la <b>unidad interna</b> sobre la armonía internacional.</p>
<h3 data-sub="cp-comparado">Derecho comparado y Chile</h3>
<table class="tabla"><thead><tr><th>Dónde</th><th>Qué se sigue</th></tr></thead><tbody>
<tr><td>Inglaterra, Canadá, Australia y EE. UU.</td><td>Ha primado la <b>jerarquización</b>. Morris advierte el precio: por la armonía internacional se crean desarmonías en el derecho interno.</td></tr>
<tr><td><b>Chile</b></td><td>No hay norma legal. En doctrina, <b>Guzmán</b> sostiene la <b>equivalencia</b>.</td></tr>
<tr><td>Convención Interamericana sobre Normas Generales, <b>art. 8</b></td><td>La cuestión previa «<b>no necesariamente</b>» se resuelve por la ley de la principal. No impone la equivalencia ni impide la jerarquización. Villarroel precisa que Chile la suscribió, pero no la ha ratificado.</td></tr>
</tbody></table>
<div class="callout yellow"><p>El manual no es uniforme sobre esta Convención: en la p. 87 dice que fue suscrita por Chile y no ratificada; en la p. 145, que aún no ha sido suscrita ni ratificada. En ambos casos la conclusión es la misma: según el manual, <b>no obliga a Chile</b>.</p></div>`
      },
      {
        id: 'previa-caso', grupo: '2.4.3. La cuestión previa', titulo: 'El caso Ponnoucannamalle (1931)',
        html: `
<h3 data-sub="cp-caso">Los hechos y el fallo</h3>
<p>Corte de Casación francesa, 1931. Una familia de origen indio y nacionalidad británica tenía inmuebles en la <b>Cochinchina francesa</b>.</p>
<ul>
  <li>El causante tenía <b>hijos legítimos</b> y además <b>adoptó a Soccalingam</b>, según la ley del lugar de la adopción.</li>
  <li>Soccalingam murió antes que él y dejó un hijo.</li>
  <li>El causante excluyó en su testamento a ese <b>nieto</b>, quien reclamó por <b>derecho de representación</b>.</li>
  <li>La sucesión de los inmuebles se regía por la ley francesa, que <b>prohibía adoptar a quien tuviera hijos legítimos</b> (art. 344 del Código Civil francés).</li>
</ul>
<h3 data-sub="cp-analisis">Cómo cambia el resultado</h3>
<div class="grid dos">
  <div class="card"><b>Equivalencia</b><p>La adopción se rige por su propia norma de conflicto, que llevaba a la ley de la India: es <b>válida</b>. El nieto puede representar.</p></div>
  <div class="card"><b>Jerarquización</b> (lo que hizo la Corte)<p>La adopción sigue a la ley de la sucesión, la francesa: <b>no produce efecto</b>. El nieto queda fuera.</p></div>
</div>
<div class="callout red"><p><b>El costo.</b> Soccalingam era hijo para su estado civil en la India y un extraño en la sucesión francesa. Se buscó unidad en la ley sucesoria a costa de romper la coherencia del <b>estado civil</b>.</p></div>
<p class="small">Para pensar, con los presupuestos a la vista: la ley que regía la sucesión era la francesa, la misma del tribunal. ¿Se cumplía de verdad el primer presupuesto?</p>
<p class="small">Lukas y Tomás lo anotan como «caso Sookalingam». Los nombres siguen la clase 7.</p>`
      },
      {
        id: 'depecage', grupo: '2.4.4. El dépeçage', titulo: 'El dépeçage o desmembramiento',
        html: `
<h3 data-sub="dp-metodo">El desmembramiento propio de la norma de conflicto</h3>
<p>El método conflictual es <b>analítico</b>: separa el caso en partes y cada una puede quedar bajo una ley distinta. Es el <i>dépeçage</i>, «despedazamiento» (Villarroel, p. 47). Además es <b>analógico</b>: para separar usa las categorías del derecho civil.</p>
<div class="flow"><div class="node">Un contrato internacional</div><div class="arrow">→</div><div class="node">Forma</div><div class="node">Capacidad</div><div class="node">Requisitos de fondo</div><div class="node">Efectos</div></div>
<p>Por eso un mismo caso puede resolverse con varias leyes a la vez, sin que nadie lo haya pedido: es una consecuencia del método.</p>
<h3 data-sub="dp-voluntario">El dépeçage voluntario</h3>
<p>En los contratos, las <b>partes</b> también pueden dividir la ley aplicable: someten solo una parte del contrato a un derecho, o reparten sus aspectos entre varios.</p>
<table class="tabla"><thead><tr><th></th><th>Desmembramiento del sistema</th><th>Dépeçage voluntario</th></tr></thead><tbody>
<tr><td><b>Origen</b></td><td>Las normas de conflicto del foro</td><td>La voluntad de las partes</td></tr>
<tr><td><b>Ejemplo</b></td><td>Capacidad y forma regidas por leyes distintas de la del contrato</td><td>Una ley para la validez y otra para la indemnización</td></tr>
</tbody></table>
<h3 data-sub="dp-limites">Límites y Chile</h3>
<ul>
  <li>La división debe ser <b>posible y coherente</b>: no puede crear contradicciones internas insalvables.</li>
  <li>No puede servir para <b>eludir normas imperativas</b>, normas de policía o el orden público internacional.</li>
  <li>En <b>Chile</b> no hay regla general. Para el apunte oficial, si se admite la autonomía conflictual, no hay razón suficiente para excluirlo (párr. 388).</li>
</ul>
<p>Más detalle en la Parte Especial: <a href="#/u/pe5/contenido/ci-autonomia/ci-fraccionamiento">fraccionamiento de la elección de ley</a>.</p>
<p class="small">Fuente: Villarroel, p. 47; apunte oficial, párrs. 384-388.</p>`
      },
      {
        id: 'plurilegislativos', grupo: '2.4.5. Los ordenamientos plurilegislativos', titulo: 'Estados con varios sistemas jurídicos',
        html: `
<h3 data-sub="pl-concepto">El problema</h3>
<p>No todo Estado tiene un solo derecho privado. Los <b>Estados federales</b> tienen tantos sistemas jurídicos como estados forman la unión. Por eso el DIPr usa un concepto <b>jurídico</b> de frontera, no político: puede haber conflictos de leyes <b>dentro</b> de un mismo país (Villarroel, p. 17).</p>
<p>La dificultad: si la norma de conflicto designa «la ley de Estados Unidos», todavía falta saber <b>la de cuál de sus estados</b>.</p>
<h3 data-sub="pl-factor">El factor de conexión importa</h3>
<ul>
  <li><b>Nacionalidad:</b> no basta, porque señala al Estado federal completo. Donde rige la nacionalidad, los conflictos entre leyes de estados federados se resuelven con el <b>domicilio</b> (p. 195).</li>
  <li><b>Conflictos internos:</b> entre estados de una misma federación las leyes suelen diferir en aspectos puntuales. Con ese argumento se explica parte del método norteamericano, pensado para esos conflictos y no para derechos de países distintos (p. 49).</li>
  <li><b>Orden público:</b> se admite que un estado federado lo oponga a la ley de otro estado de la misma unión, si contraría su política legislativa (p. 140).</li>
</ul>
<div class="callout yellow"><p><b>Tema incompleto.</b> El programa lo incluye (2.4.5), pero no aparece como tema propio en las clases 2 y 4 a 12, en los apuntes de Lukas y Tomás ni en el índice del manual. Aquí va solo lo que el manual menciona al pasar.</p></div>`
      },
      {
        id: 'temporales', grupo: '2.4.6. Problemas temporales y conflicto móvil', titulo: 'Los tres problemas del tiempo',
        html: `
<p>El tiempo afecta a la norma de conflicto de tres maneras. Para distinguirlas, pregunta <b>qué cambió</b>:</p>
<table class="tabla"><thead><tr><th>Qué cambia</th><th>Ejemplo</th><th>Solución</th></tr></thead><tbody>
<tr><td><b>1. La norma de conflicto del foro</b></td><td>La capacidad se regía por el domicilio y ahora por la nacionalidad.</td><td>Derecho transitorio de la <b>lex fori</b>.</td></tr>
<tr><td><b>2. El contenido de la lex causae</b></td><td>La ley extranjera designada cambia la mayoría de edad.</td><td>Derecho transitorio de la <b>propia lex causae</b>.</td></tr>
<tr><td><b>3. El hecho que subyace en el factor</b></td><td>La persona cambia de domicilio.</td><td><b>Conflicto móvil</b>: discutido.</td></tr>
</tbody></table>
<h3 data-sub="tp-norma">1. Cambia la norma de conflicto del foro</h3>
<p>No se distingue de cualquier cambio de la ley interna. Según Mayer, valen los mismos principios:</p>
<ul>
  <li><b>aplicación inmediata</b> de la ley nueva;</li>
  <li><b>respeto de los derechos adquiridos</b>;</li>
  <li><b>ultractividad</b> de la ley antigua para los efectos de algunos contratos.</li>
</ul>
<p>La ultractividad es <b>más fuerte</b> en DIPr que en derecho interno. Cambiar algunas reglas del régimen matrimonial es soportable; reemplazarlo por una ley dictada por otro legislador es más grave.</p>
<h3 data-sub="tp-causae">2. Cambia el contenido de la lex causae</h3>
<p>La opinión mayoritaria aplica las <b>normas transitorias de la propia ley extranjera</b>. Es la solución tradicional en Europa. Hay dos excepciones conocidas:</p>
<ul>
  <li><b>Lynch con Gobierno Provisional del Paraguay</b> (Inglaterra): se aplicó la ley sucesoria paraguaya tal como estaba vigente a la <b>muerte del causante</b>.</li>
  <li><b>Refugiados de los Sudetes</b> (Alemania): checoslovacos casados antes de 1938. No se les aplicó la ley checoslovaca posterior, porque ya se había <b>perdido el vínculo</b> con ese país.</li>
</ul>
<h3 data-sub="tp-petrificacion">La petrificación</h3>
<p>La solución alemana <b>«petrifica»</b> el derecho extranjero: aplica una ley que ya no existe en ninguna parte y pierde los beneficios de la modernización. Para Villarroel es mejor usar el <b>orden público</b> contra la ley nueva que atente contra la convicción común del foro.</p>
<p class="small">Fuente: clases 7 y 8; Villarroel, pp. 88-90.</p>`
      },
      {
        id: 'movil', grupo: '2.4.6. Problemas temporales y conflicto móvil', titulo: 'El conflicto móvil: concepto',
        html: `
<h3 data-sub="mv-concepto">Cambia el hecho, no la norma</h3>
<p>No cambian la norma de conflicto ni la ley designada. Cambia el <b>hecho que subyace</b> en el factor de conexión.</p>
<div class="flow"><div class="node">Domicilio en A<small>rige la ley de A</small></div><div class="arrow">→</div><div class="node y">Se traslada a B<small>ninguna norma cambió</small></div><div class="arrow">→</div><div class="node">¿Ley de A o ley de B?<small>¿y desde cuándo?</small></div></div>
<h3 data-sub="mv-elemento">Qué hechos pueden producirlo</h3>
<p>El hecho debe estar <b>constituido y determinado</b>, y ser <b>continuado y variable</b>:</p>
<table class="tabla"><thead><tr><th>Clase</th><th>Ejemplos</th><th>¿Conflicto móvil?</th></tr></thead><tbody>
<tr><td><b>Instantáneo</b>: se agota al ocurrir</td><td>Lugar de celebración o de cumplimiento de un acto</td><td>No</td></tr>
<tr><td><b>Continuado y permanente</b></td><td>Situación de un <b>inmueble</b></td><td>No, salvo cambio de soberanía (anexiones)</td></tr>
<tr><td><b>Continuado y variable</b></td><td><b>Nacionalidad, domicilio, situación de los muebles</b></td><td><b>Sí</b>: es la única clase que lo produce</td></tr>
</tbody></table>
<p>Para el caso de los bienes, el apunte oficial desarrolla la <a href="#/u/pe2/contenido/er-bienes/er-movil">tesis intermedia de Mayer</a> (Unidad de Estatuto real).</p>
<p class="small">Fuente: clase 8; Villarroel, pp. 90-91.</p>`
      },
      {
        id: 'movil-soluciones', grupo: '2.4.6. Problemas temporales y conflicto móvil', titulo: 'El conflicto móvil: soluciones',
        html: `
<h3 data-sub="mv-antigua">1. La ley antigua</h3>
<p><b>Pillet:</b> todo <b>derecho regularmente adquirido</b> en un país debe respetarse en los demás. Críticas:</p>
<ul>
  <li>«Derecho adquirido» es una noción incierta. ¿Quien se casó bajo una ley sin divorcio <b>adquirió</b> el derecho a la indisolubilidad?</li>
  <li>En derecho interno, las leyes nuevas se aplican <b>in actum</b> a las consecuencias futuras, salvo en los contratos. En Chile pasó con la <b>Ley 18.802</b> (capacidad de la mujer casada en sociedad conyugal) y con la <b>Ley 19.947</b> (divorcio).</li>
  <li>Para explicar ese contraste recurre a la <b>soberanía</b> de los Estados, un concepto extraño al DIPr.</li>
</ul>
<p>Francia no acogió la tesis: el derecho debía haberse adquirido conforme a la <b>ley francesa</b>. Así fue hasta el fallo <b>Cornelissen</b> (2007).</p>
<p><b>Bartin</b> también prefiere la ley antigua, pero por la <b>estabilidad de las instituciones</b>. Se le responde que las personas pueden cambiar su situación. Si lo hacen para eludir la ley, el remedio es el <b>fraude a la ley</b>.</p>
<h3 data-sub="mv-nueva">2. La ley nueva</h3>
<p><b>Batiffol y Lagarde</b> aplican las reglas del <b>derecho transitorio</b>: la ley nueva es la que rige desde que cambió el hecho.</p>
<div class="grid dos">
  <div class="card"><b>Conserva la ley antigua</b><p>La <b>validez</b> del acto y los <b>efectos pasados</b>. La ley nueva no es retroactiva.</p></div>
  <div class="card"><b>Pasa a la ley nueva</b><p>Los <b>efectos futuros</b>, por aplicación inmediata.</p></div>
</div>
<p><b>Diferencia con el derecho transitorio común:</b> allí las dos leyes son del <b>mismo</b> legislador y la segunda deroga a la primera. Aquí son de <b>distintos</b> legisladores y ambas siguen vigentes en su territorio. Por eso el foro no puede dar ultractividad a la ley antigua: es extranjera y no está a su disposición.</p>
<p>Villarroel considera que esta tesis <b>se aviene con la realidad</b>: un Estado pretende aplicar su ley a sus nacionales y a los bienes que están en su territorio. También recomienda usar el <b>domicilio</b> como factor del estatuto personal, porque se hace cargo de que la persona se trasladó.</p>
<h3 data-sub="mv-casoacaso">3. Sin regla general</h3>
<ul>
  <li><b>Morris y Boggiano:</b> el juez resuelve <b>caso a caso</b>.</li>
  <li><b>Calvo y Carrascosa:</b> el legislador tiende a evitar el cambio de ley. Se presume que se fija la del <b>nacimiento de la situación</b> (por ejemplo, en la filiación).</li>
  <li><b>Audit:</b> no es lo mismo que el derecho transitorio. Hay que <b>interpretar la norma de conflicto</b>, que a menudo trae implícito el momento. Si elige el primer domicilio matrimonial, prevalecen los derechos adquiridos; si elige el último domicilio del causante, la ley nueva.</li>
</ul>
<p class="small">Fuente: clase 8; Villarroel, pp. 91-94.</p>`
      },
      {
        id: 'movil-caso', grupo: '2.4.6. Problemas temporales y conflicto móvil', titulo: 'Caso de clases: la máquina peruana',
        html: `
<h3 data-sub="mv-maquina">Una garantía que cruza la frontera</h3>
<ol>
  <li>En <b>Perú</b> se constituye una garantía mobiliaria <b>sin desplazamiento</b> sobre una máquina. Es válida, oponible e inscrita según el derecho peruano.</li>
  <li>La máquina se vende y se <b>interna en Chile</b>. La garantía no se inscribe en el Registro de Prendas sin Desplazamiento.</li>
  <li>Un acreedor del nuevo dueño <b>embarga</b> la máquina. El acreedor peruano invoca su preferencia.</li>
</ol>
<p>El <b>art. 16 CC</b> sujeta a la ley chilena los bienes situados en Chile. Ni esa norma ni la ley peruana cambiaron: <b>cambió la situación del bien</b>. ¿Qué ley decide si la garantía es oponible, y desde cuándo?</p>
<h3 data-sub="mv-respuestas">Qué respondería cada tesis</h3>
<table class="tabla"><thead><tr><th>Autor</th><th>Respuesta</th></tr></thead><tbody>
<tr><td><b>Pillet</b></td><td>Derecho regularmente adquirido en Perú: <b>prefiere el acreedor peruano</b>.</td></tr>
<tr><td><b>Bartin</b></td><td>Mismo resultado, por la estabilidad de las instituciones.</td></tr>
<tr><td><b>Batiffol y Lagarde</b></td><td>La ley peruana rige la <b>validez</b> y los efectos consumados. La <b>ley chilena rige la oponibilidad</b> desde la internación.</td></tr>
<tr><td><b>Audit</b></td><td>Depende de qué <b>momento</b> tuvo en vista el art. 16 al elegir la situación del bien.</td></tr>
</tbody></table>
<div class="callout"><p><b>La pregunta de fondo</b> es siempre la misma: en qué momento queda fijado el factor de conexión. Las normas de conflicto rara vez lo dicen.</p></div>
<p class="small">Fuente: clase 8, láminas 8 y 15.</p>`
      }
    ],

    interactivos: [
      {
        id: 'equivalencia-jerarquia', titulo: 'La adopción de Soccalingam: cambia la teoría', seccion: 'previa-caso',
        descripcion: 'Elige una teoría y mira qué ley juzga la adopción y qué pasa con la herencia del nieto.',
        montar: function (el) {
          var r = {
            e: ['La adopción se rige por su propia norma de conflicto: la ley de la India.', 'La adopción es válida.', 'El nieto puede heredar por derecho de representación.', 'ok', 'Respeta la coherencia del foro: cada cuestión con su norma.'],
            j: ['La adopción sigue a la ley que rige la sucesión: la francesa.', 'El art. 344 prohibía adoptar a quien tuviera hijos legítimos: la adopción no produce efecto.', 'El nieto queda excluido de la herencia.', 'mal', 'Es lo que resolvió la Corte de Casación en 1931.']
          };
          var v = null;
          function pintar() {
            el.innerHTML = '<div class="opciones-chip"><button data-v="e"' + (v === 'e' ? ' class="activo"' : '') + '>Equivalencia</button><button data-v="j"' + (v === 'j' ? ' class="activo"' : '') + '>Jerarquización</button></div>' +
              (v ? '<ol style="margin-top:12px"><li>' + r[v][0] + '</li><li>' + r[v][1] + '</li></ol><div class="resultado ' + r[v][3] + '"><b>' + r[v][2] + '</b> ' + r[v][4] + '</div>' : '<p class="small" style="margin-top:10px">Elige una teoría.</p>');
            el.querySelectorAll('[data-v]').forEach(function (b) { b.onclick = function () { v = b.dataset.v; pintar(); }; });
          }
          pintar();
        }
      },
      {
        id: 'que-cambio', titulo: '¿Qué cambió?', seccion: 'temporales',
        descripcion: 'Reconoce cuál de los tres problemas temporales plantea cada situación.',
        montar: function (el) {
          clasificar(el, { n: 'La norma de conflicto del foro', c: 'La lex causae', h: 'El hecho (conflicto móvil)' }, [
            ['El foro sometía la capacidad al domicilio y una ley nueva la somete a la nacionalidad.', 'n', 'Se resuelve con el derecho transitorio de la lex fori.'],
            ['Una persona traslada su domicilio de un país a otro.', 'h', 'Ninguna norma cambió: es un conflicto móvil.'],
            ['La ley extranjera designada rebaja la mayoría de edad.', 'c', 'Se aplican las normas transitorias de esa ley extranjera.'],
            ['Una máquina gravada en Perú se interna en Chile.', 'h', 'Cambió la situación del bien mueble.'],
            ['Refugiados de los Sudetes: su país de origen cambia el régimen matrimonial después de que se fueron.', 'c', 'Cambió el contenido del derecho designado. Alemania no aplicó la ley nueva.']
          ]);
        }
      },
      {
        id: 'elemento-movil', titulo: '¿Puede haber conflicto móvil?', seccion: 'movil',
        descripcion: 'Clasifica el hecho que sirve de factor de conexión.',
        montar: function (el) {
          clasificar(el, { i: 'Instantáneo: no', p: 'Permanente: no', v: 'Variable: sí' }, [
            ['El lugar donde se celebró un contrato.', 'i', 'Se agota al ocurrir.'],
            ['El domicilio de una persona.', 'v', 'Puede cambiar con el tiempo.'],
            ['El lugar donde está un inmueble.', 'p', 'Solo cambiaría con una anexión territorial.'],
            ['El lugar donde está un auto.', 'v', 'Es un mueble: puede trasladarse.'],
            ['La nacionalidad.', 'v', 'La persona puede nacionalizarse en otro país.'],
            ['El lugar de cumplimiento de un acto.', 'i', 'Villarroel lo incluye entre los elementos instantáneos (p. 91).']
          ]);
        }
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'previa-concepto', sub: 'cp-concepto', enunciado: '¿Qué significa que una cuestión sea «previa» en DIPr?', opciones: ['Que su solución condiciona lógicamente la de otra cuestión del mismo caso', 'Que ocurrió antes en el tiempo', 'Que debe resolverla otro tribunal antes del juicio', 'Que se refiere a la competencia del juez'], correcta: 0, explicacion: 'Es condicionante en la lógica del caso, no anterior en el tiempo (clase 7).' },
      { tipo: 'alternativas', seccion: 'previa-concepto', sub: 'cp-presupuestos', enunciado: '¿Cuál de estos es un presupuesto de la cuestión previa?', opciones: ['Que la cuestión principal se rija por un derecho material extranjero', 'Que ambas cuestiones usen el mismo factor de conexión', 'Que las partes hayan elegido la ley aplicable', 'Que el derecho extranjero sea contrario al orden público'], correcta: 0, explicacion: 'Además, la cuestión previa debe tener norma de conflicto propia y los resultados deben diferir (clase 7).' },
      { tipo: 'vf', seccion: 'previa-concepto', sub: 'cp-presupuestos', enunciado: 'Si ambas leyes llevan al mismo resultado, la discusión sobre la cuestión previa es puramente teórica.', respuesta: true, explicacion: 'Falta el tercer presupuesto: la divergencia de resultados.' },
      { tipo: 'alternativas', seccion: 'previa-teorias', sub: 'cp-equivalencia', enunciado: 'Según la teoría de la equivalencia, ¿qué ley rige la cuestión previa?', opciones: ['La que designa la norma de conflicto del foro para esa cuestión', 'La que rige la cuestión principal', 'La lex fori material', 'La que elija el demandante'], correcta: 0, explicacion: 'Cada cuestión tiene su propio derecho (Villarroel, p. 83).' },
      { tipo: 'relacionar', seccion: 'previa-teorias', sub: 'cp-jerarquizacion', enunciado: 'Un cónyuge reclama la herencia y se discute la validez del matrimonio. Relaciona.', pares: [['Criterio ideal', 'La cuestión principal es el matrimonio'], ['Criterio real', 'La cuestión principal es la herencia reclamada'], ['Teoría de la equivalencia', 'Ninguna cuestión manda sobre la otra']], explicacion: 'Los dos criterios dan resultados invertidos (Villarroel, p. 84; clase 7).' },
      { tipo: 'alternativas', seccion: 'previa-teorias', sub: 'cp-jerarquizacion', enunciado: '¿Por qué los partidarios de la jerarquización prefieren el criterio real?', opciones: ['Porque el juez extranjero también tendría que resolver la pretensión de la demanda', 'Porque el matrimonio siempre es la cuestión principal', 'Porque evita aplicar derecho extranjero', 'Porque lo ordena el Código de Bustamante'], correcta: 0, explicacion: 'La idea es dar la misma solución que daría el juez extranjero (Villarroel, p. 84).' },
      { tipo: 'alternativas', seccion: 'previa-teorias', sub: 'cp-alternativas', enunciado: 'Si se acepta la jerarquización y también el reenvío, ¿qué debería aplicarse a la cuestión previa, según Villarroel?', opciones: ['El derecho que designe la norma de conflicto del país cuya ley rige la cuestión principal', 'Directamente el derecho material de ese país', 'El derecho material del foro', 'El derecho más favorable al demandante'], correcta: 0, explicacion: 'Así actuaría el juez de ese país (Villarroel, pp. 84-85).' },
      { tipo: 'alternativas', seccion: 'previa-derecho', sub: 'cp-criticas', enunciado: '¿Por qué la jerarquización es difícil de aplicar en países con recurso de casación?', opciones: ['Porque el juez dejaría de aplicar la norma de conflicto del foro prevista para la cuestión previa y su fallo podría ser casado', 'Porque la casación impide aplicar leyes extranjeras', 'Porque la Corte Suprema debe resolver primero la cuestión previa', 'Porque la casación solo procede en sucesiones'], correcta: 0, explicacion: 'Villarroel, p. 85.' },
      { tipo: 'vf', seccion: 'previa-derecho', sub: 'cp-compromiso', enunciado: 'Según la regla de compromiso, el foro puede declarar nula una situación que él mismo constituyó como válida, si así lo exige la armonía internacional.', respuesta: false, explicacion: 'En ese caso prima la unidad interna del derecho del foro (Villarroel, p. 86).' },
      { tipo: 'alternativas', seccion: 'previa-derecho', sub: 'cp-comparado', enunciado: '¿Qué dispone el art. 8 de la Convención Interamericana sobre Normas Generales?', opciones: ['Que la cuestión previa no se resuelve necesariamente por la ley de la cuestión principal', 'Que la cuestión previa se resuelve siempre por la ley de la cuestión principal', 'Que cada cuestión se rige siempre por su propia ley', 'Que la cuestión previa se resuelve por la lex fori'], correcta: 0, explicacion: 'No impone ninguna de las dos teorías (Villarroel, pp. 86-87).' },
      { tipo: 'alternativas', seccion: 'previa-derecho', sub: 'cp-comparado', enunciado: '¿Cuál es la situación de la cuestión previa en Chile?', opciones: ['No hay norma legal; en doctrina, Guzmán sostiene la equivalencia', 'El Código Civil ordena la jerarquización', 'El Código Civil ordena la equivalencia', 'La Corte Suprema impuso la jerarquización en 1944'], correcta: 0, explicacion: 'Es una posición doctrinal, no una solución legal ni jurisprudencial (clase 7).' },
      { tipo: 'alternativas', seccion: 'previa-caso', sub: 'cp-caso', enunciado: 'En Ponnoucannamalle c. Nadimoutoupoulle, ¿cuál era la cuestión previa?', opciones: ['La validez de la adopción de Soccalingam', 'La sucesión de los inmuebles', 'La forma del testamento', 'La nacionalidad del causante'], correcta: 0, explicacion: 'De ella dependía que el nieto pudiera heredar por representación.' },
      { tipo: 'alternativas', seccion: 'previa-caso', sub: 'cp-analisis', enunciado: '¿Qué habría ocurrido en el caso Ponnoucannamalle con la teoría de la equivalencia?', opciones: ['La adopción habría sido válida y el nieto habría podido heredar por representación', 'La adopción habría sido nula según el art. 344', 'El Fisco francés habría recibido la herencia', 'El tribunal se habría declarado incompetente'], correcta: 0, explicacion: 'La adopción se habría juzgado por la ley de la India. La Corte siguió la jerarquización y aplicó la ley francesa (clase 7; Lukas y Tomás, 01/09).' },
      { tipo: 'alternativas', seccion: 'depecage', sub: 'dp-metodo', enunciado: '¿Por qué se dice que el método de la norma de conflicto es analítico?', opciones: ['Porque divide el caso en partes, y cada una puede quedar sujeta a un derecho distinto', 'Porque analiza el contenido material de cada ley antes de elegir', 'Porque exige informe de peritos', 'Porque compara las soluciones de todos los países'], correcta: 0, explicacion: 'Es el dépeçage. Además es analógico, porque usa las categorías del derecho civil (Villarroel, p. 47).' },
      { tipo: 'vf', seccion: 'depecage', sub: 'dp-voluntario', enunciado: 'Que la capacidad y la forma de un contrato se rijan por leyes distintas de la lex contractus es un ejemplo de dépeçage voluntario.', respuesta: false, explicacion: 'Eso resulta de las normas de conflicto del foro. El dépeçage voluntario es la división hecha por las partes (apunte oficial, párr. 385).' },
      { tipo: 'alternativas', seccion: 'depecage', sub: 'dp-limites', enunciado: '¿Cuál es un límite del dépeçage voluntario?', opciones: ['Que la división sea coherente y no sirva para eludir normas imperativas', 'Que solo se use en contratos entre chilenos', 'Que lo autorice la Corte Suprema', 'Que todas las leyes elegidas sean de países vecinos'], correcta: 0, explicacion: 'Apunte oficial, párr. 387.' },
      { tipo: 'alternativas', seccion: 'plurilegislativos', sub: 'pl-concepto', enunciado: '¿Por qué un Estado federal puede generar conflictos de leyes en su interior?', opciones: ['Porque tiene tantos sistemas jurídicos como estados forman la unión', 'Porque sus habitantes tienen varias nacionalidades', 'Porque no tiene tribunales supremos', 'Porque no reconoce el derecho extranjero'], correcta: 0, explicacion: 'La frontera que interesa al DIPr es jurídica y no política (Villarroel, p. 17).' },
      { tipo: 'alternativas', seccion: 'plurilegislativos', sub: 'pl-factor', enunciado: 'Donde rige la nacionalidad como factor de conexión, ¿cómo se resuelven los conflictos entre leyes de estados de una misma federación?', opciones: ['Con el domicilio', 'Con la lex fori', 'Con la ley de la capital federal', 'Con la ley más favorable'], correcta: 0, explicacion: 'Villarroel, p. 195: la nacionalidad señala al Estado federal, pero no a uno de sus estados.' },
      { tipo: 'alternativas', seccion: 'temporales', sub: 'tp-norma', enunciado: 'Cambia la norma de conflicto del foro: reemplaza el domicilio por la nacionalidad. ¿Cómo se resuelve el problema temporal?', opciones: ['Con las normas de la lex fori sobre conflictos de leyes en el tiempo', 'Con las normas transitorias de la lex causae', 'Con la teoría del agotamiento', 'Con la excepción de orden público'], correcta: 0, explicacion: 'No difiere de cualquier modificación de la legislación interna (Villarroel, p. 88).' },
      { tipo: 'alternativas', seccion: 'temporales', sub: 'tp-causae', enunciado: '¿Qué solución mayoritaria se da cuando cambia el contenido de la lex causae?', opciones: ['Aplicar las normas transitorias de la propia lex causae', 'Aplicar siempre la ley antigua', 'Aplicar la lex fori', 'Aplicar el derecho transitorio del foro'], correcta: 0, explicacion: 'Es la solución tradicional en Europa, con excepciones como Lynch y los Sudetes (Villarroel, p. 89).' },
      { tipo: 'alternativas', seccion: 'temporales', sub: 'tp-petrificacion', enunciado: '¿Qué se critica a la «petrificación» del derecho extranjero?', opciones: ['Que se aplica una ley que ya no existe en ninguna parte', 'Que se aplica la ley del foro en vez de la extranjera', 'Que se aplican dos leyes a la vez', 'Que se desconoce el domicilio de las partes'], correcta: 0, explicacion: 'Villarroel prefiere recurrir al orden público para rechazar la ley nueva (p. 90).' },
      { tipo: 'vf', seccion: 'movil', sub: 'mv-concepto', enunciado: 'En el conflicto móvil cambia el factor de conexión que usa la norma del foro.', respuesta: false, explicacion: 'El factor sigue siendo el mismo (por ejemplo, el domicilio). Lo que cambia es el hecho: el domicilio de la persona.' },
      { tipo: 'alternativas', seccion: 'movil', sub: 'mv-elemento', enunciado: '¿Cuál de estos factores puede dar lugar a un conflicto móvil?', opciones: ['La situación de un bien mueble', 'El lugar de celebración de un contrato', 'La situación de un inmueble', 'El lugar de cumplimiento de un acto'], correcta: 0, explicacion: 'Debe ser continuado y variable. El inmueble es permanente; la celebración y el cumplimiento son instantáneos (Villarroel, p. 91).' },
      { tipo: 'relacionar', seccion: 'movil-soluciones', sub: 'mv-antigua', enunciado: 'Relaciona cada autor con su solución al conflicto móvil.', pares: [['Pillet', 'Ley antigua, por respeto a los derechos adquiridos'], ['Bartin', 'Ley antigua, por la estabilidad de las instituciones'], ['Batiffol y Lagarde', 'Ley nueva, con las reglas del derecho transitorio'], ['Morris y Boggiano', 'Resolver caso a caso']], explicacion: 'Villarroel, pp. 91-94.' },
      { tipo: 'alternativas', seccion: 'movil-soluciones', sub: 'mv-antigua', enunciado: '¿Qué ejemplo chileno se usa para criticar la tesis de Pillet?', opciones: ['La Ley 19.947, que permitió el divorcio también a quienes ya estaban casados', 'El caso Clark, sobre muerte civil', 'Tschumi con Tschumi, sobre el reenvío', 'La reserva al Código de Bustamante'], correcta: 0, explicacion: 'Muestra que en derecho interno las leyes nuevas rigen in actum, igual que la Ley 18.802 (Villarroel, pp. 91-92).' },
      { tipo: 'alternativas', seccion: 'movil-soluciones', sub: 'mv-nueva', enunciado: 'Según Batiffol y Lagarde, ¿qué sigue rigiendo la ley antigua después del cambio?', opciones: ['La validez del acto y los efectos ya producidos', 'Todos los efectos, pasados y futuros', 'Solo los efectos futuros', 'Nada: la ley nueva es retroactiva'], correcta: 0, explicacion: 'La ley nueva rige de inmediato los efectos futuros, pero no es retroactiva (Villarroel, pp. 93-94).' },
      { tipo: 'alternativas', seccion: 'movil-soluciones', sub: 'mv-nueva', enunciado: '¿Por qué en el conflicto móvil el legislador del foro no puede dar ultractividad a la ley antigua?', opciones: ['Porque esa ley es extranjera y no está a su disposición', 'Porque la ultractividad está prohibida en DIPr', 'Porque la ley antigua quedó derogada', 'Porque las partes deben pedirlo'], correcta: 0, explicacion: 'Ambas leyes siguen vigentes y emanan de legisladores distintos (Villarroel, p. 93).' },
      { tipo: 'alternativas', seccion: 'movil-soluciones', sub: 'mv-casoacaso', enunciado: '¿Qué propone Audit para resolver el conflicto móvil?', opciones: ['Interpretar la norma de conflicto, que a menudo trae implícito el momento relevante', 'Aplicar siempre la ley nueva', 'Aplicar siempre la ley antigua', 'Aplicar la lex fori'], correcta: 0, explicacion: 'Rechaza asimilarlo al derecho transitorio interno (Villarroel, p. 94).' },
      { tipo: 'alternativas', seccion: 'movil-caso', sub: 'mv-maquina', enunciado: 'En el caso de la máquina peruana internada en Chile, ¿qué fue lo que cambió?', opciones: ['La situación del bien', 'El art. 16 del Código Civil', 'La ley peruana de garantías', 'La nacionalidad del acreedor'], correcta: 0, explicacion: 'Por eso es un conflicto móvil (clase 8).' },
      { tipo: 'alternativas', seccion: 'movil-caso', sub: 'mv-respuestas', enunciado: 'En ese mismo caso, ¿qué dirían Batiffol y Lagarde sobre la oponibilidad de la garantía en Chile?', opciones: ['Se rige por la ley chilena desde la internación del bien', 'Se rige por la ley peruana para siempre', 'Se rige por la ley que elijan los acreedores', 'La garantía es nula desde su origen'], correcta: 0, explicacion: 'La ley peruana rige la validez y los efectos consumados (clase 8, lámina 15).' },
      { tipo: 'oral', seccion: 'previa-teorias', sub: 'cp-jerarquizacion', enunciado: 'Explique la cuestión previa: concepto, presupuestos y teorías.', puntos: ['Cuestiones vinculadas: condicionante y condicionada; ejemplo del matrimonio y la herencia.', 'Tres presupuestos copulativos.', 'Equivalencia: cada cuestión con su propia norma de conflicto.', 'Jerarquización: la previa sigue a la principal; criterio ideal y criterio real.', 'Alternativas: derecho material o norma de conflicto de la ley principal; vínculo con el reenvío.', 'Críticas: injusticia y casación. Chile: Guzmán, equivalencia.'], norma: 'Villarroel, cap. VII, pp. 83-87; clase 7' },
      { tipo: 'oral', seccion: 'previa-caso', sub: 'cp-caso', enunciado: 'Explique el caso Ponnoucannamalle y cómo se resolvería con cada teoría.', puntos: ['Familia de origen indio, inmuebles en la Cochinchina francesa.', 'Adopción de Soccalingam por quien tenía hijos legítimos; nieto que reclama por representación.', 'Cuestión principal: la sucesión (ley francesa). Previa: la adopción.', 'Equivalencia: adopción válida. Jerarquización: sin efecto por el art. 344.', 'La Corte (1931) siguió la jerarquización; costo en el estado civil.'], norma: 'Clase 7; Lukas y Tomás, 01/09' },
      { tipo: 'oral', seccion: 'depecage', sub: 'dp-metodo', enunciado: '¿Qué es el dépeçage? Distinga el que resulta del sistema y el voluntario.', puntos: ['Método analítico: el caso se divide y cada parte puede tener su ley.', 'Del sistema: forma, capacidad y efectos según las normas de conflicto del foro.', 'Voluntario: las partes dividen la ley del contrato.', 'Límites: coherencia, normas imperativas, de policía y orden público.', 'Chile: sin regla general; el apunte oficial lo admite si se acepta la autonomía conflictual.'], norma: 'Villarroel, p. 47; apunte oficial, párrs. 384-388' },
      { tipo: 'oral', seccion: 'temporales', sub: 'tp-norma', enunciado: 'Explique los tres problemas temporales que pueden afectar a la norma de conflicto.', puntos: ['Cambio de la norma de conflicto: derecho transitorio del foro.', 'Cambio de la lex causae: normas transitorias extranjeras; Lynch y Sudetes; petrificación.', 'Cambio del hecho: conflicto móvil.', 'Principios de Mayer: aplicación inmediata, derechos adquiridos y ultractividad.'], norma: 'Villarroel, cap. VIII, pp. 88-90; clases 7 y 8' },
      { tipo: 'oral', seccion: 'movil-soluciones', sub: 'mv-nueva', enunciado: '¿Qué es el conflicto móvil y qué soluciones se proponen? Aplíquelas al caso de la máquina peruana.', puntos: ['Cambia el hecho que subyace en el factor de conexión; debe ser continuado y variable.', 'Ley antigua: Pillet (derechos adquiridos) y Bartin (estabilidad).', 'Ley nueva: Batiffol y Lagarde; validez y efectos pasados quedan en la antigua.', 'Sin regla general: Morris y Boggiano, Calvo y Carrascosa, Audit.', 'Máquina: Pillet prefiere al acreedor peruano; con Batiffol, la ley chilena rige la oponibilidad desde la internación.'], norma: 'Villarroel, pp. 90-94; clase 8; art. 16 CC' }
    ]
  });
})();
