/* Unidad 13 — Eficacia extraterritorial de actos y decisiones extranjeras (Parte Especial).
   Fuente: apunte oficial «Curso de Derecho Internacional Privado. Parte Especial» (2026), Capítulo Quinto
   (párrs. 634-681). Los apuntes de Lukas y Tomás no cubren estas clases. Orden y numeración: los del apunte
   oficial. */
(function () {
  Estudio.registrarUnidad({
    id: 'pe8', numero: 13, bloque: 'Parte Especial',
    titulo: 'Eficacia extraterritorial de actos y decisiones extranjeras',
    resumen: 'El tercer pilar del DIPr: hacer valer en Chile una sentencia, laudo o documento extranjero. Reconocimiento de resoluciones, documentos y actos administrativos; reconocimiento y ejecución. Exequátur ante la Corte Suprema: sistema en cascada (tratados, reciprocidad de los arts. 243-244 CPC y regularidad internacional del art. 245 CPC, con sus cuatro requisitos); procedimiento contencioso y no contencioso (arts. 246-250 CPC) y efectos (art. 251 CPC). Documentos públicos extranjeros: apostilla (art. 345 bis CPC), legalización (art. 345 CPC), traducción (art. 347 CPC) y protocolización.',
    lecturas: 'Apunte oficial del curso, Capítulo Quinto (Eficacia extraterritorial de actos y decisiones extranjeras), párrs. 634-681. El apunte se apoya en Basedow (2017), Villarroel y Villarroel (2015) y Picand. Normas: arts. 243-251, 345, 345 bis y 347 CPC; art. 420 N°5 COT; art. 83 LMC; Convención de La Haya que suprime la legalización. Los apuntes de Lukas y Tomás no cubren estas clases. El orden y la numeración siguen el apunte oficial. La eficacia de las sentencias extranjeras de divorcio y nulidad está en la unidad de matrimonio; la de los laudos, en las de arbitraje.',

    glosario: [
      { termino: 'Reconocimiento', definicion: 'En DIPr, extender al orden jurídico interno los efectos jurídicos de una decisión o acto emanado en el extranjero. Respecto de una sentencia: sus efectos declarativos, probatorios y de cosa juzgada.', fuente: 'Apunte oficial, párrs. 637-644', seccion: 'ef-reconocimiento', sub: 'ef-concepto', alias: ['reconocimiento de sentencias', 'principio de reconocimiento'] },
      { termino: 'Ejecución de sentencia extranjera', definicion: 'Acto por el que un Estado da fuerza ejecutiva en su territorio a una resolución extranjera y procede a su cumplimiento forzado. Solo cabe respecto de sentencias de condena; exige reconocimiento previo.', fuente: 'Apunte oficial, párr. 644 b.', seccion: 'ef-reconocimiento', sub: 'ef-rec-ejec', alias: ['ejecucion'] },
      { termino: 'Sistema en cascada', definicion: 'Orden del exequátur chileno: primero los tratados; si no hay, la reciprocidad; si tampoco opera, la regularidad internacional del art. 245 CPC. Cada escalón es supletorio del anterior.', fuente: 'Apunte oficial, párrs. 650-656', seccion: 'ef-exequatur', sub: 'ef-exq-concepto', alias: ['cascada'] },
      { termino: 'Reciprocidad', definicion: 'Segundo escalón del exequátur. Positiva (art. 243 CPC): la sentencia extranjera tiene en Chile la fuerza que ese país da a las chilenas. Negativa (art. 244 CPC): si ese país no cumple las chilenas, sus sentencias no tienen fuerza aquí. Debe probarla quien la alega; en la práctica es letra muerta.', fuente: 'Apunte oficial, párrs. 653-655', seccion: 'ef-exequatur', sub: 'ef-reciprocidad', alias: ['reciprocidad legal', 'reciprocidad de hecho'] },
      { termino: 'Regularidad internacional', definicion: 'Tercer escalón del exequátur y regla general en Chile (art. 245 CPC): la sentencia extranjera tiene la misma fuerza que una chilena si no es contraria a las leyes de la República, no se opone a la jurisdicción nacional, el condenado fue debidamente notificado y está ejecutoriada.', fuente: 'Art. 245 CPC; apunte oficial, párr. 656', seccion: 'ef-regularidad', sub: 'ef-245-leyes', alias: ['articulo 245', 'art. 245 cpc'] },
      { termino: 'Imperialismo jurisdiccional', definicion: 'Tendencia a negar eficacia a las sentencias extranjeras sobre asuntos que podían conocer los tribunales chilenos. El apunte la ve en las dos lecturas del art. 245 N°2 CPC y en el art. 83 inc. 3° LMC.', fuente: 'Apunte oficial, párrs. 659-661', seccion: 'ef-regularidad', sub: 'ef-245-jurisdiccion' },
      { termino: 'Doble exequátur', definicion: 'Exigencia del art. 246 CPC para laudos arbitrales: acreditar su autenticidad y eficacia con el visto bueno de un tribunal superior ordinario del país donde se dictó. El apunte la considera obsoleta por la LACI y la Convención de Nueva York.', fuente: 'Apunte oficial, párr. 669', seccion: 'ef-procedimiento', sub: 'ef-contencioso' },
      { termino: 'Ejecución impropia', definicion: 'En las sentencias constitutivas y meramente declarativas, el trámite termina con la autorización de la Corte Suprema: no hay juicio ejecutivo posterior.', fuente: 'Apunte oficial, párr. 672', seccion: 'ef-procedimiento', sub: 'ef-efectos' },
      { termino: 'Apostilla', definicion: 'Certificación única que acredita la autenticidad de un documento público para que valga en otro Estado parte de la Convención de La Haya de 1961. Reemplaza la cadena de legalizaciones. Chile se hizo parte en 2016 y usa la apostilla electrónica.', fuente: 'Apunte oficial, párrs. 676-679', seccion: 'ef-actos', sub: 'ef-apostilla', alias: ['e-apostilla', 'apostilla electronica', 'convencion de la haya'] },
      { termino: 'Legalización', definicion: 'Trámite que acredita que un documento extranjero es público y que las firmas de quienes lo autorizan son verdaderas, mediante el atestado de los funcionarios del art. 345 CPC.', fuente: 'Apunte oficial, párrs. 680-681', seccion: 'ef-actos', sub: 'ef-legalizacion', alias: ['legalizacion de documentos', 'art. 345 cpc'] }
    ],

    secciones: [
      {
        id: 'ef-reconocimiento', grupo: 'Cap. 5. Eficacia extraterritorial', titulo: 'I–II. Reconocimiento y ejecución (párrs. 634-644)',
        html: `
<h3 data-sub="ef-pilar">El tercer pilar (párrs. 634-636)</h3>
<p>En el primer pilar la parte elige el foro chileno. En el tercero ya eligió un <b>foro extranjero</b>: la pregunta es si el acto, documento, sentencia o laudo extranjero se puede hacer valer en Chile.</p>
<p>Una regla estricta de reconocimiento evita decisiones contradictorias: la autoridad del Estado B no revisa el fondo, sino que reconoce lo resuelto o certificado en el Estado A (Basedow).</p>
<table class="tabla">
  <tr><th>Qué se quiere hacer valer</th><th>Mecanismo en Chile</th></tr>
  <tr><td>Sentencias extranjeras</td><td>Exequátur (CPC)</td></tr>
  <tr><td>Sentencias de divorcio y nulidad matrimonial</td><td>LMC (ver la unidad de matrimonio)</td></tr>
  <tr><td>Laudos arbitrales extranjeros</td><td>LACI</td></tr>
  <tr><td>Documentos públicos</td><td>Convención de La Haya (apostilla)</td></tr>
</table>
<h3 data-sub="ef-concepto">Qué es reconocer (párrs. 637-643)</h3>
<p>«Reconocimiento» se usa en muchas ramas (reconocer un hijo, un Estado). Núcleo común: (i) un elemento de <b>voluntad</b>, no mera constatación; (ii) una <b>secuencia temporal</b>: un hecho previo se toma en cuenta después; (iii) lo previo <b>ya no se discute</b>.</p>
<div class="grid dos">
  <div class="card"><b>Resoluciones judiciales</b><p>Se importan los efectos que tienen en su Estado de origen, sobre todo la cosa juzgada. Un divorcio extranjero también produce efectos erga omnes aquí. Reconocer no es ejecutar.</p></div>
  <div class="card"><b>Documentos</b><p>Incierto: ¿se reconoce la autenticidad, los hechos o también la relación jurídica que contienen (p. ej., la validez del matrimonio en un certificado)?</p></div>
  <div class="card"><b>Actos administrativos</b><p>Tradición: solo valen en su Estado. Pero crecen las excepciones: licencias de conducir, títulos profesionales, certificados técnicos, naturalizaciones.</p></div>
</div>
<h3 data-sub="ef-rec-ejec">Reconocimiento y ejecución (párr. 644)</h3>
<div class="grid dos">
  <div class="card"><b>Reconocimiento</b><p>Da en el territorio los efectos procesales de la resolución: declarativos, probatorios y/o de cosa juzgada. Sirve para sentencias constitutivas, declarativas y de condena.</p></div>
  <div class="card"><b>Ejecución</b><p>Da fuerza ejecutiva y permite el cumplimiento forzado. Solo para sentencias de <b>condena</b>, que antes deben ser reconocidas.</p></div>
</div>`
      },
      {
        id: 'ef-exequatur', grupo: 'Cap. 5. Eficacia extraterritorial', titulo: 'III.A. Exequátur: concepto y sistema en cascada (párrs. 645-655)',
        html: `
<h3 data-sub="ef-exq-concepto">Concepto y competencia (párrs. 645-650)</h3>
<ul>
  <li>Es el principal procedimiento del tercer pilar.</li>
  <li>Lo conoce solo la <b>Corte Suprema</b>, en sala. No es instancia: no revisa el mérito; solo verifica requisitos formales y «nacionaliza» la sentencia.</li>
  <li>Puede ser contencioso o de tramitación voluntaria. Su regulación es escasa y arcaica.</li>
</ul>
<div class="callout yellow"><b>Dos lecturas en el mismo capítulo.</b> El párr. 645 dice que, si los tribunales chilenos tenían competencia para conocer el caso, la sentencia extranjera no se podrá reconocer. Más adelante (párrs. 659-660), el apunte llama a esa idea «interpretación restrictiva» del art. 245 N°2 CPC y dice que la más recurrente es la amplia: solo se opone a la jurisdicción nacional la sentencia sobre un asunto que <b>debía</b> conocer un tribunal chileno.</div>
<p><b>Sistema en cascada</b>: tres escalones; si uno no sirve, se pasa al siguiente.</p>
<div class="flow"><div class="node">1. Tratados</div><div class="arrow">→</div><div class="node y">2. Reciprocidad<small>arts. 243-244 CPC</small></div><div class="arrow">→</div><div class="node g">3. Regularidad internacional<small>art. 245 CPC</small></div></div>
<h3 data-sub="ef-convencional">1. Sistema convencional (párrs. 651-652)</h3>
<p>La Corte ve de qué país viene la sentencia y si hay un tratado vigente con él. Ejemplo: de Argentina, el acuerdo del MERCOSUR. Tratados:</p>
<ul>
  <li>Convención de Nueva York de 1956 sobre obtención de alimentos en el extranjero (sin aplicación en Chile).</li>
  <li>Convención de Nueva York de 1958 sobre laudos arbitrales extranjeros.</li>
  <li>Convención de Panamá sobre arbitraje comercial internacional.</li>
  <li>Acuerdo del MERCOSUR de 2009 sobre cooperación y asistencia jurisdiccional.</li>
  <li>CDIPr (Libro IV, Título Décimo).</li>
</ul>
<div class="callout yellow"><b>Año de la Convención de Panamá.</b> El apunte la fecha en 1976 en este capítulo (párr. 652 c.) y en 1975 en el de competencia (párr. 565 e.).</div>
<h3 data-sub="ef-reciprocidad">2. Reciprocidad (párrs. 653-655)</h3>
<div class="grid dos">
  <div class="card"><b>Positiva (art. 243 CPC)</b><p>La sentencia extranjera tiene en Chile la misma fuerza que ese país da a las sentencias chilenas.</p></div>
  <div class="card r"><b>Negativa (art. 244 CPC)</b><p>Si ese país no da cumplimiento a las sentencias chilenas, las suyas no tienen fuerza en Chile.</p></div>
</div>
<p>¿Qué reciprocidad? Legal (la de la ley), de hecho (la de la jurisprudencia extranjera) o ecléctica: ambas, porque el CPC no distingue (criterio jurisprudencial). Quien la alega debe <b>probarla</b>: por eso está en desuso y es «letra muerta».</p>`
      },
      {
        id: 'ef-regularidad', grupo: 'Cap. 5. Eficacia extraterritorial', titulo: 'III.A.3. Regularidad internacional: art. 245 CPC (párrs. 656-666)',
        html: `
<p>Es la <b>regla general</b> en Chile.</p>
<div class="cita">«En los casos en que no puedan aplicarse las reglas anteriores, las resoluciones de tribunales extranjeros tendrán en Chile la misma fuerza que si hubieren sido dictado por tribunales chilenos, con tal que reúnan las circunstancias siguientes: 1° Que no contenga nada contrario a las leyes de la República, pero no se tomarán en consideración las leyes de procedimiento a que haya debido sujetarse en Chile la substanciación del juicio. 2° Que tampoco se opongan a la jurisdicción nacional. 3° Que la parte en contra de la cual se invoca la sentencia haya sido debidamente notificada de la acción. 4° Que estén ejecutoriadas en conformidad a las leyes del país en que hayan sido pronunciadas.»<span class="fuente">Art. 245 CPC</span></div>
<h3 data-sub="ef-245-leyes">N°1: nada contrario a las leyes de la República (párr. 657)</h3>
<ul>
  <li>Es una aplicación del <b>orden público internacional</b>: la sentencia no puede contradecir las bases sustantivas del derecho chileno.</li>
  <li>No cuentan las leyes de procedimiento: si el plazo extranjero para contestar era más corto que el chileno, igual se reconoce.</li>
  <li>Crítica: el debido proceso puede verse como principio procesal y quedar fuera; eso permitiría reconocer fallos con graves infracciones al derecho de defensa.</li>
</ul>
<h3 data-sub="ef-245-jurisdiccion">N°2: que no se opongan a la jurisdicción nacional (párrs. 658-661)</h3>
<p><b>Embargos sobre bienes en Chile.</b> Cierta jurisprudencia leyó el art. 16 inc. 1° CC como norma de competencia: un foro exclusivo sobre bienes situados en Chile. El apunte la critica:</p>
<ul>
  <li>Hay que mirar primero el <b>CDIPr</b>, que ya regula la competencia sobre muebles e inmuebles.</li>
  <li>Confunde el estatuto real (lo que toca directamente al bien, <i>in rem</i>, como la tradición) con las obligaciones: el embargo es consecuencia de un incumplimiento. Por el derecho de prenda general (art. 2465 CC), un juez puede ordenar medidas sobre bienes en otro país, y viceversa.</li>
  <li>En la última década la Corte Suprema ha empezado a aceptar sentencias extranjeras con medidas cautelares sobre bienes en Chile. Antes la denegación era un «escudo protector de los incumplidores».</li>
</ul>
<div class="grid dos">
  <div class="card"><b>Interpretación restrictiva</b><p>Si los tribunales chilenos eran competentes según las normas internas, la sentencia extranjera no se reconoce.</p></div>
  <div class="card g"><b>Interpretación amplia (más recurrente)</b><p>Solo se opone si el asunto <b>debió</b> ser conocido por tribunales chilenos. No hay criterios claros para saber cuándo.</p></div>
</div>
<p>Ambas consagran un <b>imperialismo jurisdiccional</b>, que también se ve en los requisitos exigentes del art. 83 inc. 3° LMC.</p>
<h3 data-sub="ef-245-notificacion">N°3: debida notificación (párrs. 662-664)</h3>
<ul>
  <li><b>Picand</b>: se refiere a la notificación en el juicio extranjero. Si el condenado nunca fue notificado y no se puede decir que actuó en rebeldía, puede resistir el exequátur (analogía con la nulidad por falta de emplazamiento, art. 80 CPC).</li>
  <li><b>Otra lectura</b>: se refiere a la notificación del propio trámite de exequátur.</li>
  <li><b>Rebeldía</b>: examen caso a caso. Un error de notificación puede disfrazarse de rebeldía; pero si el condenado asumió voluntariamente la rebeldía, no hay impedimento.</li>
</ul>
<h3 data-sub="ef-245-ejecutoria">N°4: sentencia ejecutoriada (párrs. 665-666)</h3>
<p>Debe producir <b>cosa juzgada</b> según el derecho del país de origen. La doctrina mayoritaria no admite sentencias que no estén firmes. Excepción: el tratado del <b>MERCOSUR</b> permite ejecutar sentencias que causan ejecutoria; ahí opera el primer escalón y no el art. 245.</p>`
      },
      {
        id: 'ef-procedimiento', grupo: 'Cap. 5. Eficacia extraterritorial', titulo: 'III.B–C. Procedimiento y efectos del exequátur (párrs. 667-672)',
        html: `
<h3 data-sub="ef-contencioso">Procedimiento (párrs. 667-669)</h3>
<p><b>Negocios contenciosos:</b></p>
<div class="flow"><div class="node">Solicitud<small>art. 247 CPC</small></div><div class="arrow">→</div><div class="node">Traslado<small>art. 248</small></div><div class="arrow">→</div><div class="node">Contestación<small>art. 248</small></div><div class="arrow">→</div><div class="node y">Prueba (si se estima necesaria)<small>art. 250</small></div><div class="arrow">→</div><div class="node g">Sentencia inapelable</div></div>
<ul>
  <li><b>Solicitud</b>: requisitos de todo escrito, patrocinio y poder, copia legalizada o apostillada del fallo y traducción si hace falta.</li>
  <li><b>Traslado</b>: se notifica personalmente a la parte contra quien se pide. Si está en el extranjero, por exhorto internacional, en un cuaderno separado.</li>
  <li><b>Contestación</b>: plazo igual al de emplazamiento; con ella o en rebeldía, y oído el fiscal judicial, la Corte resuelve.</li>
  <li><b>Prueba</b>: como en los incidentes.</li>
</ul>
<div class="grid dos">
  <div class="card"><b>No contenciosos (art. 249 CPC)</b><p>Sin traslado (no hay contraparte). Basta oír al fiscal judicial; puede haber prueba.</p></div>
  <div class="card"><b>Laudos (art. 246 CPC)</b><p>«Doble exequátur»: visto bueno de un tribunal superior del país de origen. Obsoleto por la LACI y la CNY.</p></div>
</div>
<h3 data-sub="ef-efectos">Efectos (párrs. 670-672)</h3>
<ul>
  <li>Genera un <b>título ejecutivo</b>.</li>
  <li>Genera la excepción de <b>cosa juzgada</b>.</li>
  <li>Efectos <b>documentales y registrales</b>: la sentencia sirve como prueba.</li>
</ul>
<div class="cita">«Mandada cumplir una resolución pronunciada en país extranjero, se pedirá su ejecución al tribunal a quien habría correspondido conocer del negocio en primera o única instancia, si el juicio se hubiera promovido en Chile.»<span class="fuente">Art. 251 CPC</span></div>
<p>La ejecución sigue el procedimiento del tratado o, si no hay, un <b>juicio ejecutivo</b> ante el juez civil. En las sentencias constitutivas y declarativas todo termina con la autorización de la Corte: <b>ejecución impropia</b>.</p>`
      },
      {
        id: 'ef-actos', grupo: 'Cap. 5. Eficacia extraterritorial', titulo: 'IV. Reconocimiento de actos jurídicos (párrs. 673-681)',
        html: `
<h3 data-sub="ef-documentos">Documentos públicos extranjeros (párrs. 673-675)</h3>
<p>El principio de reconocimiento también vale para los actos de autoridades administrativas y ministros de fe extranjeros. Para que un documento público extranjero valga en Chile:</p>
<ol>
  <li><b>Forma</b> según la ley del país donde se otorgó (<i>lex locus regit actum</i>).</li>
  <li><b>Autenticidad</b>: apostilla o legalización (no confundir con la certificación del secretario del tribunal) y <b>traducción</b> (art. 347 CPC: perito designado por el tribunal; si se acompaña traducción, vale, salvo que la otra parte pida revisión dentro de seis días).</li>
  <li><b>Protocolización</b> en el caso de legalización (art. 420 N°5 COT).</li>
</ol>
<p class="small">Un instrumento privado no se vuelve público por apostillarse o legalizarse (nota 265).</p>
<p><b>Cónsules</b>: según el reglamento consular, son ministros de fe y pueden otorgar instrumentos públicos sin esos trámites; pero el Ministerio de Relaciones Exteriores verifica su firma.</p>
<h3 data-sub="ef-apostilla">Apostilla (párrs. 676-679)</h3>
<ul>
  <li>Certificación <b>única</b> creada por la Convención de La Haya de 1961 (un timbre o adhesivo; hoy, electrónica).</li>
  <li>Chile se hizo parte en <b>2016</b>. Antes había que seguir una cadena de legalizaciones.</li>
  <li>Cada país fija su reglamento; en Chile, la E-Apostilla se tramita por internet.</li>
</ul>
<div class="cita">«Los instrumentos públicos otorgados en un Estado Parte de la Convención de la Haya que Suprime la Exigencia de Legalización de Documentos Públicos Extranjeros, no deberán ser sometidos al procedimiento de legalización, si respecto de éstos se ha otorgado apostillas por la autoridad designada por el Estado de que dimana dicho instrumento.»<span class="fuente">Art. 345 bis CPC</span></div>
<h3 data-sub="ef-legalizacion">Legalización (párrs. 680-681)</h3>
<p>Comprueba (i) que el documento es <b>público</b> y (ii) que las <b>firmas</b> son verdaderas, mediante atestado de los funcionarios del art. 345 CPC. Tres formas:</p>
<table class="tabla">
  <tr><th>Forma</th><th>Quién atestigua</th></tr>
  <tr><td>a. Al otorgarse el instrumento</td><td>Agente diplomático o consular <b>chileno</b> en el país de origen; su firma la certifica el Ministerio de Relaciones Exteriores.</td></tr>
  <tr><td>b. Sin representación chilena</td><td>Agente de una <b>nación amiga</b> en el país de origen; certifican su Ministerio de Relaciones Exteriores (o su ministro diplomático en Chile) y el chileno.</td></tr>
  <tr><td>c. Con el documento ya en Chile</td><td>Agente diplomático <b>del país de origen acreditado en Chile</b>; su firma la certifica el Ministerio de Relaciones Exteriores chileno.</td></tr>
</table>`
      }
    ],

    interactivos: [
      {
        id: 'cascada', titulo: 'Exequátur: ¿qué escalón se aplica?', seccion: 'ef-exequatur',
        descripcion: 'Elige de dónde viene la sentencia y qué se puede probar. Muestra el escalón del sistema en cascada (párrs. 650-656).',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Tratado vigente con ese país</label><select id="t"><option value="n">No hay</option><option value="s">Sí (p. ej., MERCOSUR o CDIPr)</option></select></div>' +
            '<div class="campo"><label>Reciprocidad probada</label><select id="r"><option value="n">No se probó</option><option value="p">Ese país cumple las sentencias chilenas</option><option value="x">Ese país rechaza las sentencias chilenas</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var t = el.querySelector('#t').value, r = el.querySelector('#r').value, o;
            if (t === 's') o = ['ok', 'Escalón 1: sistema convencional.', 'Se aplican las normas del tratado (párr. 651). Por ejemplo, el MERCOSUR permite ejecutar sentencias que causan ejecutoria (párr. 666).'];
            else if (r === 'p') o = ['ok', 'Escalón 2: reciprocidad positiva (art. 243 CPC).', 'La sentencia tiene en Chile la misma fuerza que ese país da a las sentencias chilenas.'];
            else if (r === 'x') o = ['mal', 'Escalón 2: reciprocidad negativa (art. 244 CPC).', 'Si ese país no cumple las sentencias chilenas, las suyas no tienen fuerza en Chile.'];
            else o = ['ok', 'Escalón 3: regularidad internacional (art. 245 CPC).', 'Es la regla general en la práctica, porque la reciprocidad debe probarse y casi nunca se prueba (párr. 655). Hay que cumplir los cuatro requisitos del art. 245.'];
            el.querySelector('#out').innerHTML = '<div class="resultado ' + o[0] + '"><b>' + o[1] + '</b> ' + o[2] + '</div>';
          }
          el.querySelectorAll('select').forEach(function (x) { x.onchange = calc; }); calc();
        }
      },
      {
        id: 'requisitos245', titulo: 'Art. 245 CPC: ¿se concede el exequátur?', seccion: 'ef-regularidad',
        descripcion: 'Una sentencia extranjera llega por el escalón de la regularidad internacional. Decide si se concede o qué numeral falla, según el apunte (párrs. 657-666).',
        montar: function (el) {
          var casos = [
            ['El plazo para contestar la demanda en el país de origen era más corto que el chileno.', 'ok', 'El N°1 excluye las leyes de procedimiento: no impide el reconocimiento (párr. 657).'],
            ['La sentencia contiene una solución contraria a las bases sustantivas del derecho chileno.', '1', 'N°1: contraria a las leyes de la República, entendido como orden público internacional (párr. 657).'],
            ['El condenado nunca fue notificado de la demanda y no actuó en rebeldía.', '3', 'N°3: falta de debida notificación; Picand lo asimila a la falta de emplazamiento (párr. 662).'],
            ['El condenado fue notificado, pero decidió no comparecer en el juicio extranjero.', 'ok', 'Si asumió voluntariamente la rebeldía, no hay impedimento (párr. 664).'],
            ['La sentencia está apelada y pendiente en el país de origen.', '4', 'N°4: debe estar ejecutoriada y producir cosa juzgada según la ley de origen (párrs. 665-666).'],
            ['El asunto debía ser conocido necesariamente por tribunales chilenos.', '2', 'N°2: se opone a la jurisdicción nacional, en la interpretación amplia, la más recurrente (párr. 660).']
          ];
          var et = { ok: 'Se concede', '1': 'Falla N°1', '2': 'Falla N°2', '3': 'Falla N°3', '4': 'Falla N°4' };
          var i = 0, ok = 0;
          function pintar() {
            if (i >= casos.length) { el.innerHTML = '<div class="resultado ok"><b>Resultado: ' + ok + ' de ' + casos.length + '.</b> <button class="btn sec" id="re">Repetir</button></div>'; el.querySelector('#re').onclick = function () { i = 0; ok = 0; pintar(); }; return; }
            var c = casos[i];
            el.innerHTML = '<p class="small">Caso ' + (i + 1) + ' de ' + casos.length + '</p><p style="font-size:18px;font-weight:700">' + c[0] + '</p><div class="opciones-chip">' + Object.keys(et).map(function (k) { return '<button data-v="' + k + '">' + et[k] + '</button>'; }).join('') + '</div><div id="fb"></div>';
            el.querySelectorAll('[data-v]').forEach(function (b) {
              b.onclick = function () {
                var bien = b.dataset.v === c[1]; if (bien) ok++;
                el.querySelectorAll('[data-v]').forEach(function (x) { x.disabled = true; if (x.dataset.v === c[1]) x.classList.add('activo'); });
                el.querySelector('#fb').innerHTML = '<div class="resultado ' + (bien ? 'ok' : 'mal') + '"><b>' + (bien ? '✓ Correcto.' : '✗ Era: ' + et[c[1]] + '.') + '</b> ' + c[2] + '<div style="margin-top:10px"><button class="btn" id="sig">Siguiente</button></div></div>';
                el.querySelector('#sig').onclick = function () { i++; pintar(); };
              };
            });
          }
          pintar();
        }
      },
      {
        id: 'documento', titulo: 'Un documento público extranjero: ¿qué trámites necesita?', seccion: 'ef-actos',
        descripcion: 'Elige las circunstancias del documento. Muestra los trámites según el apunte (párrs. 674-681).',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Otorgado</label><select id="o"><option value="a">Ante autoridad extranjera</option><option value="c">Ante cónsul chileno</option></select></div>' +
            '<div class="campo"><label>País parte de la Convención de La Haya</label><select id="h"><option value="s">Sí</option><option value="n">No</option></select></div>' +
            '<div class="campo"><label>Representación chilena allí</label><select id="r"><option value="s">Sí</option><option value="n">No</option></select></div>' +
            '<div class="campo"><label>Idioma</label><select id="l"><option value="e">Español</option><option value="x">Otro</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var o = el.querySelector('#o').value, h = el.querySelector('#h').value, r = el.querySelector('#r').value, l = el.querySelector('#l').value, p = [];
            if (o === 'c') p.push('Instrumento ante cónsul chileno: es ministro de fe y no necesita apostilla ni legalización, pero el Ministerio de Relaciones Exteriores verifica su firma (párr. 675).');
            else if (h === 's') p.push('<b>Apostilla</b> de la autoridad del país de origen: no se legaliza (art. 345 bis CPC).');
            else {
              p.push('<b>Legalización</b> (art. 345 CPC): ' + (r === 's' ? 'atestado del agente diplomático o consular chileno en ese país (forma a.) o, ya en Chile, del agente de ese país acreditado aquí (forma c.).' : 'atestado de un agente de una nación amiga en ese país (forma b.) o, ya en Chile, del agente de ese país acreditado aquí (forma c.).'));
              p.push('<b>Protocolización</b> (art. 420 N°5 COT), que el apunte exige en el caso de legalización.');
            }
            if (l === 'x') p.push('<b>Traducción</b> (art. 347 CPC): por perito que designe el tribunal; si se acompaña, vale, salvo que la otra parte pida revisión dentro de seis días.');
            el.querySelector('#out').innerHTML = '<div class="resultado ok"><b>Trámites:</b><ul>' + p.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="small">Además, la forma debe ajustarse a la ley del lugar de otorgamiento (lex locus regit actum).</p></div>';
          }
          el.querySelectorAll('select').forEach(function (x) { x.onchange = calc; }); calc();
        }
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'ef-reconocimiento', sub: 'ef-pilar', enunciado: '¿Qué pregunta plantea el tercer pilar del DIPr?', opciones: ['Si un acto, sentencia o laudo extranjero se puede hacer valer en Chile', 'Qué tribunal es competente', 'Qué ley se aplica al fondo', 'Qué nacionalidad tiene una persona'], correcta: 0, explicacion: 'Párr. 634.' },
      { tipo: 'relacionar', seccion: 'ef-reconocimiento', sub: 'ef-pilar', enunciado: 'Relaciona cada objeto con su mecanismo de reconocimiento en Chile.', pares: [['Sentencia extranjera', 'Exequátur (CPC)'], ['Divorcio extranjero', 'LMC'], ['Laudo arbitral extranjero', 'LACI'], ['Documento público', 'Convención de La Haya (apostilla)']], explicacion: 'Párr. 636.' },
      { tipo: 'alternativas', seccion: 'ef-reconocimiento', sub: 'ef-concepto', enunciado: '¿Cuál NO es un elemento común del reconocimiento, según el apunte?', opciones: ['La revisión del fondo de lo resuelto', 'Un elemento de voluntad de quien reconoce', 'Una secuencia temporal', 'Que lo previo ya no se discute'], correcta: 0, explicacion: 'Párr. 638.' },
      { tipo: 'vf', seccion: 'ef-reconocimiento', sub: 'ef-concepto', enunciado: 'Según la opinión tradicional, los actos administrativos extranjeros solo producen efectos en su Estado de origen.', respuesta: true, explicacion: 'Párr. 643, aunque las excepciones aumentan (licencias, títulos, certificados).' },
      { tipo: 'alternativas', seccion: 'ef-reconocimiento', sub: 'ef-rec-ejec', enunciado: '¿Qué sentencias extranjeras pueden ejecutarse?', opciones: ['Solo las de condena', 'Las constitutivas', 'Las meramente declarativas', 'Todas'], correcta: 0, explicacion: 'Párr. 644 b.: las constitutivas y declarativas se reconocen, pero no se ejecutan.' },
      { tipo: 'vf', seccion: 'ef-reconocimiento', sub: 'ef-rec-ejec', enunciado: 'Reconocer una sentencia extranjera implica también su ejecución forzosa.', respuesta: false, explicacion: 'Párrs. 641 y 644: la ejecución requiere normalmente un procedimiento adicional.' },
      { tipo: 'alternativas', seccion: 'ef-exequatur', sub: 'ef-exq-concepto', enunciado: '¿Qué tribunal conoce del exequátur en Chile?', opciones: ['La Corte Suprema, en sala', 'El juez de letras del domicilio del demandado', 'La Corte de Apelaciones de Santiago', 'Un árbitro'], correcta: 0, explicacion: 'Párrs. 646 y 649.' },
      { tipo: 'vf', seccion: 'ef-exequatur', sub: 'ef-exq-concepto', enunciado: 'En el exequátur, la Corte Suprema puede revisar si la sentencia extranjera resolvió bien el fondo.', respuesta: false, explicacion: 'Párrs. 646-649: no es instancia; solo verifica requisitos.' },
      { tipo: 'alternativas', seccion: 'ef-exequatur', sub: 'ef-exq-concepto', enunciado: '¿En qué orden opera el sistema en cascada del exequátur?', opciones: ['Tratados, reciprocidad y regularidad internacional', 'Reciprocidad, tratados y orden público', 'Regularidad internacional, tratados y reciprocidad', 'Ley del país de origen, tratados y reciprocidad'], correcta: 0, explicacion: 'Párrs. 650-656.' },
      { tipo: 'alternativas', seccion: 'ef-exequatur', sub: 'ef-convencional', enunciado: '¿Qué tratado debe aplicar la Corte Suprema a una sentencia de Argentina, según el ejemplo del apunte?', opciones: ['El acuerdo del MERCOSUR', 'La Convención de Nueva York de 1958', 'La Convención de La Haya de 1961', 'Ninguno: va directo al art. 245 CPC'], correcta: 0, explicacion: 'Párr. 651.' },
      { tipo: 'vf', seccion: 'ef-exequatur', sub: 'ef-convencional', enunciado: 'La Convención de Nueva York de 1956 sobre obtención de alimentos ha tenido amplia aplicación en Chile.', respuesta: false, explicacion: 'Párr. 652 a.: no ha tenido aplicación en Chile.' },
      { tipo: 'relacionar', seccion: 'ef-exequatur', sub: 'ef-reciprocidad', enunciado: 'Relaciona cada dimensión de la reciprocidad con su artículo y regla.', pares: [['Art. 243 CPC', 'Misma fuerza que ese país da a las sentencias chilenas'], ['Art. 244 CPC', 'Si ese país no cumple las chilenas, las suyas no tienen fuerza']], explicacion: 'Párr. 653.' },
      { tipo: 'alternativas', seccion: 'ef-exequatur', sub: 'ef-reciprocidad', enunciado: '¿Por qué el apunte dice que la reciprocidad es «letra muerta»?', opciones: ['Porque quien la alega debe probarla y es difícil', 'Porque fue derogada', 'Porque solo se aplica a laudos', 'Porque la reemplazó la Convención de La Haya'], correcta: 0, explicacion: 'Párr. 655.' },
      { tipo: 'alternativas', seccion: 'ef-exequatur', sub: 'ef-reciprocidad', enunciado: 'Según el criterio jurisprudencial (posición ecléctica), ¿qué reciprocidad exige el CPC?', opciones: ['Tanto la legal como la de hecho', 'Solo la legal', 'Solo la de hecho', 'Ninguna'], correcta: 0, explicacion: 'Párr. 654 c.: el legislador no distingue.' },
      { tipo: 'vf', seccion: 'ef-regularidad', sub: 'ef-245-leyes', enunciado: 'Una sentencia extranjera no se reconoce si el plazo para contestar en el país de origen era más corto que el chileno.', respuesta: false, explicacion: 'Párr. 657: el N°1 no considera las leyes de procedimiento.' },
      { tipo: 'alternativas', seccion: 'ef-regularidad', sub: 'ef-245-leyes', enunciado: '¿Cómo debe interpretarse el art. 245 N°1 CPC, según el apunte?', opciones: ['Como una aplicación del orden público internacional', 'Como exigencia de que se haya aplicado la ley chilena', 'Como exigencia de que el juicio siguiera el CPC', 'Como regla de competencia'], correcta: 0, explicacion: 'Párr. 657.' },
      { tipo: 'alternativas', seccion: 'ef-regularidad', sub: 'ef-245-jurisdiccion', enunciado: '¿Por qué el apunte critica negar el exequátur a una sentencia extranjera que embarga un bien en Chile con base en el art. 16 CC?', opciones: ['Porque el embargo es consecuencia de una obligación incumplida, no una cuestión del estatuto real', 'Porque el art. 16 CC fue derogado', 'Porque los inmuebles nunca se embargan', 'Porque el exequátur no se aplica a medidas cautelares'], correcta: 0, explicacion: 'Párr. 658 b.: el art. 16 rige lo que toca directamente al bien (in rem); además, primero hay que mirar el CDIPr.' },
      { tipo: 'relacionar', seccion: 'ef-regularidad', sub: 'ef-245-jurisdiccion', enunciado: 'Relaciona cada lectura del art. 245 N°2 CPC con su contenido.', pares: [['Interpretación restrictiva', 'No se reconoce si los tribunales chilenos eran competentes'], ['Interpretación amplia', 'No se reconoce si el asunto debió ser conocido por tribunales chilenos']], explicacion: 'Párrs. 659-660. Ambas reflejan un imperialismo jurisdiccional (párr. 661).' },
      { tipo: 'vf', seccion: 'ef-regularidad', sub: 'ef-245-jurisdiccion', enunciado: 'En la última década, la Corte Suprema ha empezado a aceptar sentencias extranjeras que decretan medidas cautelares sobre bienes situados en Chile.', respuesta: true, explicacion: 'Párr. 658 c.' },
      { tipo: 'alternativas', seccion: 'ef-regularidad', sub: 'ef-245-notificacion', enunciado: 'Según Picand, ¿a qué notificación se refiere el art. 245 N°3 CPC?', opciones: ['A la del juicio contencioso seguido en el extranjero', 'A la del trámite de exequátur', 'A la de la sentencia chilena', 'A la del fiscal judicial'], correcta: 0, explicacion: 'Párr. 662; otra lectura la refiere al exequátur (párr. 663).' },
      { tipo: 'vf', seccion: 'ef-regularidad', sub: 'ef-245-notificacion', enunciado: 'Si el condenado asumió voluntariamente la rebeldía en el juicio extranjero, no hay impedimento para el exequátur.', respuesta: true, explicacion: 'Párr. 664.' },
      { tipo: 'alternativas', seccion: 'ef-regularidad', sub: 'ef-245-ejecutoria', enunciado: '¿Qué excepción al requisito de sentencia ejecutoriada menciona el apunte?', opciones: ['El tratado del MERCOSUR, que permite ejecutar sentencias que causan ejecutoria', 'La Convención de La Haya', 'El art. 251 CPC', 'Ninguna'], correcta: 0, explicacion: 'Párr. 666.' },
      { tipo: 'alternativas', seccion: 'ef-procedimiento', sub: 'ef-contencioso', enunciado: 'En un exequátur contencioso, ¿cómo se notifica a la parte que está en el extranjero?', opciones: ['Por exhorto internacional, en un cuaderno separado', 'Por aviso en el Diario Oficial', 'Por carta certificada', 'No se notifica'], correcta: 0, explicacion: 'Párr. 667 b. (art. 248 CPC).' },
      { tipo: 'vf', seccion: 'ef-procedimiento', sub: 'ef-contencioso', enunciado: 'La sentencia que resuelve el exequátur es apelable ante el pleno de la Corte Suprema.', respuesta: false, explicacion: 'Párr. 667 e.: es inapelable.' },
      { tipo: 'alternativas', seccion: 'ef-procedimiento', sub: 'ef-contencioso', enunciado: 'En un exequátur de negocio no contencioso (art. 249 CPC), ¿qué ocurre?', opciones: ['No hay traslado; basta oír al fiscal judicial', 'Se notifica personalmente a todos los interesados', 'Lo resuelve un juez de letras', 'Se exige doble exequátur'], correcta: 0, explicacion: 'Párr. 668.' },
      { tipo: 'alternativas', seccion: 'ef-procedimiento', sub: 'ef-efectos', enunciado: 'Concedido el exequátur de una sentencia de condena, ¿ante quién se pide su ejecución?', opciones: ['Ante el tribunal que habría conocido en primera o única instancia si el juicio se hubiera promovido en Chile', 'Ante la misma Corte Suprema', 'Ante el tribunal extranjero', 'Ante el Ministerio de Relaciones Exteriores'], correcta: 0, explicacion: 'Art. 251 CPC; párr. 671.' },
      { tipo: 'vf', seccion: 'ef-procedimiento', sub: 'ef-efectos', enunciado: 'En las sentencias constitutivas y declarativas, el trámite termina con la autorización de la Corte Suprema (ejecución impropia).', respuesta: true, explicacion: 'Párr. 672.' },
      { tipo: 'alternativas', seccion: 'ef-actos', sub: 'ef-documentos', enunciado: '¿Qué ley rige la forma de un documento público otorgado en el extranjero?', opciones: ['La del país donde se otorgó (lex locus regit actum)', 'La chilena', 'La del domicilio del otorgante', 'La que elijan las partes'], correcta: 0, explicacion: 'Párr. 674 a.' },
      { tipo: 'vf', seccion: 'ef-actos', sub: 'ef-documentos', enunciado: 'Un instrumento privado se convierte en público al ser apostillado.', respuesta: false, explicacion: 'Nota 265.' },
      { tipo: 'alternativas', seccion: 'ef-actos', sub: 'ef-apostilla', enunciado: '¿Desde qué año es Chile parte de la Convención de La Haya que suprime la legalización?', opciones: ['2016', '1961', '1998', '2004'], correcta: 0, explicacion: 'Párr. 677. La convención es de 1961.' },
      { tipo: 'alternativas', seccion: 'ef-actos', sub: 'ef-legalizacion', enunciado: 'No hay representación chilena en el país de origen del documento. ¿Cómo puede legalizarse allí?', opciones: ['Con el atestado de un agente de una nación amiga acreditado en ese país', 'No puede legalizarse', 'Con la firma de un notario chileno', 'Con la sola traducción'], correcta: 0, explicacion: 'Art. 345 CPC; párr. 681 b.' },
      { tipo: 'oral', seccion: 'ef-reconocimiento', sub: 'ef-rec-ejec', enunciado: 'Explique qué es el reconocimiento en DIPr y en qué se distingue de la ejecución.', puntos: ['El tercer pilar y sus mecanismos en Chile.', 'Núcleo común del reconocimiento.', 'Resoluciones, documentos y actos administrativos.', 'Reconocimiento (efectos declarativos, probatorios, cosa juzgada) vs. ejecución (solo condena).'], norma: 'Apunte oficial, párrs. 634-644' },
      { tipo: 'oral', seccion: 'ef-exequatur', sub: 'ef-exq-concepto', enunciado: 'Explique el exequátur y el sistema en cascada del derecho chileno.', puntos: ['Concepto; Corte Suprema; no es instancia.', 'Escalón 1: tratados (MERCOSUR, CNY, CDIPr).', 'Escalón 2: reciprocidad positiva y negativa; tipos; letra muerta.', 'Escalón 3: regularidad internacional, regla general.'], norma: 'Arts. 243-245 CPC' },
      { tipo: 'oral', seccion: 'ef-regularidad', sub: 'ef-245-jurisdiccion', enunciado: 'Analice los requisitos del art. 245 CPC para conceder el exequátur.', puntos: ['N°1: orden público internacional; leyes de procedimiento.', 'N°2: embargos y art. 16 CC; interpretaciones restrictiva y amplia; imperialismo jurisdiccional.', 'N°3: notificación (Picand, otra lectura) y rebeldía.', 'N°4: ejecutoria; excepción MERCOSUR.'], norma: 'Art. 245 CPC' },
      { tipo: 'oral', seccion: 'ef-procedimiento', sub: 'ef-efectos', enunciado: 'Describa el procedimiento de exequátur y sus efectos.', puntos: ['Contencioso: solicitud, traslado, contestación, prueba, sentencia inapelable.', 'No contencioso: fiscal judicial.', 'Laudos: doble exequátur, obsoleto.', 'Efectos: título ejecutivo, cosa juzgada, prueba.', 'Art. 251 CPC y ejecución impropia.'], norma: 'Arts. 246-251 CPC' },
      { tipo: 'oral', seccion: 'ef-actos', sub: 'ef-legalizacion', enunciado: '¿Qué requisitos debe cumplir un documento público extranjero para valer en Chile?', puntos: ['Forma: lex locus regit actum.', 'Apostilla (Convención de La Haya, art. 345 bis CPC).', 'Legalización y sus tres formas (art. 345 CPC).', 'Traducción (art. 347 CPC) y protocolización (art. 420 N°5 COT).', 'Instrumentos ante cónsules.'], norma: 'Arts. 345, 345 bis y 347 CPC; art. 420 N°5 COT' }
    ]
  });
})();
