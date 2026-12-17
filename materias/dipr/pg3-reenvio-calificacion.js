/* Unidad 3 — Reenvío y calificación (Parte General).
   Programa: puntos 2.4.1 (reenvío) y 2.4.2 (calificación).
   Fuentes: clases 4, 5 y 6 del curso (2026); Carlos y Gabriel Villarroel, Derecho Internacional Privado
   (2ª ed., 2015), caps. V y VI; apuntes de Lukas y Tomás (clases del 18/08 al 27/08).
   El orden es el del programa; en clases se vio primero la calificación. */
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
    id: 'pg3', numero: 3, bloque: 'Parte General',
    titulo: 'Reenvío y calificación',
    resumen: 'Los dos primeros problemas de aplicación de la norma de conflicto. Reenvío: qué parte del derecho extranjero se aplica, grados, casos Collier y Forgo, argumentos, reenvío circular, foreign court theory, límites y Chile (Tschumi con Tschumi). Calificación: la viuda maltesa, lex fori, lex causae y método comparativo, las tres etapas del proceso y Chile (caso Clark y Código de Bustamante).',
    lecturas: 'Clases 4 (calificación), 5 y 6 (reenvío) del curso. Villarroel y Villarroel, Derecho Internacional Privado (2ª ed., 2015), cap. V (pp. 60-69) y cap. VI (pp. 70-82). Apuntes de clases de Lukas y Tomás (18/08, 20/08, 25/08 y 27/08). El orden y la numeración siguen el programa del curso (2.4.1 y 2.4.2); en clases se vio primero la calificación.',

    glosario: [
      { termino: 'Reenvío', definicion: 'Problema que surge cuando la norma de conflicto del foro designa un derecho extranjero, se entiende que la remisión incluye sus normas de conflicto, y estas usan un factor de conexión distinto, de modo que remiten de vuelta al foro o a un tercer derecho.', fuente: 'Villarroel, cap. VI, pp. 70 y 73', seccion: 'reenvio-concepto', sub: 'rv-pregunta', alias: ['reenvio', 'renvoi'] },
      { termino: 'Referencia mínima', definicion: 'Teoría según la cual la remisión al derecho extranjero alcanza solo a sus normas materiales. El foro prescinde de las normas de conflicto extranjeras, por lo que no puede haber reenvío.', fuente: 'Clase 5; Villarroel, p. 70', seccion: 'reenvio-concepto', sub: 'rv-pregunta', alias: ['teoria de la referencia minima'] },
      { termino: 'Referencia máxima', definicion: 'Teoría según la cual la remisión al derecho extranjero se hace a este en su conjunto, incluidas sus normas de conflicto. Es presupuesto del reenvío.', fuente: 'Villarroel, p. 73', seccion: 'reenvio-concepto', sub: 'rv-pregunta', alias: ['teoria de la referencia maxima'] },
      { termino: 'Envío', definicion: 'Situación en que el derecho designado por el foro acepta la remisión, porque su norma de conflicto coincide con la del foro o porque no tiene norma de conflicto para el caso. No es un reenvío propiamente tal.', fuente: 'Villarroel, p. 70', seccion: 'reenvio-concepto', sub: 'rv-grados', alias: ['envio'] },
      { termino: 'Reenvío de primer grado', definicion: 'El derecho designado por el foro devuelve la solución a la propia lex fori. Ejemplo: en Inglaterra se discute la capacidad de un inglés domiciliado en Francia.', fuente: 'Villarroel, p. 70', seccion: 'reenvio-concepto', sub: 'rv-grados', alias: ['reenvio de retorno', 'primer grado'] },
      { termino: 'Reenvío de segundo grado', definicion: 'El derecho designado por el foro remite la solución a un tercer derecho. Ejemplo: en Inglaterra se discute la capacidad de un alemán domiciliado en Italia.', fuente: 'Villarroel, pp. 70-71', seccion: 'reenvio-concepto', sub: 'rv-grados', alias: ['reenvio de transmision', 'reenvio de remision', 'segundo grado'] },
      { termino: 'Caso Forgo', definicion: 'Sentencia de la Corte de Casación francesa de 24 de junio de 1878, que aceptó el reenvío de primer grado que la ley bávara hacía a la ley francesa en la sucesión mobiliaria de un bávaro que vivió en Francia. Dio origen al estudio doctrinal del reenvío.', fuente: 'Villarroel, pp. 71-72', seccion: 'reenvio-casos', sub: 'rv-forgo', alias: ['forgo', 'affaire forgo'] },
      { termino: 'Collier v. Rivaz', definicion: 'Caso inglés de 1841 sobre la validez formal de un testamento y seis codicilos otorgados por un inglés domiciliado en Bélgica. El juez aceptó la remisión belga a la ley inglesa y validó los cuatro codicilos hechos en forma inglesa. Origen de la foreign court theory.', fuente: 'Villarroel, p. 71', seccion: 'reenvio-casos', sub: 'rv-collier', alias: ['collier', 'rivaz', 'collier con rivaz'] },
      { termino: 'Reenvío circular', definicion: 'Círculo vicioso que se produce cuando, en una cadena de reenvíos, se designa una ley que ya había sido designada antes como aplicable.', fuente: 'Villarroel, p. 77', seccion: 'reenvio-circular', sub: 'rv-circular', alias: ['circulo vicioso', 'circuito de reenvios'] },
      { termino: 'Teoría del agotamiento de la regla de conflicto', definicion: 'Tesis del profesor chileno Jaime Navarrete (1969): en un reenvío circular se aplica el derecho material del sistema cuya regla de conflicto ya fue considerada, porque esa regla agotó sus efectos. Si ese derecho anula la relación, se aplica el inmediatamente anterior de la cadena que la valide.', fuente: 'Villarroel, pp. 78-79; clase 6', seccion: 'reenvio-circular', sub: 'rv-soluciones', alias: ['jaime navarrete', 'agotamiento', 'teoria del agotamiento'] },
      { termino: 'Foreign court theory', definicion: 'Sistema británico o «reenvío total»: el juez del foro resuelve como lo haría el juez del país cuyo derecho fue designado, incluida la opinión que ese derecho tenga sobre el reenvío.', fuente: 'Villarroel, p. 79', seccion: 'reenvio-circular', sub: 'rv-fct', alias: ['reenvio total', 'teoria del tribunal extranjero'] },
      { termino: 'Tschumi con Tschumi', definicion: 'Fallo de la Corte Suprema de 1944 que acogió la tesis de la aceptación del reenvío en Chile, a partir del antiguo art. 135 inc. 2° del Código Civil.', fuente: 'Villarroel, p. 81 (RDJ t. XLII, 2ª parte, secc. 1ª, p. 331)', seccion: 'reenvio-chile', sub: 'rv-tschumi', alias: ['tschumi'] },
      { termino: 'Calificación', definicion: 'En DIPr, determinar la naturaleza jurídica de una relación para incluirla en las categorías jurídicas de la lex fori y saber así qué norma de conflicto se aplica.', fuente: 'Villarroel, p. 60', seccion: 'calificacion-concepto', sub: 'cf-concepto', alias: ['calificaciones', 'calificar', 'conflicto de calificaciones'] },
      { termino: 'Viuda maltesa (caso Bartholo)', definicion: 'Caso de 1889 ante los tribunales de Argelia. Una viuda pidió la «cuarta del cónyuge pobre» sobre un inmueble: si la pretensión era sucesoria, regía la ley francesa y perdía; si era de régimen matrimonial, regía la ley de Malta y ganaba.', fuente: 'Villarroel, p. 61; Lukas y Tomás, 18/08', seccion: 'calificacion-concepto', sub: 'cf-maltesa', alias: ['viuda maltesa', 'bartholo', 'cuarta del conyuge pobre'] },
      { termino: 'Lex causae', definicion: 'Ley que, designada por la norma de conflicto, rige el fondo del asunto. Se opone a la lex fori, que es la ley del tribunal que conoce.', fuente: 'Villarroel, pp. 54 y 63', seccion: 'calificacion-tesis', sub: 'cf-causae', alias: ['lex caussae', 'ley de la causa'] },
      { termino: 'Pagarés de Tennessee', definicion: 'Caso alemán en que la prescripción se calificó según la lex causae, que la consideraba procesal. El tribunal no aplicó la prescripción alemana ni la de Tennessee y acogió la demanda, aunque la deuda estaba prescrita en ambos derechos.', fuente: 'Villarroel, pp. 62-63', seccion: 'calificacion-tesis', sub: 'cf-causae', alias: ['tennessee', 'pagares de tennessee'] },
      { termino: 'Doble calificación', definicion: 'Tesis de Cheshire (que luego la abandonó) y Robertson: una primera calificación provisoria por la lex fori y una segunda, definitiva, por la lex causae.', fuente: 'Villarroel, p. 64', seccion: 'calificacion-tesis', sub: 'cf-causae', alias: ['robertson'] },
      { termino: 'Calificación autónoma (Rabel)', definicion: 'Método comparativo: los conceptos de las normas de conflicto son autónomos y se definen con categorías propias del DIPr, más amplias que las de cada derecho interno.', fuente: 'Villarroel, pp. 64-65', seccion: 'calificacion-tesis', sub: 'cf-rabel', alias: ['rabel', 'metodo comparativo', 'categorias universales'] },
      { termino: 'Método IRAC', definicion: 'Esquema de razonamiento usado en clases: Issue (asunto), Rule (norma), Application (aplicación) y Conclusion (conclusión). En un caso internacional, la norma es primero la de conflicto del foro y después la sustantiva del derecho designado.', fuente: 'Clase 4', seccion: 'calificacion-proceso', sub: 'cf-silogismo', alias: ['irac', 'airac'] },
      { termino: 'Caso Clark', definicion: 'Fallo de la Corte Suprema de 1863: la sucesión de un inglés muerto y domiciliado en Chile se rige por la ley chilena, aunque según la ley inglesa hubiera muerto civilmente en Inglaterra. La Corte calificó conforme a la lex fori.', fuente: 'Clase 4', seccion: 'calificacion-chile', sub: 'cf-clark', alias: ['clark', 'juan clark', 'muerte civil'] }
    ],

    secciones: [
      {
        id: 'reenvio-concepto', grupo: '2.4.1. El reenvío', titulo: 'Concepto, presupuestos y grados',
        html: `
<h3 data-sub="rv-pregunta">La pregunta del reenvío</h3>
<p>La norma de conflicto del foro ordena aplicar un derecho extranjero. Surge una duda: <b>¿qué parte de ese derecho se aplica?</b></p>
<div class="grid dos">
  <div class="card"><b>Referencia mínima</b><p>Solo sus <b>normas materiales</b>. El juez va directo a la solución de fondo. Aquí no hay reenvío posible.</p></div>
  <div class="card"><b>Referencia máxima</b><p>Ese derecho <b>en su conjunto</b>, incluidas sus <b>normas de conflicto</b>. El juez pregunta primero si ese derecho se considera competente.</p></div>
</div>
<p class="small">Fuente: clase 5; Villarroel, pp. 70 y 73; Lukas y Tomás, 25/08.</p>
<h3 data-sub="rv-presupuestos">Los tres presupuestos (copulativos)</h3>
<ol>
  <li>Al menos <b>dos ordenamientos</b> jurídicos relacionados con el caso.</li>
  <li>Que la lex fori adopte la <b>referencia máxima</b>.</li>
  <li>Que los <b>factores de conexión sean distintos</b> en el foro y en el derecho designado (por ejemplo, domicilio y nacionalidad).</li>
</ol>
<p>Cada factor de conexión se interpreta según <b>su propia ley</b> (Mayer): la norma de conflicto extranjera se lee como la leería el derecho extranjero.</p>
<h3 data-sub="rv-grados">Envío y grados del reenvío</h3>
<p>Si se acepta la referencia máxima, hay tres posibilidades:</p>
<table class="tabla"><thead><tr><th>Figura</th><th>Qué pasa</th><th>Ejemplo (juicio en Inglaterra)</th></tr></thead><tbody>
<tr><td><b>Envío</b></td><td>El derecho designado acepta: usa el mismo factor de conexión o no tiene norma de conflicto para el caso.</td><td>No es un reenvío propiamente tal.</td></tr>
<tr><td><b>Primer grado</b> (de retorno)</td><td>El derecho designado <b>devuelve</b> la solución al foro.</td><td>Capacidad de un <b>inglés domiciliado en Francia</b>: Inglaterra mira el domicilio (Francia); Francia, la nacionalidad (Inglaterra).</td></tr>
<tr><td><b>Segundo grado</b> (de transmisión)</td><td>El derecho designado remite a un <b>tercer</b> derecho.</td><td>Capacidad de un <b>alemán domiciliado en Italia</b>: Inglaterra mira el domicilio (Italia); Italia, la nacionalidad (Alemania).</td></tr>
</tbody></table>
<figure class="diagrama" style="max-width:440px;margin:16px auto">
<svg viewBox="0 0 320 236" role="img" aria-label="Esquema: en el reenvío de primer grado Inglaterra remite a Francia y Francia devuelve a Inglaterra; en el de segundo grado Inglaterra remite a Italia e Italia remite a Alemania">
<defs><marker id="m-reenvio" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#637386"/></marker></defs>
<text x="10" y="18" font-size="13" font-weight="700">Primer grado</text>
<rect x="10" y="32" width="110" height="46" rx="8" fill="#eaf4fb" stroke="#1479c9"/><text x="65" y="52" font-size="12" text-anchor="middle">Inglaterra</text><text x="65" y="68" font-size="12" text-anchor="middle">foro: domicilio</text>
<rect x="200" y="32" width="110" height="46" rx="8" fill="#fff8cc" stroke="#c9a400"/><text x="255" y="52" font-size="12" text-anchor="middle">Francia</text><text x="255" y="68" font-size="12" text-anchor="middle">nacionalidad</text>
<line x1="122" y1="46" x2="197" y2="46" stroke="#637386" stroke-width="2" marker-end="url(#m-reenvio)"/>
<line x1="198" y1="66" x2="123" y2="66" stroke="#637386" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#m-reenvio)"/>
<text x="160" y="98" font-size="12" text-anchor="middle" fill="#637386">se aplica el derecho material inglés</text>
<text x="10" y="132" font-size="13" font-weight="700">Segundo grado</text>
<rect x="5" y="146" width="90" height="46" rx="8" fill="#eaf4fb" stroke="#1479c9"/><text x="50" y="166" font-size="12" text-anchor="middle">Inglaterra</text><text x="50" y="182" font-size="12" text-anchor="middle">domicilio</text>
<rect x="115" y="146" width="90" height="46" rx="8" fill="#fff8cc" stroke="#c9a400"/><text x="160" y="166" font-size="12" text-anchor="middle">Italia</text><text x="160" y="182" font-size="12" text-anchor="middle">nacionalidad</text>
<rect x="225" y="146" width="90" height="46" rx="8" fill="#eaf7f0" stroke="#20845c"/><text x="270" y="166" font-size="12" text-anchor="middle">Alemania</text><text x="270" y="182" font-size="12" text-anchor="middle">nacionalidad</text>
<line x1="96" y1="169" x2="112" y2="169" stroke="#637386" stroke-width="2" marker-end="url(#m-reenvio)"/>
<line x1="206" y1="169" x2="222" y2="169" stroke="#637386" stroke-width="2" marker-end="url(#m-reenvio)"/>
<text x="160" y="212" font-size="12" text-anchor="middle" fill="#637386">Alemania acepta: se aplica</text><text x="160" y="228" font-size="12" text-anchor="middle" fill="#637386">el derecho material alemán</text>
</svg><figcaption>La capacidad de una persona, con los ejemplos de Villarroel (pp. 70-71).</figcaption></figure>`
      },
      {
        id: 'reenvio-casos', grupo: '2.4.1. El reenvío', titulo: 'Los casos: Collier v. Rivaz y Forgo',
        html: `
<h3 data-sub="rv-collier">Collier v. Rivaz (Inglaterra, 1841)</h3>
<p>Un inglés <b>domiciliado en Bélgica</b> otorgó allí un testamento y seis codicilos. El testamento y dos codicilos seguían la forma belga; los otros <b>cuatro</b>, la forma inglesa.</p>
<ul>
  <li>El derecho inglés sometía la validez formal a la ley del <b>domicilio</b>: la belga. Con esa sola remisión, los cuatro codicilos eran nulos.</li>
  <li>Pero la norma de conflicto belga remitía a la <b>ley nacional</b> del testador: la inglesa.</li>
  <li>El juez inglés aceptó esa remisión y <b>validó también los cuatro codicilos</b>.</li>
</ul>
<p><b>Por qué importa:</b> de aquí nace la <i>foreign court theory</i>: resolver como lo habría hecho el tribunal extranjero.</p>
<div class="callout yellow"><p>Lukas y Tomás escriben que el testador estaba «domiciliado en Inglaterra». Según Villarroel (p. 71) su domicilio estaba en <b>Bélgica</b>. Así se explica que el derecho inglés remitiera a la ley belga.</p></div>
<h3 data-sub="rv-forgo">El caso Forgo (Francia, 1878)</h3>
<p>Es el caso más famoso y el que abrió el estudio del reenvío.</p>
<ol>
  <li><b>Los hechos.</b> Javier Forgo, hijo natural de nacionalidad <b>bávara</b>, llegó a Francia a los cinco años y vivió en Pau. Murió a los 68 años con una importante fortuna <b>mobiliaria</b> y solo parientes colaterales.</li>
  <li><b>El domicilio.</b> Para tener domicilio de derecho en Francia se necesitaba un decreto que nunca pidió. Por eso conservaba su domicilio <b>de derecho en Baviera</b> y en Francia tenía solo uno <b>de hecho</b>.</li>
  <li><b>La norma francesa.</b> La sucesión mobiliaria se regía por la ley del último domicilio de derecho: la bávara. Según ella, los colaterales heredaban. Según la ley francesa, no, y los bienes quedaban para el <b>Fisco</b>.</li>
  <li><b>El argumento del Fisco.</b> La ley bávara tenía su propia norma de conflicto: la sucesión mobiliaria se rige por el domicilio <b>efectivo</b>. Ese estaba en Francia, así que devolvía la solución a la ley francesa.</li>
  <li><b>El fallo.</b> La Corte de Casación acogió el recurso el <b>24 de junio de 1878</b>: triunfó la tesis del reenvío de primer grado, que dejaba la herencia al Fisco.</li>
</ol>
<div class="callout"><p>Lukas y Tomás destacan que fue la <b>conveniencia fiscal</b> la que impulsó la creación de esta institución.</p></div>`
      },
      {
        id: 'reenvio-debate', grupo: '2.4.1. El reenvío', titulo: 'Argumentos y derecho comparado',
        html: `
<h3 data-sub="rv-coordinacion">La explicación moderna: coordinar</h3>
<p>La doctrina clásica veía el reenvío como un <b>abandono</b> de la norma de conflicto propia. La explicación actual (Lerebours-Pigeonnière) es otra: la lex fori admite que el derecho que ella misma designó <b>modifique</b> la solución de principio. El foro no renuncia: <b>coordina</b> su norma con la extranjera.</p>
<h3 data-sub="rv-contra">En contra del reenvío</h3>
<ul>
  <li><b>El conflicto ya está zanjado.</b> La norma de conflicto que se aplica es la del foro, no la extranjera (Bartin). Pillet lo funda en la <b>soberanía</b>.</li>
  <li><b>Círculo vicioso</b> o cadena indefinida de remisiones.</li>
  <li><b>Es ilógico</b> (Rigaux): para aceptar el primer grado, el foro mira la norma de conflicto del derecho extranjero, y al volver a su propio derecho mira solo la norma material.</li>
</ul>
<h3 data-sub="rv-favor">A favor del reenvío</h3>
<ul>
  <li><b>Armonía internacional de soluciones.</b> El segundo grado permite que el caso se resuelva igual en todos los países involucrados. Es uno de los objetivos más importantes del DIPr.</li>
  <li><b>Facilita la tarea del juez.</b> En el primer grado termina aplicando su propia ley. Ojo: eso ocurre <b>después</b> de respetar el elemento internacional, no en vez de hacerlo.</li>
  <li><b>Previsibilidad para las partes.</b> La solución es la misma donde sea que se demande.</li>
</ul>
<div class="card"><b>El ejemplo de Raape</b><p>Un tío y una sobrina suizos se casan en Rusia. El derecho civil suizo prohíbe ese matrimonio; el ruso lo permite. Pero las normas de conflicto de <b>ambos</b> países miran la ley del lugar de celebración: el matrimonio es <b>válido en Suiza y en Rusia</b>.</p><p>La validez se discute en <b>Alemania</b>, que aplica la ley nacional. Sin reenvío, el juez alemán usa el derecho material suizo y lo declara <b>nulo</b>. Para Raape el resultado es «monstruosamente injusto», y esta ventaja es la «roca de bronce» contra la que se estrellan los adversarios del reenvío.</p></div>
<h3 data-sub="rv-comparado">Derecho comparado</h3>
<table class="tabla"><thead><tr><th>Posición</th><th>Países</th></tr></thead><tbody>
<tr><td>Lo aceptan</td><td>Francia, Inglaterra, Bélgica y Austria.</td></tr>
<tr><td>Con límites</td><td><b>Alemania:</b> primer grado; el segundo, si no contraviene el sentido de la norma alemana. <b>España:</b> solo primer grado. <b>Suiza:</b> solo cuando su ley lo determina. <b>Italia</b> (1995): primer grado, y segundo si la ley del Estado al que se reenvía lo acepta.</td></tr>
<tr><td>Lo rechazan</td><td>Holanda, Grecia, Portugal, los países escandinavos y Estados Unidos.</td></tr>
</tbody></table>
<p class="small">Villarroel, pp. 74-75 (2ª ed., 2015): el cuadro refleja el estado del derecho a la fecha del manual.</p>`
      },
      {
        id: 'reenvio-circular', grupo: '2.4.1. El reenvío', titulo: 'Reenvío circular, reenvío total y límites',
        html: `
<h3 data-sub="rv-circular">El problema: la cadena vuelve sobre sus pasos</h3>
<p>Una cadena <b>indefinida</b> no es un problema real: los factores de conexión son pocos y los países suelen elegir soluciones parecidas. La verdadera dificultad es el <b>reenvío circular</b>: se designa una ley que <b>ya había sido designada</b> antes.</p>
<div class="flow"><div class="node">A<small>lex fori</small></div><div class="arrow">→</div><div class="node">B<small>segunda ley</small></div><div class="arrow">→</div><div class="node">C<small>tercera ley</small></div><div class="arrow">→</div><div class="node r">A otra vez<small>el circuito se cierra</small></div></div>
<h3 data-sub="rv-soluciones">Las tres soluciones</h3>
<table class="tabla"><thead><tr><th>Solución</th><th>Qué se aplica</th><th>Comentario</th></tr></thead><tbody>
<tr><td><b>1. La más obvia</b> (Mayer)</td><td>El derecho <b>material</b> de la ley designada por la lex fori.</td><td>La coordinación era «eventual»: si fracasa, se vuelve a la regla general. <b>Abandona</b> la armonía.</td></tr>
<tr><td><b>2. Consultar al derecho designado</b> (Batiffol y Lagarde)</td><td>Se le pregunta qué opina del reenvío. Si lo <b>rechaza</b>, se aplica la ley material que designe su norma de conflicto. Si lo <b>acepta</b>, su propia ley.</td><td>Es una <b>excepción</b>: normalmente el foro no pregunta a los demás derechos si aceptan el reenvío.</td></tr>
<tr><td><b>3. Agotamiento de la regla de conflicto</b> (Jaime Navarrete, 1969)</td><td>El derecho material del sistema <b>cuya regla de conflicto ya fue considerada</b>.</td><td>Esa regla ya produjo sus efectos y no puede volver a regir los mismos hechos. Procura <b>conservar</b> la armonía.</td></tr>
</tbody></table>
<div class="callout green"><p><b>Navarrete y la validez.</b> Si el derecho así determinado <b>anula</b> la relación, se aplica el inmediatamente anterior de la cadena que la <b>valide</b>.</p><p><b>Su límite:</b> en el primer grado no logra armonía. Si se demanda en A, se aplica A; si se demanda en B, se aplica B. Solo habría armonía si B rechazara el reenvío.</p></div>
<h3 data-sub="rv-fct">La foreign court theory o «reenvío total»</h3>
<p>Es el sistema británico. El juez se considera <b>trasladado</b> al ordenamiento extranjero y actúa como su juez. Por eso consulta también qué opina ese derecho <b>sobre el reenvío</b>, en su ley, su jurisprudencia y su doctrina.</p>
<p>Tiene cuatro inconvenientes:</p>
<ol>
  <li><b>Solo funciona si pocos lo adoptan.</b> Si todos esperan la opinión del otro, nadie decide.</li>
  <li><b>Es muy exigente</b> para los jueces.</li>
  <li><b>Es impredecible.</b> En un caso inglés hubo que decidir si el derecho español aceptaba el reenvío antes que los propios españoles.</li>
  <li><b>Es una capitulación</b> de la norma de conflicto inglesa, reemplazada por la extranjera.</li>
</ol>
<h3 data-sub="rv-limites">Dónde no se aplica el reenvío</h3>
<ul>
  <li><b>Ley elegida por las partes:</b> quisieron la ley material que eligieron.</li>
  <li><b>Locus regit actum:</b> la regla busca validar el acto hecho según la forma del lugar. Remitir a otra ley frustraría ese objetivo.</li>
  <li><b>Por materias:</b> se admite en estatuto personal, y no en contratos ni en responsabilidad extracontractual.</li>
</ul>
<p>La lógica es una sola: el reenvío cede donde la norma de conflicto persigue un <b>objetivo</b> que la nueva remisión frustraría.</p>
<p class="small">Fuente: clase 6; Villarroel, pp. 77-81.</p>`
      },
      {
        id: 'reenvio-chile', grupo: '2.4.1. El reenvío', titulo: 'El reenvío en Chile',
        html: `
<h3 data-sub="rv-chile">Sin norma general</h3>
<p>El derecho chileno <b>no tiene una disposición general</b> sobre el reenvío. Duncker y Guzmán sostuvieron que nuestra ley lo acepta, a partir del <b>antiguo art. 135 inc. 2° CC</b>: quienes se casaron en el extranjero y se domiciliaban en Chile se miraban como separados de bienes, siempre que no hubiera habido sociedad de bienes según «las leyes bajo cuyo imperio se casaron».</p>
<div class="flow"><div class="node">Ley del lugar de celebración</div><div class="arrow">→</div><div class="node">A menudo remite a otra ley<small>la del domicilio o la nacional de los cónyuges</small></div><div class="arrow">→</div><div class="node y">Chile acepta esa remisión<small>es la ley «bajo cuyo imperio» se casaron</small></div></div>
<h3 data-sub="rv-tschumi">Tschumi con Tschumi y la reforma</h3>
<ul>
  <li>La <b>Corte Suprema acogió esa tesis en 1944</b>, en <i>Tschumi con Tschumi</i>.</li>
  <li>Según Villarroel, los tribunales chilenos <b>nunca</b> se han pronunciado en contra del reenvío.</li>
  <li>La <b>Ley 18.802</b> (1989) modificó el art. 135 y con eso desapareció el argumento legal.</li>
</ul>
<h3 data-sub="rv-vigencia">¿Sigue vigente?</h3>
<p>Para <b>Villarroel</b>, sí: sigue vigente la <b>aceptación jurisprudencial</b>. Da tres razones:</p>
<ol>
  <li>El reenvío ya fue aceptado en Chile, aunque para un caso específico.</li>
  <li>La reforma del art. 135 no previó terminar con él.</li>
  <li>La consagración legal caso a caso es solo una de las técnicas posibles. La mayoría de los sistemas lo acepta o rechaza sin depender de leyes particulares.</li>
</ol>
<div class="callout yellow"><p><b>Ojo con los apuntes.</b> Lukas y Tomás dicen (25/08) que la doctrina estima que Chile <b>rechaza</b> el reenvío y sigue la referencia mínima, aunque la discusión no es pacífica. El manual y la clase 6 recogen la tesis contraria: no hay norma y la aceptación jurisprudencial sigue vigente. Conviene exponer ambas y decir quién sostiene cada una.</p></div>
<p>Preguntas con que cerró la clase 6: ¿puede un fallo de 1944 sostener hoy la aceptación del reenvío, si cambió la regla en que se apoyó? ¿Basta el silencio del legislador para rechazarlo?</p>`
      },
      {
        id: 'calificacion-concepto', grupo: '2.4.2. La calificación', titulo: 'Concepto y la viuda maltesa',
        html: `
<h3 data-sub="cf-concepto">Qué es calificar</h3>
<p>Calificar es <b>determinar la naturaleza jurídica</b> de una relación para incluirla en una categoría: estatuto personal, bienes, sucesión, contrato, etc. De esa categoría depende <b>qué norma de conflicto</b> se aplica.</p>
<p>Existe en todas las ramas (¿venta o arriendo?, ¿estafa o fraude?). En DIPr es un <b>problema</b> solo si hay un <b>conflicto de calificación</b>: dos derechos califican distinto la misma situación.</p>
<p>Lo planteó primero el alemán <b>Franz Kahn</b> (1891). <b>Bartin</b> lo sistematizó: aunque todos los países tuvieran las mismas normas de conflicto, seguiría habiendo problemas, porque cada uno calificaría a su manera.</p>
<p class="small">La comparación del manual y de clases es con los idiomas: ¿una palabra extranjera se pronuncia según las reglas del que habla o según las del idioma de origen?</p>
<h3 data-sub="cf-maltesa">La viuda maltesa (caso Bartholo, 1889)</h3>
<p>Un matrimonio se casa en <b>Malta</b> y se va a vivir a <b>Argelia</b>, donde rige la ley francesa. El marido compra allí un inmueble y muere. La viuda pide la <b>«cuarta del cónyuge pobre»</b>, institución de Malta que el derecho francés no conocía.</p>
<p>Las normas de conflicto eran <b>iguales</b> en ambos derechos. Lo que cambiaba era la <b>calificación</b>:</p>
<div class="grid dos">
  <div class="card"><b>Si es sucesoria</b> (ley francesa)<p>La sucesión de inmuebles se rige por la <b>lex situs</b>: la ley francesa, que no contempla la cuarta. <b>La viuda pierde.</b></p></div>
  <div class="card"><b>Si es de régimen matrimonial</b> (ley de Malta)<p>El régimen se rige por la ley del <b>domicilio de los cónyuges al casarse</b>: la de Malta, que sí la contempla. <b>La viuda gana.</b></p></div>
</div>
<div class="callout yellow"><p><b>¿Cómo se resolvió?</b> Las fuentes no coinciden. Lukas y Tomás dicen que se calificó como <b>sucesoria</b>, según la lex fori, y se rechazó la demanda. La clase 4 cita el caso como ejemplo de la <b>lex causae</b> («Así resolvió el tribunal de Argel»). Villarroel plantea el dilema y no dice el resultado. Lo importante es explicar por qué la calificación decide el caso.</p></div>`
      },
      {
        id: 'calificacion-tesis', grupo: '2.4.2. La calificación', titulo: 'Las tres tesis: ¿qué ley califica?',
        html: `
<h3 data-sub="cf-fori">1. Lex fori</h3>
<p>Se califica con las categorías del derecho del juez. La sostienen Kahn, Bartin, Batiffol y Niboyet, entre otros. Razones:</p>
<ul>
  <li><b>Calificar es interpretar</b> una categoría del propio foro. La lex fori ordena aplicar la ley extranjera y por eso fija el sentido de su norma de conflicto (Batiffol y Lagarde).</li>
  <li><b>Es la única ley disponible.</b> Antes de calificar no se sabe cuál es la lex causae.</li>
  <li><b>Uniformidad.</b> Con la lex causae, dos casos similares podrían calificarse distinto en el mismo foro.</li>
</ul>
<h3 data-sub="cf-causae">2. Lex causae</h3>
<p>Se califica con las categorías de la ley que regirá el fondo. La sostienen Despagnet y Wolff, entre otros. Razón principal: usar categorías que ese derecho desconoce es <b>desleal</b> con él y termina aplicando un <b>híbrido</b> que no existe en ninguna parte.</p>
<p>Objeción: es un <b>círculo vicioso</b>. Para conocer la lex causae primero hay que calificar.</p>
<div class="card"><b>Los pagarés de Tennessee: el mal resultado</b><p>Demandan en <b>Alemania</b> a un deudor y este opone la prescripción. La norma de conflicto alemana remite a la ley de la obligación, la de <b>Tennessee</b>. La deuda estaba prescrita en <b>ambos</b> derechos. Pero:</p>
<ul><li>no se aplicó la prescripción alemana, porque la obligación se regía por la ley de Tennessee;</li><li>tampoco la de Tennessee, porque allá es una norma <b>procesal</b>, y lo procesal se rige por la lex fori.</li></ul>
<p>Resultado: se <b>acogió la demanda</b>, como si la deuda fuera imprescriptible.</p></div>
<p><b>Doble calificación</b> (Cheshire, que luego la abandonó, y Robertson): una primera calificación <b>provisoria</b> por la lex fori y una segunda <b>definitiva</b> por la lex causae.</p>
<h3 data-sub="cf-rabel">3. Método comparativo</h3>
<p><b>Rabel:</b> los conceptos de las normas de conflicto son <b>autónomos</b>. Se definen con categorías propias del DIPr, más amplias que las locales, obtenidas comparando derechos.</p>
<p>Ventaja: es la única solución <b>internacional</b>. Objeción: supone acuerdos sobre categorías que no se han desarrollado. Para Calvo y Carrascosa, en cambio, la calificación autónoma está desplazando a las dos tesis clásicas.</p>`
      },
      {
        id: 'calificacion-proceso', grupo: '2.4.2. La calificación', titulo: 'El proceso de calificación: tres etapas',
        html: `
<h3 data-sub="cf-silogismo">De «qué ley» a «en qué momento»</h3>
<p>Las tres tesis discuten como si calificar fuera un acto único. Para <b>Villarroel y la cátedra</b> es un <b>proceso con etapas</b>, y en cada una cambia la ley que puede responder.</p>
<p>El razonamiento sigue un <b>silogismo</b>: la norma de conflicto ocupa el lugar de la premisa mayor, pero no da la solución, sino que designa el derecho que la dará. En clases se ordena con el método <b>IRAC</b>:</p>
<div class="flow"><div class="node">Issue<small>qué se pregunta</small></div><div class="arrow">→</div><div class="node">Rule<small>norma de conflicto del foro y luego regla sustantiva designada</small></div><div class="arrow">→</div><div class="node">Application<small>hechos bajo la norma</small></div><div class="arrow">→</div><div class="node">Conclusion<small>la solución</small></div></div>
<div class="callout"><p><b>No es la doble calificación.</b> Cheshire y Robertson hacían la <b>misma</b> operación dos veces, con leyes distintas. Aquí son operaciones <b>distintas</b>, y cada una es definitiva.</p></div>
<h3 data-sub="cf-etapa1">Etapa 1. Definir la cuestión de derecho</h3>
<p>Se delimita <b>qué</b> se va a calificar: la <b>pretensión</b> del demandante y los <b>hechos</b> que la sostienen (en clases se agrega la defensa del demandado).</p>
<p>Si la demanda se funda en una ley extranjera, hay que <b>leer esa ley</b>: no se entiende la cuarta del cónyuge pobre sin ver el derecho de Malta. Aquí interviene la <b>lex causae</b>, pero solo para <b>conocer</b> la cuestión, no para clasificarla.</p>
<h3 data-sub="cf-etapa2">Etapa 2. Clasificarla en una categoría del foro</h3>
<p>Aquí manda <b>solo la lex fori</b>: se interpretan normas de conflicto nacionales. Por eso un error se controla por <b>casación</b>. Hay dos problemas:</p>
<div class="grid dos">
  <div class="card"><b>¿Hay lagunas?</b><p>Las categorías se interpretan con <b>más amplitud</b> que en el derecho interno. El matrimonio poligámico cabe en «matrimonio» y el contrato sucesorio, en «sucesión».</p><p><b>Límite:</b> no desvirtuar la institución. El <b>concubinato</b> no es matrimonio: puede ir a comunidad o sociedad.</p></div>
  <div class="card"><b>¿Y si caben dos categorías?</b><p>Se busca la <b>razón de ser</b> de la norma de conflicto y de su factor de conexión, y se elige la categoría que mejor calza. Ejemplo: las normas que protegen el consentimiento, ¿son de forma o de capacidad?</p></div>
</div>
<h3 data-sub="cf-etapa3">Etapa 3. Calificar las reglas de la ley designada</h3>
<p>Se sigue la <b>lex causae</b>, siempre que <b>no altere</b> lo ya decidido por la norma de conflicto del foro. En rigor es interpretación de derecho interno.</p>
<table class="tabla"><thead><tr><th>Norma del foro sobre bienes</th><th>¿Quién distingue mueble de inmueble?</th></tr></thead><tbody>
<tr><td><b>Una sola</b> norma para todos los bienes (ley del lugar)</td><td>La <b>lex causae</b>: el resultado no cambia la ley aplicable.</td></tr>
<tr><td><b>Dos</b> normas, una para muebles y otra para inmuebles</td><td>La <b>lex fori</b>: la distinción decide qué ley se aplica.</td></tr>
</tbody></table>
<p>Tennessee es el ejemplo de lo que pasa al cruzar ese límite: la lex causae alteró la norma de conflicto que debía regir.</p>
<p class="small">Fuente: clase 4; Villarroel, pp. 65-69; Lukas y Tomás, 20/08.</p>`
      },
      {
        id: 'calificacion-chile', grupo: '2.4.2. La calificación', titulo: 'La calificación en Chile',
        html: `
<h3 data-sub="cf-chile">El silencio de la ley</h3>
<p>Ninguna norma chilena dice cómo resolver un conflicto de calificación. <b>Guzmán</b> cita dos oportunidades en que la Corte Suprema debió pronunciarse: en ambas calificó según la <b>lex fori</b>.</p>
<h3 data-sub="cf-clark">El caso Clark (Corte Suprema, 1863)</h3>
<ul>
  <li><b>Hechos.</b> Juan Clark, inglés, muere en Valparaíso en octubre de 1859. En 1853 había testado a favor de Sarah McIntosh. El encargado de negocios de la corona británica reclama los bienes: Clark había sido condenado a <b>muerte civil</b> en Inglaterra.</li>
  <li><b>Si califica la ley inglesa:</b> había «muerto» en Inglaterra, con su último domicilio allá.</li>
  <li><b>Si califica la ley chilena:</b> una condena no produce muerte civil. Murió en Chile, domiciliado en Chile.</li>
  <li><b>Fallo.</b> Se calificó según la <b>lex fori</b>: la sucesión se rige por la ley chilena.</li>
</ul>
<div class="cita">«La sucesión de un inglés que fallece en Chile, con domicilio en Chile, constituyendo herederos de los bienes situados en nuestro territorio, se rige por la ley chilena y no por las leyes inglesas, aunque conforme a estas últimas, esta persona haya muerto civilmente en Inglaterra (…)».<span class="fuente">Corte Suprema, 1863 (clase 4)</span></div>
<div class="callout yellow"><p>Lukas y Tomás lo anotan como «caso Clarus» y lo fechan en octubre de 1859. Según la clase 4, esa es la fecha de la <b>muerte</b>; el fallo es de <b>1863</b>.</p></div>
<h3 data-sub="cf-cdipr">El Código de Bustamante</h3>
<p>Como regla general sigue la lex fori, con la fórmula de la <b>ley territorial</b>.</p>
<table class="tabla"><thead><tr><th>Artículo</th><th>Regla</th></tr></thead><tbody>
<tr><td><b>6</b></td><td>En lo no previsto, cada Estado aplica <b>su propia calificación</b> a las instituciones.</td></tr>
<tr><td><b>9</b></td><td>Nacionalidad: cada Estado aplica su derecho si está en juego la suya.</td></tr>
<tr><td><b>22</b></td><td>Concepto, adquisición y pérdida del <b>domicilio</b>: ley territorial.</td></tr>
<tr><td><b>112 y 113</b></td><td>Distinción entre <b>muebles e inmuebles</b> y demás calificaciones de bienes: ley territorial.</td></tr>
<tr><td><b>164</b></td><td>Concepto y clasificación de las <b>obligaciones</b>: ley territorial.</td></tr>
</tbody></table>
<p>El art. 112 recoge la idea de Bartin para los bienes: la distinción corresponde a la ley del lugar donde están. Lukas y Tomás observan que esa ley puede ser extranjera, y entonces el Código se acerca a la lex causae.</p>`
      }
    ],

    interactivos: [
      {
        id: 'grados-reenvio', titulo: '¿Envío o reenvío?', seccion: 'reenvio-concepto',
        descripcion: 'Decide qué figura se produce en cada caso.',
        montar: function (el) {
          clasificar(el, { e: 'Envío', p: 'Primer grado', s: 'Segundo grado', n: 'No se plantea' }, [
            ['Juicio en Inglaterra (domicilio) sobre la capacidad de un inglés domiciliado en Francia (nacionalidad).', 'p', 'Inglaterra remite a Francia y Francia devuelve a Inglaterra.'],
            ['Juicio en Inglaterra (domicilio) sobre la capacidad de un alemán domiciliado en Italia (nacionalidad).', 's', 'Italia remite a un tercer derecho: el alemán.'],
            ['El foro usa el domicilio y el país del domicilio también usa el domicilio.', 'e', 'Los factores coinciden: el derecho designado acepta.'],
            ['El derecho designado no tiene norma de conflicto para esa materia.', 'e', 'También hay envío: se aplica directamente su derecho material.'],
            ['El foro sigue la referencia mínima.', 'n', 'La remisión alcanza solo a las normas materiales: no se miran las normas de conflicto extranjeras.'],
            ['Caso Forgo: Francia remite al domicilio de derecho (Baviera) y Baviera, al domicilio efectivo (Francia).', 'p', 'La solución vuelve al foro francés.']
          ]);
        }
      },
      {
        id: 'armonia', titulo: 'La armonía de soluciones, en vivo', seccion: 'reenvio-debate',
        descripcion: 'El ejemplo de Villarroel (p. 75) sobre la capacidad. Cambia el país donde se demanda y mira qué derecho se aplica con y sin reenvío.',
        montar: function (el) {
          var sig = { A: 'B', B: 'C', C: 'D', D: 'D' };
          var regla = { A: 'ley del lugar de celebración (B)', B: 'ley nacional (C)', C: 'ley del domicilio (D)', D: 'ley del domicilio (D)' };
          var foro = 'A', acepta = true;
          function pintar() {
            var cadena = [foro], x = foro;
            if (acepta) { while (sig[x] !== x) { x = sig[x]; cadena.push(x); } } else { x = sig[foro]; if (x !== foro) cadena.push(x); }
            el.innerHTML = '<p class="small">¿Dónde se demanda?</p><div class="opciones-chip">' + ['A', 'B', 'C', 'D'].map(function (p) { return '<button data-f="' + p + '"' + (p === foro ? ' class="activo"' : '') + '>País ' + p + '</button>'; }).join('') + '</div>' +
              '<p class="small" style="margin-top:12px">¿El foro acepta el reenvío?</p><div class="opciones-chip"><button data-r="1"' + (acepta ? ' class="activo"' : '') + '>Sí</button><button data-r="0"' + (!acepta ? ' class="activo"' : '') + '>No</button></div>' +
              '<p style="margin-top:12px">Norma de conflicto de ' + foro + ': ' + regla[foro] + '.</p><p style="font-size:18px;font-weight:700">' + cadena.join(' → ') + '</p>' +
              '<div class="resultado ' + (acepta ? 'ok' : 'mal') + '"><b>Se aplica el derecho de ' + x + '.</b> ' + (acepta ? 'Con reenvío, el resultado es D en los cuatro países: hay armonía internacional.' : 'Sin reenvío, A aplica B, B aplica C, y C y D aplican D: el resultado depende de dónde se demande.') + '</div>';
            el.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { foro = b.dataset.f; pintar(); }; });
            el.querySelectorAll('[data-r]').forEach(function (b) { b.onclick = function () { acepta = b.dataset.r === '1'; pintar(); }; });
          }
          pintar();
        }
      },
      {
        id: 'maltesa', titulo: 'La viuda maltesa: cambia la calificación', seccion: 'calificacion-concepto',
        descripcion: 'Elige cómo calificas la «cuarta del cónyuge pobre» y sigue el razonamiento hasta el resultado.',
        montar: function (el) {
          var r = {
            s: ['Sucesión de inmuebles', 'ley del lugar donde están (lex situs): Argelia, ley francesa', 'La ley francesa no contempla la cuarta del cónyuge pobre.', 'Se rechaza la demanda.', 'mal'],
            m: ['Régimen matrimonial', 'ley del domicilio de los cónyuges al casarse: Malta', 'La ley de Malta sí contempla la cuarta del cónyuge pobre.', 'Se acoge la demanda.', 'ok']
          };
          var v = null;
          function pintar() {
            el.innerHTML = '<p style="font-weight:700">La pretensión de la viuda es…</p><div class="opciones-chip"><button data-v="s"' + (v === 's' ? ' class="activo"' : '') + '>Sucesoria</button><button data-v="m"' + (v === 'm' ? ' class="activo"' : '') + '>De régimen matrimonial</button></div>' +
              (v ? '<ol style="margin-top:12px"><li><b>Categoría:</b> ' + r[v][0] + '.</li><li><b>Norma de conflicto:</b> ' + r[v][1] + '.</li><li><b>Derecho material:</b> ' + r[v][2] + '</li></ol><div class="resultado ' + r[v][4] + '"><b>' + r[v][3] + '</b> Las normas de conflicto eran iguales en ambos derechos: solo cambió la calificación.</div>' : '');
            el.querySelectorAll('[data-v]').forEach(function (b) { b.onclick = function () { v = b.dataset.v; pintar(); }; });
          }
          pintar();
        }
      },
      {
        id: 'etapas', titulo: '¿Lex fori o lex causae?', seccion: 'calificacion-proceso',
        descripcion: 'Según la tesis de las etapas (Villarroel y la cátedra), ¿qué ley interviene en cada operación?',
        montar: function (el) {
          clasificar(el, { f: 'Lex fori', c: 'Lex causae' }, [
            ['Entender qué es la «cuarta del cónyuge pobre» que invoca la demandante.', 'c', 'Etapa 1: si la demanda se funda en una ley extranjera, hay que conocerla para definir la cuestión.'],
            ['Decidir si esa pretensión cabe en «sucesión» o en «régimen matrimonial».', 'f', 'Etapa 2: se interpretan las normas de conflicto del foro.'],
            ['Decidir si un contrato sucesorio extranjero entra en la categoría sucesoria.', 'f', 'Etapa 2: las categorías del foro se interpretan con amplitud.'],
            ['El foro tiene una sola norma para todos los bienes: ¿esta máquina es mueble o inmueble?', 'c', 'Etapa 3: la respuesta no altera la ley aplicable.'],
            ['El foro tiene dos normas distintas, para muebles y para inmuebles: ¿qué es esta máquina?', 'f', 'La distinción decide qué norma de conflicto se aplica: corresponde al foro.']
          ]);
        }
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'reenvio-concepto', sub: 'rv-pregunta', enunciado: '¿Qué pregunta da origen al problema del reenvío?', opciones: ['Qué parte del derecho extranjero designado debe aplicarse: solo sus normas materiales o también sus normas de conflicto', 'Qué tribunal es competente cuando hay dos países conectados con el caso', 'Qué ley determina la naturaleza jurídica de la pretensión', 'Qué ocurre si el derecho extranjero es contrario al orden público'], correcta: 0, explicacion: 'Villarroel, p. 70. Las otras opciones apuntan a la competencia, la calificación y el orden público.' },
      { tipo: 'vf', seccion: 'reenvio-concepto', sub: 'rv-pregunta', enunciado: 'Si el foro adopta la teoría de la referencia mínima, puede igualmente producirse un reenvío de primer grado.', respuesta: false, explicacion: 'Con referencia mínima solo se aplican las normas materiales extranjeras. El reenvío exige la referencia máxima.' },
      { tipo: 'alternativas', seccion: 'reenvio-concepto', sub: 'rv-presupuestos', enunciado: '¿Cuál de estos es un presupuesto del reenvío?', opciones: ['Que los factores de conexión del foro y del derecho designado sean distintos', 'Que las partes hayan elegido la ley aplicable', 'Que exista un tratado entre ambos Estados', 'Que los derechos materiales de ambos Estados sean iguales'], correcta: 0, explicacion: 'Los tres presupuestos son copulativos: dos o más ordenamientos, referencia máxima y factores de conexión distintos (Villarroel, p. 73).' },
      { tipo: 'relacionar', seccion: 'reenvio-concepto', sub: 'rv-grados', enunciado: 'Relaciona cada figura con lo que ocurre.', pares: [['Envío', 'El derecho designado acepta regir el caso'], ['Reenvío de primer grado', 'El derecho designado devuelve la solución al foro'], ['Reenvío de segundo grado', 'El derecho designado remite a un tercer derecho'], ['Reenvío circular', 'Se designa una ley que ya había sido designada']], explicacion: 'Villarroel, pp. 70-71 y 77.' },
      { tipo: 'alternativas', seccion: 'reenvio-concepto', sub: 'rv-grados', enunciado: 'En Inglaterra (que mira el domicilio) se discute la capacidad de un alemán domiciliado en Italia (que mira la nacionalidad). Si se acepta el reenvío, ¿qué derecho se aplica?', opciones: ['El alemán, por un reenvío de segundo grado', 'El inglés, por un reenvío de primer grado', 'El italiano, porque hay envío', 'El inglés, por ser la lex fori'], correcta: 0, explicacion: 'Italia remite a la ley nacional, y Alemania también la usa: acepta. Ejemplo de Villarroel, pp. 70-71.' },
      { tipo: 'alternativas', seccion: 'reenvio-casos', sub: 'rv-collier', enunciado: 'En Collier v. Rivaz (1841), ¿por qué el juez inglés validó los cuatro codicilos hechos en forma inglesa?', opciones: ['Porque la norma de conflicto belga remitía a la ley nacional del testador, la inglesa', 'Porque el testador estaba domiciliado en Inglaterra', 'Porque la ley belga aceptaba cualquier forma', 'Porque las partes habían elegido la ley inglesa'], correcta: 0, explicacion: 'El testador estaba domiciliado en Bélgica. El juez aceptó el reenvío belga a la ley inglesa (Villarroel, p. 71).' },
      { tipo: 'alternativas', seccion: 'reenvio-casos', sub: 'rv-forgo', enunciado: 'En el caso Forgo, ¿a quién favorecía la aceptación del reenvío?', opciones: ['Al Fisco francés', 'A los parientes colaterales de Forgo', 'Al Estado de Baviera', 'A la madre de Forgo'], correcta: 0, explicacion: 'Según la ley bávara heredaban los colaterales. Si la solución volvía a la ley francesa, que no los llamaba, la herencia quedaba para el Fisco.' },
      { tipo: 'alternativas', seccion: 'reenvio-casos', sub: 'rv-forgo', enunciado: '¿Qué factor usaba cada norma de conflicto en el caso Forgo para la sucesión de muebles?', opciones: ['Francia, el último domicilio de derecho; Baviera, el domicilio efectivo', 'Francia, la nacionalidad; Baviera, el lugar de los bienes', 'Francia, el domicilio efectivo; Baviera, el domicilio de derecho', 'Francia, el lugar de la muerte; Baviera, la nacionalidad'], correcta: 0, explicacion: 'Forgo conservaba su domicilio de derecho en Baviera porque nunca obtuvo el decreto de admisión al domicilio en Francia. Vivía efectivamente en Pau.' },
      { tipo: 'alternativas', seccion: 'reenvio-debate', sub: 'rv-coordinacion', enunciado: '¿Cómo explica el reenvío la doctrina moderna (Lerebours-Pigeonnière)?', opciones: ['Como una coordinación: la propia ley del foro admite que el derecho designado modifique la solución de principio', 'Como un abandono de la norma de conflicto del foro', 'Como una aplicación de la soberanía extranjera en el foro', 'Como una sanción al fraude a la ley'], correcta: 0, explicacion: 'Verlo como abandono era la doctrina clásica (Villarroel, pp. 73-74).' },
      { tipo: 'alternativas', seccion: 'reenvio-debate', sub: 'rv-contra', enunciado: '¿En qué consiste la objeción lógica de Rigaux al reenvío de primer grado?', opciones: ['El foro mira la norma de conflicto del derecho extranjero, pero de su propio derecho mira solo la norma material', 'El foro aplica una ley que las partes no conocen', 'El foro debe preguntar a cada país su opinión', 'El foro aplica dos leyes al mismo tiempo'], correcta: 0, explicacion: 'Villarroel, p. 74: es un trato inconsistente entre ambos derechos.' },
      { tipo: 'alternativas', seccion: 'reenvio-debate', sub: 'rv-favor', enunciado: 'En el ejemplo de Raape (tío y sobrina suizos casados en Rusia), ¿qué ocurre si el juez alemán no acepta el reenvío?', opciones: ['Declara nulo un matrimonio que en Suiza y en Rusia es válido', 'Declara válido un matrimonio que en Suiza y en Rusia es nulo', 'Se declara incompetente', 'Aplica el derecho material ruso'], correcta: 0, explicacion: 'Alemania aplica la ley nacional. Sin reenvío usa el derecho material suizo, que prohíbe ese matrimonio, aunque la norma de conflicto suiza remite a la ley rusa.' },
      { tipo: 'vf', seccion: 'reenvio-debate', sub: 'rv-favor', enunciado: 'Una ventaja central del reenvío de segundo grado es que el caso se resuelve igual en los distintos países involucrados.', respuesta: true, explicacion: 'Es la armonía internacional de soluciones (Villarroel, p. 75).' },
      { tipo: 'alternativas', seccion: 'reenvio-debate', sub: 'rv-comparado', enunciado: 'Según el manual, ¿qué país acepta solo el reenvío de primer grado?', opciones: ['España', 'Holanda', 'Suiza', 'Grecia'], correcta: 0, explicacion: 'Holanda y Grecia lo rechazan. Suiza lo acepta solo en los casos que su ley determina (Villarroel, pp. 74-75).' },
      { tipo: 'vf', seccion: 'reenvio-circular', sub: 'rv-circular', enunciado: 'Para Villarroel, la sucesión indefinida de reenvíos es un problema más grave que el reenvío circular.', respuesta: false, explicacion: 'Es al revés: la sucesión indefinida no es un verdadero problema, porque los factores de conexión son limitados. La verdadera dificultad es el círculo vicioso (p. 77).' },
      { tipo: 'relacionar', seccion: 'reenvio-circular', sub: 'rv-soluciones', enunciado: 'Relaciona cada solución al reenvío circular con su regla.', pares: [['Solución «obvia» (Mayer)', 'Derecho material de la ley designada por la lex fori'], ['Batiffol y Lagarde', 'Consultar qué opina del reenvío el derecho designado por el foro'], ['Jaime Navarrete', 'Derecho material del sistema cuya regla de conflicto ya fue considerada']], explicacion: 'Clase 6; Villarroel, pp. 77-79.' },
      { tipo: 'alternativas', seccion: 'reenvio-circular', sub: 'rv-soluciones', enunciado: 'En la teoría de Navarrete, ¿qué ocurre si el derecho material así determinado anula la relación jurídica?', opciones: ['Se aplica el derecho inmediatamente anterior de la cadena que la valide', 'Se aplica siempre la lex fori', 'La relación se tiene por nula en todos los países', 'Se vuelve a recorrer la cadena desde el inicio'], correcta: 0, explicacion: 'Debe privilegiarse la validez frente a la nulidad (Villarroel, pp. 78-79).' },
      { tipo: 'alternativas', seccion: 'reenvio-circular', sub: 'rv-fct', enunciado: '¿Qué distingue a la foreign court theory de otras formas de aceptar el reenvío?', opciones: ['El juez consulta también qué opina cada derecho extranjero sobre el reenvío', 'El juez aplica siempre su propia ley material', 'El juez envía el expediente al tribunal extranjero', 'El juez deja que las partes elijan la ley'], correcta: 0, explicacion: 'El juez se considera trasladado al ordenamiento extranjero y actúa como su juez (Villarroel, p. 79).' },
      { tipo: 'vf', seccion: 'reenvio-circular', sub: 'rv-fct', enunciado: 'Un inconveniente de la foreign court theory es que solo funciona si no la adoptan muchos países.', respuesta: true, explicacion: 'Si todos esperan la opinión del otro derecho, nadie decide el punto (Villarroel, pp. 79-80).' },
      { tipo: 'alternativas', seccion: 'reenvio-circular', sub: 'rv-limites', enunciado: '¿Por qué no se acepta el reenvío cuando las partes eligieron la ley aplicable?', opciones: ['Porque su voluntad es que la relación se rija por la ley material elegida', 'Porque la elección de ley siempre es fraudulenta', 'Porque en contratos no hay normas de conflicto', 'Porque el juez no puede conocer la ley elegida'], correcta: 0, explicacion: 'Villarroel, p. 80. Las leyes alemana (1986) e italiana (1995) lo dicen expresamente.' },
      { tipo: 'alternativas', seccion: 'reenvio-chile', sub: 'rv-chile', enunciado: '¿En qué se apoyaba la tesis de que la ley chilena aceptaba el reenvío?', opciones: ['En el antiguo art. 135 inc. 2° CC, que miraba a las leyes «bajo cuyo imperio» se casaron los cónyuges', 'En el art. 955 CC', 'En el art. 16 inc. 1° CC', 'En una norma general del Título Preliminar'], correcta: 0, explicacion: 'Tesis de Duncker y Guzmán. En Chile no hay disposición general sobre el reenvío (Villarroel, p. 81).' },
      { tipo: 'alternativas', seccion: 'reenvio-chile', sub: 'rv-tschumi', enunciado: '¿Qué ocurrió con el reenvío en Tschumi con Tschumi (1944)?', opciones: ['La Corte Suprema lo aceptó', 'La Corte Suprema lo rechazó por contrario al orden público', 'La Corte Suprema lo consideró un fraude a la ley', 'La Corte Suprema no se pronunció'], correcta: 0, explicacion: 'Acogió la tesis fundada en el antiguo art. 135 inc. 2° (Villarroel, p. 81).' },
      { tipo: 'vf', seccion: 'reenvio-chile', sub: 'rv-vigencia', enunciado: 'Para los Villarroel, la reforma del art. 135 CC por la Ley 18.802 puso término a la aceptación del reenvío en Chile.', respuesta: false, explicacion: 'Desapareció el argumento legal, pero la reforma no previó terminar con el reenvío: para ellos sigue vigente la aceptación jurisprudencial (p. 82).' },
      { tipo: 'alternativas', seccion: 'calificacion-concepto', sub: 'cf-concepto', enunciado: '¿Para qué se califica en derecho internacional privado?', opciones: ['Para ubicar la relación en una categoría jurídica y saber qué norma de conflicto se aplica', 'Para decidir si el derecho extranjero está probado', 'Para saber si la sentencia extranjera requiere exequátur', 'Para fijar el monto de la indemnización'], correcta: 0, explicacion: 'Villarroel, p. 60.' },
      { tipo: 'vf', seccion: 'calificacion-concepto', sub: 'cf-concepto', enunciado: 'Según Bartin, si todos los países unificaran sus normas de conflicto, desaparecerían los problemas de derecho internacional privado.', respuesta: false, explicacion: 'Subsistirían, porque cada país calificaría las relaciones de manera distinta (Villarroel, p. 61).' },
      { tipo: 'alternativas', seccion: 'calificacion-concepto', sub: 'cf-maltesa', enunciado: 'En el caso de la viuda maltesa, ¿qué diferencia entre los derechos francés y maltés generaba el problema?', opciones: ['La calificación de la pretensión: sucesoria para uno, de régimen matrimonial para el otro', 'El factor de conexión para la sucesión de inmuebles', 'El factor de conexión para el régimen matrimonial', 'La competencia de los tribunales de Argelia'], correcta: 0, explicacion: 'Las normas de conflicto eran las mismas. Por eso el caso muestra el problema de la calificación en estado puro.' },
      { tipo: 'alternativas', seccion: 'calificacion-tesis', sub: 'cf-fori', enunciado: '¿Cuál es el argumento lógico a favor de calificar según la lex fori?', opciones: ['Antes de calificar no se sabe cuál es la lex causae, así que la lex fori es la única ley disponible', 'La lex fori siempre contiene mejores soluciones', 'Las partes conocen mejor la lex fori', 'El derecho extranjero es un hecho que debe probarse'], correcta: 0, explicacion: 'Villarroel, p. 62. A eso se suma que calificar es interpretar una categoría del propio foro.' },
      { tipo: 'alternativas', seccion: 'calificacion-tesis', sub: 'cf-causae', enunciado: '¿Qué muestra el caso de los pagarés de Tennessee?', opciones: ['Que calificar según la lex causae puede dejar sin prescripción una deuda prescrita en ambos derechos', 'Que la prescripción siempre es una cuestión procesal', 'Que el orden público alemán impide aplicar leyes extranjeras', 'Que el reenvío lleva a un círculo vicioso'], correcta: 0, explicacion: 'No se aplicó la prescripción alemana (la obligación se regía por Tennessee) ni la de Tennessee (allá es procesal). La demanda fue acogida (Villarroel, pp. 62-63).' },
      { tipo: 'relacionar', seccion: 'calificacion-tesis', sub: 'cf-rabel', enunciado: 'Relaciona cada autor con su tesis sobre la calificación.', pares: [['Bartin', 'Lex fori'], ['Despagnet', 'Lex causae'], ['Rabel', 'Método comparativo, con categorías autónomas'], ['Robertson', 'Doble calificación: provisoria y definitiva']], explicacion: 'Villarroel, pp. 62-65.' },
      { tipo: 'alternativas', seccion: 'calificacion-tesis', sub: 'cf-rabel', enunciado: '¿Cuál es la principal objeción al método comparativo de Rabel?', opciones: ['Requiere categorías internacionales comunes que no se han desarrollado', 'Favorece siempre a la lex fori', 'Es desleal con el derecho extranjero', 'Solo sirve para bienes inmuebles'], correcta: 0, explicacion: 'Es atractivo en doctrina, pero difícil en la práctica (Villarroel, p. 65; clase 4).' },
      { tipo: 'alternativas', seccion: 'calificacion-proceso', sub: 'cf-silogismo', enunciado: '¿En qué se diferencia el proceso por etapas de la doble calificación de Robertson?', opciones: ['Cada etapa es una operación distinta y definitiva, a cargo de la ley que puede realizarla', 'En el proceso por etapas nunca interviene la lex causae', 'En el proceso por etapas la segunda calificación deja sin efecto la primera', 'En la doble calificación interviene solo la lex fori'], correcta: 0, explicacion: 'En la doble calificación, la misma operación se hace dos veces con leyes distintas y una es provisoria (clase 4; Villarroel, p. 65).' },
      { tipo: 'alternativas', seccion: 'calificacion-proceso', sub: 'cf-etapa1', enunciado: '¿Qué se define en la primera etapa del proceso de calificación?', opciones: ['La cuestión de derecho: la pretensión y los hechos que la sostienen', 'La norma de conflicto aplicable', 'El tribunal competente', 'La conformidad del derecho extranjero con el orden público'], correcta: 0, explicacion: 'Si la demanda se funda en una ley extranjera, hay que conocerla para entender la cuestión (Villarroel, p. 66).' },
      { tipo: 'vf', seccion: 'calificacion-proceso', sub: 'cf-etapa2', enunciado: 'En la etapa de clasificación, las categorías del foro deben interpretarse con mayor amplitud que en el derecho interno.', respuesta: true, explicacion: 'Así el matrimonio poligámico cabe en «matrimonio». El límite es no desvirtuar la institución (Villarroel, p. 67).' },
      { tipo: 'alternativas', seccion: 'calificacion-proceso', sub: 'cf-etapa2', enunciado: 'Si una cuestión parece caber en dos categorías del foro, ¿cómo se elige?', opciones: ['Por la razón de ser de la norma de conflicto y de su factor de conexión', 'Por la categoría que prefiera el demandante', 'Por la categoría que use la lex causae', 'Por la categoría que lleve a aplicar la lex fori'], correcta: 0, explicacion: 'Villarroel, p. 68; clase 4.' },
      { tipo: 'alternativas', seccion: 'calificacion-proceso', sub: 'cf-etapa3', enunciado: '¿Cuándo puede la lex causae distinguir entre bienes muebles e inmuebles?', opciones: ['Cuando el foro tiene una sola norma de conflicto para ambos, porque la distinción no altera la ley aplicable', 'Cuando el foro tiene normas de conflicto distintas para cada uno', 'Siempre, porque es la ley del fondo', 'Nunca, porque calificar corresponde solo al foro'], correcta: 0, explicacion: 'Si hay dos normas, la distinción decide cuál se aplica y corresponde al foro (Villarroel, pp. 68-69).' },
      { tipo: 'alternativas', seccion: 'calificacion-chile', sub: 'cf-clark', enunciado: '¿Qué institución extranjera debió calificar la Corte Suprema en el caso Clark?', opciones: ['La muerte civil por condena judicial', 'La cuarta del cónyuge pobre', 'El matrimonio poligámico', 'El contrato sucesorio'], correcta: 0, explicacion: 'Aplicó la lex fori: la condena inglesa no produjo muerte civil en Chile, y la sucesión se rigió por la ley chilena (Corte Suprema, 1863; clase 4).' },
      { tipo: 'vf', seccion: 'calificacion-chile', sub: 'cf-chile', enunciado: 'El Código Civil chileno ordena expresamente calificar según la lex fori.', respuesta: false, explicacion: 'Nuestra legislación nada dice. El criterio de la lex fori viene de la jurisprudencia que cita Guzmán (Villarroel, p. 69).' },
      { tipo: 'alternativas', seccion: 'calificacion-chile', sub: 'cf-cdipr', enunciado: '¿Qué regla general da el art. 6 del Código de Bustamante sobre la calificación?', opciones: ['En lo no previsto, cada Estado aplica su propia calificación', 'Se aplica siempre la calificación de la lex causae', 'Se aplica la calificación de la ley nacional de las partes', 'La calificación queda entregada a un tribunal internacional'], correcta: 0, explicacion: 'Sigue la lex fori. Los arts. 22, 112, 113 y 164 hablan de «ley territorial» (clase 4).' },
      { tipo: 'oral', seccion: 'reenvio-concepto', sub: 'rv-grados', enunciado: 'Explique qué es el reenvío, sus presupuestos y sus grados, con un ejemplo de cada uno.', puntos: ['La pregunta: qué parte del derecho extranjero se aplica; referencia mínima y máxima.', 'Presupuestos copulativos: dos ordenamientos, referencia máxima y factores de conexión distintos.', 'Envío: el derecho designado acepta.', 'Primer grado: inglés domiciliado en Francia.', 'Segundo grado: alemán domiciliado en Italia.'], norma: 'Villarroel, cap. VI, pp. 70-73; clase 5' },
      { tipo: 'oral', seccion: 'reenvio-casos', sub: 'rv-forgo', enunciado: 'Explique el caso Forgo y su importancia.', puntos: ['Bávaro que vivió en Pau; fortuna mobiliaria; solo parientes colaterales.', 'Domicilio de derecho en Baviera y de hecho en Francia.', 'La norma francesa remite a la ley bávara, que favorecía a los colaterales.', 'La norma de conflicto bávara remite al domicilio efectivo: Francia.', 'Corte de Casación, 24 de junio de 1878: acepta el reenvío de primer grado, que favorecía al Fisco.', 'Da origen al estudio doctrinal del reenvío.'], norma: 'Villarroel, pp. 71-72' },
      { tipo: 'oral', seccion: 'reenvio-circular', sub: 'rv-soluciones', enunciado: '¿Qué es el reenvío circular y qué soluciones se han propuesto? Refiérase a la teoría de Jaime Navarrete.', puntos: ['Se designa una ley que ya había sido designada.', 'Solución obvia: derecho material de la ley designada por la lex fori.', 'Batiffol y Lagarde: consultar al derecho designado si acepta el reenvío.', 'Navarrete: agotamiento de la regla de conflicto; favor a la validez.', 'Límite: en el primer grado la solución sigue dependiendo del foro.'], norma: 'Villarroel, pp. 77-79; clase 6' },
      { tipo: 'oral', seccion: 'reenvio-chile', sub: 'rv-vigencia', enunciado: '¿Se acepta el reenvío en Chile? Fundamente.', puntos: ['No hay disposición general.', 'Antiguo art. 135 inc. 2° CC: «leyes bajo cuyo imperio se casaron» (Duncker y Guzmán).', 'Tschumi con Tschumi, Corte Suprema, 1944.', 'La Ley 18.802 eliminó el argumento legal.', 'Villarroel: sigue vigente la aceptación jurisprudencial.', 'Otra visión: Lukas y Tomás anotan que la doctrina estima que Chile sigue la referencia mínima.'], norma: 'Villarroel, pp. 81-82; clase 6' },
      { tipo: 'oral', seccion: 'calificacion-tesis', sub: 'cf-fori', enunciado: 'Explique el problema de las calificaciones con el caso de la viuda maltesa y compare las tres tesis.', puntos: ['Calificar: naturaleza jurídica para ubicar la relación en una categoría.', 'Matrimonio en Malta, inmueble en Argelia, cuarta del cónyuge pobre: sucesión o régimen matrimonial.', 'Lex fori: interpretar categorías propias, única ley disponible, uniformidad.', 'Lex causae: no ser desleal con el derecho extranjero; objeción del círculo vicioso; pagarés de Tennessee.', 'Método comparativo de Rabel: categorías autónomas, aún no desarrolladas.'], norma: 'Villarroel, cap. V, pp. 60-65; clase 4' },
      { tipo: 'oral', seccion: 'calificacion-proceso', sub: 'cf-etapa2', enunciado: 'Describa las tres etapas del proceso de calificación e indique qué ley interviene en cada una.', puntos: ['No es la doble calificación: son operaciones distintas y definitivas.', 'Primera: definir la cuestión (pretensión y hechos); se lee la lex causae si se invoca.', 'Segunda: clasificar; solo lex fori; control por casación; categorías amplias; razón de ser del factor de conexión.', 'Tercera: calificar reglas sustanciales de la ley designada; lex causae, sin alterar la norma de conflicto del foro.', 'Ejemplo de muebles e inmuebles; Tennessee como error.'], norma: 'Villarroel, pp. 65-69; clase 4' },
      { tipo: 'oral', seccion: 'calificacion-chile', sub: 'cf-clark', enunciado: '¿Cómo se resuelven los conflictos de calificación en Chile? Explique el caso Clark.', puntos: ['La ley no dice nada; Guzmán cita fallos que aplican la lex fori.', 'Clark: inglés muerto en Valparaíso en 1859, condenado a muerte civil en Inglaterra.', 'Según cómo se calificara, cambiaban el lugar de la muerte y el último domicilio.', 'Corte Suprema, 1863: lex fori; rige la ley chilena.', 'Código de Bustamante: arts. 6, 9, 22, 112, 113 y 164.'], norma: 'Clase 4; Villarroel, p. 69' }
    ]
  });
})();
