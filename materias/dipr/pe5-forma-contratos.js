/* Unidad 10 — Forma de los actos y contratos internacionales (Parte Especial).
   Fuente: apunte oficial «Curso de Derecho Internacional Privado. Parte Especial» (2026), Capítulo Tercero,
   VI (Forma de los actos jurídicos, párrs. 309-326) y VII (Contratos internacionales, párrs. 327-424).
   Los apuntes de Lukas y Tomás no cubren estas clases. Orden y numeración: los del apunte oficial. */
(function () {
  Estudio.registrarUnidad({
    id: 'pe5', numero: 10, bloque: 'Parte Especial',
    titulo: 'Forma de los actos y contratos internacionales',
    resumen: 'Forma de los actos: formalismo y consensualidad, principios (favor negotii, conexión autónoma, libertad de forma), clases de formalidades y su estatuto, elección indirecta de la ley formal, lex locus regit actum (art. 17 CC) y las aparentes excepciones de los arts. 18 CC y 420 N°5 COT. Contratos internacionales: civil law y common law, barreras y bases institucionales del comercio, internacionalidad (CISG, Principios de La Haya, State Street), materias de la lex contractus, prelación de soluciones, elección de ley y sus formas, autonomía conflictual en Chile (art. 113 CCom, art. 16 inc. 3° CC, DL 2.349, art. 28 LACI), falta de elección y orden público.',
    lecturas: 'Apunte oficial del curso, Capítulo Tercero, VI (Forma de los actos jurídicos), párrs. 309-326, y VII (Contratos internacionales), párrs. 327-424. El apunte se apoya en Villarroel y Villarroel (2015), Vial Undurraga (2013), Basedow (2017), Grob (2016), Atiyah y los Principios de La Haya. Fallos citados: CS, 14 de mayo de 2007, Rol 2.349-2005 (State Street Bank con Inversiones Errázuriz); Industrie Chimiche Forestali con Comercial Maitencillo (CS, 2015). Los apuntes de Lukas y Tomás no cubren estas clases. El orden y la numeración siguen el apunte oficial.',

    glosario: [
      { termino: 'Forma de los actos jurídicos', definicion: 'Conjunto de requisitos externos, documentales, procedimentales o de publicidad que la ley exige respecto de un acto. No regula su contenido, sino cómo se exterioriza, se autoriza, se prueba o se da a conocer.', fuente: 'Apunte oficial, párr. 309', seccion: 'fa-forma', sub: 'fa-concepto' },
      { termino: 'Favor negotii', definicion: 'Principio según el cual debe preferirse la solución que conserve la eficacia del acto antes que la que lo anule por razones puramente formales. Las normas de conflicto sobre forma tienden a favorecer la validez formal.', fuente: 'Apunte oficial, párr. 315', seccion: 'fa-forma', sub: 'fa-principios', alias: ['favor validitatis'] },
      { termino: 'Lex locus regit actum', definicion: 'Factor de conexión según el cual la forma del acto se rige por la ley del lugar donde se otorgó o celebró. En Chile se apoya en el art. 17 CC, el art. 80 LMC y el art. 1027 CC, y se proyecta con alcance general.', fuente: 'Apunte oficial, párr. 322', seccion: 'fa-chile', sub: 'fa-art17', alias: ['locus regit actum', 'ley del lugar de otorgamiento'] },
      { termino: 'Elección indirecta de la ley formal', definicion: 'Law shopping en materia de forma: las partes no eligen una ley, sino que otorgan el acto en el lugar cuya regulación formal les conviene. Ejemplo: cesiones de participaciones de sociedades alemanas firmadas en Suiza para evitar la notaría.', fuente: 'Apunte oficial, párrs. 320-321 (Basedow)', seccion: 'fa-materias', sub: 'fa-eleccion', alias: ['law shopping'] },
      { termino: 'Contrato internacional', definicion: 'Contrato de derecho privado que presenta elementos de conexión con más de un ordenamiento jurídico. No es un contrato entre Estados.', fuente: 'Apunte oficial, párrs. 327 y 351', seccion: 'ci-nociones', sub: 'ci-concepto' },
      { termino: 'Establecimiento (CISG)', definicion: 'Concepto autónomo de la CISG: lugar desde donde la actividad comercial de la parte se lleva a cabo en los hechos, con cierta duración, estabilidad y autonomía. No equivale al domicilio, la nacionalidad ni el lugar de constitución.', fuente: 'Apunte oficial, párr. 356 (Grob)', seccion: 'ci-internacionalidad', sub: 'ci-cisg', alias: ['establecimientos en estados diferentes'] },
      { termino: 'Principios de La Haya', definicion: 'Principios sobre la elección del Derecho aplicable en materia de contratos comerciales internacionales. Son soft law: no obligan, pero sirven de modelo e interpretación frente a los vacíos del derecho chileno.', fuente: 'Apunte oficial, párrs. 357 y 362', seccion: 'ci-internacionalidad', sub: 'ci-lahaya', alias: ['principios de la haya'] },
      { termino: 'Lex contractus', definicion: 'Ley que rige el contrato, elegida por las partes o determinada por la norma de conflicto. Según los Principios de La Haya (art. 9), rige interpretación, derechos y obligaciones, cumplimiento e incumplimiento, extinción, prescripción, validez, prueba y obligaciones precontractuales.', fuente: 'Apunte oficial, párrs. 360-364', seccion: 'ci-materias', sub: 'ci-lexcontractus', alias: ['ley del contrato'] },
      { termino: 'Autonomía conflictual', definicion: 'Facultad de las partes para elegir el derecho aplicable al contrato internacional. Se distingue de la autonomía material, que es la facultad de regular directamente el contenido del contrato.', fuente: 'Apunte oficial, párrs. 372-374', seccion: 'ci-eleccion', sub: 'ci-autonomias', alias: ['eleccion de ley', 'autonomia material'] },
      { termino: 'Incorporación por referencia', definicion: 'Las partes no eligen una ley, sino que incorporan al contrato ciertas reglas, usos o cláusulas tipo, que valen como pactos. Una modificación posterior de esas reglas no altera el contrato.', fuente: 'Apunte oficial, párrs. 375-376', seccion: 'ci-eleccion', sub: 'ci-autonomias' },
      { termino: 'Dépeçage', definicion: 'Fraccionamiento voluntario de la ley aplicable: las partes someten solo una parte del contrato a un derecho o reparten sus aspectos entre varios. Debe ser coherente y no puede usarse para eludir normas imperativas.', fuente: 'Apunte oficial, párrs. 384-389', seccion: 'ci-autonomia', sub: 'ci-fraccionamiento', alias: ['fraccionamiento', 'eleccion multiple', 'eleccion parcial'] },
      { termino: 'Normas de derecho (anacionales)', definicion: 'Reglas de origen no estatal que las partes pueden elegir para su contrato, como los Principios UNIDROIT; se admiten sobre todo en arbitraje (art. 28 N°1 LACI y Ley Modelo CNUDMI).', fuente: 'Apunte oficial, párrs. 390-394', seccion: 'ci-autonomia', sub: 'ci-normasderecho', alias: ['principios unidroit', 'derecho anacional'] },
      { termino: 'Art. 113 del Código de Comercio', definicion: 'Los actos de ejecución de contratos celebrados en el extranjero y cumplideros en Chile se rigen por la ley chilena, «a menos que los contratantes hubieren acordado otra cosa». Es el principal apoyo de la autonomía conflictual en Chile.', fuente: 'Art. 113 CCom; apunte oficial, párr. 402', seccion: 'ci-chile', sub: 'ci-art113', alias: ['articulo 113'] },
      { termino: 'Normas internacionalmente imperativas', definicion: 'Normas de aplicación necesaria o leyes de policía: límite positivo que se aplica directamente, cualquiera sea la ley del contrato, porque protege un interés público esencial. Su calificación debe ser restrictiva.', fuente: 'Apunte oficial, párrs. 413-414', seccion: 'ci-op', sub: 'ci-mecanismos', alias: ['leyes de policia', 'normas de aplicacion necesaria'] },
      { termino: 'Orden público transnacional', definicion: 'Límite a la autonomía que proviene de principios compartidos por la comunidad internacional: prohibición de la corrupción, del lavado de activos, de la trata de personas, entre otros.', fuente: 'Apunte oficial, párr. 422', seccion: 'ci-op', sub: 'ci-limites' }
    ],

    secciones: [
      {
        id: 'fa-forma', grupo: 'VI. Forma de los actos jurídicos', titulo: 'VI.A-C. Concepto, formalismo y principios (párrs. 309-317)',
        html: `
<h3 data-sub="fa-concepto">A. Concepto (párrs. 309-310)</h3>
<p>La forma comprende los requisitos <b>externos</b> que la ley exige para un acto: no su contenido, sino cómo se exterioriza, se completa, se prueba o se hace oponible. Incluye solemnidades, formalidades habilitantes, por vía de prueba y de publicidad.</p>
<p>En DIPr, determina el foro para discutir la regularidad externa del acto, la ley que rige sus formas y las condiciones para que tenga efectos en otro Estado.</p>
<h3 data-sub="fa-formalismo">B. Formalismo y consensualidad (párrs. 311-314)</h3>
<ul>
  <li>Hoy la regla es la <b>consensualidad</b>: basta el consentimiento, salvo que la ley exija una forma.</li>
  <li>Pero las formas subsisten: aseguran la seriedad del consentimiento, protegen a partes vulnerables, facilitan la prueba, dan publicidad y seguridad al tráfico.</li>
  <li>En DIPr la tensión es más intensa: un mismo acto puede ser consensual en un país y solemne en otro.</li>
</ul>
<table class="tabla">
  <tr><th>Ejemplo</th><th>Afuera</th><th>En Chile</th></tr>
  <tr><td>Compraventa de inmuebles</td><td>Francia: perfecta por el solo consentimiento; las formas sirven para prueba, publicidad y oponibilidad.</td><td>Exige escritura pública.</td></tr>
  <tr><td>Matrimonio</td><td>Texas (Family Code § 2.401): <i>common law marriage</i> sin ceremonia ni licencia, si acordaron casarse, convivieron y se presentaron como cónyuges.</td><td>Celebración ante el oficial del Registro Civil con las formalidades legales.</td></tr>
  <tr><td>Testamento</td><td>Ológrafo: escrito, fechado y firmado por el testador, sin testigos.</td><td>No existe como forma ordinaria; aun los menos solemnes exigen testigos (arts. 1008 inc. 3° y 1030 CC).</td></tr>
</table>
<h3 data-sub="fa-principios">C. Principios en materia de forma (párrs. 315-317)</h3>
<div class="grid dos">
  <div class="card"><b>Subordinación de la forma al fondo y <i>favor negotii</i></b><p>La forma es instrumental. No debe frustrar actos sustancialmente válidos: se prefiere la solución que conserva el acto.</p></div>
  <div class="card"><b>Conexión autónoma de forma y fondo</b><p>Forma y fondo pueden regirse por leyes distintas, porque las formalidades persiguen fines propios.</p></div>
  <div class="card"><b>Libertad de forma</b><p>Los actos valen cualquiera sea su forma, salvo que la ley exija una. Las excepciones se interpretan restrictivamente (tráfico, publicidad, derechos reales).</p></div>
</div>`
      },
      {
        id: 'fa-materias', grupo: 'VI. Forma de los actos jurídicos', titulo: 'VI.D-E. Materias del estatuto formal y elección indirecta (párrs. 318-321)',
        html: `
<h3 data-sub="fa-clases">D. Clases de formalidades y su estatuto (párrs. 318-319)</h3>
<table class="tabla">
  <tr><th>Formalidad (derecho civil)</th><th>Sanción interna</th><th>Estatuto en DIPr</th></tr>
  <tr><td>Solemnidades</td><td>Inexistencia o nulidad absoluta</td><td>Estatuto formal</td></tr>
  <tr><td>Por vía de prueba</td><td>Limita los medios de prueba</td><td>Estatuto formal</td></tr>
  <tr><td>Habilitantes</td><td>Nulidad relativa (a veces inoponibilidad)</td><td>Estatuto personal</td></tr>
  <tr><td>De publicidad</td><td>Responsabilidad, inoponibilidad</td><td>Ley del Estado del registro</td></tr>
</table>
<p>Además: la forma de las actuaciones procesales se rige por la <b>lex fori</b>; la de los actos administrativos, por la ley de la autoridad que los dicta; y las formas <b>intrínsecas</b> (estructura sustantiva), por la ley del fondo. La literatura chilena centra el estatuto formal en las solemnidades y las formalidades por vía de prueba.</p>
<h3 data-sub="fa-eleccion">E. Elección indirecta de la ley formal (párrs. 320-321)</h3>
<p>Elegir directamente la ley de la forma tiene poca relevancia práctica: la forma depende del lugar, sus autoridades y registros. Lo que hacen las partes es <b>trasladar el acto</b> al lugar cuya forma les conviene (<i>law shopping</i>).</p>
<div class="card"><b>Ejemplo del apunte (Basedow)</b><p>En Alemania, ceder participaciones de una sociedad de responsabilidad limitada exige documentación notarial. Para evitar ese costo, las partes iban a Suiza, donde basta un instrumento más simple. Funciona porque las reglas de conflicto validan la forma si cumple la ley del fondo o la del lugar de celebración.</p></div>
<p class="small">Nota 89: estipular en Chile que una compraventa de inmueble por escritura privada se rige en su forma por el derecho francés no basta para eludir las solemnidades chilenas imperativas.</p>`
      },
      {
        id: 'fa-chile', grupo: 'VI. Forma de los actos jurídicos', titulo: 'VI.F. Regulación chilena (párrs. 322-326)',
        html: `
<div class="cita">«La forma de los instrumentos públicos se determina por la ley del país en que hayan sido otorgados. Su autenticidad se probará según las reglas establecidas en el Código de Enjuiciamiento. La forma se refiere a las solemnidades externas, y la autenticidad al hecho de haber sido realmente otorgados y autorizados por las personas y de la manera que en los tales instrumentos se exprese».<span class="fuente">Art. 17 CC</span></div>
<h3 data-sub="fa-art17">F.1. Derecho aplicable a la forma (párrs. 322-323)</h3>
<p>No hay una norma general, pero doctrina y jurisprudencia aceptan pacíficamente la <b>lex locus regit actum</b>. Apoyos:</p>
<div class="flow"><div class="node">Art. 17 CC<small>instrumentos públicos</small></div><div class="node">Art. 80 LMC<small>matrimonio</small></div><div class="node">Art. 1027 CC<small>testamento otorgado afuera</small></div><div class="arrow">→</div><div class="node g">Regla general para actos y contratos</div></div>
<p>Carlos y Gabriel Villarroel la extienden también a los instrumentos privados.</p>
<p><b>Conflictos de calificación:</b> si un país trata un requisito como de forma y otro como de fondo, el juez del foro califica primero y luego aplica la norma de conflicto que corresponda.</p>
<h3 data-sub="fa-eficacia">F.2. Forma vs. eficacia en Chile (párrs. 324-326)</h3>
<div class="grid dos">
  <div class="card"><b>Forma</b><p>Regularidad externa al otorgarse: ley del lugar.</p></div>
  <div class="card"><b>Prueba y eficacia interna</b><p>Cómo se acredita y produce efectos en Chile: puede exigir legalización, apostilla, traducción, protocolización o inscripción.</p></div>
</div>
<p>Por eso los arts. 18 CC y 420 N°5 COT son <b>aparentes excepciones</b>: confunden derecho aplicable a la forma con eficacia extraterritorial.</p>
<div class="cita">«En los casos en que las leyes chilenas exigieren instrumentos públicos para pruebas que han de rendirse y producir efecto en Chile, no valdrán las escrituras privadas, cualquiera que sea la fuerza de éstas en el país en que hubieren sido otorgadas».<span class="fuente">Art. 18 CC</span></div>
<ul>
  <li><b>Art. 18 CC:</b> no regula la validez formal del acto, sino su eficacia probatoria en Chile.</li>
  <li><b>Art. 420 N°5 COT:</b> la protocolización no determina la forma ni convierte un instrumento privado en público; si el documento es público según la ley del lugar, lo es por esa ley. Con <b>apostilla</b> (art. 345 bis CPC), no requiere protocolización para valer como instrumento público.</li>
</ul>`
      },
      {
        id: 'ci-nociones', grupo: 'VII. Contratos internacionales', titulo: 'VII.A.1-A.3. El contrato internacional y sus bases (párrs. 327-350)',
        html: `
<h3 data-sub="ci-concepto">A.1. El contrato internacional (párrs. 327-332)</h3>
<p>Es un contrato <b>de derecho privado</b> con elementos de conexión con más de un ordenamiento (no un contrato entre Estados). Es el principal instrumento de circulación transnacional de riqueza.</p>
<div class="grid dos">
  <div class="card"><b>Civil law</b><p>Asegura la fuerza obligatoria y el cumplimiento. El contrato se inserta en un sistema codificado que lo integra e interpreta.</p></div>
  <div class="card"><b>Common law</b><p>Además, da el marco para intercambios de mercado eficientes. Para Atiyah, el contrato es ante todo un mecanismo de <b>distribución de riesgos</b>.</p></div>
</div>
<p>En la práctica predomina el <b>modelo anglosajón</b>, no por superioridad, sino por tres razones:</p>
<ol>
  <li><b>Lingüística:</b> el inglés jurídico trae sus conceptos (<i>consideration, warranties, indemnity, material adverse change</i>…).</li>
  <li><b>Asimetría de automatismo:</b> las cláusulas <i>boilerplate</i> (entire agreement, severability, no waiver, governing law…) se insertan por defecto; en la negociación, no objetar equivale a aceptar.</li>
  <li><b>Función predictiva:</b> sin doctrina general de imprevisión y con la <i>sanctity of contract</i>, las partes regulan todo (force majeure, hardship, MAC). El contrato anglosajón tiende a ser un sistema normativo privado completo.</li>
</ol>
<h3 data-sub="ci-barreras">A.2. Barreras a los intercambios (párrs. 333-337)</h3>
<p>El contrato no descansa solo en la autonomía: presupone normas públicas e instituciones (Atiyah). Hay dos tipos de barreras:</p>
<div class="grid dos">
  <div class="card"><b>Jurídico-públicas</b><p>Aranceles, cuotas, prohibiciones, controles cambiarios. Su eliminación se justifica en las ventajas comparativas de David Ricardo.</p></div>
  <div class="card"><b>Jurídico-privadas</b><p>La fragmentación en Estados: dudas de jurisdicción, ley aplicable y reconocimiento. Aquí opera el DIPr.</p></div>
</div>
<h3 data-sub="ci-globalizacion">A.3. Bases normativo-institucionales (párrs. 338-350)</h3>
<table class="tabla">
  <tr><th>Ámbito</th><th>Base</th><th>Ideas clave</th></tr>
  <tr><td>a. Bienes</td><td>Tratados del s. XIX; GATT 1947; OMC (1994, GATT como Anexo 1A de Marrakech)</td><td>Nación más favorecida, consolidación arancelaria, prohibición de restricciones cuantitativas, trato nacional, negociación periódica.</td></tr>
  <tr><td>b. Servicios</td><td>GATS (Anexo 1B OMC)</td><td>Cuatro modos de prestación; compromisos sector por sector: apertura progresiva y selectiva.</td></tr>
  <tr><td>c. Inversión extranjera</td><td>TBIs, arbitraje CIADI</td><td>La inversión es un costo hundido: trato justo y equitativo, protección, trato nacional, NMF, libre transferencia, expropiación con compensación.</td></tr>
  <tr><td>d. Capitales</td><td>Acuerdo del FMI (transacciones corrientes); Código OCDE de 1961</td><td>Standstill, no discriminación y transparencia.</td></tr>
</table>`
      },
      {
        id: 'ci-internacionalidad', grupo: 'VII. Contratos internacionales', titulo: 'VII.A.4. La internacionalidad de los contratos (párrs. 351-359)',
        html: `
<h3 data-sub="ci-nocion">Noción y derecho chileno (párrs. 351-353)</h3>
<p>Contrato internacional: tiene un elemento extranjero relevante. Determinar la internacionalidad es un paso <b>previo</b> a la ley aplicable: dice si corresponde un régimen especial (tratado, regla de DIPr, instrumento uniforme).</p>
<p>La ley chilena no define el contrato internacional. El art. 16 inc. 3° CC y el art. 113 CCom permiten, leídos literalmente, calificar como tal el celebrado afuera para cumplirse en Chile, y por analogía el celebrado en un Estado para cumplirse en otro. Ambas lecturas son <b>demasiado restrictivas</b>: hay contratos internacionales celebrados y cumplidos en un mismo Estado.</p>
<h3 data-sub="ci-cisg">Art. 1 de la CISG (párrs. 354-356)</h3>
<div class="cita">«La presente Convención se aplicará a los contratos de compraventa de mercaderías entre partes que tengan sus establecimientos en Estados diferentes: a) cuando esos Estados sean Estados Contratantes; o b) cuando las normas de derecho internacional privado prevean la aplicación de la ley de un Estado Contratante».<span class="fuente">Art. 1.1 CISG</span></div>
<ul>
  <li>Criterio: <b>establecimientos en Estados diferentes</b>. La nacionalidad y el carácter civil o comercial no importan (art. 1.3).</li>
  <li>Para el apunte, en la compraventa de mercaderías la internacionalidad se determina ante todo por ese criterio; los tribunales chilenos lo han seguido (Industrie Chimiche Forestali con Comercial Maitencillo, 23° Juzgado Civil, CA de Santiago y CS, 2013-2015).</li>
  <li><b>Establecimiento:</b> concepto autónomo; lugar desde donde se ejerce de hecho la actividad comercial, con duración, estabilidad y autonomía.</li>
</ul>
<h3 data-sub="ci-lahaya">Principios de La Haya y State Street (párrs. 357-359)</h3>
<div class="cita">«Un contrato es internacional salvo si las partes tienen sus establecimientos en el mismo Estado y la relación entre las partes y los demás elementos relevantes, independientemente del Derecho aplicable elegido, está vinculada únicamente con dicho Estado».<span class="fuente">Art. 1.2 Principios de La Haya</span></div>
<div class="flow"><div class="node">¿Establecimientos en Estados distintos?</div><div class="arrow">sí →</div><div class="node g">Internacional</div></div>
<div class="flow"><div class="node">Mismo Estado</div><div class="arrow">→</div><div class="node">¿Otros elementos relevantes ligados a otro Estado? (lugar de celebración o cumplimiento, constitución, moneda, mercado de destino…)</div><div class="arrow">sí →</div><div class="node g">Internacional</div></div>
<p><b>State Street Bank con Inversiones Errázuriz</b> (CS, 14-05-2007, Rol 2.349-2005, cons. 27° y 28°): la Corte parece reconocer la internacionalidad por factores objetivos: aplicar leyes de varios Estados, sociedades constituidas en distintos países, efectos en más de un país y referencias del contrato a leyes extranjeras. Para el apunte, esto complementa el criterio del establecimiento, como en los Principios de La Haya.</p>`
      },
      {
        id: 'ci-materias', grupo: 'VII. Contratos internacionales', titulo: 'VII.B-C. Materias de la lex contractus y prelación de soluciones (párrs. 360-368)',
        html: `
<h3 data-sub="ci-lexcontractus">B. Qué rige la lex contractus (párrs. 360-364)</h3>
<p>En Chile, el art. 16 inc. 3° CC y el art. 113 CCom solo mencionan los <b>efectos</b> del contrato. La CISG no sirve como modelo general (solo regula la compraventa de mercaderías).</p>
<div class="callout"><p><b>CDIPr:</b> regulación <b>fragmentaria</b> que reparte el contrato entre varios factores (capacidad por ley personal, vicios por ley territorial, pago y moneda por ley local…). Es asincrónico con el DIPr actual, que concentra todo en una ley. Se aplica entre Estados parte, pero no conviene extrapolarlo.</p></div>
<div class="grid dos">
  <div class="card"><b>Incluye (art. 9 Principios de La Haya)</b><p>Interpretación; derechos y obligaciones; ejecución e incumplimiento, con valoración de daños; extinción, prescripción y caducidad; validez y nulidad; carga de la prueba y presunciones; obligaciones precontractuales.</p></div>
  <div class="card"><b>Excluye (art. 1.3)</b><p>Capacidad de personas físicas; acuerdos de arbitraje y de foro; sociedades y trusts; insolvencia; efectos sobre la propiedad; si un representante obliga al representado frente a terceros.</p></div>
</div>
<p class="small">El apunte compara con Roma I (arts. 10 y 12), donde la lex contractus también tiene vocación general.</p>
<h3 data-sub="ci-prelacion">C. Prelación de soluciones en Chile (párrs. 365-368)</h3>
<div class="flow"><div class="node g">1. Elección expresa<small>art. 113 CCom, art. 1545 CC</small></div><div class="arrow">→</div><div class="node">2. Elección tácita<small>art. 1560 CC</small></div><div class="arrow">→</div><div class="node">3. Normas materiales<small>p. ej., CISG (excluible por art. 6)</small></div><div class="arrow">→</div><div class="node y">4. Norma de conflicto<small>art. 16 inc. 3° CC: lugar de ejecución</small></div></div>
<p class="small">Villarroel y Villarroel agrupan las doctrinas en localización objetiva, autonomía plena e intermedia; hoy la autonomía plena está ampliamente aceptada (nota 116).</p>`
      },
      {
        id: 'ci-eleccion', grupo: 'VII. Contratos internacionales', titulo: 'VII.D.1-D.2. Manifestación de voluntad y clases de autonomía (párrs. 369-376)',
        html: `
<h3 data-sub="ci-expresa">D.1. Elección expresa y tácita (párrs. 369-371)</h3>
<div class="grid dos">
  <div class="card"><b>Expresa</b><p>Sin fórmulas sacramentales («se regirá por», «estará sujeto a»); antes, al celebrar o después; incluso verbal.</p></div>
  <div class="card"><b>Tácita</b><p>Estándar estricto: intención <b>real y clara</b>, no presunta, que resulte inequívocamente del contrato o las circunstancias. Indicios: formulario de un sistema, su terminología, referencias a normas nacionales, práctica previa. El <b>idioma</b> solo no basta.</p></div>
</div>
<p><b>Foro ≠ ley:</b> elegir un tribunal o un arbitraje no es, por sí solo, elegir la ley (neutralidad, especialización); puede ser un indicio más.</p>
<div class="cita">«Un acuerdo entre las partes para otorgar competencia a un tribunal judicial o arbitral para resolver los conflictos vinculados al contrato no constituye, en sí mismo, una elección de Derecho aplicable».<span class="fuente">Art. 4 Principios de La Haya</span></div>
<p class="small">Villarroel y Villarroel reconstruyen la voluntad tácita con los índices de Batiffol y Lagarde (generales, intrínsecos y extrínsecos); el apunte advierte que en la contratación actual esos criterios clásicos sirven poco (notas 120-121).</p>
<h3 data-sub="ci-autonomias">D.2. Autonomía material y conflictual (párrs. 372-376)</h3>
<table class="tabla">
  <tr><th></th><th>Autonomía material</th><th>Autonomía conflictual</th></tr>
  <tr><td>Qué es</td><td>Regular directamente el contenido (pacta sunt servanda).</td><td>Elegir el derecho que rige el contrato.</td></tr>
  <tr><td>Efecto</td><td>Las reglas incorporadas valen como cláusulas.</td><td>El derecho elegido suple lagunas e interpreta.</td></tr>
  <tr><td>Cambio legislativo posterior</td><td>No altera lo incorporado (siguen como pactos).</td><td>Puede incidir, según las reglas temporales de esa ley.</td></tr>
</table>
<p><b>Incorporación por referencia:</b> incorporar reglas uniformes, usos o condiciones generales no es elegir una ley; esas reglas no desplazan la lex contractus y valen en la medida en que ella lo permita.</p>`
      },
      {
        id: 'ci-autonomia', grupo: 'VII. Contratos internacionales', titulo: 'VII.D.3. Análisis de la autonomía conflictual (párrs. 377-398)',
        html: `
<h3 data-sub="ci-reenvio">a) Exclusión de las normas de conflicto (párrs. 377-379)</h3>
<p>La elección se refiere al <b>derecho material</b> elegido, no a sus normas de conflicto: se excluye el reenvío, salvo pacto en contrario. En Chile se funda en el <b>art. 28 N°1 de la LACI</b>; lo recoge el art. 8 de los Principios de La Haya.</p>
<h3 data-sub="ci-libertad">b) Libertad de elección (párrs. 380-383)</h3>
<ul>
  <li>Concepción amplia: <b>no se exige vínculo</b> entre la ley elegida y las partes o la operación (art. 2.4 Principios de La Haya). Algunos sistemas exigían conexión objetiva.</li>
  <li>En Chile, la literatura limita la autonomía conflictual a los <b>contratos internacionales</b>: los puramente internos quedan regidos por la ley chilena. En Europa se admite incluso en contratos internos, sin desplazar las normas imperativas.</li>
</ul>
<h3 data-sub="ci-fraccionamiento">c) Fraccionamiento o elección múltiple (párrs. 384-389)</h3>
<p><i>Dépeçage</i> voluntario: una ley para una parte del contrato o varias leyes para distintas partes (art. 2.2 Principios de La Haya). No confundir con la capacidad o la forma, que van a otra ley por las normas de conflicto, ni con la incorporación por referencia.</p>
<p><b>Límites:</b> que sea posible y coherente, y que no eluda normas imperativas u orden público. En Chile no hay regla expresa, pero tampoco prohibición.</p>
<h3 data-sub="ci-normasderecho">d) Elección de «normas de derecho» y lex mercatoria (párrs. 390-394)</h3>
<p>Las partes pueden elegir reglas no estatales, sobre todo en <b>arbitraje</b> (art. 28 N°1 Ley Modelo CNUDMI y LACI): Principios UNIDROIT 2016; los INCOTERMS o las UCP 600 suelen incorporarse para aspectos específicos. Se admiten cláusulas mixtas (complementaria, parcial o subsidiaria). Límites: normas de policía y orden público.</p>
<div class="cita">«Las partes pueden elegir, como Derecho aplicable al contrato, normas de Derecho generalmente aceptadas a nivel internacional, supranacional o regional como un conjunto de normas neutrales y equilibradas, salvo estipulación en otro sentido del Derecho del foro».<span class="fuente">Art. 3 Principios de La Haya</span></div>
<h3 data-sub="ci-mercatoria">e) Lex mercatoria para interpretar e integrar (párrs. 395-398)</h3>
<p>Aun sin ser elegida, sirve para interpretar e integrar: el árbitro debe considerar los <b>usos comerciales</b> (art. 28 N°4 Ley Modelo). Su rol es <b>auxiliar</b>, no sustitutivo de la ley elegida; se discute un efecto correctivo en casos excepcionales. Cobra fuerza si las partes excluyeron derechos nacionales o si las leyes elegidas chocan.</p>`
      },
      {
        id: 'ci-chile', grupo: 'VII. Contratos internacionales', titulo: 'VII.D.4-E. Autonomía conflictual en Chile y falta de elección (párrs. 399-411)',
        html: `
<div class="cita">«Todos los actos concernientes a la ejecución de los contratos celebrados en país extranjero y cumplideros en Chile, son regidos por la ley chilena, en conformidad a lo que se prescribe en el inciso final del artículo 16 del Código Civil. Así la entrega y pago, la moneda en que éste deba hacerse, las medidas de toda especie, los recibos y su forma, las responsabilidades que imponen la falta de cumplimiento o el cumplimiento imperfecto o tardío, y cualquiera otro acto relativo a la mera ejecución del contrato, deberán arreglarse a las disposiciones de las leyes de la República, a menos que los contratantes hubieren acordado otra cosa».<span class="fuente">Art. 113 CCom</span></div>
<h3 data-sub="ci-tension">Territorialidad vs. libertad contractual (párrs. 399-401)</h3>
<p>No hay regulación sistemática; la autonomía se reconstruye con normas dispersas (art. 113 CCom, arts. 1545 y 16 inc. 3° CC, DL 2.349, art. 28 LACI). Hay tensión entre la <b>territorialidad</b> y la <b>libertad contractual</b> (art. 1545 CC).</p>
<p><b>Límite de internacionalidad:</b> elegir ley extranjera en un contrato puramente interno es inadmisible: sería un caso paradigmático de <b>fraude a la ley</b>.</p>
<h3 data-sub="ci-art113">Las normas (párrs. 402-406)</h3>
<table class="tabla">
  <tr><th>Norma</th><th>Ámbito</th><th>Lectura</th></tr>
  <tr><td>Art. 113 CCom</td><td>Contratos comerciales</td><td>Principal apoyo: «a menos que los contratantes hubieren acordado otra cosa» se lee como facultad de elegir ley extranjera.</td></tr>
  <tr><td>Art. 16 inc. 3° CC</td><td>Contratos civiles</td><td>Menos claro. Tres lecturas: rige solo sin elección; solo para actos de ejecución en Chile; o norma imperativa para todos los efectos en Chile.</td></tr>
  <tr><td>DL 2.349</td><td>Contratos del Estado y entidades públicas con extranjeros</td><td>Admite ley y foro extranjeros: si el Estado puede, con mayor razón los particulares.</td></tr>
  <tr><td>Art. 28 N°1 LACI</td><td>Arbitraje comercial internacional</td><td>Reconocimiento expreso y amplio (incluye normas no estatales).</td></tr>
</table>
<p>En la práctica las cláusulas de elección de ley se aceptan, pero la jurisprudencia <b>no es uniforme</b>: a veces privilegia la ley chilena si el contrato se ejecuta en Chile, hay bienes aquí o normas imperativas en juego.</p>
<h3 data-sub="ci-omision">E. Sin elección de ley (párrs. 407-411)</h3>
<p>El art. 16 inc. 3° CC y el art. 113 CCom son normas <b>unilaterales</b>, de uso marginal (las partes suelen elegir). Por simetría, el factor es el lugar donde el contrato produce sus efectos.</p>
<table class="tabla">
  <tr><th>Contrato otorgado en</th><th>Se cumple en</th><th>Ley</th></tr>
  <tr><td>Chile</td><td>—</td><td>Chilena (territorialidad, art. 14 CC).</td></tr>
  <tr><td>Extranjero</td><td>Chile</td><td>Chilena (art. 16 inc. 3° CC; art. 113 CCom).</td></tr>
  <tr><td>Extranjero</td><td>Extranjero</td><td>La extranjera correspondiente, por extrapolación.</td></tr>
</table>`
      },
      {
        id: 'ci-op', grupo: 'VII. Contratos internacionales', titulo: 'VII.F. Rol del orden público (párrs. 412-424)',
        html: `
<p>La autonomía no es ilimitada: la lex contractus no goza de «inmunidad legislativa» frente a los Estados con que el contrato se vincula.</p>
<h3 data-sub="ci-mecanismos">Dos mecanismos (párrs. 413-416)</h3>
<div class="grid dos">
  <div class="card"><b>Orden público internacional del foro</b><p><b>Límite negativo:</b> excluye la norma extranjera cuyo resultado sea manifiestamente incompatible con los principios fundamentales del foro. Ser distinta de la ley chilena no basta.</p></div>
  <div class="card"><b>Normas internacionalmente imperativas</b><p><b>Límite positivo:</b> se aplican directamente, cualquiera sea la ley del contrato. No toda norma imperativa interna lo es: debe proteger un interés público esencial. Calificación restrictiva.</p></div>
</div>
<p>Pueden serlo, según el caso, normas laborales, de libre competencia, consumidor, mercado de valores, control cambiario, tributarias, aduaneras, medioambientales, sanitarias, de seguridad nacional o patrimonio cultural. Importa la función, no la etiqueta. Ejemplo claro: el trabajo (art. 5 del Código del Trabajo): la elección de ley no puede privar al trabajador de derechos irrenunciables.</p>
<h3 data-sub="ci-extranjeras">Normas imperativas extranjeras y partes débiles (párrs. 418-420)</h3>
<ul>
  <li>El derecho del foro decide si se toman en cuenta. Pesan más si el contrato se ejecuta en ese Estado o la norma vuelve ilegal la ejecución. El juez puede darles efecto modulado o tratarlas como un hecho.</li>
  <li>Se ponderan: (i) naturaleza y fin de la norma; (ii) intensidad del vínculo con ese Estado; (iii) consecuencias de aplicarla o no; y la previsibilidad.</li>
  <li>Las normas de protección de partes débiles no son automáticamente leyes de policía; pueden serlo si protegen un interés público esencial.</li>
</ul>
<h3 data-sub="ci-limites">Otros límites (párrs. 421-424)</h3>
<ul>
  <li><b>Materias excluidas:</b> capacidad, representación, aspectos societarios, derechos reales, insolvencia, normas procesales.</li>
  <li><b>Orden público transnacional:</b> corrupción, lavado de activos, trata de personas, discriminación grave, derechos fundamentales, estándares medioambientales.</li>
  <li><b>Fraude a la ley:</b> manipular artificialmente los factores de conexión (ley sin conexión real, lugar ficticio, sociedades interpuestas) para eludir una norma imperativa; el juez restablece la norma eludida.</li>
  <li>El art. 11 de los Principios de La Haya recoge estas soluciones (leyes de policía del foro y de otro derecho, orden público, árbitros).</li>
</ul>`
      }
    ],

    interactivos: [
      {
        id: 'formalidad', titulo: '¿Qué ley rige esta formalidad?', seccion: 'fa-materias',
        descripcion: 'Para cada exigencia, elige el estatuto al que la asigna el apunte (párr. 319).',
        montar: function (el) {
          var casos = [
            ['La escritura pública exigida para que valga una compraventa.', 'f', 'Solemnidad: estatuto formal (ley del lugar de otorgamiento).'],
            ['La autorización judicial para vender un bien de un menor.', 'p', 'Formalidad habilitante: se vincula con el estatuto personal.'],
            ['La inscripción en el Conservador para que el acto sea oponible a terceros.', 'r', 'Formalidad de publicidad: ley del Estado a cargo del registro.'],
            ['La forma de presentar una demanda ante un tribunal.', 'l', 'Actuación procesal: lex fori.'],
            ['La exigencia de que un acto conste por escrito para probarse con testigos.', 'f', 'Formalidad por vía de prueba: estatuto formal.'],
            ['Una forma intrínseca que toca la estructura sustantiva del acto.', 'c', 'Forma intrínseca: ley aplicable al fondo.']
          ];
          var et = { f: 'Estatuto formal', p: 'Estatuto personal', r: 'Ley del registro', l: 'Lex fori', c: 'Ley del fondo' };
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
        id: 'tacita', titulo: '¿Hay elección tácita de ley?', seccion: 'ci-eleccion',
        descripcion: 'Decide si cada indicio basta por sí solo para concluir una elección tácita, según el apunte (párrs. 369-371).',
        montar: function (el) {
          var casos = [
            ['El contrato está redactado en inglés.', false, 'El idioma, aislado, no basta.'],
            ['Las partes pactaron arbitraje en Nueva York.', false, 'Elegir foro o arbitraje no es, por sí solo, elegir ley (art. 4 Principios de La Haya); puede ser un indicio más.'],
            ['Usaron un formulario estándar propio del derecho inglés, con su terminología y referencias a normas inglesas.', true, 'Formulario, terminología y referencias a normas nacionales pueden mostrar una intención real y clara.'],
            ['En cinco contratos anteriores entre las mismas partes eligieron siempre la ley de Nueva York; este nada dice.', true, 'Una práctica contractual previa constante es un indicio reconocido.'],
            ['El juez cree que a las partes les habría convenido la ley chilena.', false, 'No basta una voluntad presunta: se exige una intención real y clara.']
          ];
          var i = 0, ok = 0;
          function pintar() {
            if (i >= casos.length) { el.innerHTML = '<div class="resultado ok"><b>Resultado: ' + ok + ' de ' + casos.length + '.</b> <button class="btn sec" id="re">Repetir</button></div>'; el.querySelector('#re').onclick = function () { i = 0; ok = 0; pintar(); }; return; }
            var c = casos[i];
            el.innerHTML = '<p class="small">Indicio ' + (i + 1) + ' de ' + casos.length + '</p><p style="font-size:18px;font-weight:700">' + c[0] + '</p><div class="opciones-chip"><button data-v="1">Puede mostrar elección tácita</button><button data-v="0">No basta</button></div><div id="fb"></div>';
            el.querySelectorAll('[data-v]').forEach(function (b) {
              b.onclick = function () {
                var bien = (b.dataset.v === '1') === c[1]; if (bien) ok++;
                el.querySelectorAll('[data-v]').forEach(function (x) { x.disabled = true; if ((x.dataset.v === '1') === c[1]) x.classList.add('activo'); });
                el.querySelector('#fb').innerHTML = '<div class="resultado ' + (bien ? 'ok' : 'mal') + '"><b>' + (bien ? '✓ Correcto.' : '✗ No.') + '</b> ' + c[2] + '<div style="margin-top:10px"><button class="btn" id="sig">Siguiente</button></div></div>';
                el.querySelector('#sig').onclick = function () { i++; pintar(); };
              };
            });
          }
          pintar();
        }
      },
      {
        id: 'prelacion', titulo: '¿Qué ley rige este contrato?', seccion: 'ci-chile',
        descripcion: 'Recorre la prelación de soluciones del apunte (párrs. 365-368 y 407-411) para un contrato internacional ante un juez chileno.',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>¿Eligieron ley?</label><select id="e"><option value="x">Sí, expresamente</option><option value="t">Hay indicios claros (tácita)</option><option value="n">No</option></select></div>' +
            '<div class="campo"><label>¿Compraventa de mercaderías con establecimientos en Estados contratantes de la CISG?</label><select id="c"><option value="n">No</option><option value="s">Sí, y no la excluyeron</option></select></div>' +
            '<div class="campo"><label>Otorgado en</label><select id="o"><option value="c">Chile</option><option value="x">El extranjero</option></select></div>' +
            '<div class="campo"><label>Se cumple en</label><select id="u"><option value="c">Chile</option><option value="x">El extranjero</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var g = function (id) { return el.querySelector('#' + id).value; }, r;
            if (g('e') === 'x') r = ['1. Ley elegida expresamente', 'Art. 113 CCom y art. 1545 CC; solo su derecho material, sin reenvío. Límites: orden público, normas internacionalmente imperativas y fraude.'];
            else if (g('e') === 't') r = ['2. Ley elegida tácitamente', 'Art. 1560 CC: si la intención real y clara resulta del contrato o las circunstancias.'];
            else if (g('c') === 's') r = ['3. CISG (norma material)', 'Rige directamente aunque no se haya elegido ley; las partes podían excluirla (art. 6 CISG).'];
            else if (g('o') === 'c') r = ['4. Ley chilena', 'Contrato otorgado en Chile: territorialidad (art. 14 CC).'];
            else if (g('u') === 'c') r = ['4. Ley chilena', 'Otorgado afuera para cumplirse en Chile: art. 16 inc. 3° CC y, si es comercial, art. 113 CCom.'];
            else r = ['4. Ley extranjera', 'Otorgado y cumplido afuera: por extrapolación (simetría) de las normas unilaterales chilenas.'];
            el.querySelector('#out').innerHTML = '<div class="resultado"><b>' + r[0] + '.</b> ' + r[1] + '</div>';
          }
          el.querySelectorAll('select').forEach(function (s) { s.onchange = calc; }); calc();
        }
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'fa-forma', sub: 'fa-concepto', enunciado: '¿Qué regula la forma de los actos jurídicos, según el apunte?', opciones: ['La dimensión externa o instrumental del acto: cómo se exterioriza, autoriza, prueba o da a conocer', 'El contenido sustantivo de los derechos y obligaciones', 'La capacidad de las partes', 'La causa y el objeto del acto'], correcta: 0, explicacion: 'Párr. 309.' },
      { tipo: 'vf', seccion: 'fa-forma', sub: 'fa-formalismo', enunciado: 'En el derecho francés, la compraventa de un inmueble se perfecciona por el solo consentimiento sobre la cosa y el precio.', respuesta: true, explicacion: 'Párr. 314 a.: las formalidades cumplen allí funciones de prueba, publicidad y oponibilidad.' },
      { tipo: 'alternativas', seccion: 'fa-forma', sub: 'fa-formalismo', enunciado: '¿Qué requisitos exige el Texas Family Code (§ 2.401) para acreditar un common law marriage?', opciones: ['Acuerdo de estar casados, convivencia en Texas como cónyuges y presentarse ante terceros como tales', 'Ceremonia religiosa y licencia', 'Inscripción en un registro federal', 'Cinco años de convivencia'], correcta: 0, explicacion: 'Párr. 314 b.' },
      { tipo: 'relacionar', seccion: 'fa-forma', sub: 'fa-principios', enunciado: 'Relaciona cada principio con su contenido.', pares: [['Favor negotii', 'Preferir la solución que conserva el acto'], ['Conexión autónoma', 'Forma y fondo pueden regirse por leyes distintas'], ['Libertad de forma', 'Las excepciones se interpretan restrictivamente']], explicacion: 'Párrs. 315-317.' },
      { tipo: 'alternativas', seccion: 'fa-materias', sub: 'fa-clases', enunciado: 'En DIPr, ¿a qué estatuto se vinculan las formalidades habilitantes?', opciones: ['Al estatuto personal', 'Al estatuto formal', 'A la lex fori', 'A la ley del registro'], correcta: 0, explicacion: 'Párr. 319 (ii).' },
      { tipo: 'vf', seccion: 'fa-materias', sub: 'fa-clases', enunciado: 'Las formalidades de publicidad dependen normalmente de la ley del Estado a cargo del registro correspondiente.', respuesta: true, explicacion: 'Párr. 319 (iii).' },
      { tipo: 'alternativas', seccion: 'fa-materias', sub: 'fa-eleccion', enunciado: '¿Cómo suele operar la autonomía de la voluntad en materia de forma, según el apunte?', opciones: ['Por elección deliberada del lugar de otorgamiento (law shopping o elección indirecta)', 'Mediante una cláusula que elige la ley de la forma', 'No opera nunca', 'Solo por tratados'], correcta: 0, explicacion: 'Párrs. 320-321: ejemplo de las cesiones de participaciones alemanas otorgadas en Suiza.' },
      { tipo: 'alternativas', seccion: 'fa-chile', sub: 'fa-art17', enunciado: '¿En qué normas se apoya la lex locus regit actum en el derecho chileno, según el apunte?', opciones: ['Art. 17 CC, art. 80 LMC y art. 1027 CC', 'Art. 16 CC, art. 955 CC y art. 113 CCom', 'Art. 245 CPC y art. 5° COT', 'Solo en el CDIPr'], correcta: 0, explicacion: 'Párr. 322.' },
      { tipo: 'vf', seccion: 'fa-chile', sub: 'fa-art17', enunciado: 'Si un ordenamiento califica un requisito como de forma y otro como de fondo, el juez del foro debe calificar antes de aplicar la norma de conflicto.', respuesta: true, explicacion: 'Párr. 323: conflicto de calificación.' },
      { tipo: 'alternativas', seccion: 'fa-chile', sub: 'fa-eficacia', enunciado: '¿Por qué el art. 18 CC no es, para el apunte, una verdadera excepción a la lex locus regit actum?', opciones: ['Porque no regula la validez formal del acto, sino su eficacia probatoria en Chile', 'Porque fue derogado', 'Porque solo rige para chilenos', 'Porque se refiere a la capacidad'], correcta: 0, explicacion: 'Párr. 326 a.' },
      { tipo: 'vf', seccion: 'fa-chile', sub: 'fa-eficacia', enunciado: 'Un documento público extranjero apostillado requiere protocolización para valer como instrumento público en Chile.', respuesta: false, explicacion: 'Art. 420 N°5 COT, inciso final, y párr. 326 b.' },
      { tipo: 'alternativas', seccion: 'ci-nociones', sub: 'ci-concepto', enunciado: 'Para Atiyah, ¿qué es fundamentalmente un contrato?', opciones: ['Un mecanismo de distribución de riesgos', 'Una fuente de obligaciones naturales', 'Un acto de soberanía', 'Una promesa unilateral'], correcta: 0, explicacion: 'Párr. 328 b.' },
      { tipo: 'alternativas', seccion: 'ci-nociones', sub: 'ci-concepto', enunciado: '¿Cuál NO es una de las razones del predominio del modelo contractual anglosajón según el apunte?', opciones: ['Su superioridad dogmática sobre el civil law', 'El inglés como idioma operativo del comercio', 'La asimetría de automatismo en la redacción', 'Su función predictiva más acentuada'], correcta: 0, explicacion: 'Párrs. 329-332: el apunte aclara que no es dogmáticamente superior.' },
      { tipo: 'vf', seccion: 'ci-nociones', sub: 'ci-barreras', enunciado: 'Para el apunte, el DIPr reduce barreras jurídico-privadas, como la incertidumbre sobre jurisdicción, ley aplicable y reconocimiento.', respuesta: true, explicacion: 'Párr. 337.' },
      { tipo: 'relacionar', seccion: 'ci-nociones', sub: 'ci-globalizacion', enunciado: 'Relaciona cada ámbito con su base normativa.', pares: [['Comercio de bienes', 'GATT / OMC (Anexo 1A)'], ['Comercio de servicios', 'GATS (Anexo 1B)'], ['Inversión extranjera directa', 'TBIs y arbitraje CIADI'], ['Movimientos de capital', 'Código OCDE de 1961']], explicacion: 'Párrs. 339-350.' },
      { tipo: 'alternativas', seccion: 'ci-nociones', sub: 'ci-globalizacion', enunciado: '¿Por qué la inversión extranjera directa requiere protección posterior, según el apunte?', opciones: ['Porque se transforma en un costo hundido que expone al inversionista a medidas del Estado receptor', 'Porque siempre es especulativa', 'Porque se rige por el GATS', 'Porque no genera utilidades'], correcta: 0, explicacion: 'Párr. 344.' },
      { tipo: 'alternativas', seccion: 'ci-internacionalidad', sub: 'ci-nocion', enunciado: '¿Por qué el apunte considera insuficiente calificar como internacional solo el contrato celebrado en un Estado para cumplirse en otro?', opciones: ['Porque hay contratos internacionales celebrados y cumplidos en un mismo Estado', 'Porque la ley chilena lo prohíbe', 'Porque contradice la CISG', 'Porque solo vale para contratos civiles'], correcta: 0, explicacion: 'Párr. 353.' },
      { tipo: 'alternativas', seccion: 'ci-internacionalidad', sub: 'ci-cisg', enunciado: 'Según el art. 1 de la CISG, ¿qué determina la internacionalidad de una compraventa de mercaderías?', opciones: ['Que las partes tengan sus establecimientos en Estados diferentes', 'La nacionalidad de las partes', 'El carácter comercial del contrato', 'El lugar de celebración'], correcta: 0, explicacion: 'Art. 1.1 y 1.3 CISG; párr. 355.' },
      { tipo: 'vf', seccion: 'ci-internacionalidad', sub: 'ci-cisg', enunciado: 'En la CISG, «establecimiento» equivale al domicilio estatutario de la sociedad.', respuesta: false, explicacion: 'Párr. 356: es un concepto autónomo; el domicilio estatutario es solo un indicio.' },
      { tipo: 'alternativas', seccion: 'ci-internacionalidad', sub: 'ci-lahaya', enunciado: 'Dos empresas con establecimiento en Chile firman un contrato pagadero en euros para vender en el mercado europeo. ¿Es internacional según los Principios de La Haya?', opciones: ['Sí, porque otros elementos relevantes lo vinculan con más de un Estado', 'No, porque ambas tienen su establecimiento en Chile', 'Solo si eligen ley extranjera', 'Solo si una es extranjera'], correcta: 0, explicacion: 'Párr. 358 b.: moneda de pago y mercado de destino son elementos relevantes.' },
      { tipo: 'alternativas', seccion: 'ci-internacionalidad', sub: 'ci-lahaya', enunciado: '¿Qué factores consideró la Corte Suprema en State Street (2007) para la internacionalidad?', opciones: ['Aplicar leyes de varios Estados, sociedades constituidas en distintos países, efectos en más de un país y referencias a leyes extranjeras', 'Solo la nacionalidad de los socios', 'Solo el idioma del contrato', 'El domicilio del abogado redactor'], correcta: 0, explicacion: 'Párr. 359.' },
      { tipo: 'vf', seccion: 'ci-materias', sub: 'ci-lexcontractus', enunciado: 'El apunte recomienda extrapolar el CDIPr como modelo general para delimitar la lex contractus.', respuesta: false, explicacion: 'Párr. 361: su regulación es fragmentaria y asincrónica; se aplica entre Estados parte, pero no conviene extrapolarla.' },
      { tipo: 'alternativas', seccion: 'ci-materias', sub: 'ci-lexcontractus', enunciado: '¿Cuál de estas materias EXCLUYE el art. 1.3 de los Principios de La Haya de la lex contractus?', opciones: ['Los acuerdos de arbitraje y de elección de foro', 'La interpretación del contrato', 'La prescripción', 'Las obligaciones precontractuales'], correcta: 0, explicacion: 'Párr. 364.' },
      { tipo: 'alternativas', seccion: 'ci-materias', sub: 'ci-prelacion', enunciado: '¿Cuál es el orden de prelación para determinar la ley de un contrato internacional en Chile, según el apunte?', opciones: ['Elección expresa, elección tácita, normas materiales, norma de conflicto', 'Norma de conflicto, normas materiales, elección tácita, elección expresa', 'Normas materiales, elección expresa, norma de conflicto, elección tácita', 'Ley del foro siempre'], correcta: 0, explicacion: 'Párrs. 365-368.' },
      { tipo: 'vf', seccion: 'ci-materias', sub: 'ci-prelacion', enunciado: 'Como la CISG es un tratado ratificado por Chile, las partes no pueden excluir su aplicación.', respuesta: false, explicacion: 'Art. 6 CISG; párr. 367.' },
      { tipo: 'vf', seccion: 'ci-eleccion', sub: 'ci-expresa', enunciado: 'La elección expresa de ley debe constar por escrito y en el momento de celebrar el contrato.', respuesta: false, explicacion: 'Párr. 369 a.: puede ser antes, al celebrar o después, e incluso verbal.' },
      { tipo: 'alternativas', seccion: 'ci-eleccion', sub: 'ci-expresa', enunciado: 'Las partes pactaron arbitraje en Londres y nada más. ¿Qué dice el apunte?', opciones: ['La elección de foro o arbitraje no equivale, por sí sola, a elegir la ley inglesa', 'Eligieron tácitamente la ley inglesa', 'El contrato queda sin ley aplicable', 'Se aplica siempre la ley chilena'], correcta: 0, explicacion: 'Párr. 370; art. 4 Principios de La Haya.' },
      { tipo: 'alternativas', seccion: 'ci-eleccion', sub: 'ci-autonomias', enunciado: 'Las partes incorporaron al contrato ciertas reglas uniformes como cláusulas. Luego esas reglas cambian. ¿Qué ocurre?', opciones: ['Nada: las reglas incorporadas valen como pactos en los términos en que se incorporaron', 'El contrato se actualiza automáticamente', 'El contrato es nulo', 'Pasa a regirse por la ley del foro'], correcta: 0, explicacion: 'Párr. 376: incorporación por referencia, distinta de la elección de ley.' },
      { tipo: 'relacionar', seccion: 'ci-eleccion', sub: 'ci-autonomias', enunciado: 'Relaciona cada tipo de autonomía con su contenido.', pares: [['Autonomía material', 'Regular directamente el contenido del contrato'], ['Autonomía conflictual', 'Elegir el derecho que rige el contrato']], explicacion: 'Párrs. 372-374.' },
      { tipo: 'alternativas', seccion: 'ci-autonomia', sub: 'ci-reenvio', enunciado: 'Salvo pacto en contrario, ¿a qué se refiere la elección de ley de las partes?', opciones: ['Al derecho sustantivo del Estado elegido, no a sus normas de conflicto', 'Al derecho sustantivo y a sus normas de conflicto', 'Solo a las normas procesales', 'A la ley del foro'], correcta: 0, explicacion: 'Párrs. 377-378: art. 28 N°1 LACI; art. 8 Principios de La Haya.' },
      { tipo: 'vf', seccion: 'ci-autonomia', sub: 'ci-libertad', enunciado: 'Según los Principios de La Haya, la ley elegida debe tener un vínculo con las partes o la operación.', respuesta: false, explicacion: 'Art. 2.4: no se requiere vínculo alguno.' },
      { tipo: 'alternativas', seccion: 'ci-autonomia', sub: 'ci-libertad', enunciado: 'Según la literatura chilena que cita el apunte, ¿pueden dos chilenos elegir ley extranjera para un contrato puramente interno?', opciones: ['No: los contratos puramente internos quedan regidos por la ley chilena', 'Sí, sin límites', 'Sí, si es un contrato civil', 'Solo ante árbitros'], correcta: 0, explicacion: 'Párrs. 383 y 401: sería fraude a la ley.' },
      { tipo: 'alternativas', seccion: 'ci-autonomia', sub: 'ci-fraccionamiento', enunciado: '¿Cuál es un límite al dépeçage voluntario?', opciones: ['Que la división sea coherente y no eluda normas imperativas u orden público', 'Que se elijan como máximo dos leyes', 'Que todas las leyes sean de Estados contratantes de la CISG', 'Que lo apruebe un juez'], correcta: 0, explicacion: 'Párr. 387.' },
      { tipo: 'alternativas', seccion: 'ci-autonomia', sub: 'ci-normasderecho', enunciado: '¿Dónde se reconoce con mayor amplitud la elección de normas de derecho anacionales?', opciones: ['En el arbitraje comercial internacional (art. 28 N°1 LACI)', 'Ante los tribunales estatales chilenos', 'En el Código Civil', 'En el CDIPr'], correcta: 0, explicacion: 'Párr. 390.' },
      { tipo: 'vf', seccion: 'ci-autonomia', sub: 'ci-mercatoria', enunciado: 'Cuando las partes eligieron válidamente una ley estatal, la lex mercatoria cumple en principio un rol auxiliar y no sustitutivo.', respuesta: true, explicacion: 'Párr. 397.' },
      { tipo: 'alternativas', seccion: 'ci-chile', sub: 'ci-tension', enunciado: '¿Entre qué principios se edifica, según el apunte, el DIPr chileno de contratos?', opciones: ['Territorialidad de la ley y libertad contractual', 'Nacionalidad y domicilio', 'Igualdad y proporcionalidad', 'Legalidad y tipicidad'], correcta: 0, explicacion: 'Párr. 400.' },
      { tipo: 'alternativas', seccion: 'ci-chile', sub: 'ci-art113', enunciado: '¿Qué frase del art. 113 CCom se lee como reconocimiento de la autonomía conflictual?', opciones: ['«a menos que los contratantes hubieren acordado otra cosa»', '«los bienes situados en Chile»', '«no obstante su residencia o domicilio»', '«salvas las excepciones legales»'], correcta: 0, explicacion: 'Párr. 402.' },
      { tipo: 'vf', seccion: 'ci-chile', sub: 'ci-art113', enunciado: 'El DL 2.349 confirma la validez de elegir derecho extranjero, porque la admite para contratos del Estado y entidades públicas con extranjeros.', respuesta: true, explicacion: 'Párr. 404: si el Estado puede, con mayor razón los particulares.' },
      { tipo: 'alternativas', seccion: 'ci-chile', sub: 'ci-omision', enunciado: 'Sin elección de ley, un contrato otorgado en Buenos Aires para cumplirse en Santiago se rige por:', opciones: ['La ley chilena (art. 16 inc. 3° CC y, si es comercial, art. 113 CCom)', 'La ley argentina', 'La CISG siempre', 'La ley del domicilio del deudor'], correcta: 0, explicacion: 'Párr. 410.' },
      { tipo: 'alternativas', seccion: 'ci-op', sub: 'ci-mecanismos', enunciado: '¿En qué se diferencian el orden público internacional y las normas internacionalmente imperativas?', opciones: ['El orden público es un límite negativo que excluye la norma extranjera; las normas imperativas son un límite positivo que se aplica directamente', 'Son lo mismo', 'El orden público solo opera en arbitraje', 'Las normas imperativas solo existen en el extranjero'], correcta: 0, explicacion: 'Párr. 413.' },
      { tipo: 'vf', seccion: 'ci-op', sub: 'ci-mecanismos', enunciado: 'Toda norma imperativa del derecho interno chileno es una norma internacionalmente imperativa.', respuesta: false, explicacion: 'Párr. 414: debe proteger un interés público esencial; su calificación es restrictiva.' },
      { tipo: 'alternativas', seccion: 'ci-op', sub: 'ci-extranjeras', enunciado: '¿Qué elementos se ponderan para tomar en cuenta una norma internacionalmente imperativa extranjera?', opciones: ['Su naturaleza y finalidad, la intensidad del vínculo del contrato con ese Estado y las consecuencias de aplicarla o no', 'Solo si el Estado es parte de la OMC', 'Solo la nacionalidad de las partes', 'Solo la voluntad del juez'], correcta: 0, explicacion: 'Párr. 419.' },
      { tipo: 'alternativas', seccion: 'ci-op', sub: 'ci-limites', enunciado: '¿Cuál de estos es un ejemplo de orden público transnacional según el apunte?', opciones: ['La prohibición de la corrupción', 'El arancel aduanero chileno', 'La regla de la sociedad conyugal', 'El plazo de prescripción del Código Civil'], correcta: 0, explicacion: 'Párr. 422.' },

      { tipo: 'oral', seccion: 'fa-chile', sub: 'fa-art17', enunciado: 'Explique la ley aplicable a la forma de los actos jurídicos en el DIPr chileno y las supuestas excepciones a la lex locus regit actum.', puntos: ['Concepto de forma; formalismo y consensualidad; ejemplos comparados.', 'Principios: favor negotii, conexión autónoma, libertad de forma.', 'Clases de formalidades y su estatuto; elección indirecta (law shopping).', 'Lex locus regit actum: arts. 17 CC, 80 LMC y 1027 CC; calificación.', 'Arts. 18 CC y 420 N°5 COT: forma vs. eficacia en Chile; apostilla.'], norma: 'Arts. 17 y 18 CC; art. 420 N°5 COT' },
      { tipo: 'oral', seccion: 'ci-internacionalidad', sub: 'ci-lahaya', enunciado: '¿Cuándo es internacional un contrato en el derecho chileno?', puntos: ['Noción; función previa a la ley aplicable.', 'Vacío legal; arts. 16 inc. 3° CC y 113 CCom, lecturas restrictivas.', 'Art. 1 CISG: establecimientos en Estados distintos; concepto de establecimiento.', 'Principios de La Haya: definición negativa en dos etapas.', 'State Street (2007): factores objetivos.'], norma: 'Art. 1 CISG; art. 1.2 Principios de La Haya' },
      { tipo: 'oral', seccion: 'ci-autonomia', sub: 'ci-libertad', enunciado: 'Explique la autonomía conflictual en los contratos internacionales: formas, alcance y límites.', puntos: ['Expresa y tácita; foro no es ley.', 'Autonomía material vs. conflictual; incorporación por referencia.', 'Exclusión del reenvío; libertad sin vínculo; solo contratos internacionales.', 'Dépeçage; normas de derecho y lex mercatoria.', 'Límites: orden público, normas imperativas, fraude.'], norma: 'Art. 28 LACI; Principios de La Haya, arts. 2-4 y 8' },
      { tipo: 'oral', seccion: 'ci-chile', sub: 'ci-art113', enunciado: '¿Qué fundamento tiene en Chile la elección de ley en contratos internacionales y qué ley rige si las partes no eligieron?', puntos: ['Tensión territorialidad / libertad contractual.', 'Art. 113 CCom (comerciales); art. 16 inc. 3° CC (civiles: tres lecturas).', 'DL 2.349 y art. 28 LACI; jurisprudencia no uniforme.', 'Prelación: expresa, tácita, normas materiales, conflicto.', 'Sin elección: otorgado en Chile, cumplido en Chile, cumplido afuera.'], norma: 'Art. 113 CCom; arts. 14, 16 y 1545 CC' },
      { tipo: 'oral', seccion: 'ci-op', sub: 'ci-mecanismos', enunciado: '¿Qué límites impone el orden público a la ley elegida en un contrato internacional?', puntos: ['Sin inmunidad legislativa.', 'Orden público (límite negativo) vs. normas internacionalmente imperativas (positivo).', 'Normas chilenas: ejemplos; el trabajo (art. 5 CT).', 'Normas extranjeras: ponderación; partes débiles.', 'Materias excluidas, orden público transnacional y fraude a la ley.'], norma: 'Apunte oficial, párrs. 412-424; art. 11 Principios de La Haya' }
    ]
  });
})();
