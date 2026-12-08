/* Unidad 7 — Estatuto real (Parte Especial).
   Fuente: apunte oficial «Curso de Derecho Internacional Privado. Parte Especial» (2026), Capítulo Tercero,
   III (Estatuto real, párrs. 138-180). Complemento: apuntes de Lukas y Tomás (clases del 29/09 y 01/10).
   Orden y numeración: los del apunte oficial. */
(function () {
  Estudio.registrarUnidad({
    id: 'pe2', numero: 7, bloque: 'Parte Especial',
    titulo: 'Estatuto real',
    resumen: 'Concepto y materias del estatuto real (derechos reales, modos de adquirir, obligaciones propter rem y posesión); dimensión in rem frente a ad rem. La lex situs: justificación y crítica. Bienes corporales, muebles desplazados y conflicto móvil (tres soluciones), normas especializadas y bienes incorporales. Art. 16 inc. 1° CC: norma unilateral, bilateralización y reglas del CDIPr. Falsa excepción del inc. 2° y verdadera excepción del art. 955. Crítica al uso del art. 16 como norma de competencia y para negar el exequátur (Fiscal con Moreno, 1999; exequátur de medida cautelar, 2010).',
    lecturas: 'Apunte oficial del curso, Capítulo Tercero, III (Estatuto real), párrs. 138-180. Complemento: apuntes de clases de Lukas y Tomás. Lecturas del curso (Materiales III): Ramírez Necochea (2009), pp. 115-121; Villarroel y Villarroel, pp. 270-294; Pablo Pérez, «Calificación del trust en el Derecho chileno» (2023); CS, 17 de noviembre de 1999, «Fiscal con Moreno, Melitón Jaime»; CS, 11 de agosto de 2010 (exequátur de medida cautelar). El orden y la numeración siguen el apunte oficial.',

    glosario: [
      { termino: 'Estatuto real', definicion: 'Conjunto de materias relativas a los bienes, la propiedad, los derechos reales y la posesión. Tradicionalmente se identifica con una concepción territorialista: los bienes quedan sometidos a la ley del lugar donde están.', fuente: 'Apunte oficial, párr. 138', seccion: 'er-concepto', sub: 'er-concepto', alias: ['ley de los bienes'] },
      { termino: 'Obligaciones propter rem', definicion: 'Obligaciones que se vinculan a la titularidad, posesión o aprovechamiento de una cosa: el deudor se determina por su relación con el bien y no por un vínculo personal previo. Pertenecen al estatuto real.', fuente: 'Apunte oficial, párr. 139 c.', seccion: 'er-concepto', sub: 'er-materias', alias: ['propter rem'] },
      { termino: 'Dimensión in rem', definicion: 'Aspecto de las relaciones sobre bienes que se refiere a la mutación jurídico-real: adquisición, modificación o extinción del derecho real. Es la única que rige el estatuto real.', fuente: 'Apunte oficial, párrs. 141-142', seccion: 'er-concepto', sub: 'er-inrem', alias: ['in rem'] },
      { termino: 'Dimensión ad rem', definicion: 'Obligaciones personales, contractuales o extracontractuales que tienen por objeto o finalidad transferir, entregar o restituir un bien. No las rige el estatuto real, sino el de los actos o la responsabilidad.', fuente: 'Apunte oficial, párr. 141', seccion: 'er-concepto', sub: 'er-inrem', alias: ['ad rem'] },
      { termino: 'Lex situs', definicion: 'Ley del lugar de situación de los bienes (lex rei sitae): principal factor de conexión del estatuto real. Rige los derechos reales, la posesión y los modos de adquirir.', fuente: 'Apunte oficial, párr. 143', seccion: 'er-lexsitus', sub: 'er-justificacion', alias: ['lex rei sitae', 'ley de la situacion'] },
      { termino: 'Mobilia sequuntur personam', definicion: 'Adagio de los postglosadores: los muebles se regían por la ley del dueño (su domicilio), mientras los inmuebles se regían por la ley de su situación. Savigny lo superó al someter todos los bienes a la lex rei sitae.', fuente: 'Apunte oficial, párr. 146', seccion: 'er-bienes', sub: 'er-corporales', alias: ['los muebles siguen a la persona'] },
      { termino: 'Conflicto móvil', definicion: 'Problema que surge cuando un bien cambia de situación territorial y, con ello, cambia potencialmente la ley aplicable. Es especialmente relevante en los muebles corporales.', fuente: 'Apunte oficial, párr. 148', seccion: 'er-bienes', sub: 'er-movil', alias: ['muebles desplazados'] },
      { termino: 'Tesis intermedia de Mayer', definicion: 'Solución al conflicto móvil: la adquisición del derecho real se rige por la ley del lugar donde estaba el bien al adquirirse; su contenido, ejercicio, efectos y extinción, por la ley de su situación actual. Tiene analogía con la teoría de Roubier.', fuente: 'Apunte oficial, párr. 149 c.', seccion: 'er-bienes', sub: 'er-movil', alias: ['mayer', 'tesis intermedia'] },
      { termino: 'Bilateralización del art. 16', definicion: 'Solución que extiende simétricamente el art. 16 inc. 1° CC: si los bienes situados en Chile se rigen por la ley chilena, los situados en el extranjero se rigen por la ley del lugar donde están.', fuente: 'Apunte oficial, párr. 163', seccion: 'er-art16', sub: 'er-bilateral', alias: ['bilateralizacion', 'bilateralizar el articulo 16'] },
      { termino: 'Falsa excepción del art. 16 inc. 2°', definicion: 'Para la doctrina moderna (Villarroel y Villarroel, Ramírez Necochea), el inc. 2° no exceptúa al estatuto real: reconoce las estipulaciones de contratos otorgados en el extranjero, es decir, se refiere al estatuto de los actos y obligaciones.', fuente: 'Apunte oficial, párr. 168 b.', seccion: 'er-excepciones', sub: 'er-inc2', alias: ['inciso segundo del articulo 16'] },
      { termino: 'Excepción del art. 955', definicion: 'Verdadera excepción al art. 16 inc. 1° CC: la sucesión se regla por la ley del último domicilio del causante, aunque haya bienes en Chile, por lo que puede aplicarse derecho extranjero a bienes situados en Chile.', fuente: 'Apunte oficial, párr. 169', seccion: 'er-excepciones', sub: 'er-955', alias: ['articulo 955', 'ley del ultimo domicilio'] },
      { termino: 'Derecho de prenda general', definicion: 'Garantía que el patrimonio del deudor da a sus acreedores. El apunte sostiene que negar efectos en Chile a resoluciones extranjeras sobre bienes del deudor situados aquí la afecta indebidamente.', fuente: 'Apunte oficial, párr. 179; CS, State Street (2007)', seccion: 'er-sectores', sub: 'er-criticas', alias: ['prenda general', 'garantia general'] }
    ],

    secciones: [
      {
        id: 'er-concepto', grupo: 'III. Estatuto real', titulo: 'III.A-B. Concepto y materias (párrs. 138-142)',
        html: `
<h3 data-sub="er-concepto">A. Concepto (párr. 138)</h3>
<p>Comprende las materias relativas a los <b>bienes</b>, la <b>propiedad</b>, los <b>derechos reales</b> y la <b>posesión</b>. Se asocia a la territorialidad: los bienes se rigen por la ley del lugar donde están (<i>lex situs</i> o <i>lex rei sitae</i>).</p>
<p>La globalización le da nueva importancia: los muebles se desplazan con facilidad y se multiplican las transacciones internacionales. El DIPr cumple una doble función:</p>
<div class="grid dos">
  <div class="card"><b>Asignar con claridad</b><p>los derechos reales a sus titulares.</p></div>
  <div class="card"><b>Preservar la función ordenadora</b><p>de cada ordenamiento sobre los bienes de su territorio.</p></div>
</div>
<h3 data-sub="er-materias">B. Materias (párr. 139)</h3>
<table class="tabla">
  <tr><th>Materia</th><th>Contenido</th></tr>
  <tr><td>a. Derechos reales</td><td>Dominio (uso, goce y disposición), usufructo, uso, habitación, servidumbre, prenda, hipoteca, censo, concesión minera: constitución, contenido, ejercicio, oponibilidad y extinción.</td></tr>
  <tr><td>b. Modos de adquirir</td><td>Clave en DIPr, porque los sistemas difieren en cómo se transfiere la propiedad.</td></tr>
  <tr><td>c. Obligaciones <i>propter rem</i></td><td>El deudor se determina por su relación con la cosa.</td></tr>
  <tr><td>d. Posesión</td><td>Elementos, adquisición, pérdida, efectos, protección posesoria y prescripción adquisitiva.</td></tr>
</table>
<div class="grid dos">
  <div class="card"><b>Francia</b><p>Consensualista: la propiedad se transfiere por el solo consentimiento.</p></div>
  <div class="card"><b>Chile</b><p>Dualista: título traslaticio (normalmente un contrato) más modo de adquirir (normalmente la tradición).</p></div>
  <div class="card"><b>Alemania</b><p><i>Abstraktionsprinzip</i>: el negocio obligacional y el negocio real de disposición son actos separados.</p></div>
</div>
<h3 data-sub="er-sucesion">La sucesión, un estatuto especial (párr. 140)</h3>
<p>La sucesión abintestato transmite bienes por un hecho (la muerte) y la testada por un acto (el testamento), pero no queda absorbida ni por el estatuto real ni por el de los actos jurídicos: tiene <b>reglas conflictuales propias</b>.</p>
<h3 data-sub="er-inrem">Dimensión in rem y ad rem (párrs. 141-142)</h3>
<div class="flow"><div class="node">Contrato (ad rem)<small>obligación de transferir, entregar o restituir: estatuto de los actos</small></div><div class="arrow">≠</div><div class="node y">Mutación real (in rem)<small>adquisición, modificación o extinción del derecho real: estatuto real</small></div></div>
<p>Ejemplo del apunte: una compraventa internacional puede regirse por una ley como contrato, pero la adquisición del dominio de la cosa vendida se rige por el estatuto real. El estatuto real se ocupa de la <b>disposición abstracta</b>, no de su causa.</p>`
      },
      {
        id: 'er-lexsitus', grupo: 'III. Estatuto real', titulo: 'III.C. La lex situs como principal factor de conexión (párrs. 143-145)',
        html: `
<p>Regla general comparada, sobre todo para bienes corporales: derechos reales, posesión y modos de adquirir se rigen por la ley del Estado donde está el bien.</p>
<h3 data-sub="er-justificacion">Justificación (párr. 144)</h3>
<div class="grid dos">
  <div class="card"><b>a. Coincidencia foro-derecho</b><p>Se litiga donde está el bien: el juez aplica su propio derecho y la sentencia se ejecuta allí.</p></div>
  <div class="card"><b>b. Proximidad</b><p>Los bienes, sobre todo los inmuebles, tienen su centro de gravedad donde están.</p></div>
  <div class="card"><b>c. Organización económica</b><p>Los bienes del territorio son la base material de la economía interna.</p></div>
  <div class="card"><b>d. Soberanía territorial</b><p>Una ley extranjera sobre bienes del territorio podría afectar el poder del Estado. Pesa sobre todo en inmuebles (el apunte cita el art. 590 CC y el art. 3 CPR).</p></div>
</div>
<h3 data-sub="er-critica">Valoración crítica (párr. 145)</h3>
<ul>
  <li>Su fundamento soberanista responde en parte a una concepción <b>arcaica</b> del poder estatal.</li>
  <li>Es poco coherente con el derecho contractual, donde se acepta ampliamente la autonomía de la voluntad.</li>
  <li>Se ve en las sucesiones: por el <b>art. 955 CC</b>, bienes situados en Chile pueden transmitirse según una ley sucesoria extranjera. Si eso se admite <i>mortis causa</i>, no es evidente por qué la transferencia <i>inter vivos</i> plantearía objeciones de soberanía.</li>
</ul>
<div class="callout"><p>Conclusión: la lex rei sitae no es una regla absoluta, sino una técnica que admite excepciones y soluciones especializadas.</p></div>`
      },
      {
        id: 'er-bienes', grupo: 'III. Estatuto real', titulo: 'III.D. Derecho aplicable a los bienes (párrs. 146-156)',
        html: `
<h3 data-sub="er-corporales">D.1. Bienes corporales inmuebles y muebles (párrs. 146-147)</h3>
<div class="flow"><div class="node">Postglosadores<small>inmuebles: lex situs; muebles: ley del dueño (<i>mobilia sequuntur personam</i>)</small></div><div class="arrow">→</div><div class="node">Savigny<small>todos los bienes: lex rei sitae (su «sede natural»)</small></div></div>
<ul>
  <li><b>Inmuebles:</b> la lex rei sitae opera con especial fuerza; la ubicación es estable y objetiva.</li>
  <li><b>Muebles:</b> su ubicación cambia con facilidad; de ahí el conflicto móvil.</li>
</ul>
<h3 data-sub="er-movil">D.2. Muebles desplazados y el conflicto móvil (párrs. 148-151)</h3>
<p>Savigny criticaba los factores personales porque el domicilio o la nacionalidad cambian fácilmente; pero un mueble también cambia de lugar rápido. Tres soluciones:</p>
<table class="tabla">
  <tr><th>Solución</th><th>Idea</th><th>Problema</th></tr>
  <tr><td>(i) Ley del lugar de adquisición (Kegel y Wolff)</td><td>Protege los derechos adquiridos.</td><td>Extraterritorialidad excesiva; afecta a terceros del nuevo lugar.</td></tr>
  <tr><td>(ii) Lex rei sitae actual</td><td>Seguridad del tráfico donde está el bien.</td><td>Puede desconocer derechos válidamente adquiridos.</td></tr>
  <tr><td>(iii) Tesis intermedia de Mayer</td><td>Constitución: ley del lugar de adquisición. Contenido, ejercicio, efectos y extinción: ley de la situación actual (analogía con Roubier).</td><td>—</td></tr>
</table>
<div class="card"><b>Ejemplo del apunte (nota 50)</b><p>Alguien compra un auto en Alemania con reserva de dominio y lo trae a Chile antes de pagarlo todo. La ley alemana decide si el dominio se transfirió: si exige el pago total, no lo adquiere mientras deba el precio. Pagado el precio, la adquisición queda consumada bajo la ley alemana; desde entonces, uso, goce, disposición, oponibilidad y extinción se rigen por la ley chilena (situación actual).</p></div>
<p><b>Normas especializadas</b> (párr. 150):</p>
<div class="grid dos">
  <div class="card"><b>Mercaderías en tránsito</b><p>Ley del Estado de <b>destino</b>: su paso por Estados intermedios es accidental.</p></div>
  <div class="card"><b>Objetos de uso personal del viajero</b><p>En ciertos sistemas, ley del <b>domicilio del propietario</b>.</p></div>
  <div class="card"><b>Naves, aeronaves y medios de transporte</b><p>Ley del <b>pabellón</b> o del lugar de <b>registro</b>.</p></div>
  <div class="card"><b>Electricidad, calor, ondas, gases</b><p>No son incorporales en sentido técnico: suelen tratarse como muebles corporales, con reglas funcionales (producción, conducción, registro o punto de entrega).</p></div>
</div>
<h3 data-sub="er-incorporales">D.3. Bienes incorporales (párrs. 152-156)</h3>
<table class="tabla">
  <tr><th>Bien</th><th>Cómo se localiza</th></tr>
  <tr><td>Derecho real sobre cosa corporal (usufructo, hipoteca, servidumbre)</td><td>Sigue a la cosa: ley de la situación del bien gravado.</td></tr>
  <tr><td>Crédito contractual</td><td>No se sitúa físicamente: ley elegida por las partes; a falta de elección, lugar de celebración, de ejecución o domicilio del deudor. Es un problema obligacional.</td></tr>
  <tr><td>Crédito extracontractual</td><td>Lugar del ilícito, lugar del daño o domicilio del responsable.</td></tr>
  <tr><td>Acciones y derechos reales sobre incorporales</td><td>Solución más aceptada: el ordenamiento que regula su existencia. La prenda sobre acciones se rige por la ley de esas acciones.</td></tr>
  <tr><td>Propiedad intelectual e industrial</td><td>Lugar de registro o protección oficial.</td></tr>
</table>`
      },
      {
        id: 'er-art16', grupo: 'III. Estatuto real', titulo: 'III.E-G. El art. 16 inc. 1° CC: alcance, bienes en Chile y en el extranjero (párrs. 157-166)',
        html: `
<div class="cita">«Los bienes situados en Chile están sujetos a las leyes chilenas, aunque sus dueños sean extranjeros y no residan en Chile. Esta disposición se entenderá sin perjuicio de las estipulaciones contenidas en los contratos otorgados válidamente en país extraño. Pero los efectos de los contratos otorgados en país extraño para cumplirse en Chile, se arreglarán a las leyes chilenas».<span class="fuente">Art. 16 CC</span></div>
<h3 data-sub="er-alcance">E. Alcance (párrs. 157-159)</h3>
<ul>
  <li>Consagra la territorialidad en bienes: lo que importa es la <b>situación del bien</b>, no la nacionalidad, domicilio o residencia del dueño.</li>
  <li>Es una norma de conflicto <b>unilateral</b>: solo dice que los bienes en Chile se rigen por la ley chilena; nada dice de los bienes en el extranjero.</li>
  <li>No distingue muebles e inmuebles ni corporales e incorporales, lo que es problemático para los incorporales.</li>
</ul>
<h3 data-sub="er-chile">F. Bienes situados en Chile (párrs. 160-161)</h3>
<p>Sean de chilenos o de extranjeros, residentes o no: ley chilena. El propio artículo descarta la extranjería y la falta de residencia del dueño. Para los incorporales hay que acudir a criterios funcionales (cosa sobre la que recae el derecho, registro, domicilio del deudor); los créditos van al estatuto de los actos o de la responsabilidad.</p>
<h3 data-sub="er-bilateral">G.1. Bienes en el extranjero: bilateralización (párrs. 162-164)</h3>
<p>Si los bienes en Chile se rigen por la ley chilena, los bienes en el extranjero se regirían por la ley de su situación. Así el sistema chileno se armoniza con la regla comparada.</p>
<p><b>Dificultades:</b> no todos los bienes se pueden situar (créditos, acciones, propiedad intelectual) y en otros la situación física es inadecuada (naves, aeronaves, mercaderías en tránsito).</p>
<p class="small">Complemento (Lukas y Tomás): describen la bilateralización en cuatro pasos: constatar que la norma es unilateral, extraer su factor de conexión (ubicación de la cosa), proyectarlo a los bienes fuera de Chile y concluir que se rigen por la ley de su ubicación.</p>
<h3 data-sub="er-cdipr">G.2. Aplicación del CDIPr (párrs. 165-166)</h3>
<p>Entre partes de Estados miembros se aplica directamente; entre otras, por extrapolación o como criterio doctrinal.</p>
<table class="tabla">
  <tr><th>Art. CDIPr</th><th>Regla</th></tr>
  <tr><td>105</td><td>«Los bienes, sea cual fuere su clase, están sometidos a la ley de la situación».</td></tr>
  <tr><td>106</td><td>Muebles corporales y títulos representativos de créditos: lugar de su situación ordinaria o normal.</td></tr>
  <tr><td>107</td><td>Créditos: lugar donde deben hacerse efectivos o, si no está precisado, domicilio del deudor.</td></tr>
  <tr><td>108</td><td>Propiedad industrial, intelectual y derechos análogos: donde se hayan registrado oficialmente.</td></tr>
  <tr><td>110</td><td>Regla supletoria: los muebles de toda clase se entienden situados en el domicilio del propietario o, en su defecto, del tenedor.</td></tr>
</table>
<p class="small">El apunte advierte (nota 51) que es dogmáticamente discutible tratar los créditos como parte del estatuto real: son relaciones obligacionales.</p>`
      },
      {
        id: 'er-excepciones', grupo: 'III. Estatuto real', titulo: 'III.H. Excepción al art. 16 inc. 1° CC (párrs. 167-170)',
        html: `
<p>Se suele decir que hay dos excepciones: el inc. 2° del art. 16 y el art. 955. Para el apunte, <b>solo el art. 955</b> es una verdadera excepción.</p>
<h3 data-sub="er-inc2">Art. 16 inc. 2°: ¿excepción? (párr. 168)</h3>
<div class="grid dos">
  <div class="card"><b>Doctrina antigua: verdadera excepción</b><p>Guzmán y Albónico: las estipulaciones de contratos otorgados válidamente en el extranjero podrían sustraer aspectos de bienes situados en Chile de la ley chilena, con el límite del inc. 3°.</p></div>
  <div class="card"><b>Doctrina moderna: falsa excepción</b><p>Villarroel y Villarroel, Ramírez Necochea: el inc. 1° regula bienes; el inc. 2°, estipulaciones contractuales (estatuto de los actos). El inc. 3° confirma que se trata de efectos de contratos, no de la mutación real.</p></div>
</div>
<p class="small">Complemento (Lukas y Tomás): la relación obligacional puede regirse por una ley extranjera elegida, pero la transferencia del dominio de un inmueble en Chile exige cumplir la lex rei sitae chilena al inscribir.</p>
<h3 data-sub="er-955">Art. 955: la verdadera excepción (párr. 169)</h3>
<p>La sucesión se regla por la ley del domicilio en que se abre. No distingue clases de bienes: si el causante tuvo su último domicilio en el extranjero, puede aplicarse derecho extranjero a bienes en Chile. En sucesiones, el legislador prefiere un factor <b>personal o unitario</b>: el último domicilio.</p>
<h3 data-sub="er-contra">Reglas sucesorias que no restablecen el estatuto real (párr. 170)</h3>
<table class="tabla">
  <tr><th>Norma</th><th>Qué hace</th><th>Qué no hace</th></tr>
  <tr><td>Art. 149 COT y art. 27 Ley 16.271</td><td>Si la sucesión se abre afuera con bienes en Chile, la posesión efectiva se pide en Chile (último domicilio en Chile o domicilio de quien la pide).</td><td>Regula competencia y tramitación; no sustituye la ley sucesoria extranjera.</td></tr>
  <tr><td>Art. 998 CC</td><td>Norma imperativa que protege derechos que la ley chilena da a ciertos herederos o alimentarios.</td><td>No aplica el art. 16: es una norma sucesoria imperativa.</td></tr>
  <tr><td>Art. 15 N°2 CC</td><td>Chileno que muere con último domicilio afuera, con cónyuge o parientes chilenos: ley chilena por estatuto personal.</td><td>No deriva del estatuto real.</td></tr>
</table>`
      },
      {
        id: 'er-sectores', grupo: 'III. Estatuto real', titulo: 'III.I. Estatuto real, competencia judicial y eficacia de sentencias (párrs. 171-180)',
        html: `
<h3 data-sub="er-confusion">El art. 16 usado como norma de competencia (párrs. 171-174)</h3>
<p>El art. 16 inc. 1° es una <b>norma de conflicto</b> (segundo sector). No atribuye competencia judicial internacional ni regula el reconocimiento de sentencias. Aun así, parte de la doctrina y la jurisprudencia lo han usado así:</p>
<div class="flow"><div class="node">Bienes en Chile se rigen por la ley chilena</div><div class="arrow">→</div><div class="node">«Están sujetos a la jurisdicción chilena»</div><div class="arrow">→</div><div class="node r">La resolución extranjera «se opone a la jurisdicción nacional» (art. 245 N°2 CPC): se niega el exequátur</div></div>
<div class="grid dos">
  <div class="card"><b>CS, 17 de noviembre de 1999, «Fiscal con Moreno, Melitón Jaime»</b><p>Rechazó el exequátur de una orden de embargo de un juzgado de Mendoza sobre bienes en Chile: los bienes, por el art. 16, estarían sujetos «a la jurisdicción de los tribunales de este país».</p></div>
  <div class="card"><b>CS, 11 de agosto de 2010 (exequátur de medida cautelar)</b><p>Negó efectos a una resolución extranjera que significaba disponer de acciones de una sociedad situada en Chile, por no cumplirse la circunstancia 2ª del art. 245 CPC.</p></div>
</div>
<h3 data-sub="er-criticas">Críticas (párrs. 175-180)</h3>
<ol>
  <li><b>Confunde sectores:</b> derecho aplicable y competencia son problemas distintos. Un tribunal extranjero puede conocer de una acción ligada a un bien en Chile y aplicar derecho chileno a su estatuto real.</li>
  <li><b>El vacío se puede llenar con el CDIPr</b> (directo o por extrapolación): primero el pacto de sumisión (art. 318); a falta de pacto, acciones reales sobre muebles ante el juez de la situación (o, si se desconoce, del domicilio o residencia del demandado), y sobre inmuebles y acciones mixtas, ante el juez de la situación.</li>
  <li><b>Confunde el estatuto real con el de los actos y obligaciones:</b> un embargo cautelar o una condena en dinero protegen un crédito, no discuten un derecho real. El apunte cita State Street (CS, 2007), considerando 36°.</li>
  <li><b>Afecta el derecho de prenda general</b> de los acreedores.</li>
  <li><b>Facilita el fraude a la jurisdicción extranjera:</b> bastaría trasladar activos a Chile para eludir una condena.</li>
</ol>
<p class="small">Complemento (Lukas y Tomás): agregan que esa lectura crea, sin ley expresa, una competencia exclusiva de los tribunales chilenos, contra el principio de legalidad de la jurisdicción (art. 19 N°3 CPR y art. 5° COT), y aísla a Chile del comercio y el arbitraje internacional.</p>
<div class="callout yellow"><p><b>Diferencia de nombre.</b> El apunte de Lukas y Tomás cita el fallo de 1999 como «Fiscal c. Moreno Litón»; el apunte oficial y el índice de lecturas lo llaman «Fiscal con Moreno, <b>Melitón</b> Jaime». Aquí se usa el nombre del apunte oficial.</p></div>`
      }
    ],

    interactivos: [
      {
        id: 'quebien', titulo: '¿Qué ley rige este bien?', seccion: 'er-bienes',
        descripcion: 'Para cada bien o situación, elige el criterio que propone el apunte.',
        montar: function (el) {
          var casos = [
            ['Un departamento en Viña del Mar cuyo dueño es un francés que vive en París.', 's', 'Art. 16 inc. 1°: bienes en Chile, ley chilena, aunque el dueño sea extranjero y no resida en Chile.'],
            ['Un cargamento de cobre que pasa por Panamá rumbo a Rotterdam.', 'd', 'Mercaderías en tránsito: ley del Estado de destino (párr. 150 a.).'],
            ['Un avión con matrícula chilena estacionado en Miami.', 'r', 'Naves y aeronaves: ley del pabellón o del lugar de registro (párr. 150 c.).'],
            ['Una prenda constituida sobre acciones de una sociedad.', 'e', 'Rige la ley que regula esas acciones: el ordenamiento que regula su existencia (párr. 155).'],
            ['Una marca registrada en Chile.', 'r', 'Propiedad industrial: lugar de registro (párr. 156; art. 108 CDIPr).'],
            ['El computador y la ropa de un viajero domiciliado en Santiago, de paseo por Europa.', 'p', 'Objetos de uso personal: en ciertos sistemas, ley del domicilio del propietario (párr. 150 b.).']
          ];
          var et = { s: 'Ley de la situación', d: 'Ley del destino', r: 'Ley del registro o pabellón', e: 'Ley que regula el derecho gravado', p: 'Ley del domicilio del dueño' };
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
        id: 'automovil', titulo: 'Conflicto móvil: el auto comprado en Alemania', seccion: 'er-bienes',
        descripcion: 'El ejemplo de la nota 50: auto con reserva de dominio comprado en Alemania y traído a Chile antes de pagar. Elige la solución y el momento, y mira qué ley decide.',
        montar: function (el) {
          el.innerHTML = '<div class="fila"><div class="campo"><label>Solución</label><select id="so"><option value="a">Ley del lugar de adquisición (Kegel y Wolff)</option><option value="s">Lex rei sitae actual</option><option value="m">Tesis intermedia de Mayer</option></select></div>' +
            '<div class="campo"><label>Pregunta</label><select id="q"><option value="c">¿Se transfirió el dominio?</option><option value="e">Ya pagado: ¿cómo se ejerce y se opone a terceros en Chile?</option></select></div></div><div id="out"></div>';
          var R = {
            'a-c': ['Ley alemana', 'Se protege el derecho adquirido: si la ley alemana exige el pago total, no hay dominio mientras se deba el precio.'],
            'a-e': ['Ley alemana', 'El bien sigue sometido a la ley de adquisición aunque esté en Chile: riesgo de extraterritorialidad excesiva frente a terceros chilenos.'],
            's-c': ['Ley chilena', 'Se aplica la ley de la situación actual: da seguridad al tráfico local, pero puede desconocer lo adquirido bajo la ley alemana.'],
            's-e': ['Ley chilena', 'Ley de la situación actual.'],
            'm-c': ['Ley alemana', 'La constitución del derecho real se rige por la ley del lugar donde estaba el bien al adquirirse.'],
            'm-e': ['Ley chilena', 'Contenido, ejercicio, efectos, oponibilidad y extinción: ley de la situación actual. Es la solución del ejemplo del apunte.']
          };
          function calc() {
            var r = R[el.querySelector('#so').value + '-' + el.querySelector('#q').value];
            el.querySelector('#out').innerHTML = '<div class="resultado"><b>Decide: ' + r[0] + '.</b> ' + r[1] + '</div>';
          }
          el.querySelectorAll('select').forEach(function (s) { s.onchange = calc; }); calc();
        }
      },
      {
        id: 'excepcion', titulo: '¿Excepción verdadera o falsa al art. 16?', seccion: 'er-excepciones',
        descripcion: 'Clasifica cada norma según el análisis del apunte (párrs. 167-170).',
        montar: function (el) {
          var casos = [
            ['Art. 16 inc. 2° CC: estipulaciones de contratos otorgados válidamente en país extraño.', 'f', 'Doctrina moderna: se refiere al estatuto de los actos, no a los derechos reales.'],
            ['Art. 955 CC: la sucesión se regla por la ley del último domicilio.', 'v', 'Puede aplicar derecho extranjero a bienes situados en Chile.'],
            ['Art. 149 COT y art. 27 Ley 16.271: posesión efectiva en Chile de bienes situados aquí.', 'n', 'Regulan competencia y tramitación; no sustituyen la ley sucesoria ni restablecen el art. 16.'],
            ['Art. 998 CC: protección de ciertos herederos o alimentarios.', 'n', 'Es una norma sucesoria imperativa; no aplica el art. 16.']
          ];
          var et = { v: 'Verdadera excepción', f: 'Falsa excepción', n: 'Regla sucesoria que no restablece el art. 16' };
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
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'er-concepto', sub: 'er-concepto', enunciado: '¿Qué doble función cumple el DIPr respecto del estatuto real, según el apunte?', opciones: ['Asignar con claridad los derechos reales a sus titulares y preservar la función ordenadora de cada ordenamiento sobre sus bienes', 'Fijar impuestos y registrar inmuebles', 'Determinar la nacionalidad del dueño y su capacidad', 'Proteger al comprador y al vendedor'], correcta: 0, explicacion: 'Párr. 138.' },
      { tipo: 'alternativas', seccion: 'er-concepto', sub: 'er-materias', enunciado: '¿Cuál de estas materias NO integra el estatuto real?', opciones: ['La obligación contractual de entregar la cosa vendida', 'Los modos de adquirir el dominio', 'Las obligaciones propter rem', 'La posesión y sus efectos'], correcta: 0, explicacion: 'Párrs. 139 y 141: las obligaciones contractuales son la dimensión ad rem, ajena al estatuto real.' },
      { tipo: 'relacionar', seccion: 'er-concepto', sub: 'er-materias', enunciado: 'Relaciona cada sistema con su forma de transferir la propiedad.', pares: [['Francia', 'Solo consentimiento'], ['Chile', 'Título y modo (tradición)'], ['Alemania', 'Abstraktionsprinzip: negocio obligacional y real separados']], explicacion: 'Nota 48 del apunte.' },
      { tipo: 'vf', seccion: 'er-concepto', sub: 'er-sucesion', enunciado: 'Como la sucesión transmite bienes, queda absorbida por el estatuto real.', respuesta: false, explicacion: 'Párr. 140: la sucesión es un estatuto especial con reglas propias.' },
      { tipo: 'alternativas', seccion: 'er-concepto', sub: 'er-inrem', enunciado: 'En una compraventa internacional de mercaderías, ¿qué rige el estatuto real?', opciones: ['La adquisición del dominio sobre la cosa vendida', 'La obligación del vendedor de entregar', 'El precio y la forma de pago', 'La responsabilidad por incumplimiento'], correcta: 0, explicacion: 'Párr. 141: el contrato puede regirse por otra ley; la mutación real va al estatuto real.' },
      { tipo: 'alternativas', seccion: 'er-lexsitus', sub: 'er-justificacion', enunciado: '¿Cuál de estas NO es una justificación de la lex situs según el apunte?', opciones: ['La nacionalidad del dueño', 'La coincidencia entre foro y derecho aplicable', 'La proximidad', 'La soberanía territorial'], correcta: 0, explicacion: 'Párr. 144: coincidencia foro-derecho, proximidad, organización económica del Estado y soberanía territorial.' },
      { tipo: 'vf', seccion: 'er-lexsitus', sub: 'er-critica', enunciado: 'El apunte usa el art. 955 CC para mostrar que la lex rei sitae no es una regla absoluta.', respuesta: true, explicacion: 'Párr. 145: si se admite la transmisión mortis causa por ley extranjera, no es evidente por qué la inter vivos plantearía objeciones de soberanía.' },
      { tipo: 'alternativas', seccion: 'er-lexsitus', sub: 'er-critica', enunciado: 'Según el apunte, ¿con qué sector del DIPr es poco coherente la lex rei sitae?', opciones: ['Con el derecho contractual, donde se acepta ampliamente la autonomía de la voluntad', 'Con la competencia judicial internacional', 'Con el estatuto personal', 'Con el derecho penal internacional'], correcta: 0, explicacion: 'Párr. 145.' },
      { tipo: 'alternativas', seccion: 'er-bienes', sub: 'er-corporales', enunciado: '¿Qué cambió Savigny respecto de la teoría de los postglosadores?', opciones: ['Sometió todos los bienes, muebles e inmuebles, a la lex rei sitae', 'Sometió todos los bienes a la ley del dueño', 'Creó la regla mobilia sequuntur personam', 'Distinguió por primera vez entre muebles e inmuebles'], correcta: 0, explicacion: 'Párr. 146: superó la distinción tradicional; los postglosadores aplicaban a los muebles la ley del dueño.' },
      { tipo: 'relacionar', seccion: 'er-bienes', sub: 'er-movil', enunciado: 'Relaciona cada solución al conflicto móvil con su idea.', pares: [['Ley del lugar de adquisición', 'Protege los derechos adquiridos (Kegel y Wolff)'], ['Lex rei sitae actual', 'Seguridad del tráfico donde está el bien'], ['Tesis de Mayer', 'Constitución por la ley de adquisición; efectos por la ley actual']], explicacion: 'Párr. 149.' },
      { tipo: 'alternativas', seccion: 'er-bienes', sub: 'er-movil', enunciado: 'Según la tesis de Mayer, ¿qué ley rige la extinción de un derecho real sobre un mueble que fue trasladado?', opciones: ['La ley de la situación actual del bien', 'La ley del lugar de adquisición', 'La ley del domicilio del dueño', 'La ley del lugar de fabricación'], correcta: 0, explicacion: 'Párr. 149 c.: contenido, ejercicio, efectos y extinción se rigen por la ley actual.' },
      { tipo: 'vf', seccion: 'er-bienes', sub: 'er-movil', enunciado: 'Las mercaderías en tránsito suelen someterse a la ley del Estado de destino.', respuesta: true, explicacion: 'Párr. 150 a.: su presencia en Estados intermedios es accidental.' },
      { tipo: 'alternativas', seccion: 'er-bienes', sub: 'er-movil', enunciado: '¿Cómo trata el apunte la electricidad, el calor o las ondas electromagnéticas?', opciones: ['Suelen recibir tratamiento de bien corporal mueble, con reglas funcionales de localización', 'Son bienes incorporales en sentido técnico', 'Quedan fuera del derecho', 'Se rigen siempre por la ley del productor'], correcta: 0, explicacion: 'Párr. 151: no son derechos, sino realidades físicas o energéticas.' },
      { tipo: 'alternativas', seccion: 'er-bienes', sub: 'er-incorporales', enunciado: 'Según la solución comparada más aceptada que expone el apunte, ¿qué ley rige una prenda sobre acciones?', opciones: ['La ley que regula esas acciones', 'La ley del domicilio del acreedor prendario', 'La ley del lugar donde se firmó el contrato de prenda', 'Siempre la ley chilena'], correcta: 0, explicacion: 'Párr. 155: los incorporales se sitúan, por ficción, en el Estado cuya ley regula su existencia.' },
      { tipo: 'vf', seccion: 'er-bienes', sub: 'er-incorporales', enunciado: 'Para el apunte, un crédito puede situarse físicamente y por eso queda sometido a la lex rei sitae.', respuesta: false, explicacion: 'Párr. 154: no ocupa un lugar en el espacio; su régimen va al estatuto de los actos, contratos o responsabilidad.' },
      { tipo: 'alternativas', seccion: 'er-art16', sub: 'er-alcance', enunciado: '¿Por qué se dice que el art. 16 inc. 1° CC es una norma de conflicto unilateral?', opciones: ['Porque solo determina que los bienes en Chile se rigen por la ley chilena, sin regular los bienes en el extranjero', 'Porque solo se aplica a chilenos', 'Porque solo rige inmuebles', 'Porque la dictó una sola cámara'], correcta: 0, explicacion: 'Párr. 158.' },
      { tipo: 'vf', seccion: 'er-art16', sub: 'er-chile', enunciado: 'Un inmueble en Chile de un extranjero que no reside en Chile se rige por la ley chilena.', respuesta: true, explicacion: 'Párr. 161: el art. 16 descarta expresamente la extranjería y la falta de residencia del dueño.' },
      { tipo: 'alternativas', seccion: 'er-art16', sub: 'er-bilateral', enunciado: '¿Qué dificultad tiene la bilateralización del art. 16 inc. 1°?', opciones: ['No todos los bienes se pueden situar físicamente y en otros la situación física es un factor inadecuado', 'Contradice el art. 955', 'Obliga a aplicar siempre la ley chilena', 'Solo sirve para inmuebles en Chile'], correcta: 0, explicacion: 'Párr. 164: créditos, acciones, propiedad intelectual; naves, aeronaves, mercaderías en tránsito.' },
      { tipo: 'relacionar', seccion: 'er-art16', sub: 'er-cdipr', enunciado: 'Relaciona cada artículo del CDIPr con su regla.', pares: [['Art. 105', 'Los bienes se someten a la ley de la situación'], ['Art. 107', 'Créditos: lugar donde deben hacerse efectivos o domicilio del deudor'], ['Art. 108', 'Propiedad industrial e intelectual: lugar de registro'], ['Art. 110', 'Supletoria: muebles en el domicilio del propietario o del tenedor']], explicacion: 'Párr. 166.' },
      { tipo: 'alternativas', seccion: 'er-excepciones', sub: 'er-inc2', enunciado: 'Para la doctrina moderna (Villarroel y Villarroel, Ramírez Necochea), ¿qué es el art. 16 inc. 2° CC?', opciones: ['Una falsa excepción: se refiere al estatuto de los actos y obligaciones, no a los derechos reales', 'Una verdadera excepción al estatuto real', 'Una norma de competencia judicial', 'Una norma sobre sucesiones'], correcta: 0, explicacion: 'Párr. 168 b. Para Guzmán y Albónico era una verdadera excepción.' },
      { tipo: 'alternativas', seccion: 'er-excepciones', sub: 'er-955', enunciado: '¿Cuál es, según el apunte, la verdadera excepción al art. 16 inc. 1° CC?', opciones: ['El art. 955 CC', 'El art. 16 inc. 2° CC', 'El art. 16 inc. 3° CC', 'El art. 149 COT'], correcta: 0, explicacion: 'Párr. 169: puede aplicar derecho sucesorio extranjero a bienes situados en Chile.' },
      { tipo: 'vf', seccion: 'er-excepciones', sub: 'er-contra', enunciado: 'El art. 149 COT y el art. 27 de la Ley 16.271 restablecen la aplicación del art. 16 a los bienes situados en Chile de una sucesión abierta en el extranjero.', respuesta: false, explicacion: 'Párr. 170 a.: regulan competencia y tramitación de la posesión efectiva; no sustituyen la ley sucesoria extranjera.' },
      { tipo: 'alternativas', seccion: 'er-excepciones', sub: 'er-contra', enunciado: '¿Qué naturaleza le atribuye el apunte al art. 998 CC?', opciones: ['Norma imperativa de protección de ciertos derechos sucesorios, que no aplica el art. 16', 'Norma de competencia judicial internacional', 'Falsa excepción al estatuto real', 'Norma sobre forma de los testamentos'], correcta: 0, explicacion: 'Párr. 170 b.' },
      { tipo: 'alternativas', seccion: 'er-sectores', sub: 'er-confusion', enunciado: '¿Qué resolvió la Corte Suprema el 17 de noviembre de 1999 en «Fiscal con Moreno, Melitón Jaime»?', opciones: ['Rechazó el exequátur de una orden de embargo extranjera sobre bienes en Chile, invocando el art. 16 CC', 'Concedió el exequátur de una sentencia de divorcio', 'Aplicó el art. 955 a una sucesión con bienes en Mendoza', 'Declaró inaplicable el art. 245 CPC'], correcta: 0, explicacion: 'Párr. 174 a.: entendió que los bienes en Chile están sujetos a la jurisdicción chilena.' },
      { tipo: 'vf', seccion: 'er-sectores', sub: 'er-confusion', enunciado: 'El art. 16 inc. 1° CC es una norma atributiva de competencia judicial internacional.', respuesta: false, explicacion: 'Párr. 171: es una norma de conflicto (derecho aplicable).' },
      { tipo: 'alternativas', seccion: 'er-sectores', sub: 'er-criticas', enunciado: 'Una sentencia extranjera ordena embargar bienes del deudor situados en Chile para asegurar un crédito. Según el apunte, ¿por qué no se trata de una cuestión de estatuto real?', opciones: ['Porque la medida protege un derecho personal o de crédito, no discute la titularidad de un derecho real', 'Porque los bienes embargados son siempre muebles', 'Porque el art. 16 no rige en materia procesal', 'Porque los embargos nunca requieren exequátur'], correcta: 0, explicacion: 'Párr. 178; el apunte cita State Street (CS, 2007), considerando 36°.' },
      { tipo: 'alternativas', seccion: 'er-sectores', sub: 'er-criticas', enunciado: '¿Cuál de estas NO es una de las críticas del apunte oficial al uso del art. 16 para negar el exequátur?', opciones: ['Que viola la reserva general al CDIPr', 'Que confunde derecho aplicable con competencia', 'Que afecta el derecho de prenda general', 'Que facilita el fraude a la jurisdicción extranjera'], correcta: 0, explicacion: 'Párrs. 176-180. El CDIPr aparece como forma de llenar el vacío de competencia (art. 318 y siguientes).' },

      { tipo: 'oral', seccion: 'er-lexsitus', sub: 'er-justificacion', enunciado: 'Explique el concepto y las materias del estatuto real y la regla de la lex situs, con su justificación y críticas.', puntos: ['Concepto y doble función; materias: derechos reales, modos de adquirir, propter rem, posesión.', 'Sucesión como estatuto especial; dimensión in rem vs. ad rem.', 'Lex situs: cuatro justificaciones.', 'Críticas: soberanismo arcaico, incoherencia con contratos, art. 955.', 'No es regla absoluta: admite excepciones y reglas especializadas.'], norma: 'Art. 16 CC; apunte oficial, párrs. 138-145' },
      { tipo: 'oral', seccion: 'er-bienes', sub: 'er-movil', enunciado: 'Explique el conflicto móvil y las reglas para bienes muebles e incorporales.', puntos: ['Postglosadores y Savigny; inmuebles vs. muebles.', 'Conflicto móvil: tres soluciones (adquisición, situación actual, Mayer) y sus problemas.', 'Ejemplo del auto con reserva de dominio comprado en Alemania.', 'Normas especializadas: tránsito, viajeros, naves y aeronaves, energía.', 'Incorporales: créditos, acciones (ley que regula su existencia), propiedad intelectual.'], norma: 'Apunte oficial, párrs. 146-156' },
      { tipo: 'oral', seccion: 'er-art16', sub: 'er-bilateral', enunciado: 'Analice el art. 16 del CC: su alcance, los bienes situados en el extranjero y sus excepciones.', puntos: ['Inc. 1°: territorialidad; norma unilateral; no distingue clases de bienes.', 'Bienes en el extranjero: bilateralización y sus dificultades; CDIPr arts. 105-108 y 110.', 'Inc. 2°: falsa excepción (doctrina moderna) vs. verdadera (Guzmán, Albónico).', 'Art. 955: verdadera excepción.', 'Art. 149 COT, Ley 16.271, art. 998 y art. 15 N°2: no restablecen el art. 16.'], norma: 'Arts. 16 y 955 CC; apunte oficial, párrs. 157-170' },
      { tipo: 'oral', seccion: 'er-sectores', sub: 'er-criticas', enunciado: '¿Puede el art. 16 del CC fundar el rechazo del exequátur de resoluciones extranjeras sobre bienes en Chile? Comente la jurisprudencia y la crítica.', puntos: ['El art. 16 es norma de conflicto, no de competencia ni de reconocimiento.', 'Art. 245 N°2 CPC y la idea de «oposición a la jurisdicción nacional».', 'Fiscal con Moreno (1999) y exequátur de medida cautelar (2010).', 'Cinco críticas: sectores, CDIPr, confusión real/obligacional (State Street), prenda general, fraude a la jurisdicción.', 'Complemento de Lukas y Tomás: legalidad de la jurisdicción (art. 19 N°3 CPR, art. 5° COT).'], norma: 'Art. 16 CC; art. 245 CPC; apunte oficial, párrs. 171-180' }
    ]
  });
})();
