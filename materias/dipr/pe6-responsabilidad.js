/* Unidad 11 — Responsabilidad civil transfronteriza (Parte Especial).
   Fuente: apunte oficial «Curso de Derecho Internacional Privado. Parte Especial» (2026), Capítulo Tercero,
   VIII (Responsabilidad civil transfronteriza, párrs. 425-469). Los apuntes de Lukas y Tomás no cubren estas
   clases. Orden y numeración: los del apunte oficial. */
(function () {
  Estudio.registrarUnidad({
    id: 'pe6', numero: 11, bloque: 'Parte Especial',
    titulo: 'Responsabilidad civil transfronteriza',
    resumen: 'Obligaciones extracontractuales como categoría residual; caracteres, ejemplos y diversidad de los derechos de daños; ilícitos simples, a distancia y plurilocalizados. Materias de la ley de la responsabilidad y materias excluidas. Modelos: lex loci delicti commissi (lugar de la acción) y lex damni (lugar del daño), con sus fundamentos y críticas, y teorías sobre los ilícitos a distancia. Chile: competencia por domicilio del demandado (art. 323 CDIPr, art. 134 COT) y crítica a Rivas Nielsen, Villanueva y Newcom; ley aplicable: arts. 167 y 168 CDIPr, reserva chilena, art. 14 CC y orden público (daños punitivos).',
    lecturas: 'Apunte oficial del curso, Capítulo Tercero, VIII (Responsabilidad civil transfronteriza), párrs. 425-469. El apunte se apoya en Calvo Caravaca y Carrascosa (2022), Villarroel y Villarroel (2015), Lagos Morales (2024) y Basedow (2017). Fallos: CS, Rivas Nielsen con Med-El (2013, Rol 5.969-2011); CS, Villanueva Pizarro con Transportes Cometa (2013, Rol 2.147-2013); CS, Newcom International Perú con Proveedora de Telecomunicaciones (2021, Rol 22.198-2019); TJCE, Bier con Mines de Potasse d\'Alsace (1976). Los apuntes de Lukas y Tomás no cubren estas clases. El orden y la numeración siguen el apunte oficial.',

    glosario: [
      { termino: 'Obligaciones extracontractuales', definicion: 'En DIPr, categoría residual: las obligaciones que no nacen de un contrato ni de otra institución con regla de conflicto propia (matrimonio, alimentos, filiación, derechos reales). Su núcleo es la responsabilidad por delitos y cuasidelitos.', fuente: 'Apunte oficial, párrs. 425-426', seccion: 'rc-nociones', sub: 'rc-categoria', alias: ['obligaciones no contractuales'] },
      { termino: 'Ilícito a distancia', definicion: 'Ilícito cuyo hecho generador ocurre en un Estado y cuyo daño se produce en otro (contaminación transfronteriza, difamación por internet, productos defectuosos). Si el daño se produce en muchos Estados, es plurilocalizado.', fuente: 'Apunte oficial, párr. 432', seccion: 'rc-nociones', sub: 'rc-ilicitos', alias: ['ilicitos a distancia', 'ilicito plurilocalizado'] },
      { termino: 'Fisura europea', definicion: 'Divergencia de las codificaciones del s. XIX: el Code civil francés adoptó una cláusula general de responsabilidad (art. 1382, hoy 1240); el BGB, un catálogo cerrado de bienes protegidos (§ 823). Chile sigue el modelo francés (art. 2314 CC).', fuente: 'Apunte oficial, párr. 430', seccion: 'rc-nociones', sub: 'rc-diversidad' },
      { termino: 'Lex loci delicti commissi', definicion: 'Ley del lugar de comisión del ilícito, entendido como el lugar de la conducta o hecho generador (lex loci actus). Se funda en los derechos adquiridos, la soberanía territorial y la seguridad jurídica.', fuente: 'Apunte oficial, párrs. 445-446', seccion: 'rc-modelos', sub: 'rc-lexloci', alias: ['lex loci actus', 'lugar del delito', 'forum loci delicti commissi'] },
      { termino: 'Lex damni', definicion: 'Ley del lugar donde se produce el daño directo (se lesiona el bien protegido), no donde la víctima siente las consecuencias. Se funda en la función reparatoria, la previsibilidad, la protección de la víctima y la proximidad.', fuente: 'Apunte oficial, párrs. 450-451', seccion: 'rc-modelos', sub: 'rc-lexdamni', alias: ['ley del lugar del daño', 'forum damni'] },
      { termino: 'Teoría del mosaico', definicion: 'Consecuencia de la lex damni en los ilícitos plurilocalizados: se aplican tantas leyes como Estados donde se produjo daño, lo que fragmenta el régimen indemnizatorio.', fuente: 'Apunte oficial, párr. 452', seccion: 'rc-modelos', sub: 'rc-lexdamni', alias: ['mosaico'] },
      { termino: 'Teoría de la ubicuidad', definicion: 'En los ilícitos a distancia, tanto el lugar del hecho generador como el del daño son relevantes y el demandante elige. Tesis tradicional alemana; en competencia, la sigue el TJUE desde Mines de Potasse d\'Alsace.', fuente: 'Apunte oficial, párr. 453 c. y nota 162', seccion: 'rc-modelos', sub: 'rc-teorias', alias: ['ubicuidad'] },
      { termino: 'Stream of commerce', definicion: 'Propuesta doctrinal para limitar el foro del lugar del daño, en productos defectuosos, a los Estados hacia los cuales el fabricante dirigió una corriente comercial.', fuente: 'Apunte oficial, párr. 452', seccion: 'rc-modelos', sub: 'rc-lexdamni', alias: ['corriente comercial'] },
      { termino: 'Art. 168 CDIPr', definicion: 'Las obligaciones derivadas de actos u omisiones con culpa o negligencia no penadas por la ley se rigen por el derecho del lugar en que se incurrió en la negligencia o culpa. Adopta el modelo de la actividad (lugar de la conducta).', fuente: 'Art. 168 CDIPr; apunte oficial, párr. 465', seccion: 'rc-ley', sub: 'rc-cdipr', alias: ['articulo 168'] },
      { termino: 'Art. 323 CDIPr', definicion: 'En acciones personales, es competente el juez del domicilio del demandado y, subsidiariamente, el de su residencia. El CDIPr no tiene un foro especial para la responsabilidad extracontractual.', fuente: 'Apunte oficial, párr. 456', seccion: 'rc-competencia', sub: 'rc-domicilio', alias: ['articulo 323', 'domicilio del demandado'] },
      { termino: 'Rivas Nielsen con Med-El', definicion: 'CS, 10 de abril de 2013, Rol 5.969-2011. Implantes cocleares fabricados en Austria e implantados en Chile a un niño domiciliado aquí: los tribunales afirmaron competencia invocando el art. 168 CDIPr y la jurisdicción como atributo de la soberanía. El apunte lo critica.', fuente: 'Apunte oficial, párrs. 459-460', seccion: 'rc-competencia', sub: 'rc-jurisprudencia', alias: ['rivas nielsen', 'med-el', 'implantes cocleares'] },
      { termino: 'Daños punitivos', definicion: 'Indemnización con función sancionatoria y preventiva, propia del common law. Como en Chile la indemnización es solo resarcitoria, se ha sostenido que serían contrarios al orden público chileno.', fuente: 'Apunte oficial, párrs. 430 y 469', seccion: 'rc-ley', sub: 'rc-op', alias: ['punitive damages'] }
    ],

    secciones: [
      {
        id: 'rc-nociones', grupo: 'VIII. Responsabilidad civil transfronteriza', titulo: 'VIII.A. Nociones generales (párrs. 425-432)',
        html: `
<h3 data-sub="rc-categoria">Una categoría residual (párrs. 425-427)</h3>
<p>El art. 1437 CC enumera contrato, cuasicontrato, delito, cuasidelito y ley. El DIPr comparado simplifica: <b>obligaciones contractuales</b> y <b>extracontractuales</b>. Estas son residuales: todo lo que no nace de un contrato ni de una institución con regla propia (matrimonio, alimentos, filiación, derechos reales).</p>
<ul>
  <li>Incluye hechos ilícitos, enriquecimiento injusto, gestión de negocios y deberes legales.</li>
  <li>Pero no toda obligación legal: las del usufructuario siguen a la relación preexistente.</li>
  <li>La unidad se centra en la responsabilidad por <b>delitos y cuasidelitos</b> transfronterizos, en sus tres sectores: foro, ley y reconocimiento de la condena.</li>
</ul>
<h3 data-sub="rc-caracteres">Caracteres y ejemplos (párrs. 428-429)</h3>
<div class="grid dos">
  <div class="card"><b>1. Frecuente carácter transfronterizo</b><p>En Chile, casi todo lo que se vende es importado o tiene piezas extranjeras: un daño por un producto importado ya es un caso de DIPr.</p></div>
  <div class="card"><b>2. Complejidad técnica</b><p>Determinar la causa de un accidente aéreo exige prueba dispersa en varios países.</p></div>
  <div class="card"><b>3. Plurilocalización</b><p>Un mismo hecho daña en muchos Estados (Chernóbil, 1986).</p></div>
</div>
<p>Ejemplos: productos defectuosos, accidentes aéreos, marítimos y de tránsito, daño ambiental, ilícitos contra la libre competencia, responsabilidad derivada de delitos, derechos de la personalidad en prensa o internet, accidentes nucleares. Tendencia: <b>reglas especiales</b> por tipo y una <b>regla general supletoria</b> (así Roma II, arts. 4 a 9).</p>
<h3 data-sub="rc-diversidad">Diversidad de los derechos de daños (párrs. 430-431)</h3>
<table class="tabla">
  <tr><th>Modelo</th><th>Regla</th></tr>
  <tr><td>Francia (Chile, art. 2314 CC)</td><td>Cláusula general: todo daño culpable se repara.</td></tr>
  <tr><td>Alemania (§ 823 BGB)</td><td>Catálogo cerrado de bienes protegidos.</td></tr>
  <tr><td>Civil law</td><td>Función reparatoria: el daño es fundamento y límite.</td></tr>
  <tr><td>Common law</td><td>También preventiva y sancionatoria: daños punitivos.</td></tr>
</table>
<p>Por eso la ley aplicable <b>no es neutra</b>: decide si hay responsabilidad, el estándar de diligencia, los daños indemnizables y el monto.</p>
<p>Wächter y Savigny aplicaban la <b>lex fori</b>, por tratar el ilícito civil como anexo del penal. Esa tesis se abandonó (separación civil-penal, responsabilidad por riesgo); la lex fori subsiste solo vía orden público y normas de policía.</p>
<h3 data-sub="rc-ilicitos">Ilícitos simples, a distancia y plurilocalizados (párr. 432)</h3>
<div class="flow"><div class="node">Simple<small>conducta y daño en un Estado</small></div><div class="node y">A distancia<small>conducta en A, daño en B</small></div><div class="node r">Plurilocalizado<small>un hecho, daños en muchos Estados</small></div></div>
<div class="card"><b>Mines de Potasse d'Alsace (TJCE, 1976)</b><p>Una empresa en Francia vertía cada día miles de toneladas de residuos salinos al Rin, que dañaban los cultivos de una empresa hortícola en los Países Bajos. Es el ejemplo típico de ilícito a distancia (nota 141).</p></div>`
      },
      {
        id: 'rc-materias', grupo: 'VIII. Responsabilidad civil transfronteriza', titulo: 'VIII.B. Materias de la ley de la responsabilidad (párrs. 433-441)',
        html: `
<p>Chile no tiene norma que delimite estas materias y el art. 168 CDIPr no precisa su alcance. Es ilustrativo el <b>art. 15 de Roma II</b>. Rige un <b>principio de unidad</b>: existencia, alcance y consecuencias por una misma ley.</p>
<h3 data-sub="rc-incluidas">Qué rige (párrs. 434-439)</h3>
<table class="tabla">
  <tr><th>Materia</th><th>Contenido</th></tr>
  <tr><td>Fundamento y alcance</td><td>Tipo (subjetiva u objetiva), imputación, antijuridicidad, causalidad, responsables. También la <b>capacidad delictual</b> (art. 2319 CC), que no va al estatuto personal.</td></tr>
  <tr><td>Exoneración y limitación</td><td>Caso fortuito, hecho de la víctima, exposición imprudente (art. 2330 CC), límites legales, solidaridad entre coautores (art. 2317 CC).</td></tr>
  <tr><td>Daño e indemnización</td><td>Existencia y evaluación; daño moral y lucro cesante; forma y extensión. Medidas para prevenir o reparar: catálogo por lex fori, condiciones por la ley de la responsabilidad.</td></tr>
  <tr><td>Legitimación y transmisibilidad</td><td>Quiénes reclaman (incluidas víctimas por repercusión) y transmisión del derecho, incluso por muerte.</td></tr>
  <tr><td>Hecho ajeno</td><td>Padres por hijos, empresario por dependientes (arts. 2320-2322 CC). Es cuestión de fondo, no procesal.</td></tr>
  <tr><td>Extinción y prescripción</td><td>Modos de extinción, prescripción y caducidad, con inicio, interrupción y suspensión (art. 2332 CC).</td></tr>
</table>
<h3 data-sub="rc-excluidas">Qué no rige (párrs. 440-441)</h3>
<div class="grid dos">
  <div class="card"><b>Procedimiento y prueba</b><p>Lex fori.</p></div>
  <div class="card"><b>Responsabilidad societaria</b><p>De administradores, socios o accionistas por deberes estatutarios o legales: lex societatis.</p></div>
  <div class="card"><b>Responsabilidad contractual</b><p>Lex contractus.</p></div>
</div>
<p><b>Concurrencia:</b> un mismo hecho puede ser incumplimiento e ilícito (muerte de un pasajero en un contrato de transporte). Califica el juez del foro. Dos salidas: una sola ley, normalmente la lex contractus por <b>conexión accesoria</b>, o aceptar el <i>dépeçage</i>.</p>`
      },
      {
        id: 'rc-modelos', grupo: 'VIII. Responsabilidad civil transfronteriza', titulo: 'VIII.C. Modelos para determinar la ley aplicable (párrs. 442-453)',
        html: `
<p>Tradicionalmente: lex fori o <i>lex loci delicti commissi</i>. Abandonada la primera, el debate es qué es el «lugar del delito» en los ilícitos a distancia: ¿el de la <b>conducta</b> o el del <b>daño</b>? La elección no es solo técnica: decide si el centro está en el autor o en la víctima, quién corre el riesgo de una ley imprevisible y qué Estado regula.</p>
<p class="small">Una doctrina minoritaria y extinguida proponía la ley personal del autor (Rolin, Fiore, Zitelmann) (nota 147).</p>
<h3 data-sub="rc-lexloci">C.1. Lex loci delicti commissi: lugar de la acción (párrs. 445-449)</h3>
<div class="grid dos">
  <div class="card"><b>Fundamentos</b><p>(a) Derechos adquiridos: el crédito nace donde ocurre el hecho. (b) Soberanía sobre los hechos del territorio (art. 14 CC). (c) Seguridad jurídica: quien actúa en un territorio prevé su derecho. <b>Funcional:</b> la conducta justifica trasladar el daño desde la víctima (<i>casum sentit dominus</i>) y las normas de conducta rigen donde se actúa. <b>Procesal:</b> proximidad a la prueba.</p></div>
  <div class="card"><b>Críticas</b><p>(a) Rigidez frente a nuevos riesgos. (b) El lugar puede ser casual (personas de paso). (c) Insuficiente en ilícitos a distancia: ampararía conductas lícitas donde se actúa pero dañinas donde se sufren (Mines de Potasse, vertidos permitidos por la ley francesa). (d) Imprevisible para la víctima de un producto cuyo lugar de fabricación desconoce.</p></div>
</div>
<h3 data-sub="rc-lexdamni">C.2. Lex damni: lugar del daño (párrs. 450-452)</h3>
<p>Se entiende como el lugar del <b>daño directo</b>, no donde la víctima siente las consecuencias (eso llevaría siempre a su domicilio; TJCE, Marinari con Lloyds Bank, 1995).</p>
<div class="grid dos">
  <div class="card"><b>Fundamentos</b><p>(a) Función reparatoria: sin daño no hay indemnización; el acto causal confundiría ilícito civil y penal. (b) Previsibilidad: quien dirige su actividad a otro Estado prevé su derecho. (c) Protección de la víctima: demanda cerca. (d) Proximidad de la prueba del daño.</p></div>
  <div class="card"><b>Críticas</b><p>(1) Lugar fortuito: por eso Roma II lo relega a conexión subsidiaria. (2) El fabricante no prevé un mercado al que nunca envió el producto (de ahí el <i>stream of commerce</i>). (3) Ilícitos plurilocalizados: <b>teoría del mosaico</b>. (4) Potencia el <i>forum actoris</i>.</p></div>
</div>
<p class="small">Roma II funciona en cascada: ley elegida (art. 14); residencia habitual común (art. 4.2); lugar del daño directo (art. 4.1); cláusula de escape por vínculos manifiestamente más estrechos (art. 4.3). La elección exige acuerdo posterior al hecho (o anterior, libremente negociado, entre comerciantes), expresa o inequívoca y sin perjudicar a terceros (notas 149-150).</p>
<h3 data-sub="rc-teorias">Teorías sobre los ilícitos a distancia (párr. 453)</h3>
<table class="tabla">
  <tr><th>Teoría</th><th>Lugar relevante</th><th>Dónde se sigue</th></tr>
  <tr><td>a. Actividad</td><td>Hecho generador (<i>Handlungsort</i>)</td><td>Art. 168 CDIPr</td></tr>
  <tr><td>b. Resultado</td><td>Daño (<i>Erfolgsort</i>)</td><td>Jurisprudencia francesa; Roma II</td></tr>
  <tr><td>c. Ubicuidad</td><td>Ambos; elige el demandante</td><td>Alemania; en competencia, TJUE desde Mines de Potasse</td></tr>
  <tr><td>d. Oscilantes</td><td>Culpa: hecho causal. Objetiva: daño</td><td>—</td></tr>
  <tr><td>e. Acumulativa</td><td>Ambas leyes a la vez</td><td>Aumenta los requisitos de la responsabilidad</td></tr>
  <tr><td>f. Alternativa <i>favor laesi</i></td><td>Elige la víctima</td><td>Propia de partes débiles (consumo); problemática como regla general</td></tr>
</table>`
      },
      {
        id: 'rc-competencia', grupo: 'VIII. Responsabilidad civil transfronteriza', titulo: 'VIII.D.1. Competencia judicial internacional en Chile (párrs. 454-464)',
        html: `
<p>Chile no tiene regulación sistemática: ni ley aplicable ni foro para la responsabilidad extracontractual (CC preindustrial, COT y CPC antiguos). Se reconstruye con el CDIPr, el art. 14 CC y la jurisprudencia.</p>
<h3 data-sub="rc-domicilio">a) El domicilio del demandado (párrs. 455-457)</h3>
<div class="flow"><div class="node">1. ¿Inmunidad de jurisdicción?</div><div class="arrow">→</div><div class="node">2. ¿Pacto de sumisión o arbitraje?</div><div class="arrow">→</div><div class="node">3. Procedimiento de Holzmann con Gainsborg</div></div>
<ul>
  <li>Entre partes de Estados del CDIPr: <b>art. 323</b>, juez del domicilio del demandado (subsidiariamente, residencia). No hay foro especial para la responsabilidad.</li>
  <li>Fuera del CDIPr: se extrapola el <b>art. 134 COT</b>. Para personas jurídicas, el domicilio es el lugar de constitución.</li>
</ul>
<div class="callout green"><p><b>Resultado:</b> los tribunales chilenos son competentes si el demandado está domiciliado en Chile, donde sea que ocurrió el ilícito o el daño; y no lo son si no lo está, <b>aunque el daño se produjera en Chile</b>.</p></div>
<h3 data-sub="rc-jurisprudencia">b) El forum loci delicti en la Corte Suprema (párrs. 458-462)</h3>
<p>Algunos fallos sugieren que otros factores bastan aunque el demandado no tenga domicilio en Chile. Para el apunte, es jurisprudencia <b>escasa, equívoca y deficiente</b>, no una línea.</p>
<table class="tabla">
  <tr><th>Caso</th><th>Qué se dijo</th><th>Crítica</th></tr>
  <tr><td>Rivas Nielsen (CS, 2013, Rol 5.969-2011)</td><td>Implantes cocleares de Austria implantados en Chile a un niño domiciliado aquí. Competencia por el art. 168 CDIPr («regla de la territorialidad») y la jurisdicción como atributo de la soberanía.</td><td>(1) El art. 168 es de ley aplicable, no de competencia. (2) Austria y Argentina no son parte del CDIPr. (3) Por analogía, correspondía el art. 323. (4) Reproduce el art. 5 COT, descartado desde Holzmann con Gainsborg.</td></tr>
  <tr><td>Villanueva con Transportes Cometa (CS, 2013, Rol 2.147-2013)</td><td>Accidente en Bolivia; competencia por contratos de transporte celebrados en Chile.</td><td>No cita norma. La base real era el domicilio en Chile de la demandada (art. 323 CDIPr o art. 134 COT).</td></tr>
  <tr><td>Newcom (CS, 2021, Rol 22.198-2019)</td><td>Cita doctrina: el lugar del ilícito como factor de internacionalidad, con remisión al art. 168.</td><td>El demandado estaba domiciliado en Chile; es un pasaje doctrinal sin fuerza de precedente.</td></tr>
</table>
<h3 data-sub="rc-accion">c) Si se admitiera, sería el lugar de la acción (párrs. 463-464)</h3>
<ol>
  <li>Los fallos aluden al art. 168 CDIPr: lugar de la culpa, no del daño.</li>
  <li>Da más previsibilidad (el fabricante que nunca vendió en un mercado).</li>
  <li>Varios foros aumentan procesos paralelos, fallos contradictorios y <i>forum shopping</i>.</li>
</ol>
<p class="small">Parte de la doctrina leyó Rivas Nielsen como foro del lugar del daño y propone admitir ambos lugares, como el TJUE. Son propuestas <i>de lege ferenda</i>: hoy rige el domicilio del demandado.</p>`
      },
      {
        id: 'rc-ley', grupo: 'VIII. Responsabilidad civil transfronteriza', titulo: 'VIII.D.2. Derecho aplicable en Chile (párrs. 465-469)',
        html: `
<div class="cita">«Las originadas por delitos o faltas estarán sujetas al mismo derecho que el delito o falta de que procedan».<span class="fuente">Art. 167 CDIPr</span></div>
<div class="cita">«Las que se deriven de actos u omisiones en que intervenga culpa o negligencia no penadas por la ley, se regirán por el derecho del lugar en que se hubiere incurrido en la negligencia o la culpa que las origine».<span class="fuente">Art. 168 CDIPr</span></div>
<h3 data-sub="rc-cdipr">Normas convencionales (párrs. 465-466)</h3>
<ul>
  <li>El CDIPr es el <b>único instrumento vigente</b> para Chile con una norma general sobre ley aplicable a la responsabilidad extracontractual. No es exacto decir que no se refiere a la materia (como afirman Villarroel y Villarroel).</li>
  <li>Art. 168: factor inequívoco, el <b>lugar de la conducta</b>; modelo de la actividad. Se ha sostenido que también cubre los hechos dolosos no constitutivos de delito.</li>
  <li>Entre Estados miembros se aplica directamente; fuera, como criterio doctrinal.</li>
</ul>
<div class="card"><b>La reserva chilena</b><p>Se ha dicho que, por la reserva, el juez chileno no podría aplicar derecho extranjero a un ilícito ocurrido afuera (Romero Seguel). El apunte no lo comparte: la reserva opera solo si hay desacuerdo con una norma chilena, y no hay norma chilena que se oponga al art. 168 para ilícitos cometidos afuera. Lo contrario convertiría la reserva en una exclusión general del derecho extranjero.</p></div>
<h3 data-sub="rc-art14">Normas internas: el art. 14 CC (párrs. 467-468)</h3>
<p>Fuera del CDIPr, la doctrina usa la territorialidad: ley chilena si el hecho generador <b>o</b> el daño ocurrió en Chile; y, bilateralizando, ley extranjera si ocurrieron afuera.</p>
<div class="callout"><p><b>Dificultad:</b> así se obtiene una norma con dos factores concurrentes y sin criterio para elegir, lo que lleva en los ilícitos a distancia a una aplicación acumulativa o alternativa que el legislador nunca estableció. Y, junto con la reserva, el art. 14 desplazaría al art. 168 justo en los ilícitos a distancia.</p></div>
<h3 data-sub="rc-op">Orden público (párr. 469)</h3>
<p>Excepción restrictiva. Casos típicos:</p>
<ul>
  <li><b>Daños punitivos:</b> como en Chile la indemnización es solo resarcitoria, se ha sostenido que son contrarios al orden público.</li>
  <li>Una ley que excluya del todo el daño moral o fije indemnizaciones irrisorias o desproporcionadas.</li>
</ul>
<p>Lo mismo vale al revisar el exequátur de sentencias extranjeras que condenan a indemnizar.</p>`
      }
    ],

    interactivos: [
      {
        id: 'distancia', titulo: 'Ilícito a distancia: ¿qué ley según cada teoría?', seccion: 'rc-modelos',
        descripcion: 'Caso inspirado en Mines de Potasse d\'Alsace: una empresa vierte residuos al Rin en Francia (lícito allí) y daña cultivos en los Países Bajos. Elige una teoría.',
        montar: function (el) {
          var T = {
            a: ['Actividad (art. 168 CDIPr)', 'Ley francesa, lugar del vertido. Crítica: ampara una conducta lícita en Francia pero dañina en los Países Bajos.'],
            b: ['Resultado (Roma II)', 'Ley neerlandesa, lugar del daño directo a los cultivos.'],
            c: ['Ubicuidad', 'El demandante elige entre la ley francesa y la neerlandesa. En competencia, el TJUE admitió demandar en cualquiera de los dos lugares desde este caso.'],
            d: ['Oscilante', 'Depende del tipo de responsabilidad: si es por culpa, ley francesa (hecho causal); si es objetiva, ley neerlandesa (daño).'],
            e: ['Acumulativa', 'Hay que cumplir ambas leyes: si el vertido era lícito en Francia, puede no nacer responsabilidad. Aumenta los requisitos.'],
            f: ['Alternativa favor laesi', 'La víctima elige la ley que más le convenga. Propia de regímenes de partes débiles; problemática como regla general.']
          };
          el.innerHTML = '<div class="opciones-chip">' + Object.keys(T).map(function (k) { return '<button data-t="' + k + '">' + T[k][0] + '</button>'; }).join('') + '</div><div id="out"></div>';
          el.querySelectorAll('[data-t]').forEach(function (b) {
            b.onclick = function () {
              el.querySelectorAll('[data-t]').forEach(function (x) { x.classList.remove('activo'); });
              b.classList.add('activo');
              var t = T[b.dataset.t];
              el.querySelector('#out').innerHTML = '<div class="resultado"><b>' + t[0] + ':</b> ' + t[1] + '</div>';
            };
          });
        }
      },
      {
        id: 'alcance', titulo: '¿Lo rige la ley de la responsabilidad?', seccion: 'rc-materias',
        descripcion: 'Clasifica cada cuestión según el apunte (párrs. 434-441).',
        montar: function (el) {
          var casos = [
            ['Si un menor de 15 años es capaz de cometer un delito civil.', 'r', 'La capacidad delictual va a la ley de la responsabilidad, no al estatuto personal (párr. 434).'],
            ['Si procede indemnizar el daño moral.', 'r', 'Daño e indemnización (párr. 436).'],
            ['Qué medios de prueba son admisibles en el juicio.', 'f', 'Cuestión procesal: lex fori (párr. 440 a.).'],
            ['La responsabilidad de un director por infringir los estatutos de la sociedad.', 's', 'Responsabilidad societaria: lex societatis (párr. 440 b.).'],
            ['Si el empleador responde por el accidente causado por su chofer.', 'r', 'Responsabilidad por el hecho ajeno: cuestión de fondo (párr. 438).'],
            ['El plazo de prescripción de la acción indemnizatoria.', 'r', 'Extinción y prescripción (párr. 439).'],
            ['El daño por no entregar las mercaderías compradas.', 'c', 'Responsabilidad contractual: lex contractus (párr. 440 c.).']
          ];
          var et = { r: 'Ley de la responsabilidad', f: 'Lex fori', s: 'Lex societatis', c: 'Lex contractus' };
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
        id: 'foro', titulo: '¿Es competente el juez chileno?', seccion: 'rc-competencia',
        descripcion: 'Elige dónde está domiciliado el demandado y dónde ocurrieron el hecho y el daño. Muestra la solución del derecho vigente según el apunte (párrs. 455-464).',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Demandado domiciliado en</label><select id="d"><option value="c">Chile</option><option value="x">El extranjero</option></select></div>' +
            '<div class="campo"><label>Hecho generador en</label><select id="h"><option value="c">Chile</option><option value="x">El extranjero</option></select></div>' +
            '<div class="campo"><label>Daño en</label><select id="m"><option value="c">Chile</option><option value="x">El extranjero</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var d = el.querySelector('#d').value, h = el.querySelector('#h').value, m = el.querySelector('#m').value, r;
            if (d === 'c') r = ['ok', 'Sí es competente.', 'Domicilio del demandado en Chile: art. 323 CDIPr o art. 134 COT extrapolado, donde sea que ocurrieron el hecho o el daño (párr. 457).'];
            else {
              r = ['mal', 'No es competente (derecho vigente).', 'Sin domicilio del demandado en Chile no hay competencia, aunque el daño se haya producido aquí (párr. 457).'];
              if (h === 'c' || m === 'c') r[2] += ' Fallos como Rivas Nielsen sugirieron lo contrario, pero el apunte los considera equívocos; y si se admitiera el forum loci delicti, sería el lugar de la acción' + (h === 'c' ? ' (aquí, Chile).' : ', no el del daño.');
            }
            el.querySelector('#out').innerHTML = '<div class="resultado ' + r[0] + '"><b>' + r[1] + '</b> ' + r[2] + '</div>';
          }
          el.querySelectorAll('select').forEach(function (s) { s.onchange = calc; }); calc();
        }
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'rc-nociones', sub: 'rc-categoria', enunciado: '¿Cómo clasifica el DIPr comparado las fuentes de las obligaciones, según el apunte?', opciones: ['En contractuales y extracontractuales (estas, residuales)', 'En contrato, cuasicontrato, delito, cuasidelito y ley', 'En civiles y comerciales', 'En nacionales e internacionales'], correcta: 0, explicacion: 'Párr. 425.' },
      { tipo: 'vf', seccion: 'rc-nociones', sub: 'rc-categoria', enunciado: 'Para el DIPr, toda obligación legal es extracontractual.', respuesta: false, explicacion: 'Párr. 426: las que derivan de una relación preexistente (p. ej., del usufructuario) siguen a esa relación.' },
      { tipo: 'alternativas', seccion: 'rc-nociones', sub: 'rc-caracteres', enunciado: '¿Cuál NO es uno de los rasgos actuales de las obligaciones extracontractuales que señala el apunte?', opciones: ['Su escasa relevancia práctica', 'Su frecuente carácter transfronterizo', 'Su complejidad técnica', 'Su carácter plurilocalizado'], correcta: 0, explicacion: 'Párr. 428.' },
      { tipo: 'relacionar', seccion: 'rc-nociones', sub: 'rc-diversidad', enunciado: 'Relaciona cada modelo con su regla de responsabilidad.', pares: [['Code civil francés', 'Cláusula general'], ['BGB alemán (§ 823)', 'Catálogo cerrado de bienes protegidos'], ['Common law', 'Funciones preventiva y sancionatoria (daños punitivos)']], explicacion: 'Párr. 430. Chile sigue el modelo francés (art. 2314 CC).' },
      { tipo: 'alternativas', seccion: 'rc-nociones', sub: 'rc-diversidad', enunciado: '¿Por qué Wächter y Savigny sometían la responsabilidad extracontractual a la lex fori?', opciones: ['Porque la trataban como anexo de la penal, cuyas leyes son imperativas', 'Porque favorecía a la víctima', 'Porque lo exigía el CDIPr', 'Porque era la ley del lugar del daño'], correcta: 0, explicacion: 'Párr. 431: tesis hoy abandonada.' },
      { tipo: 'alternativas', seccion: 'rc-nociones', sub: 'rc-ilicitos', enunciado: '¿Qué es un ilícito a distancia?', opciones: ['Aquel cuyo hecho generador ocurre en un Estado y el daño en otro', 'Aquel cometido por internet solamente', 'Aquel en que autor y víctima están en el mismo Estado', 'Aquel sin daño'], correcta: 0, explicacion: 'Párr. 432.' },
      { tipo: 'vf', seccion: 'rc-materias', sub: 'rc-incluidas', enunciado: 'Según el apunte, la capacidad para incurrir en responsabilidad extracontractual se rige por el estatuto personal.', respuesta: false, explicacion: 'Párr. 434: siguiendo Roma II, por la ley del ilícito.' },
      { tipo: 'alternativas', seccion: 'rc-materias', sub: 'rc-incluidas', enunciado: '¿Qué ley rige la responsabilidad del empresario por los hechos de sus dependientes?', opciones: ['La ley aplicable a la responsabilidad, porque es una cuestión de fondo', 'La lex fori, porque es procesal', 'La ley del domicilio del empresario', 'La lex contractus del contrato de trabajo'], correcta: 0, explicacion: 'Párr. 438.' },
      { tipo: 'alternativas', seccion: 'rc-materias', sub: 'rc-excluidas', enunciado: '¿Qué ley rige la admisibilidad de los medios de prueba en un juicio por responsabilidad transfronteriza?', opciones: ['La lex fori', 'La ley de la responsabilidad', 'La ley del lugar del daño', 'La ley del domicilio de la víctima'], correcta: 0, explicacion: 'Párr. 440 a.' },
      { tipo: 'alternativas', seccion: 'rc-materias', sub: 'rc-excluidas', enunciado: 'Un pasajero muere en un accidente durante un contrato de transporte. Si se quiere una sola ley para la acción contractual y la extracontractual, ¿cuál suele ser?', opciones: ['La lex contractus, por conexión accesoria', 'La lex fori', 'La ley del domicilio de la víctima', 'La ley más favorable a la víctima'], correcta: 0, explicacion: 'Párr. 441; la otra salida es el dépeçage.' },
      { tipo: 'relacionar', seccion: 'rc-modelos', sub: 'rc-lexloci', enunciado: 'Relaciona cada modelo con lo que privilegia.', pares: [['Lex loci delicti commissi (lugar de la acción)', 'Previsibilidad para el autor y deberes de conducta del lugar'], ['Lex damni (lugar del daño)', 'Previsibilidad para la víctima y función reparatoria']], explicacion: 'Párr. 444.' },
      { tipo: 'alternativas', seccion: 'rc-modelos', sub: 'rc-lexloci', enunciado: '¿Cuál de estos NO es un fundamento clásico de la lex loci delicti commissi?', opciones: ['La protección del domicilio de la víctima', 'El respeto a los derechos adquiridos', 'La soberanía del Estado sobre los actos en su territorio', 'La seguridad jurídica'], correcta: 0, explicacion: 'Párr. 446.' },
      { tipo: 'vf', seccion: 'rc-modelos', sub: 'rc-lexloci', enunciado: 'El caso Mines de Potasse d\'Alsace ilustra la crítica de que la ley del lugar de la acción puede amparar conductas lícitas donde se actúa pero dañinas donde se sufren.', respuesta: true, explicacion: 'Párr. 449 c.: los vertidos se hacían al amparo de la ley francesa.' },
      { tipo: 'alternativas', seccion: 'rc-modelos', sub: 'rc-lexdamni', enunciado: 'En la lex damni, ¿qué lugar se toma en cuenta?', opciones: ['El del daño directo, donde se lesiona el bien protegido', 'El domicilio de la víctima', 'Donde la víctima siente las consecuencias patrimoniales', 'El lugar de fabricación'], correcta: 0, explicacion: 'Párr. 450; TJCE, Marinari con Lloyds Bank (1995).' },
      { tipo: 'alternativas', seccion: 'rc-modelos', sub: 'rc-lexdamni', enunciado: '¿Qué es la teoría del mosaico?', opciones: ['La aplicación distributiva de tantas leyes como Estados con daño, en ilícitos plurilocalizados', 'La elección de ley por la víctima', 'La aplicación acumulativa de dos leyes', 'Un criterio para elegir el foro'], correcta: 0, explicacion: 'Párr. 452.' },
      { tipo: 'vf', seccion: 'rc-modelos', sub: 'rc-lexdamni', enunciado: 'El reglamento europeo Roma II relegó la lex damni a una conexión subsidiaria.', respuesta: true, explicacion: 'Párr. 452; nota 149: antes van la ley elegida y la residencia habitual común.' },
      { tipo: 'relacionar', seccion: 'rc-modelos', sub: 'rc-teorias', enunciado: 'Relaciona cada teoría sobre ilícitos a distancia con su regla.', pares: [['Actividad', 'Lugar del hecho generador (art. 168 CDIPr)'], ['Resultado', 'Lugar del daño (Roma II)'], ['Ubicuidad', 'Ambos; elige el demandante'], ['Acumulativa', 'Ambas leyes a la vez']], explicacion: 'Párr. 453.' },
      { tipo: 'alternativas', seccion: 'rc-modelos', sub: 'rc-teorias', enunciado: '¿Por qué el apunte considera problemática la conexión alternativa favor laesi como regla general?', opciones: ['Porque es propia de regímenes de protección de partes débiles, como el consumo', 'Porque aumenta los requisitos de la responsabilidad', 'Porque la prohíbe el CDIPr', 'Porque favorece al autor'], correcta: 0, explicacion: 'Párr. 453 f.' },
      { tipo: 'alternativas', seccion: 'rc-competencia', sub: 'rc-domicilio', enunciado: 'Entre partes de Estados del CDIPr, ¿qué juez conoce de una acción de responsabilidad extracontractual?', opciones: ['El del domicilio del demandado (art. 323 CDIPr)', 'El del lugar del daño', 'El del domicilio de la víctima', 'El del lugar del hecho (art. 168)'], correcta: 0, explicacion: 'Párr. 456: no hay foro especial; rige el general.' },
      { tipo: 'vf', seccion: 'rc-competencia', sub: 'rc-domicilio', enunciado: 'En el derecho vigente, si el daño se produjo en Chile, los tribunales chilenos son competentes aunque el demandado no tenga domicilio en Chile.', respuesta: false, explicacion: 'Párr. 457: el criterio rector es el domicilio del demandado.' },
      { tipo: 'alternativas', seccion: 'rc-competencia', sub: 'rc-jurisprudencia', enunciado: '¿Cuál de estas NO es una crítica del apunte al fallo Rivas Nielsen?', opciones: ['Que debió aplicar la ley austríaca', 'Que el art. 168 CDIPr es de ley aplicable, no de competencia', 'Que Austria y Argentina no son parte del CDIPr', 'Que se apoyó en una fórmula del art. 5 COT descartada desde Holzmann con Gainsborg'], correcta: 0, explicacion: 'Párr. 460.' },
      { tipo: 'alternativas', seccion: 'rc-competencia', sub: 'rc-jurisprudencia', enunciado: 'En Villanueva con Transportes Cometa (accidente en Bolivia), ¿cuál era para el apunte la única base sólida de la competencia chilena?', opciones: ['El domicilio en Chile de la empresa demandada', 'Que los contratos se celebraron en Chile', 'Que los demandantes eran chilenos', 'El art. 168 CDIPr'], correcta: 0, explicacion: 'Párr. 461: art. 323 CDIPr (Chile y Bolivia son parte) o art. 134 COT.' },
      { tipo: 'alternativas', seccion: 'rc-competencia', sub: 'rc-accion', enunciado: 'Si se admitiera el forum loci delicti commissi en Chile, ¿cómo debería entenderse según el apunte?', opciones: ['Como el lugar de la acción causal', 'Como el lugar del daño', 'Como ambos, a elección del demandante', 'Como el domicilio de la víctima'], correcta: 0, explicacion: 'Párr. 463.' },
      { tipo: 'alternativas', seccion: 'rc-ley', sub: 'rc-cdipr', enunciado: '¿Qué factor de conexión usa el art. 168 CDIPr?', opciones: ['El lugar donde se incurrió en la negligencia o culpa', 'El lugar del daño', 'El domicilio de la víctima', 'El lugar del accidente como tal'], correcta: 0, explicacion: 'Párr. 465: modelo de la actividad.' },
      { tipo: 'vf', seccion: 'rc-ley', sub: 'rc-cdipr', enunciado: 'Para el apunte, la reserva chilena al CDIPr impide aplicar derecho extranjero a un ilícito cometido en el extranjero.', respuesta: false, explicacion: 'Párr. 466: la reserva solo opera ante desacuerdo con una norma chilena, y no la hay.' },
      { tipo: 'alternativas', seccion: 'rc-ley', sub: 'rc-art14', enunciado: '¿Qué problema ve el apunte en extender el art. 14 CC al lugar del hecho y al lugar del daño?', opciones: ['Crea una norma con dos factores concurrentes sin criterio para elegir, y desplaza al art. 168 en los ilícitos a distancia', 'Obliga a aplicar siempre la ley extranjera', 'Contradice la CISG', 'Impide demandar en Chile'], correcta: 0, explicacion: 'Párr. 468.' },
      { tipo: 'alternativas', seccion: 'rc-ley', sub: 'rc-op', enunciado: '¿Por qué se ha sostenido que los daños punitivos son contrarios al orden público chileno?', opciones: ['Porque en Chile la indemnización es solo resarcitoria', 'Porque son demasiado bajos', 'Porque los prohíbe el CDIPr', 'Porque solo los dictan jueces penales'], correcta: 0, explicacion: 'Párr. 469.' },

      { tipo: 'oral', seccion: 'rc-nociones', sub: 'rc-ilicitos', enunciado: 'Explique la categoría de las obligaciones extracontractuales en DIPr y por qué la ley aplicable a la responsabilidad no es neutra.', puntos: ['Categoría residual; núcleo: delitos y cuasidelitos.', 'Caracteres: transfronterizo, técnico, plurilocalizado; ejemplos.', 'Fisura europea; civil law vs. common law (daños punitivos).', 'Abandono de la lex fori (Wächter, Savigny).', 'Ilícitos simples, a distancia y plurilocalizados (Mines de Potasse).'], norma: 'Art. 1437 CC; apunte oficial, párrs. 425-432' },
      { tipo: 'oral', seccion: 'rc-materias', sub: 'rc-incluidas', enunciado: '¿Qué materias rige la ley aplicable a la responsabilidad extracontractual y cuáles quedan fuera?', puntos: ['Principio de unidad; art. 15 Roma II como guía.', 'Fundamento, capacidad delictual, exoneración, daño, legitimación, hecho ajeno, prescripción.', 'Excluidas: proceso, responsabilidad societaria, contractual.', 'Concurrencia contractual-extracontractual: conexión accesoria o dépeçage.'], norma: 'Apunte oficial, párrs. 433-441' },
      { tipo: 'oral', seccion: 'rc-modelos', sub: 'rc-teorias', enunciado: 'Compare la lex loci delicti commissi y la lex damni y explique las teorías sobre los ilícitos a distancia.', puntos: ['Lugar de la acción: fundamentos clásicos, funcional y procesal; críticas.', 'Lugar del daño directo: fundamentos; críticas (fortuito, stream of commerce, mosaico, forum actoris).', 'Qué decide la elección: autor vs. víctima.', 'Seis teorías: actividad, resultado, ubicuidad, oscilantes, acumulativa, favor laesi.', 'Roma II en cascada.'], norma: 'Apunte oficial, párrs. 442-453' },
      { tipo: 'oral', seccion: 'rc-competencia', sub: 'rc-jurisprudencia', enunciado: '¿Cuándo son competentes los tribunales chilenos para una acción de responsabilidad civil transfronteriza? Comente la jurisprudencia de la Corte Suprema.', puntos: ['Vacío legal; orden: inmunidad, sumisión, Holzmann con Gainsborg.', 'Domicilio del demandado: art. 323 CDIPr o art. 134 COT.', 'Rivas Nielsen, Villanueva y Newcom, y sus críticas.', 'Si se admitiera el forum loci delicti: lugar de la acción.', 'Propuestas de lege ferenda.'], norma: 'Art. 323 CDIPr; art. 134 COT' },
      { tipo: 'oral', seccion: 'rc-ley', sub: 'rc-cdipr', enunciado: '¿Qué ley rige la responsabilidad civil transfronteriza ante un juez chileno?', puntos: ['Arts. 167 y 168 CDIPr: modelo de la actividad.', 'Aplicación directa o como criterio doctrinal.', 'Reserva chilena: por qué no excluye el derecho extranjero.', 'Art. 14 CC y su dificultad.', 'Orden público: daños punitivos, daño moral.'], norma: 'Arts. 167-168 CDIPr; art. 14 CC' }
    ]
  });
})();
