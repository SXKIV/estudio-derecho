/* Unidad 10 — Sucesión transfronteriza (Parte Especial).
   Fuente: apunte oficial «Curso de Derecho Internacional Privado. Parte Especial» (2026), Capítulo Tercero,
   V (Sucesión transfronteriza, párrs. 259-308). Los apuntes de Lukas y Tomás no cubren estas clases.
   Orden y numeración: los del apunte oficial. */
(function () {
  Estudio.registrarUnidad({
    id: 'pe4', numero: 10, bloque: 'Parte Especial',
    titulo: 'Sucesión transfronteriza',
    resumen: 'Concepto de sucesión transfronteriza; sistemas germánico, romano, mixto y de professio iuris; materias de la lex successionis. Los dos «tabúes» y la professio iuris. Competencia: arts. 148 y 149 COT, art. 27 Ley 16.271 y arts. 81 N°1 y 95 CC. Art. 955 CC: apertura, último domicilio, norma bilateral, excepción a la lex rei sitae y unidad atenuada. Excepciones: art. 15 N°2 y art. 998 CC (derecho de preferencia, sucesión testada, renuncia). Casos según domicilio y nacionalidad. Sucesión testada: arts. 1027, 1028 y 1029 CC, ológrafo y asignaciones forzosas.',
    lecturas: 'Apunte oficial del curso, Capítulo Tercero, V (Sucesión transfronteriza), párrs. 259-308. El apunte se apoya en Villarroel y Villarroel (2015), Guzmán Latorre (1997) y Picand Albónico (2020). Caso citado: Juzgado de Letras de Puerto Varas, 31 de octubre de 2018, Rol 2261-2017 (Tompkins con The Douglas R. Tompkins). Los apuntes de Lukas y Tomás no cubren estas clases. El orden y la numeración siguen el apunte oficial.',

    glosario: [
      { termino: 'Sucesión transfronteriza', definicion: 'Sucesión por causa de muerte con elementos de conexión con dos o más ordenamientos: nacionalidad, domicilio o residencia del causante, ubicación de los bienes, nacionalidad o domicilio de los herederos, o elección de ley sucesoria.', fuente: 'Apunte oficial, párr. 259', seccion: 'su-sistemas', sub: 'su-concepto' },
      { termino: 'Sistema germánico (escisionista)', definicion: 'El centro es el bien, no el causante: cada bien se rige por la ley del lugar donde está. La sucesión se fracciona en tantas leyes como Estados con bienes.', fuente: 'Apunte oficial, párr. 260', seccion: 'su-sistemas', sub: 'su-modelos', alias: ['sistema germanico', 'sucesion germanica', 'escision'] },
      { termino: 'Sistema romano (unitario)', definicion: 'El centro es la persona del causante; la herencia es una universalidad jurídica y se rige por una sola ley, vinculada a un factor personal como el último domicilio. Es el criterio chileno.', fuente: 'Apunte oficial, párr. 261', seccion: 'su-sistemas', sub: 'su-modelos', alias: ['sistema romano', 'sistema unitario', 'sucesion romana'] },
      { termino: 'Professio iuris', definicion: 'Facultad del causante de elegir, por declaración de voluntad, la ley aplicable a su sucesión, normalmente dentro de un catálogo limitado (nacionalidad, domicilio, residencia habitual). Bello no la contempló.', fuente: 'Apunte oficial, párrs. 263 y 268-269', seccion: 'su-professio', sub: 'su-professio-chile', alias: ['eleccion de ley sucesoria'] },
      { termino: 'Lex successionis', definicion: 'Ley que rige la sucesión: apertura, delación, transmisión, capacidad y dignidad para suceder, acervos, órdenes de sucesión, testamento y asignaciones, desheredamiento, beneficio de inventario, deudas, legados, partición, acrecimiento y albaceas.', fuente: 'Apunte oficial, párr. 264', seccion: 'su-sistemas', sub: 'su-materias', alias: ['ley sucesoria'] },
      { termino: 'Art. 148 COT', definicion: 'Competencia en petición de herencia, desheredamiento, validez o nulidad de disposiciones testamentarias y diligencias de la sucesión: juez del lugar donde se abrió la sucesión según el art. 955 CC (último domicilio).', fuente: 'Art. 148 COT; apunte oficial, párrs. 273-274', seccion: 'su-competencia', sub: 'su-148', alias: ['articulo 148 cot'] },
      { termino: 'Art. 149 COT', definicion: 'Si la sucesión se abre en el extranjero con bienes en Chile, la posesión efectiva se pide en el lugar del último domicilio del causante en Chile o, si no lo tuvo, en el domicilio de quien la pide. Es regla de competencia y tramitación, no de ley aplicable.', fuente: 'Art. 149 COT; apunte oficial, párrs. 275-277', seccion: 'su-competencia', sub: 'su-149', alias: ['articulo 149 cot', 'posesion efectiva'] },
      { termino: 'Art. 955 CC', definicion: 'La sucesión se abre al momento de la muerte en el último domicilio del causante y se regla por la ley de ese domicilio. Norma de conflicto bilateral y excepción al art. 16 inc. 1° CC.', fuente: 'Art. 955 CC; apunte oficial, párrs. 282-287', seccion: 'su-955', sub: 'su-apertura', alias: ['ultimo domicilio del causante', 'articulo 955'] },
      { termino: 'Unidad sucesoria atenuada', definicion: 'El art. 955 somete toda la sucesión a una ley, sin fraccionarla por la ubicación de los bienes, pero con excepciones que desplazan el derecho extranjero: arts. 15 N°2 y 998 CC.', fuente: 'Apunte oficial, párr. 287', seccion: 'su-955', sub: 'su-unidad' },
      { termino: 'Art. 998 CC', definicion: 'En la sucesión abintestato de un extranjero (o, en caso necesario, de un chileno con bienes afuera), los chilenos tienen los derechos que les daría la ley chilena y pueden pedir que se les adjudique lo suyo en los bienes situados en Chile (derecho de preferencia).', fuente: 'Art. 998 CC; apunte oficial, párrs. 290-295', seccion: 'su-excepciones', sub: 'su-998', alias: ['articulo 998', 'derecho de preferencia'] },
      { termino: 'Art. 1027 CC', definicion: 'Vale en Chile el testamento escrito otorgado en el extranjero si consta su conformidad, en las solemnidades, con la ley del país donde se otorgó, y se prueba su autenticidad. Es norma de conflicto (locus regit actum) y de reconocimiento.', fuente: 'Art. 1027 CC; apunte oficial, párrs. 302-303', seccion: 'su-testada', sub: 'su-1027', alias: ['articulo 1027', 'testamento otorgado en el extranjero'] },
      { termino: 'Testamento ológrafo', definicion: 'Testamento escrito, fechado y firmado por el propio testador, sin autoridad ni testigos. No existe en el derecho chileno, pero puede reconocerse si se otorgó válidamente afuera y cumple el art. 1027 CC.', fuente: 'Apunte oficial, párr. 304', seccion: 'su-testada', sub: 'su-1027', alias: ['ologrofo'] },
      { termino: 'Testamento consular (arts. 1028-1029 CC)', definicion: 'Testamento otorgado en el extranjero según la ley chilena ante un agente diplomático o cónsul chileno (no un vicecónsul). Solo para chilenos o extranjeros domiciliados en Chile; su incumplimiento acarrea nulidad absoluta. Uso casi nominal.', fuente: 'Arts. 1028-1029 CC; apunte oficial, párr. 305', seccion: 'su-testada', sub: 'su-1028', alias: ['testamento consular', 'articulo 1028'] }
    ],

    secciones: [
      {
        id: 'su-sistemas', grupo: 'V. Sucesión transfronteriza', titulo: 'V.A-C. Concepto, sistemas y materias de la lex successionis (párrs. 259-265)',
        html: `
<h3 data-sub="su-concepto">A. Concepto (párr. 259)</h3>
<p>La sucesión es <b>transfronteriza</b> cuando se conecta con dos o más ordenamientos: por la nacionalidad, domicilio o residencia del causante; por bienes en distintos Estados; por la nacionalidad o domicilio de los herederos; o por elección de ley sucesoria. El DIPr fija el foro, la ley y las condiciones para que actos y decisiones sucesorias valgan en otro Estado.</p>
<h3 data-sub="su-modelos">B. Sistemas sucesorios de DIPr (párrs. 260-263)</h3>
<table class="tabla">
  <tr><th>Sistema</th><th>Centro</th><th>Ley</th><th>Nota</th></tr>
  <tr><td>Germánico</td><td>Los bienes</td><td>La de cada lugar donde están los bienes</td><td>Fracciona la sucesión: tantas leyes como Estados.</td></tr>
  <tr><td>Romano</td><td>La persona del causante</td><td>Una sola ley personal (último domicilio)</td><td>Herencia como universalidad. <b>Es el criterio chileno.</b></td></tr>
  <tr><td>Mixto</td><td>Según la clase de bien</td><td>Inmuebles: lex situs. Muebles: ley personal</td><td>Mantiene una fragmentación parcial.</td></tr>
  <tr><td>Professio iuris</td><td>La voluntad del causante</td><td>La elegida, dentro de un catálogo</td><td>A falta de elección, criterios objetivos.</td></tr>
</table>
<h3 data-sub="su-materias">C. Materias de la lex successionis (párrs. 264-265)</h3>
<p>Rige lo propio de la transmisión <i>mortis causa</i>: apertura (causas, momento, lugar), aceptación o repudio, derecho de transmisión, capacidad y dignidad para suceder, acervos, órdenes de sucesión intestada, testamento y asignaciones, desheredamiento, legados, beneficio de inventario y deudas hereditarias, partición, acrecimiento y sustitución, albaceas.</p>
<div class="callout"><p><b>Pero no todo:</b> la forma del testamento tiene reglas propias (arts. 1027-1029 CC); la validez de un contrato del causante va a la lex contractus; los derechos reales sobre bienes determinados, al estatuto real.</p></div>`
      },
      {
        id: 'su-professio', grupo: 'V. Sucesión transfronteriza', titulo: 'V.D. Elección de ley de la sucesión: professio iuris (párrs. 266-269)',
        html: `
<h3 data-sub="su-tabues">Dos «tabúes» conflictuales (párrs. 266-267)</h3>
<div class="grid dos">
  <div class="card"><b>1. La lex situs para inmuebles</b><p>Viene de la sociedad feudal, donde la tierra se ligaba al poder político. Aunque el Estado moderno separó soberanía y propiedad, muchos mantuvieron la regla. Resultado: fragmentación de la herencia.</p></div>
  <div class="card"><b>2. Límites a la libertad de testar</b><p>Los bienes se veían como destinados a la familia. De ahí legítimas, libertad de testar, compensaciones y acciones de reducción (<i>clawback orders</i>). Por eso se desconfió de que el causante eligiera la ley.</p></div>
</div>
<h3 data-sub="su-reconocimiento">Reconocimiento progresivo (párr. 268)</h3>
<p>Hoy la professio iuris es una manifestación emergente de la autonomía privada, normalmente limitada a un <b>catálogo</b>: ley de la nacionalidad, domicilio o residencia habitual (al elegir o al morir); a veces la lex situs de ciertos bienes o la ley del régimen matrimonial.</p>
<p>El apunte ve razones para una autonomía más amplia: el causante prevé mejor que el legislador cómo organizar su patrimonio, y la protección de la familia se logra con correctivos (orden público, mecanismos compensatorios), sin prohibir la elección.</p>
<h3 data-sub="su-professio-chile">¿Y en Chile? (párr. 269)</h3>
<p>Bello <b>no la contempló</b>: el CC adopta el criterio objetivo del último domicilio. Sin reforma, su admisión es discutible, aunque la expansión de la autonomía permite plantearla a futuro.</p>`
      },
      {
        id: 'su-competencia', grupo: 'V. Sucesión transfronteriza', titulo: 'V.E. Competencia judicial internacional en la sucesión (párrs. 270-281)',
        html: `
<p>Chile no tiene una regulación general de competencia judicial internacional, pero en sucesiones hay normas expresas. Su efecto es <b>morigerar en lo procesal</b> el sistema romanista: aunque la ley sucesoria sea extranjera, Chile interviene respecto de bienes situados aquí.</p>
<h3 data-sub="su-148">E.1. Regla general: art. 148 COT (párrs. 273-274)</h3>
<div class="cita">«Será juez competente para conocer del juicio de petición de herencia, del de desheredamiento y del de validez o nulidad de disposiciones testamentarias, el del lugar donde se hubiere abierto la sucesión del difunto con arreglo a lo dispuesto por el artículo 955 del Código Civil».<span class="fuente">Art. 148 inc. 1° COT</span></div>
<p>El mismo juez conoce de la apertura, inventarios, tasación y partición. Sigue la misma lógica unitaria: último domicilio en Chile → tribunales chilenos, aun con bienes afuera; último domicilio afuera → sin competencia chilena para esos asuntos.</p>
<h3 data-sub="su-149">E.2. Sucesión abierta afuera con bienes en Chile: art. 149 COT (párrs. 275-277)</h3>
<div class="cita">«Cuando una sucesión se abra en el extranjero y comprenda bienes situados dentro del territorio chileno, la posesión efectiva de la herencia deberá pedirse en el lugar en que tuvo el causante su último domicilio en Chile, o en el domicilio del que la pida si aquél no lo hubiere tenido».<span class="fuente">Art. 149 COT</span></div>
<ul>
  <li>No reemplaza la ley sucesoria extranjera: su función es <b>procesal y territorial</b>. No es excepción al art. 955.</li>
  <li>Criterio <b>subsidiario</b>: último domicilio del causante en Chile; si nunca lo tuvo, domicilio del heredero que la pide.</li>
</ul>
<h3 data-sub="su-16271">E.3. Art. 27 Ley 16.271 (párr. 278)</h3>
<p>Complemento tributario: si la sucesión se abre afuera, debe pedirse en Chile la posesión efectiva de los bienes situados aquí para pagar el <b>impuesto a la herencia</b>, «no obstante lo dispuesto en el artículo 955». Está en juego el interés fiscal.</p>
<h3 data-sub="su-muerte">E.4. Muerte presunta y comprobación judicial de la muerte (párrs. 279-281)</h3>
<div class="grid dos">
  <div class="card"><b>Art. 81 N°1 CC</b><p>La presunción de muerte la declara el juez del <b>último domicilio que el desaparecido tuvo en Chile</b>, tras justificar que se ignora su paradero, que se hicieron diligencias y que pasaron al menos cinco años desde las últimas noticias.</p></div>
  <div class="card"><b>Art. 95 CC</b><p>Si la muerte puede tenerse por cierta aunque no se halle o identifique el cadáver, el juez del último domicilio en Chile puede tenerla por comprobada y ordenar su inscripción.</p></div>
</div>
<p class="small">No regulan la sucesión, pero inciden en ella: la muerte es el presupuesto de la apertura.</p>`
      },
      {
        id: 'su-955', grupo: 'V. Sucesión transfronteriza', titulo: 'V.F. Análisis del art. 955 CC (párrs. 282-287)',
        html: `
<div class="cita">«La sucesión en los bienes de una persona se abre al momento de su muerte en su último domicilio; salvos los casos expresamente exceptuados. La sucesión se regla por la ley del domicilio en que se abre; salvas las excepciones legales».<span class="fuente">Art. 955 CC</span></div>
<div class="cita">«Los extranjeros son llamados a las sucesiones abintestato abiertas en Chile de la misma manera y según las mismas reglas que los chilenos».<span class="fuente">Art. 957 CC</span></div>
<h3 data-sub="su-apertura">Apertura y factor de conexión (párrs. 282-284)</h3>
<ul>
  <li>La sucesión se abre <b>al morir</b> y en el <b>último domicilio</b>. El lugar físico de la muerte no importa: si alguien muere de paso en otro país, se abre en su domicilio (residencia con ánimo).</li>
  <li>Factor: el <b>último domicilio del causante</b>, no su nacionalidad, ni el domicilio de los herederos, ni la ubicación de los bienes.</li>
  <li>Es una norma <b>bilateral</b>: chileno con último domicilio afuera → ley extranjera; extranjero con último domicilio en Chile → ley chilena. Lo respalda el art. 957.</li>
</ul>
<p class="small">Caso Tompkins (Juzgado de Letras de Puerto Varas, 31-10-2018, Rol 2261-2017): el «último domicilio» de los arts. 955 CC y 148 COT es el domicilio civil, no el político (nota 78).</p>
<h3 data-sub="su-unidad">Alcance (párrs. 285-287)</h3>
<div class="grid dos">
  <div class="card"><b>Testada e intestada</b><p>Rige ambas: órdenes y cuotas; libertad de testar, validez sustantiva, asignaciones forzosas. La forma del testamento tiene reglas propias.</p></div>
  <div class="card"><b>Excepción a la lex rei sitae</b><p>Exceptúa el art. 16 inc. 1°: bienes en Chile pueden transmitirse según ley extranjera. Pero en Chile se hacen la posesión efectiva y el pago de impuestos.</p></div>
</div>
<p><b>Unidad sucesoria atenuada:</b> una sola ley para toda la herencia, cualquiera sea la clase o ubicación de los bienes; pero con excepciones que desplazan el derecho extranjero: <b>arts. 15 N°2 y 998 CC</b>.</p>`
      },
      {
        id: 'su-excepciones', grupo: 'V. Sucesión transfronteriza', titulo: 'V.F.1-F.3. Excepciones al art. 955 y casos (párrs. 288-298)',
        html: `
<h3 data-sub="su-15">a) Estatuto personal: art. 15 N°2 CC (párrs. 288-289)</h3>
<p>Si un <b>causante chileno</b> muere con último domicilio afuera y deja <b>cónyuge o parientes chilenos</b>, los derechos hereditarios de estos se rigen por la ley chilena, porque emanan de relaciones de familia. Vale en la sucesión testada e intestada: cuotas, órdenes y asignaciones forzosas.</p>
<h3 data-sub="su-998">b) Sucesión abintestato regida por derecho extranjero: art. 998 CC (párrs. 290-295)</h3>
<div class="cita">«En la sucesión abintestato de un extranjero que fallezca dentro o fuera del territorio de la República, tendrán los chilenos a título de herencia o de alimentos, los mismos derechos que según las leyes chilenas les corresponderían sobre la sucesión intestada de un chileno. Los chilenos interesados podrán pedir que se les adjudique en los bienes del extranjero existentes en Chile todo lo que les corresponda en la sucesión del extranjero. Esto mismo se aplicará en caso necesario a la sucesión de un chileno que deja bienes en país extranjero».<span class="fuente">Art. 998 CC</span></div>
<ul>
  <li><b>Finalidad protectora:</b> evita que la ley extranjera dé a los chilenos menos derechos que la chilena. Opera como norma internacionalmente imperativa.</li>
  <li><b>Solo con ley extranjera:</b> para el autor, no se aplica si la sucesión ya se rige por la ley chilena (no hay con qué comparar). Dar preferencia a chilenos en ese caso perjudicaría a los extranjeros y chocaría con el art. 957.</li>
  <li><b>Lo que importa es el último domicilio,</b> no dónde murió: si el extranjero muere en Chile con domicilio aquí, ya rige la ley chilena.</li>
  <li><b>Derecho de preferencia</b> (inc. 2°): se pagan con los bienes en Chile, muebles o inmuebles, corporales o incorporales.</li>
  <li><b>Inc. 3°:</b> extiende la regla a la sucesión de un chileno con bienes afuera.</li>
</ul>
<div class="grid dos">
  <div class="card"><b>¿Y la sucesión testada?</b><p>Doctrina mayoritaria (Villarroel y Villarroel, Picand): solo intestada. El autor: también la testada respecto de las <b>asignaciones forzosas</b>, porque los legitimarios concurren según las reglas de la sucesión intestada (art. 1183 CC). En el mismo sentido, Guzmán, Fabres y Bravo.</p></div>
  <div class="card"><b>¿Es renunciable?</b><p>Para Guzmán, sí: protege un interés privado de los sucesores chilenos, que pueden aceptar íntegramente la ley extranjera.</p></div>
</div>
<p class="small">Origen histórico probable: la ley francesa de 14 de julio de 1819, que suprimió el derecho de aubana (albinagio), por el cual el soberano se apropiaba de los bienes del extranjero fallecido en su territorio (nota 79).</p>
<h3 data-sub="su-casos">F.2 y F.3. Los casos (párrs. 296-298)</h3>
<table class="tabla">
  <tr><th>Último domicilio</th><th>Causante</th><th>Deja a</th><th>Ley</th></tr>
  <tr><td>Chile</td><td>Cualquiera</td><td>Cualquiera</td><td>Chilena (arts. 955 y 14 CC), con bienes aquí o afuera.</td></tr>
  <tr><td>Extranjero</td><td>Extranjero</td><td>Solo extranjeros</td><td>Extranjera, íntegramente (art. 955).</td></tr>
  <tr><td>Extranjero</td><td>Extranjero</td><td>Chilenos</td><td>Extranjera, pero si les da menos, art. 998 incs. 1° y 2°: preferencia sobre los bienes en Chile.</td></tr>
  <tr><td>Extranjero</td><td>Chileno</td><td>Solo extranjeros</td><td>Extranjera (art. 955).</td></tr>
  <tr><td>Extranjero</td><td>Chileno</td><td>Solo chilenos</td><td>Chilena (art. 15 N°2).</td></tr>
  <tr><td>Extranjero</td><td>Chileno</td><td>Chilenos y extranjeros</td><td>Diferenciada: extranjeros por la ley extranjera; chilenos por la chilena (art. 15 N°2), y pueden invocar el art. 998 inc. 3° sobre bienes en Chile.</td></tr>
</table>`
      },
      {
        id: 'su-testada', grupo: 'V. Sucesión transfronteriza', titulo: 'V.G. Sucesión testada (párrs. 299-308)',
        html: `
<div class="cita">«El testamento es un acto más o menos solemne, en que una persona dispone del todo o parte de sus bienes para que tenga pleno efecto después de sus días, conservando la facultad de revocar las disposiciones contenidas en él, mientras viva».<span class="fuente">Art. 999 CC</span></div>
<h3 data-sub="su-categoria">Caracteres y categoría conflictual (párrs. 299-301)</h3>
<p>En Chile, el testamento es unilateral (art. 1003: nulas las disposiciones de testamentos otorgados por dos o más en un mismo acto), personalísimo (art. 1004), solemne, <i>mortis causa</i>, esencialmente revocable y autosuficiente.</p>
<table class="tabla">
  <tr><th>Aspecto</th><th>Estatuto</th></tr>
  <tr><td>Contenido</td><td>Sucesorio (lex successionis).</td></tr>
  <tr><td>Capacidad para testar</td><td>Personal: si se otorga en Chile, ley chilena (art. 14); si lo otorga afuera un chileno con efectos en Chile, ley chilena (art. 15 N°1); si lo otorga afuera un extranjero, depende de la tesis sobre estatuto personal (nota 86).</td></tr>
  <tr><td>Solemnidades</td><td>Formal: arts. 1027, 1028 y 1029 CC.</td></tr>
</table>
<p>Solo se revoca por <b>otro testamento</b>, que cumpla las formas de la ley aplicable.</p>
<p class="small">Por el art. 1003, cierta doctrina niega eficacia en Chile al testamento mancomunado otorgado válidamente afuera (Picand, nota 85).</p>
<h3 data-sub="su-1027">G.1. Otorgado afuera según la ley extranjera: art. 1027 CC (párrs. 302-304)</h3>
<div class="cita">«Valdrá en Chile el testamento escrito, otorgado en el extranjero, si por lo tocante a las solemnidades se hiciere constar su conformidad a las leyes del país en que se otorgó, y si además se probare la autenticidad del instrumento respectivo en la forma ordinaria».<span class="fuente">Art. 1027 CC</span></div>
<p>Doble naturaleza: <b>norma de conflicto</b> (locus regit actum) y <b>norma de reconocimiento</b> (autenticidad por traducción, legalización o apostilla). Tres requisitos:</p>
<div class="flow"><div class="node">1. Escrito<small>excluye el verbal, aunque valga afuera</small></div><div class="arrow">+</div><div class="node">2. Solemnidades de la ley del lugar</div><div class="arrow">+</div><div class="node">3. Autenticidad probada</div></div>
<p>El <b>ológrafo</b> (escrito, fechado y firmado por el testador, sin testigos), que Chile no conoce, puede reconocerse: consta por escrito y la ley chilena remite a la ley del lugar.</p>
<h3 data-sub="su-1028">G.2. Otorgado afuera según la ley chilena: arts. 1028-1029 CC (párr. 305)</h3>
<ul>
  <li>Solo pueden testar así un <b>chileno</b> o un <b>extranjero domiciliado en Chile</b>.</li>
  <li>Lo autoriza un Ministro Plenipotenciario, Encargado de Negocios, Secretario de Legación o Cónsul con título o patente, <b>no un Vicecónsul</b>.</li>
  <li>Testigos chilenos o extranjeros domiciliados en la ciudad; reglas del testamento solemne chileno; sello de la Legación o Consulado.</li>
  <li>Art. 1029: Visto Bueno del jefe de Legación; copia al Ministerio de Relaciones Exteriores, que la envía al juez del último domicilio en Chile (o a un juez de Santiago) para protocolizarla.</li>
  <li>Cualquier incumplimiento: <b>nulidad absoluta</b>. Por sus dificultades prácticas, su uso es casi nominal.</li>
</ul>
<h3 data-sub="su-forzosas">G.3. Asignaciones forzosas (párrs. 306-308)</h3>
<p>La ley sucesoria fija la libertad de testar. Con ley chilena hay que respetar alimentos legales, legítimas y cuarta de mejoras (descendientes, ascendientes, cónyuge o conviviente civil).</p>
<div class="grid dos">
  <div class="card"><b>Último domicilio en Chile</b><p>Ley chilena: se respetan las asignaciones forzosas chilenas, cualquiera sea la nacionalidad y la ubicación de los bienes.</p></div>
  <div class="card"><b>Último domicilio afuera</b><p>En principio, ley extranjera. Si era chileno con cónyuge o parientes chilenos, el art. 15 N°2 limita su libertad de testar; y se discute el art. 998.</p></div>
</div>`
      }
    ],

    interactivos: [
      {
        id: 'leysucesion', titulo: '¿Qué ley rige esta sucesión?', seccion: 'su-excepciones',
        descripcion: 'Elige el último domicilio y la nacionalidad del causante y a quiénes deja. Muestra la solución del apunte (párrs. 296-298).',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Último domicilio</label><select id="d"><option value="c">Chile</option><option value="x">El extranjero</option></select></div>' +
            '<div class="campo"><label>Causante</label><select id="n"><option value="c">Chileno</option><option value="x">Extranjero</option></select></div>' +
            '<div class="campo"><label>Deja cónyuge o parientes</label><select id="h"><option value="c">Solo chilenos</option><option value="x">Solo extranjeros</option><option value="m">Chilenos y extranjeros</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var d = el.querySelector('#d').value, n = el.querySelector('#n').value, h = el.querySelector('#h').value, r;
            if (d === 'c') r = ['Ley chilena', 'Arts. 955 y 14 CC, sin importar la nacionalidad ni dónde estén los bienes (párr. 296). El art. 998 no se aplica: ya rige la ley chilena (párr. 291).'];
            else if (n === 'x') r = h === 'x' ? ['Ley extranjera', 'Íntegramente, por el art. 955 (párr. 297 a.).'] : ['Ley extranjera, con el art. 998', 'Si esa ley da a los chilenos menos que la chilena, art. 998 incs. 1° y 2°: pueden hacerse pagar con preferencia sobre los bienes en Chile (párr. 297 b.).'];
            else if (h === 'x') r = ['Ley extranjera', 'Art. 955: el art. 15 N°2 solo protege a cónyuge y parientes chilenos (párr. 298 a.).'];
            else if (h === 'c') r = ['Ley chilena', 'Art. 15 N°2 CC: los derechos de familia frente a cónyuge y parientes chilenos (párr. 298 b.).'];
            else r = ['Solución diferenciada', 'Extranjeros: ley extranjera (art. 955). Chilenos: ley chilena (art. 15 N°2), y pueden invocar el art. 998 inc. 3° sobre los bienes en Chile (párr. 298 c.).'];
            el.querySelector('#out').innerHTML = '<div class="resultado"><b>' + r[0] + '.</b> ' + r[1] + '</div>';
          }
          el.querySelectorAll('select').forEach(function (s) { s.onchange = calc; }); calc();
        }
      },
      {
        id: 'testamento', titulo: '¿Vale en Chile este testamento otorgado afuera?', seccion: 'su-testada',
        descripcion: 'Elige cómo se otorgó el testamento y si se cumplen los requisitos del art. 1027 o de los arts. 1028-1029 CC.',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Forma</label><select id="f"><option value="l">Según la ley del país donde se otorgó</option><option value="c">Según la ley chilena, ante autoridad chilena</option></select></div>' +
            '<div class="campo"><label>Por escrito</label><select id="e"><option value="s">Sí</option><option value="n">No (verbal)</option></select></div>' +
            '<div class="campo"><label>Detalle</label><select id="x"><option value="ok">Cumple todo lo demás</option><option value="aut">No se prueba la autenticidad</option><option value="vic">Lo autorizó un vicecónsul</option><option value="ext">Testador extranjero no domiciliado en Chile</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var f = el.querySelector('#f').value, e = el.querySelector('#e').value, x = el.querySelector('#x').value, ok, m;
            if (e === 'n') { ok = false; m = 'El testamento debe constar por escrito: se excluye el verbal aunque valga en el país de otorgamiento (párr. 303).'; }
            else if (f === 'l') {
              if (x === 'aut') { ok = false; m = 'Art. 1027 exige probar la autenticidad en la forma ordinaria (traducción, legalización o apostilla).'; }
              else { ok = true; m = 'Art. 1027: escrito, conforme a las solemnidades del lugar y con autenticidad probada. Vale incluso un ológrafo.' + (x === 'vic' || x === 'ext' ? ' Ese detalle solo importa en el testamento consular de los arts. 1028-1029.' : ''); }
            } else {
              if (x === 'vic') { ok = false; m = 'Art. 1028 N°2: no puede autorizarlo un Vicecónsul. Nulidad absoluta (párr. 305).'; }
              else if (x === 'ext') { ok = false; m = 'Art. 1028 N°1: solo pueden testar así un chileno o un extranjero domiciliado en Chile.'; }
              else { ok = true; m = 'Arts. 1028-1029: forma chilena ante agente diplomático o cónsul, con sello, Visto Bueno y remisión para protocolizarlo.' + (x === 'aut' ? ' (La prueba de autenticidad del art. 1027 se refiere al otorgado según la ley extranjera.)' : ''); }
            }
            el.querySelector('#out').innerHTML = '<div class="resultado ' + (ok ? 'ok' : 'mal') + '"><b>' + (ok ? 'Vale en Chile.' : 'No vale en Chile.') + '</b> ' + m + '</div>';
          }
          el.querySelectorAll('select').forEach(function (s) { s.onchange = calc; }); calc();
        }
      },
      {
        id: 'sistemas', titulo: 'Sistemas sucesorios', seccion: 'su-sistemas',
        descripcion: 'Una persona muere con último domicilio en Madrid y deja un departamento en Santiago y acciones en Nueva York. Elige el sistema y mira cuántas leyes rigen.',
        montar: function (el) {
          el.innerHTML = '<div class="opciones-chip"><button data-s="g">Germánico</button><button data-s="r">Romano</button><button data-s="m">Mixto</button><button data-s="p">Professio iuris</button></div><div id="out"></div>';
          var R = {
            g: 'Dos leyes: el departamento por la ley chilena y las acciones por la de su situación. La sucesión se fracciona.',
            r: 'Una ley: la española (último domicilio), para todos los bienes. Es el criterio chileno (art. 955 CC); en Chile habría que pedir la posesión efectiva del departamento (art. 149 COT).',
            m: 'El departamento (inmueble) por la ley chilena; las acciones (muebles) por la ley personal del causante, la española. Fragmentación parcial.',
            p: 'La ley que el causante haya elegido dentro del catálogo permitido (nacionalidad, domicilio o residencia habitual); a falta de elección, los criterios objetivos.'
          };
          el.querySelectorAll('[data-s]').forEach(function (b) {
            b.onclick = function () {
              el.querySelectorAll('[data-s]').forEach(function (x) { x.classList.remove('activo'); });
              b.classList.add('activo');
              el.querySelector('#out').innerHTML = '<div class="resultado">' + R[b.dataset.s] + '</div>';
            };
          });
        }
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'su-sistemas', sub: 'su-concepto', enunciado: '¿Cuál de estos elementos NO hace por sí transfronteriza una sucesión según el apunte?', opciones: ['Que el testamento esté escrito en otro idioma', 'Bienes hereditarios en distintos Estados', 'Último domicilio del causante en el extranjero', 'Herederos domiciliados en otro país'], correcta: 0, explicacion: 'Párr. 259: nacionalidad, domicilio o residencia del causante, ubicación de bienes, nacionalidad o domicilio de herederos, o elección de ley.' },
      { tipo: 'relacionar', seccion: 'su-sistemas', sub: 'su-modelos', enunciado: 'Relaciona cada sistema sucesorio con su criterio.', pares: [['Germánico', 'Ley de la situación de cada bien'], ['Romano', 'Una ley personal del causante'], ['Mixto', 'Inmuebles por lex situs; muebles por ley personal'], ['Professio iuris', 'Ley elegida por el causante']], explicacion: 'Párrs. 260-263.' },
      { tipo: 'alternativas', seccion: 'su-sistemas', sub: 'su-modelos', enunciado: '¿Qué sistema sucesorio sigue el DIPr chileno?', opciones: ['El romano: una sola ley, la del último domicilio del causante', 'El germánico', 'El mixto', 'La professio iuris'], correcta: 0, explicacion: 'Párr. 261; art. 955 CC.' },
      { tipo: 'vf', seccion: 'su-sistemas', sub: 'su-materias', enunciado: 'La lex successionis rige también la validez de un contrato que el causante celebró en vida.', respuesta: false, explicacion: 'Párr. 265: la validez del contrato se rige por la lex contractus.' },
      { tipo: 'alternativas', seccion: 'su-professio', sub: 'su-tabues', enunciado: '¿De dónde proviene, según el apunte, la regla que somete los inmuebles hereditarios a la lex situs?', opciones: ['De la sociedad feudal, que vinculaba la tierra con el poder territorial', 'Del Código de Bustamante', 'Del derecho romano clásico', 'Del Reglamento europeo de sucesiones'], correcta: 0, explicacion: 'Párr. 266: primer «tabú» conflictual.' },
      { tipo: 'alternativas', seccion: 'su-professio', sub: 'su-reconocimiento', enunciado: '¿Qué leyes suelen poder elegirse cuando se admite la professio iuris?', opciones: ['Las de la nacionalidad, domicilio o residencia habitual del causante', 'Cualquier ley del mundo, sin límite', 'Solo la ley del foro', 'La ley del domicilio de los herederos'], correcta: 0, explicacion: 'Párr. 268: catálogo limitado.' },
      { tipo: 'vf', seccion: 'su-professio', sub: 'su-professio-chile', enunciado: 'El Código Civil chileno admite expresamente que el causante elija la ley aplicable a su sucesión.', respuesta: false, explicacion: 'Párr. 269: Bello no la contempló; el CC sigue el último domicilio.' },
      { tipo: 'alternativas', seccion: 'su-competencia', sub: 'su-148', enunciado: 'Según el art. 148 COT, ¿qué juez conoce del juicio de petición de herencia?', opciones: ['El del lugar donde se abrió la sucesión según el art. 955 CC', 'El del lugar donde están los bienes', 'El del domicilio del heredero', 'El que elijan los herederos'], correcta: 0, explicacion: 'Párr. 273.' },
      { tipo: 'vf', seccion: 'su-competencia', sub: 'su-149', enunciado: 'El art. 149 COT es una excepción al art. 955 CC en materia de ley aplicable.', respuesta: false, explicacion: 'Párr. 276: es una regla de competencia y tramitación; no reemplaza la ley sucesoria extranjera.' },
      { tipo: 'alternativas', seccion: 'su-competencia', sub: 'su-149', enunciado: 'La sucesión de un causante que nunca tuvo domicilio en Chile se abre en Lima y hay un inmueble en Concepción. ¿Dónde se pide la posesión efectiva?', opciones: ['En el domicilio del heredero que la pide', 'En Concepción, por estar ahí el bien', 'Solo en Lima', 'En Santiago, siempre'], correcta: 0, explicacion: 'Art. 149 COT; párr. 277: criterio subsidiario.' },
      { tipo: 'alternativas', seccion: 'su-competencia', sub: 'su-16271', enunciado: '¿Para qué exige el art. 27 de la Ley 16.271 pedir en Chile la posesión efectiva de los bienes situados aquí?', opciones: ['Para el pago del impuesto a la herencia', 'Para aplicar la ley chilena a toda la sucesión', 'Para inscribir el testamento', 'Para declarar la muerte presunta'], correcta: 0, explicacion: 'Párr. 278: interés fiscal.' },
      { tipo: 'alternativas', seccion: 'su-competencia', sub: 'su-muerte', enunciado: 'Según el art. 81 N°1 CC, ¿qué juez declara la presunción de muerte?', opciones: ['El del último domicilio que el desaparecido haya tenido en Chile', 'El del lugar de las últimas noticias', 'El de Santiago', 'El del domicilio del heredero'], correcta: 0, explicacion: 'Párrs. 279-280.' },
      { tipo: 'alternativas', seccion: 'su-955', sub: 'su-apertura', enunciado: 'Un chileno domiciliado en Buenos Aires muere de vacaciones en Lima. ¿Dónde se abre su sucesión?', opciones: ['En Buenos Aires, su último domicilio', 'En Lima, donde murió', 'En Chile, por su nacionalidad', 'Donde estén sus bienes'], correcta: 0, explicacion: 'Párr. 282: el lugar físico de la muerte no es decisivo.' },
      { tipo: 'vf', seccion: 'su-955', sub: 'su-apertura', enunciado: 'El art. 955 CC es una norma de conflicto unilateral que solo determina cuándo se aplica la ley chilena.', respuesta: false, explicacion: 'Párr. 284: es bilateral; lo respalda el art. 957.' },
      { tipo: 'alternativas', seccion: 'su-955', sub: 'su-apertura', enunciado: 'En el caso Tompkins (Puerto Varas, 2018), ¿cómo se entendió el «último domicilio» del art. 955 CC?', opciones: ['Como domicilio civil y no político', 'Como residencia habitual', 'Como nacionalidad', 'Como lugar de los bienes principales'], correcta: 0, explicacion: 'Nota 78 del apunte.' },
      { tipo: 'alternativas', seccion: 'su-955', sub: 'su-unidad', enunciado: '¿Por qué el apunte habla de una unidad sucesoria «atenuada»?', opciones: ['Porque el art. 955 somete toda la sucesión a una ley, pero los arts. 15 N°2 y 998 CC desplazan el derecho extranjero', 'Porque los inmuebles siempre se rigen por la lex situs', 'Porque cada heredero elige su ley', 'Porque la ley chilena rige solo los muebles'], correcta: 0, explicacion: 'Párr. 287.' },
      { tipo: 'vf', seccion: 'su-955', sub: 'su-unidad', enunciado: 'Aunque la sucesión se rija por ley extranjera, para los bienes situados en Chile deben hacerse aquí la posesión efectiva y el pago de impuestos.', respuesta: true, explicacion: 'Párr. 286.' },
      { tipo: 'alternativas', seccion: 'su-excepciones', sub: 'su-15', enunciado: '¿Cuándo opera el art. 15 N°2 CC como excepción al art. 955?', opciones: ['Cuando un causante chileno muere con último domicilio afuera y deja cónyuge o parientes chilenos', 'Cuando un extranjero muere en Chile', 'Cuando hay inmuebles en Chile', 'Cuando el testamento se otorgó en Chile'], correcta: 0, explicacion: 'Párr. 288.' },
      { tipo: 'alternativas', seccion: 'su-excepciones', sub: 'su-998', enunciado: '¿Cuál es la finalidad del art. 998 CC?', opciones: ['Evitar que una ley sucesoria extranjera dé a los asignatarios chilenos menos derechos que la ley chilena', 'Dar preferencia a los chilenos en toda sucesión abierta en Chile', 'Someter los inmuebles a la lex situs', 'Regular la forma del testamento'], correcta: 0, explicacion: 'Párr. 290.' },
      { tipo: 'vf', seccion: 'su-excepciones', sub: 'su-998', enunciado: 'Para el autor del apunte, el art. 998 se aplica también a sucesiones regidas por la ley chilena, dando preferencia a los chilenos sobre los bienes en Chile.', respuesta: false, explicacion: 'Párr. 291: solo con ley extranjera; lo contrario afectaría la igualdad sucesoria y el art. 957.' },
      { tipo: 'alternativas', seccion: 'su-excepciones', sub: 'su-998', enunciado: '¿Por qué el autor sostiene que el art. 998 puede incidir en la sucesión testada?', opciones: ['Porque, según el art. 1183 CC, los legitimarios concurren según las reglas de la sucesión intestada', 'Porque el art. 998 lo dice expresamente', 'Porque así lo exige el CDIPr', 'Porque la doctrina mayoritaria lo afirma'], correcta: 0, explicacion: 'Párr. 294: respecto de las asignaciones forzosas; la mayoría sostiene que solo aplica a la intestada.' },
      { tipo: 'vf', seccion: 'su-excepciones', sub: 'su-998', enunciado: 'Para Guzmán, los derechos que confiere el art. 998 son renunciables.', respuesta: true, explicacion: 'Párr. 295: protege un interés privado de los sucesores chilenos.' },
      { tipo: 'alternativas', seccion: 'su-excepciones', sub: 'su-casos', enunciado: 'Un peruano con último domicilio en Lima muere sin testamento y deja hijos solo peruanos y bienes en Chile. ¿Qué ley rige?', opciones: ['La ley peruana, íntegramente', 'La ley chilena para los bienes en Chile', 'La ley chilena por el art. 998', 'La ley que elijan los hijos'], correcta: 0, explicacion: 'Párr. 297 a.: art. 955; sin asignatarios chilenos, no opera el art. 998.' },
      { tipo: 'alternativas', seccion: 'su-excepciones', sub: 'su-casos', enunciado: 'Un chileno con último domicilio en Madrid deja una hija chilena y un hijo español. ¿Qué solución da el apunte?', opciones: ['Diferenciada: el hijo español por la ley española; la hija chilena por la ley chilena (art. 15 N°2), con posible preferencia del art. 998 inc. 3°', 'Toda la sucesión por la ley chilena', 'Toda la sucesión por la ley española, sin excepciones', 'Cada uno elige su ley'], correcta: 0, explicacion: 'Párr. 298 c.' },
      { tipo: 'relacionar', seccion: 'su-testada', sub: 'su-categoria', enunciado: 'Relaciona cada aspecto del testamento con su estatuto.', pares: [['Contenido', 'Estatuto sucesorio'], ['Capacidad para testar', 'Estatuto personal'], ['Solemnidades', 'Estatuto formal (arts. 1027-1029 CC)']], explicacion: 'Párr. 300.' },
      { tipo: 'vf', seccion: 'su-testada', sub: 'su-categoria', enunciado: 'Un testamento puede revocarse por escritura pública que no sea testamento.', respuesta: false, explicacion: 'Párr. 301: solo por otro testamento.' },
      { tipo: 'alternativas', seccion: 'su-testada', sub: 'su-1027', enunciado: '¿Cuál de estos NO es requisito del art. 1027 CC para que valga en Chile un testamento otorgado afuera según la ley extranjera?', opciones: ['Que el testador sea chileno', 'Que conste por escrito', 'Que cumpla las solemnidades de la ley del lugar', 'Que se pruebe su autenticidad'], correcta: 0, explicacion: 'Párr. 303.' },
      { tipo: 'vf', seccion: 'su-testada', sub: 'su-1027', enunciado: 'Un testamento ológrafo otorgado válidamente en Francia puede reconocerse en Chile.', respuesta: true, explicacion: 'Párr. 304: consta por escrito y la ley chilena remite a la ley del lugar.' },
      { tipo: 'alternativas', seccion: 'su-testada', sub: 'su-1028', enunciado: '¿Quién NO puede autorizar un testamento otorgado en el extranjero según el art. 1028 CC?', opciones: ['Un Vicecónsul', 'Un Cónsul con patente', 'Un Encargado de Negocios', 'Un Ministro Plenipotenciario'], correcta: 0, explicacion: 'Art. 1028 N°2.' },
      { tipo: 'alternativas', seccion: 'su-testada', sub: 'su-1028', enunciado: '¿Quiénes pueden testar en el extranjero conforme a la ley chilena (art. 1028)?', opciones: ['Un chileno o un extranjero domiciliado en Chile', 'Cualquier persona', 'Solo diplomáticos', 'Solo chilenos domiciliados en Chile'], correcta: 0, explicacion: 'Art. 1028 N°1.' },
      { tipo: 'alternativas', seccion: 'su-testada', sub: 'su-forzosas', enunciado: 'Un francés con último domicilio en Santiago deja un testamento que no respeta las legítimas chilenas. ¿Qué ocurre?', opciones: ['Debe respetar las asignaciones forzosas chilenas, porque rige la ley chilena (art. 955)', 'Vale, porque es francés', 'Rige la ley francesa para sus bienes en Francia', 'Depende del lugar donde otorgó el testamento'], correcta: 0, explicacion: 'Párr. 307.' },

      { tipo: 'oral', seccion: 'su-sistemas', sub: 'su-modelos', enunciado: 'Explique los sistemas sucesorios del DIPr, la professio iuris y la posición chilena.', puntos: ['Concepto de sucesión transfronteriza.', 'Germánico, romano, mixto y professio iuris.', 'Materias de la lex successionis y lo que queda fuera.', 'Dos tabúes; reconocimiento progresivo de la professio iuris.', 'Chile: sistema romano, último domicilio; professio iuris no contemplada.'], norma: 'Art. 955 CC; apunte oficial, párrs. 259-269' },
      { tipo: 'oral', seccion: 'su-competencia', sub: 'su-149', enunciado: '¿Qué tribunales chilenos intervienen en una sucesión transfronteriza?', puntos: ['Vacío general de competencia; normas sucesorias expresas.', 'Art. 148 COT: juez del lugar de apertura.', 'Art. 149 COT: sucesión abierta afuera con bienes en Chile; criterio subsidiario.', 'Art. 27 Ley 16.271: interés fiscal.', 'Arts. 81 N°1 y 95 CC; efecto: morigerar el sistema romanista en lo procesal.'], norma: 'Arts. 148-149 COT; art. 27 Ley 16.271; arts. 81 y 95 CC' },
      { tipo: 'oral', seccion: 'su-955', sub: 'su-unidad', enunciado: 'Analice el art. 955 CC como norma de conflicto.', puntos: ['Apertura: momento de la muerte y último domicilio.', 'Factor de conexión: último domicilio; caso Tompkins.', 'Norma bilateral; art. 957.', 'Testada e intestada; excepción al art. 16.', 'Unidad sucesoria atenuada.'], norma: 'Arts. 955 y 957 CC' },
      { tipo: 'oral', seccion: 'su-excepciones', sub: 'su-998', enunciado: 'Explique las excepciones al art. 955 CC y resuelva los casos según el domicilio y la nacionalidad del causante y sus herederos.', puntos: ['Art. 15 N°2: causante chileno con familia chilena.', 'Art. 998: finalidad protectora, solo con ley extranjera, último domicilio.', 'Derecho de preferencia; inc. 3°.', 'Sucesión testada (art. 1183) y renuncia (Guzmán).', 'Tabla de casos F.2 y F.3.'], norma: 'Arts. 15, 955 y 998 CC' },
      { tipo: 'oral', seccion: 'su-testada', sub: 'su-1027', enunciado: '¿Cuándo vale en Chile un testamento otorgado en el extranjero?', puntos: ['Caracteres del testamento; categorías conflictuales.', 'Art. 1027: norma de conflicto y de reconocimiento; tres requisitos.', 'Ológrafo.', 'Arts. 1028-1029: testamento consular, requisitos y nulidad.', 'Asignaciones forzosas según el último domicilio.'], norma: 'Arts. 999, 1027-1029 CC' }
    ]
  });
})();
