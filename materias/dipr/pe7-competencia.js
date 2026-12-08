/* Unidad 12 — Competencia judicial internacional (Parte Especial).
   Fuente: apunte oficial «Curso de Derecho Internacional Privado. Parte Especial» (2026), Capítulo Cuarto
   (Competencia judicial internacional, párrs. 473-633). Los apuntes de Lukas y Tomás no cubren estas clases.
   Orden y numeración: los del apunte oficial. */
(function () {
  Estudio.registrarUnidad({
    id: 'pe7', numero: 12, bloque: 'Parte Especial',
    titulo: 'Competencia judicial internacional',
    resumen: 'Jurisdicción, competencia y competencia judicial internacional; sus siete características. Límites: inmunidad de jurisdicción (jure imperii y jure gestionis; Alemania c. Italia) y pactos de sumisión. Forum shopping, procedimientos paralelos y sus mecanismos (forum non conveniens, anti-suit injunctions, litispendencia). Estructura de la norma y foros. Sistema chileno: Holzmann con Gainsborg y el orden de análisis; validez y requisitos de la sumisión (arts. 318-319 CDIPr); inmunidad (D.L. 2.349); arts. 323-326 CDIPr; extrapolación de la regla del domicilio (Bangert con Grob, Marlex); test del domicilio; litispendencia internacional (art. 394 CDIPr, Tompkins).',
    lecturas: 'Apunte oficial del curso, Capítulo Cuarto (Competencia judicial internacional), párrs. 473-633. El apunte se apoya, entre otros, en Calvo Caravaca y Carrascosa (2017), Maturana, Colombo, Villarroel y Villarroel (2015), Ramírez Necochea, Gallegos y Ried. Fallos: CS, Holzmann con Gainsborg (1950); CS, Bangert con Grob (1964); CS, Broom y Cía. con Exportadora Frutícola Antumalal (1999); CS, State Street Bank con Inversiones Errázuriz (2007); CS, Marlex con European Industrial Engineering (2008); CS, Zavala Farfán con Consulado de Argentina (2023); 29° Juzgado Civil de Santiago, CCPartners con Inchcape (2025); Juzgado de Letras de Puerto Varas, Tompkins (2018); CIJ, Alemania c. Italia (2012); High Court inglesa, Joyvio con Isidoro (2024). Los apuntes de Lukas y Tomás no cubren estas clases. El orden y la numeración siguen el apunte oficial.',

    glosario: [
      { termino: 'Inmunidad de jurisdicción', definicion: 'Límite que impone el derecho internacional público: ciertos sujetos (Estados que actúan jure imperii, organizaciones internacionales, agentes diplomáticos) no pueden ser juzgados por tribunales de otro Estado.', fuente: 'Apunte oficial, párrs. 486-499', seccion: 'cj-inmunidad', sub: 'cj-inm-titulares', alias: ['inmunidad'] },
      { termino: 'Actos jure imperii', definicion: 'Actos del Estado en cuanto soberano (expropiar, hacer la guerra, devaluar la moneda). Gozan de inmunidad. Se oponen a los actos jure gestionis, en que el Estado actúa como un particular y queda sometido al tribunal extranjero.', fuente: 'Apunte oficial, párrs. 494-495 y 572', seccion: 'cj-inmunidad', sub: 'cj-inm-alcance', alias: ['jure imperii', 'iure imperii', 'jure gestionis', 'iure gestionis', 'actos jure gestionis'] },
      { termino: 'Pacto de sumisión', definicion: 'Acuerdo por el que las partes eligen el tribunal que conocerá de su controversia (prórroga de competencia). Tiene un efecto positivo (da competencia al elegido) y uno negativo (permite oponer la incompetencia ante otro).', fuente: 'Apunte oficial, párrs. 500-504', seccion: 'cj-sumision', sub: 'cj-sum-efectos', alias: ['pactos de sumision', 'eleccion de foro', 'clausula de eleccion de foro', 'prorroga de competencia'] },
      { termino: 'Forum non conveniens', definicion: 'Mecanismo del common law: el tribunal competente se abstiene si existe otro foro claramente más apropiado. El demandado debe probar que ese otro foro es adecuado. Ejemplo: Joyvio con Isidoro (caso Australis, 2024).', fuente: 'Apunte oficial, párrs. 523-527', seccion: 'cj-forum', sub: 'cj-mecanismos', alias: ['fnc', 'foro no conveniente'] },
      { termino: 'Anti-suit injunction', definicion: 'Orden de un tribunal que prohíbe a una parte iniciar o continuar un proceso en otro país. Hoy es excepcional por la cortesía internacional (comity).', fuente: 'Apunte oficial, párrs. 528-530', seccion: 'cj-forum', sub: 'cj-mecanismos', alias: ['anti suit injunctions', 'orden antidemanda'] },
      { termino: 'Litispendencia', definicion: 'Excepción que procede cuando hay otro juicio pendiente con triple identidad: mismas partes, mismo objeto y misma causa de pedir (art. 177 CPC, por analogía). Si solo hay conexión, procede la acumulación de autos.', fuente: 'Apunte oficial, párrs. 529-534 y 613-615', seccion: 'cj-litis', sub: 'cj-litis-interna', alias: ['litis pendencia', 'lis alibi pendens', 'triple identidad'] },
      { termino: 'Foro de competencia', definicion: 'Circunstancia presente en la situación privada internacional que el legislador usa para atribuir su conocimiento a sus tribunales. Basta un vínculo suficiente; no tiene que ser el más estrecho, como en la ley aplicable.', fuente: 'Apunte oficial, párrs. 538-539', seccion: 'cj-foros', sub: 'cj-foros-fund', alias: ['foros de competencia', 'foro'] },
      { termino: 'Holzmann con Gainsborg', definicion: 'CS, 21 de noviembre de 1950. El art. 5 COT no regula la competencia internacional. Para resolverla hay que ver primero si hay tratado, luego la legislación interna y, si nada dispone, los principios generales del derecho internacional.', fuente: 'Apunte oficial, párrs. 556-558', seccion: 'cj-chile', sub: 'cj-holzmann', alias: ['holzmann', 'gainsborg'] },
      { termino: 'Regla del domicilio', definicion: 'Art. 134 COT (actor sequitur forum rei): es competente el juez del domicilio del demandado. La Corte Suprema la extrapola a los casos internacionales (Bangert con Grob, Marlex): es la «Solución General y Supletoria» del sistema chileno.', fuente: 'Apunte oficial, párrs. 550 y 578-584', seccion: 'cj-chile-foros', sub: 'cj-domicilio', alias: ['actor sequitur forum rei', 'solucion general y supletoria', 'articulo 134', 'domicilio del demandado'] },
      { termino: 'Bangert con Grob', definicion: 'CS, 29 de mayo de 1964. Aplicó por analogía el art. 134 COT a un litigio internacional y citó el art. 323 CDIPr como principio general de derecho, aunque Alemania no era parte.', fuente: 'Apunte oficial, párrs. 579 y 594', seccion: 'cj-chile-foros', sub: 'cj-domicilio', alias: ['bangert'] },
      { termino: 'Test del domicilio', definicion: 'Forma de fijar el domicilio del demandado para la competencia internacional. Persona natural: domicilio civil del art. 59 CC (residencia y ánimo de permanecer). Persona jurídica: art. 142 COT extrapolado, con el lugar de constitución como «asiento».', fuente: 'Apunte oficial, párrs. 596-609', seccion: 'cj-test', sub: 'cj-test-natural', alias: ['domicilio civil'] },
      { termino: 'Art. 394 CDIPr', definicion: 'La litispendencia por un pleito en otro Estado contratante puede alegarse en materia civil cuando la sentencia de uno haya de producir cosa juzgada en el otro.', fuente: 'Art. 394 CDIPr; apunte oficial, párr. 621', seccion: 'cj-litis', sub: 'cj-litis-internacional', alias: ['articulo 394', 'litispendencia internacional'] }
    ],

    secciones: [
      {
        id: 'cj-nociones', grupo: 'Cap. 4. I–VIII. Teoría general', titulo: 'I–II. Concepto y características (párrs. 473-485)',
        html: `
<h3 data-sub="cj-concepto">Jurisdicción, competencia y competencia judicial internacional (párrs. 473-477)</h3>
<p>Tres nociones distintas:</p>
<div class="grid dos">
  <div class="card"><b>Jurisdicción</b><p>Poder del Estado para resolver conflictos con fuerza de cosa juzgada. Opera en asuntos internos e internacionales.</p></div>
  <div class="card"><b>Competencia</b><p>Parte de la jurisdicción que corresponde a cada tribunal dentro del país.</p></div>
</div>
<div class="cita">«…aptitud legal de los órganos jurisdiccionales de un Estado para conocer las controversias originadas por las situaciones privadas internacionales…»<span class="fuente">CS, Marlex con European Industrial Engineering, 2008, Rol 2026-2007, cons. 5°</span></div>
<p>En principio se refiere a los tribunales del Estado <b>en su conjunto</b>. En la práctica, la pregunta es si <b>un tribunal concreto</b> puede conocer del caso.</p>
<h3 data-sub="cj-caracteristicas">Siete características (párrs. 478-485)</h3>
<table class="tabla">
  <tr><th>Característica</th><th>Qué significa</th></tr>
  <tr><td>1. Cuestión previa</td><td>Va antes que la ley aplicable y que la competencia interna.</td></tr>
  <tr><td>2. Presupuesto del proceso</td><td>El juez la controla de oficio; sin ella, el proceso es nulo.</td></tr>
  <tr><td>3. Litigio internacional</td><td>Solo se plantea si hay un elemento extranjero.</td></tr>
  <tr><td>4. Carácter global</td><td>Atribuye competencia a los tribunales del Estado como un todo.</td></tr>
  <tr><td>5. Libre configuración</td><td>Cada Estado fija sus foros. Resultado: conflictos positivos (forum shopping) y negativos (foro de necesidad).</td></tr>
  <tr><td>6. Carácter único</td><td>No hay reenvío de competencia: el juez solo aplica sus propias normas.</td></tr>
  <tr><td>7. Unilateral</td><td>Cada Estado dice cuándo son competentes <b>sus</b> tribunales, no los de otro.</td></tr>
</table>`
      },
      {
        id: 'cj-inmunidad', grupo: 'Cap. 4. I–VIII. Teoría general', titulo: 'III. Inmunidad de jurisdicción (párrs. 486-499)',
        html: `
<h3 data-sub="cj-inm-titulares">Quiénes la tienen (párrs. 486-492)</h3>
<p>Es un límite que viene del <b>derecho internacional público</b>. Sus titulares:</p>
<ul>
  <li><b>Estados</b> extranjeros, cuando actúan jure imperii.</li>
  <li><b>Organizaciones internacionales</b> (art. 105 Carta de la ONU).</li>
  <li><b>Diplomáticos y jefes de Estado</b>: inmunidad absoluta (art. 31 Convención de Viena sobre relaciones diplomáticas).</li>
  <li><b>Cónsules</b>: inmunidad relativa (art. 43 Convención sobre relaciones consulares).</li>
  <li><b>Buques de guerra</b> y naves o aeronaves del Estado en servicio no comercial (art. 236 CONVEMAR).</li>
</ul>
<h3 data-sub="cj-inm-alcance">De absoluta a relativa (párrs. 493-497)</h3>
<div class="flow"><div class="node">Siglo XIX<small>inmunidad absoluta</small></div><div class="arrow">→</div><div class="node g">Hoy<small>se distingue el tipo de acto</small></div></div>
<div class="grid dos">
  <div class="card"><b>Jure imperii</b><p>El Estado actúa como soberano: expropiar, hacer la guerra, devaluar. <b>Hay inmunidad.</b></p></div>
  <div class="card"><b>Jure gestionis</b><p>El Estado actúa como un particular: comprar alimentos para el ejército. <b>No hay inmunidad.</b></p></div>
</div>
<p>¿Cómo distinguir? El criterio de la <b>finalidad pública</b> es confuso (casi todo acto del Estado la tiene). El apunte prefiere el de la <b>naturaleza del acto</b>. Los tribunales laborales chilenos rechazan la inmunidad en contratos de trabajo y arriendos de embajadas (nota 187).</p>
<div class="card"><b>CIJ, Alemania c. Italia (3 de febrero de 2012)</b><p>Tribunales italianos condenaron a Alemania por crímenes de la Segunda Guerra Mundial y dieron exequátur a una sentencia griega (Distomo). La CIJ resolvió que Italia violó la inmunidad de Alemania: los actos de sus fuerzas armadas eran jure imperii.</p></div>
<h3 data-sub="cj-inm-renuncia">Acreditación y renuncia (párrs. 498-499)</h3>
<ul>
  <li>Quien la invoca debe <b>acreditarla</b>.</li>
  <li>La renuncia debe ser <b>expresa</b> (art. 7 de la Convención de la ONU): por acuerdo internacional, contrato escrito o declaración ante el tribunal.</li>
  <li>Pactar que rige la ley de otro Estado <b>no</b> es aceptar su jurisdicción.</li>
</ul>`
      },
      {
        id: 'cj-sumision', grupo: 'Cap. 4. I–VIII. Teoría general', titulo: 'IV. Pactos de sumisión (párrs. 500-504)',
        html: `
<h3 data-sub="cj-sum-efectos">Concepto y efectos (párrs. 500-502)</h3>
<p>Las partes eligen el tribunal: es una <b>prórroga de competencia</b>. Puede ser <b>expresa</b> o <b>tácita</b>.</p>
<div class="grid dos">
  <div class="card"><b>Efecto positivo</b><p>El tribunal elegido pasa a ser competente, a menudo en forma exclusiva.</p></div>
  <div class="card"><b>Efecto negativo</b><p>Si se demanda ante otro, se puede oponer la incompetencia o la litispendencia. Si no se alega, hay sumisión tácita (nota 192).</p></div>
</div>
<h3 data-sub="cj-sum-limites">Ventajas y límites (párrs. 503-504)</h3>
<p><b>Ventajas</b> (Calvo Caravaca y Carrascosa): impulsan la contratación, reducen costos, permiten elegir un foro especializado, anticipan la solución y la administración del proceso.</p>
<p><b>Límites:</b></p>
<ul>
  <li><b>Naturaleza del asunto</b>: en general no valen en materias de persona, familia, libre competencia o laborales.</li>
  <li><b>Foros exclusivos</b>: no se puede pactar contra la competencia exclusiva de un Estado.</li>
</ul>`
      },
      {
        id: 'cj-forum', grupo: 'Cap. 4. I–VIII. Teoría general', titulo: 'V–VI. Forum shopping y procedimientos paralelos (párrs. 505-534)',
        html: `
<h3 data-sub="cj-forumshopping">Forum shopping (párrs. 505-511)</h3>
<p>Como cada Estado fija sus foros, a menudo varios tribunales son competentes y el demandante elige. La litigación transfronteriza está poco desarrollada (McLachlan).</p>
<div class="grid dos">
  <div class="card"><b>Legítimo</b><p>Regla general: equilibrio entre la elección del demandante y la defensa del demandado.</p></div>
  <div class="card"><b>Abusivo</b><p>Cuando deja al demandado en indefensión o se acerca a una denegación de justicia.</p></div>
</div>
<h3 data-sub="cj-paralelos">Procedimientos paralelos: riesgos y motivos (párrs. 512-521)</h3>
<p>Dos o más procesos sobre la misma controversia en distintos países. Litispendencia en sentido estricto es solo el caso de triple identidad (nota 197).</p>
<div class="grid dos">
  <div class="card"><b>Riesgos</b><ul><li>Desgaste y costos.</li><li>Tácticas opresivas.</li><li><i>Double dipping</i>: cobrar dos veces (enriquecimiento sin causa).</li><li>Decisiones irreconciliables: ¿cuál prevalece?</li></ul></div>
  <div class="card"><b>Motivos de las partes</b><ul><li>Dilatar.</li><li>Corregir vicios del primer proceso.</li><li>Eludir excepciones.</li><li>Ocultar bienes.</li><li>Buscar ventajas del foro.</li><li>Presionar para transigir.</li></ul></div>
</div>
<p>Algunos los ven como un «problema suntuario» (<i>luxury problem</i>) o un mal menor frente al riesgo de indefensión.</p>
<h3 data-sub="cj-mecanismos">Mecanismos (párrs. 522-534)</h3>
<table class="tabla">
  <tr><th>Mecanismo</th><th>Cómo opera</th></tr>
  <tr><td>Forum non conveniens</td><td>Common law. El tribunal se abstiene si hay otro foro claramente más apropiado; el demandado prueba que es adecuado. Criterios: Gulf Oil v. Gilbert (1947).</td></tr>
  <tr><td>Anti-suit injunction</td><td>Orden de no iniciar o no seguir un proceso en otro país. Hoy excepcional (comity). Laker Airways v. Sabena: solo para proteger la propia jurisdicción o el orden público del foro.</td></tr>
  <tr><td>Litispendencia internacional</td><td>Tradición romanista. Exige triple identidad. Si solo hay conexión: acumulación de autos. Es una cosa juzgada «virtual».</td></tr>
  <tr><td>Cosa juzgada</td><td>Prevalece la primera sentencia: incentiva una carrera (nota 205).</td></tr>
  <tr><td>Tribunales internacionales</td><td>En derechos humanos (nota 206).</td></tr>
</table>
<div class="card"><b>Joyvio con Isidoro (caso Australis, High Court, 3 de octubre de 2024)</b><p>El grupo chino Joyvio compró Australis Seafoods y alegó que se ocultó una sobreproducción de salmones contraria a normas ambientales chilenas. La High Court inglesa suspendió el juicio porque Chile era el foro natural, sujeto a compromisos de los demandados. No negó su competencia formal: se abstuvo de ejercerla.</p></div>`
      },
      {
        id: 'cj-foros', grupo: 'Cap. 4. I–VIII. Teoría general', titulo: 'VII–VIII. Estructura de la norma y foros (párrs. 535-541)',
        html: `
<h3 data-sub="cj-estructura">Estructura de la norma de competencia (párrs. 535-538)</h3>
<p>Se parece a una norma de conflicto: supuesto, foro (factor) y consecuencia.</p>
<div class="grid dos">
  <div class="card"><b>Norma de competencia</b><p>Art. 148 COT: juicios sobre la herencia ante el juez del lugar donde se abrió la sucesión.</p></div>
  <div class="card"><b>Norma de conflicto</b><p>Art. 955 CC: la sucesión se rige por la ley del último domicilio.</p></div>
</div>
<p><b>Diferencia clave:</b> la ley aplicable debe ser la <b>mejor localizada</b>. Para la competencia basta un <b>vínculo suficiente</b>: exigir el tribunal mejor situado dañaría la tutela judicial efectiva.</p>
<h3 data-sub="cj-foros-fund">Foros: fundamentos y clases (párrs. 539-541)</h3>
<p>Foro: circunstancia que el legislador usa para atribuir el caso a sus tribunales (Calvo Caravaca y Carrascosa).</p>
<div class="grid dos">
  <div class="card"><b>Seguridad jurídica</b><p>Saber de antemano ante qué tribunales se puede demandar; economía procesal.</p></div>
  <div class="card"><b>Proximidad</b><p>Tribunales cercanos y previsibles; litigar a menor costo; sentencia ejecutable.</p></div>
  <div class="card"><b>Buena administración de justicia</b><p>Labor efectiva, con prueba fiable y a costo razonable.</p></div>
</div>
<p class="small">Clases (nota 214, no excluyentes): personales, territoriales o reales; de protección o neutros; de necesidad o facultativos; usuales o exorbitantes; concurrentes o exclusivos; de la autonomía de la voluntad o general (domicilio del demandado); únicos o múltiples; además, forum legis y forum reciprocitatis.</p>`
      },
      {
        id: 'cj-chile', grupo: 'Cap. 4. IX. Sistema chileno', titulo: 'IX.A–B. Competencia en Chile y Holzmann con Gainsborg (párrs. 542-558)',
        html: `
<h3 data-sub="cj-cl-competencia">Jurisdicción y competencia en el derecho chileno (párrs. 542-551)</h3>
<ul>
  <li><b>Jurisdicción</b> (Maturana): poder-deber del Estado, radicado en los tribunales, para resolver con cosa juzgada los conflictos que se promuevan en el territorio.</li>
  <li><b>Competencia</b>: «la facultad que tiene cada juez o tribunal para conocer de los negocios que la ley ha colocado dentro de la esfera de sus atribuciones» (art. 108 COT).</li>
  <li><b>Absoluta</b>: materia y fuero fijan la clase o jerarquía del tribunal (arts. 130, 131, 133 COT).</li>
  <li><b>Relativa</b>: el territorio fija el tribunal concreto. Orden: casos especiales (arts. 139-148 COT); acciones sobre inmuebles o muebles (arts. 135, 137, 138); y, como regla general y supletoria, el <b>domicilio del demandado</b> (art. 134 COT).</li>
</ul>
<p>Todo esto se pensó para asuntos internos. En materia civil solo hay <b>tres normas</b> de competencia internacional: arts. <b>148</b> y <b>149 COT</b> (sucesión) y art. <b>81 N°1 CC</b> (muerte presunta). La Corte Suprema llenó el vacío.</p>
<h3 data-sub="cj-holzmann">Holzmann con Gainsborg (CS, 21 de noviembre de 1950) (párrs. 553-556)</h3>
<p>Antes, parte de la doctrina leía el <b>art. 5 COT</b> (todos los asuntos «del orden temporal» que se promuevan en el territorio) como una jurisdicción ilimitada: el <b>imperialismo jurisdiccional</b>. La Corte lo descartó: «orden temporal» se opone a «orden espiritual» (jurisdicción eclesiástica), y el art. 5 no tiene norma sobre competencia internacional.</p>
<div class="cita">«…para resolver cualquier conflicto de competencia internacional […] es preciso averiguar, en primer término, si existen o no tratados con el país a que pertenece o estuviere domiciliado el litigante; en seguida, qué preceptúa la legislación interna, y si ésta nada dispone deberá acudirse a los principios generales del Derecho Internacional…»<span class="fuente">CS, Holzmann con Gainsborg, 1950, cons. 7°</span></div>
<h3 data-sub="cj-orden">Orden de análisis (párrs. 557-558)</h3>
<p>A Holzmann se suman la sumisión y la inmunidad. El tribunal chileno examina:</p>
<div class="flow"><div class="node">1. Pacto de sumisión o acuerdo arbitral</div><div class="arrow">→</div><div class="node">2. Inmunidad</div><div class="arrow">→</div><div class="node">3. Norma interna específica</div><div class="arrow">→</div><div class="node y">4. Tratado</div><div class="arrow">→</div><div class="node y">5. Legislación interna</div><div class="arrow">→</div><div class="node y">6. Principios generales del DI</div></div>
<p class="small">La inmunidad va segunda porque un Estado puede renunciar a ella al celebrar un pacto de sumisión (párr. 557). Los pasos 4 a 6 son los de Holzmann.</p>`
      },
      {
        id: 'cj-chile-sumision', grupo: 'Cap. 4. IX. Sistema chileno', titulo: 'IX.C–D. Sumisión e inmunidad en Chile (párrs. 559-572)',
        html: `
<h3 data-sub="cj-cl-validez">¿Son válidos los pactos de sumisión? (párrs. 559-565)</h3>
<p>No se pueden pactar en materias de <b>competencia exclusiva</b> (libre competencia, medio ambiente, penal) ni contra la competencia exclusiva de otros Estados. La jurisprudencia en familia no es uniforme.</p>
<div class="cita">«Hay un objeto ilícito en todo lo que contraviene al derecho público chileno. Así la promesa de someterse en Chile a una jurisdicción no reconocida por las leyes chilenas, es nula por el vicio del objeto.»<span class="fuente">Art. 1462 CC</span></div>
<div class="grid dos">
  <div class="card"><b>Tesis de la nulidad</b><p>CS, Broom y Cía. con Exportadora Frutícola Antumalal (25 de enero de 1999): anuló la sumisión a tribunales españoles de un conocimiento de embarque, por las reglas imperativas del transporte marítimo (arts. 929 y 1032-1035 CCom) y por el art. 1462 CC.</p></div>
  <div class="card g"><b>Tesis de la validez (hoy pacífica)</b><p>«Jurisdicción no reconocida» alude a Estados no reconocidos, no a los tribunales de Estados reconocidos (Ramírez Necochea). CS, State Street Bank (14 de mayo de 2007), Hochschild, Steelcase y Marlex (2008).</p></div>
</div>
<p>Fuentes que reconocen su validez:</p>
<ul>
  <li>CDIPr, art. 318 y siguientes (solo para algunos países americanos).</li>
  <li>D.L. 2.349 de 1978 (contratos internacionales del sector público), art. 1 inc. 2°: el Estado puede someterse a tribunales extranjeros y renunciar a su inmunidad.</li>
  <li>Ley 19.971 de Arbitraje Comercial Internacional (LACI), art. 7.</li>
  <li>Convención de Nueva York (CNY) y Convención de Panamá sobre arbitraje comercial internacional.</li>
</ul>
<h3 data-sub="cj-cl-requisitos">Requisitos según el CDIPr (párrs. 566-568)</h3>
<p>No hay ley chilena que regule su contenido: el CDIPr cumple un rol supletorio (directo entre Estados parte; como criterio doctrinal en los demás casos).</p>
<table class="tabla">
  <tr><th>Requisito</th><th>Norma</th></tr>
  <tr><td>Al menos una parte es nacional o domiciliada en el Estado del juez elegido</td><td>Art. 318</td></tr>
  <tr><td>La sumisión no está prohibida por el derecho local</td><td>Art. 318</td></tr>
  <tr><td>No cabe en acciones reales o mixtas sobre inmuebles si lo prohíbe la ley de su situación</td><td>Art. 318 inc. 2°</td></tr>
  <tr><td>Juez de jurisdicción ordinaria, de igual clase de negocios y mismo grado</td><td>Art. 319</td></tr>
</table>
<h3 data-sub="cj-cl-inmunidad">Inmunidad en Chile (párrs. 569-572)</h3>
<ul>
  <li><b>Tratados</b>: convenciones sobre prerrogativas e inmunidades de la ONU y de sus agencias especializadas; Convenciones de Viena sobre relaciones diplomáticas y consulares; Convención sobre Misiones Especiales.</li>
  <li><b>D.L. 2.349, art. 9</b>: los Estados extranjeros pueden invocar la inmunidad en Chile con la misma amplitud con que su ley la reconozca a Chile (reciprocidad).</li>
  <li><b>CS, Zavala Farfán con Consulado de Argentina (10 de octubre de 2023)</b>: rechazó la inmunidad ante una demanda de tutela laboral y confirmó que en Chile rige la distinción jure imperii / jure gestionis.</li>
</ul>`
      },
      {
        id: 'cj-chile-foros', grupo: 'Cap. 4. IX. Sistema chileno', titulo: 'IX.E–H. Normas internas, CDIPr y regla del domicilio (párrs. 573-595)',
        html: `
<h3 data-sub="cj-cdipr">Normas internas y CDIPr (párrs. 573-577)</h3>
<p>Las normas internas están dispersas: hay que distinguir las que atribuyen competencia internacional de las que solo cumplen una función interna (nota 234). Entre los tratados está el Acuerdo de MERCOSUR (Decreto 71 de 2009), pero el principal es el <b>CDIPr</b>. Primero se revisa si hay sumisión (art. 318); si no, se distingue según la acción:</p>
<table class="tabla">
  <tr><th>Acción</th><th>Juez competente</th></tr>
  <tr><td>Personal (art. 323)</td><td>Lugar de cumplimiento de la obligación; en su defecto, domicilio del demandado; subsidiariamente, su residencia.</td></tr>
  <tr><td>Real sobre muebles (art. 324)</td><td>Lugar donde están; si el actor lo ignora, domicilio y luego residencia del demandado.</td></tr>
  <tr><td>Real sobre inmuebles y mixtas: deslinde, división (art. 325)</td><td>Lugar de situación.</td></tr>
  <tr><td>Bienes en varios Estados contratantes (art. 326)</td><td>El actor elige, salvo que la ley de situación del inmueble lo impida.</td></tr>
</table>
<h3 data-sub="cj-domicilio">Extrapolación de la regla del domicilio (párrs. 578-584)</h3>
<p>Sin CDIPr ni otro tratado, la Corte Suprema aplica <b>por analogía el art. 134 COT</b>:</p>
<ul>
  <li><b>Bangert con Grob</b> (CS, 29 de mayo de 1964): el domicilio del demandado fija la competencia.</li>
  <li><b>Marlex</b>: Chile, como Francia y a diferencia de España, no tiene reglas específicas; las de competencia territorial cumplen una <b>doble función</b>.</li>
  <li>Resultado: los tribunales chilenos son competentes si el demandado tiene domicilio en Chile; a contrario, no lo son si no lo tiene. Es la <b>Solución General y Supletoria</b>.</li>
  <li><b>CCPartners con Inchcape</b> (29° Juzgado Civil de Santiago, 11 de junio de 2025): acogió la incompetencia ante una sociedad con asiento en Londres; los arts. 139 COT y 16 inc. 3° CC no fundan competencia internacional.</li>
</ul>
<div class="callout yellow"><b>Ojo con la fecha de Marlex.</b> El párr. 580 dice «Marlex con European Industrial Engineering (2007)», pero la nota 236 y el párr. 475 la fechan el 28 de julio de 2008 (Rol 2026-2007). 2007 parece ser el año del rol.</div>
<h3 data-sub="cj-fuentes">¿En qué fuente de Holzmann cabe la regla del domicilio? (párrs. 585-595)</h3>
<div class="grid dos">
  <div class="card"><b>Tesis del autor</b><p>En la <b>legislación interna</b> (segunda fuente): Holzmann ya admitió aplicar por analogía normas domésticas al no haber norma internacional.</p></div>
  <div class="card"><b>Otra tesis</b><p>En los <b>principios generales del derecho internacional</b>, ilustrados por el CDIPr aunque no sea aplicable (Gallegos; Lauritzen con Fisco, 1959; Bangert con Grob citó el art. 323).</p></div>
</div>
<p>Ambas llevan al mismo resultado: el <b>domicilio del demandado</b>. Pero el autor no comparte que los foros del CDIPr sean «principios»: los principios son mandatos de optimización; esas normas son <b>reglas</b>. Aplicarlas por analogía es otra cosa, y está poco estudiada.</p>`
      },
      {
        id: 'cj-test', grupo: 'Cap. 4. IX. Sistema chileno', titulo: 'IX.I. Test del domicilio (párrs. 596-609)',
        html: `
<h3 data-sub="cj-test-natural">Personas naturales (párrs. 596-600)</h3>
<p>Se usa el <b>domicilio civil</b> del art. 59 CC: residencia más ánimo de permanecer (<i>animus manendi</i>). No el domicilio político, que solo indica el Estado y no permite elegir un tribunal concreto.</p>
<div class="card"><b>Tompkins con The Douglas R. Tompkins (J. L. Puerto Varas, 31 de octubre de 2018)</b><p>En una sucesión, el tribunal usó el domicilio civil: el causante estaba domiciliado en Puerto Varas, así que ese juzgado era competente. Con el domicilio político, todos los tribunales del país lo serían.</p></div>
<h3 data-sub="cj-test-juridica">Personas jurídicas (párrs. 601-609)</h3>
<p>El art. 134 COT habla de personas naturales. No hay jurisprudencia; el autor propone extrapolar el <b>art. 142 COT</b>:</p>
<div class="cita">«Cuando el demandado fuere una persona jurídica, se reputará por domicilio, para el objeto de fijar la competencia del juez, el lugar donde tenga su asiento la respectiva corporación o fundación.»<span class="fuente">Art. 142 inc. 1° COT</span></div>
<ul>
  <li>Regla general: lugar del <b>asiento</b>. Si tiene varios establecimientos: el del que celebró el contrato o intervino en el hecho.</li>
  <li>Problema: ¿qué es el «asiento»? Dos modelos: <b>constitución</b> (incorporation theory) y <b>sede real</b> (Sitztheorie).</li>
  <li>Chile sigue el modelo de la <b>constitución</b> (ver estatuto personal): el asiento es el <b>lugar de constitución</b>.</li>
</ul>`
      },
      {
        id: 'cj-litis', grupo: 'Cap. 4. IX. Sistema chileno', titulo: 'IX.J. Procedimientos paralelos en Chile (párrs. 610-633)',
        html: `
<h3 data-sub="cj-litis-interna">Litispendencia en el derecho interno (párrs. 610-619)</h3>
<p>La ley no la define: solo la menciona como excepción (arts. 303 N°3 y 464 N°3 CPC; art. 264 b) CPP). Su fundamento: evitar la duplicidad de la actividad jurisdiccional.</p>
<ul>
  <li><b>Triple identidad</b> del art. 177 CPC: partes, objeto y causa de pedir. Si falta y solo hay conexión: <b>acumulación de autos</b>.</li>
  <li>CA de Valdivia (3 de enero de 2007): no hay litispendencia si cambian algunas personas o si un juicio es contractual y el otro extracontractual.</li>
  <li>Algunos admiten una <b>litispendencia por conexidad</b>: la triple identidad no es un «dogma de fe absoluto».</li>
  <li>¿Efecto? Discutido: terminar o suspender el segundo proceso (Ried prefiere suspender, nota 254).</li>
  <li>Entre tribunales chilenos rige la regla del <b>primero en conocer</b>, que aplica la radicación, la prevención y la no radicación.</li>
</ul>
<h3 data-sub="cj-litis-internacional">¿Y si el otro juicio está en el extranjero? (párrs. 620-622 y 625-633)</h3>
<div class="cita">«La litis pendencia por pleito en otro de los Estados contratantes, podrá alegarse en materia civil cuando la sentencia que se dicte en uno de ellos haya de producir en el otro los efectos de cosa juzgada.»<span class="fuente">Art. 394 CDIPr</span></div>
<div class="grid dos">
  <div class="card"><b>Tesis negativa</b><ul><li>Sin CDIPr no hay norma que la admita.</li><li>Radicación y prevención suponen una sola estructura de tribunales: no se extrapolan.</li><li>Inexcusabilidad (art. 76 CPR, art. 10 COT) y soberanía (art. 5 CPR).</li><li>Solo se ha extrapolado la regla supletoria del domicilio.</li></ul></div>
  <div class="card g"><b>Tesis favorable</b><ul><li>El art. 394 CDIPr da un criterio interpretativo.</li><li>La inexcusabilidad exige que la intervención se reclame «en forma legal»: no lo es si ya hay un juicio extranjero idéntico y reconocible.</li><li>Legalidad (art. 7 CPR): la litispendencia es un presupuesto procesal negativo que el juez debe revisar.</li></ul></div>
</div>
<h3 data-sub="cj-tompkins">El caso Tompkins (párrs. 623-624)</h3>
<p>Summer Tompkins Walker demandó en California (2016) por la herencia de su padre, Douglas R. Tompkins, y luego en Puerto Varas (2017): nulidad o reforma del testamento, petición de herencia, inoponibilidad e indemnización. Las demandadas opusieron litispendencia internacional.</p>
<p>El juzgado la <b>rechazó</b> (confirmado por la CA de Puerto Montt): no había triple identidad, el juez debe ejercer su jurisdicción y el CDIPr no se aplicaba, porque EE. UU. no es parte y, por la <b>reserva chilena</b>, tampoco sirve como principio general.</p>`
      }
    ],

    interactivos: [
      {
        id: 'orden', titulo: '¿Es competente el tribunal chileno?', seccion: 'cj-chile',
        descripcion: 'Recorre el orden de análisis del apunte (párr. 558) para una acción personal. Elige las circunstancias del caso.',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Pacto de sumisión válido</label><select id="s"><option value="no">No hay</option><option value="cl">Elige a Chile</option><option value="x">Elige un foro extranjero</option></select></div>' +
            '<div class="campo"><label>Demandado</label><select id="i"><option value="p">Particular</option><option value="g">Estado (acto jure gestionis)</option><option value="m">Estado (acto jure imperii)</option></select></div>' +
            '<div class="campo"><label>Otra parte vinculada a</label><select id="t"><option value="b">Estado parte del CDIPr</option><option value="n">Estado no parte</option></select></div>' +
            '<div class="campo"><label>Domicilio del demandado</label><select id="d"><option value="c">Chile</option><option value="x">Extranjero</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var s = el.querySelector('#s').value, i = el.querySelector('#i').value, t = el.querySelector('#t').value, d = el.querySelector('#d').value, r;
            if (s === 'cl') r = ['ok', '1. Sumisión: sí es competente.', 'El pacto da competencia al tribunal elegido (efecto positivo), si la materia admite sumisión y se cumplen los requisitos de los arts. 318-319 CDIPr.'];
            else if (s === 'x') r = ['mal', '1. Sumisión: no debe conocer.', 'Efecto negativo del pacto: el demandado puede oponer la incompetencia. Si no la alega, puede haber sumisión tácita (nota 192).'];
            else if (i === 'm') r = ['mal', '2. Inmunidad: debe abstenerse.', 'Un Estado extranjero que actúa jure imperii goza de inmunidad, salvo renuncia expresa (párrs. 494-499 y 557).'];
            else if (t === 'b') r = [d === 'c' ? 'ok' : 'mal', '4. Tratado (CDIPr, art. 323): ' + (d === 'c' ? 'sí es competente.' : 'depende del lugar de cumplimiento.'), 'Para acciones personales: lugar de cumplimiento de la obligación; en su defecto, domicilio del demandado; subsidiariamente, residencia. ' + (d === 'c' ? 'Con domicilio en Chile, Chile es competente si no hay otro lugar de cumplimiento.' : 'Sin domicilio en Chile, solo si la obligación se cumple aquí.')];
            else r = [d === 'c' ? 'ok' : 'mal', '5. Legislación interna (art. 134 COT extrapolado): ' + (d === 'c' ? 'sí es competente.' : 'no es competente.'), 'Solución General y Supletoria (Bangert con Grob, Marlex): competencia del juez del domicilio del demandado (párrs. 578-584).'];
            if (i === 'g' && s === 'no') r[2] += ' La inmunidad no procede: el Estado actuó jure gestionis (Zavala Farfán, 2023).';
            el.querySelector('#out').innerHTML = '<div class="resultado ' + r[0] + '"><b>' + r[1] + '</b> ' + r[2] + '</div><p class="small">El paso 3 (norma interna específica) solo existe en sucesión y muerte presunta: arts. 148-149 COT y 81 N°1 CC.</p>';
          }
          el.querySelectorAll('select').forEach(function (x) { x.onchange = calc; }); calc();
        }
      },
      {
        id: 'mecanismo', titulo: 'Procedimientos paralelos: ¿qué mecanismo es?', seccion: 'cj-forum',
        descripcion: 'Clasifica cada situación según los mecanismos del apunte (párrs. 522-534 y 615).',
        montar: function (el) {
          var casos = [
            ['Un tribunal inglés suspende el juicio porque Chile es el foro natural, si los demandados aceptan ciertos compromisos.', 'f', 'Forum non conveniens: Joyvio con Isidoro (caso Australis, 2024). No niega su competencia: se abstiene.'],
            ['Un tribunal ordena a una parte que no continúe un juicio iniciado en otro país.', 'a', 'Anti-suit injunction. Hoy es excepcional por la cortesía internacional (párrs. 528-530).'],
            ['Mismas partes, mismo objeto y misma causa de pedir en otro juicio pendiente.', 'l', 'Triple identidad: litispendencia (párrs. 531-533).'],
            ['Dos juicios entre las mismas partes, con objetos distintos pero muy conectados.', 'c', 'Sin triple identidad pero con conexión: acumulación de autos (párrs. 533 y 615).'],
            ['Un juicio por incumplimiento contractual y otro por responsabilidad extracontractual, con algunas partes distintas.', 'n', 'Diversidad: no hay identidad de personas ni de causa de pedir (CA de Valdivia, 2007, párr. 616).']
          ];
          var et = { f: 'Forum non conveniens', a: 'Anti-suit injunction', l: 'Litispendencia', c: 'Acumulación de autos', n: 'Ninguno' };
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
        id: 'litisext', titulo: 'Juicio pendiente en el extranjero: ¿se suspende el chileno?', seccion: 'cj-litis',
        descripcion: 'Elige de dónde es el juicio extranjero y si hay triple identidad. Muestra la solución según el apunte (párrs. 620-633).',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Juicio extranjero en</label><select id="e"><option value="b">Estado parte del CDIPr</option><option value="n">Estado no parte (p. ej., EE. UU.)</option></select></div>' +
            '<div class="campo"><label>Triple identidad</label><select id="t"><option value="s">Sí</option><option value="n">No</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var e = el.querySelector('#e').value, t = el.querySelector('#t').value, r;
            if (t === 'n') r = ['mal', 'No procede la litispendencia.', 'Sin triple identidad no hay litispendencia, ni siquiera interna. Así se rechazó en Tompkins (párr. 623, nota 260).'];
            else if (e === 'b') r = ['ok', 'Puede alegarse (art. 394 CDIPr).', 'Si la sentencia extranjera ha de producir cosa juzgada en Chile, procede la litispendencia por pleito en otro Estado contratante.'];
            else r = ['mal', 'Tesis negativa: el juez chileno sigue conociendo.', 'Sin norma legal o tratado, el juez no puede abstenerse: inexcusabilidad (art. 76 CPR, art. 10 COT) y soberanía (art. 5 CPR); Tompkins, 2018. Tesis favorable (párrs. 631-633): el art. 394 como criterio, la reclamación «en forma legal» y el art. 7 CPR permitirían acogerla si la sentencia extranjera es reconocible en Chile.'];
            el.querySelector('#out').innerHTML = '<div class="resultado ' + r[0] + '"><b>' + r[1] + '</b> ' + r[2] + '</div>';
          }
          el.querySelectorAll('select').forEach(function (x) { x.onchange = calc; }); calc();
        }
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'cj-nociones', sub: 'cj-concepto', enunciado: 'Según la Corte Suprema en Marlex, ¿qué es la competencia judicial internacional?', opciones: ['La aptitud legal de los tribunales de un Estado para conocer de controversias de situaciones privadas internacionales', 'La parte de jurisdicción que corresponde a cada tribunal chileno', 'La ley aplicable a un caso con elemento extranjero', 'La facultad de ejecutar sentencias extranjeras'], correcta: 0, explicacion: 'Párr. 475: CS, Marlex, cons. 5°.' },
      { tipo: 'vf', seccion: 'cj-nociones', sub: 'cj-caracteristicas', enunciado: 'La competencia judicial internacional se resuelve después de determinar la ley aplicable al fondo.', respuesta: false, explicacion: 'Párr. 479: es una cuestión previa, antes de la ley aplicable y de la competencia interna.' },
      { tipo: 'alternativas', seccion: 'cj-nociones', sub: 'cj-caracteristicas', enunciado: '¿Qué significa que la competencia judicial internacional tenga «carácter único»?', opciones: ['Que no hay reenvío: el juez solo aplica sus propias normas de competencia', 'Que solo un tribunal del mundo puede ser competente', 'Que la regula un tratado universal', 'Que se resuelve en una sola instancia'], correcta: 0, explicacion: 'Párr. 484.' },
      { tipo: 'relacionar', seccion: 'cj-nociones', sub: 'cj-caracteristicas', enunciado: 'Relaciona cada característica con su consecuencia.', pares: [['Presupuesto del proceso', 'Se controla de oficio; sin ella el proceso es nulo'], ['Libre configuración', 'Conflictos positivos y negativos de competencia'], ['Unilateral', 'Cada Estado dice cuándo son competentes sus propios tribunales']], explicacion: 'Párrs. 479-485.' },
      { tipo: 'alternativas', seccion: 'cj-inmunidad', sub: 'cj-inm-titulares', enunciado: '¿Qué tipo de inmunidad tienen los cónsules, según el apunte?', opciones: ['Relativa (art. 43 de la Convención sobre relaciones consulares)', 'Absoluta, como los diplomáticos', 'Ninguna', 'Solo de ejecución'], correcta: 0, explicacion: 'Párr. 491.' },
      { tipo: 'alternativas', seccion: 'cj-inmunidad', sub: 'cj-inm-alcance', enunciado: 'Un Estado extranjero compra alimentos para su ejército a una empresa chilena y no paga. ¿Puede invocar inmunidad?', opciones: ['No: es un acto jure gestionis, según el criterio de la naturaleza del acto', 'Sí: todo acto del Estado tiene finalidad pública', 'Sí: la inmunidad del Estado es absoluta', 'Solo si el contrato se firmó en su territorio'], correcta: 0, explicacion: 'Párrs. 494-495: el criterio de la finalidad pública es confuso; el de la naturaleza del acto lo califica como de gestión.' },
      { tipo: 'vf', seccion: 'cj-inmunidad', sub: 'cj-inm-alcance', enunciado: 'En Alemania c. Italia (2012), la CIJ resolvió que Italia violó la inmunidad de Alemania.', respuesta: true, explicacion: 'Párrs. 496-497: los actos de las fuerzas armadas alemanas eran jure imperii.' },
      { tipo: 'vf', seccion: 'cj-inmunidad', sub: 'cj-inm-renuncia', enunciado: 'Si un Estado pacta que su contrato se rige por la ley chilena, renuncia a su inmunidad ante los tribunales chilenos.', respuesta: false, explicacion: 'Párr. 499: la renuncia debe ser expresa; elegir la ley de otro Estado no es aceptar su jurisdicción.' },
      { tipo: 'alternativas', seccion: 'cj-sumision', sub: 'cj-sum-efectos', enunciado: '¿Cuál es el efecto negativo de un pacto de sumisión?', opciones: ['Permite oponer la incompetencia si se demanda ante un tribunal no elegido', 'Da competencia al tribunal elegido', 'Anula el contrato', 'Elige la ley aplicable'], correcta: 0, explicacion: 'Párr. 501.' },
      { tipo: 'alternativas', seccion: 'cj-sumision', sub: 'cj-sum-limites', enunciado: '¿En qué materia, por regla general, NO vale un pacto de sumisión?', opciones: ['Derecho de familia', 'Compraventa internacional', 'Préstamo bancario', 'Distribución comercial'], correcta: 0, explicacion: 'Párr. 504: persona, familia, libre competencia y laboral.' },
      { tipo: 'vf', seccion: 'cj-forum', sub: 'cj-forumshopping', enunciado: 'Para el apunte, el forum shopping es siempre abusivo.', respuesta: false, explicacion: 'Párrs. 509-511: es legítimo salvo que cause indefensión o se acerque a una denegación de justicia.' },
      { tipo: 'alternativas', seccion: 'cj-forum', sub: 'cj-paralelos', enunciado: '¿Qué es el «double dipping» en los procedimientos paralelos?', opciones: ['Cobrar dos veces por lo mismo en distintos países', 'Demandar a dos personas a la vez', 'Apelar dos veces', 'Pactar dos foros'], correcta: 0, explicacion: 'Párrs. 513 y 517: genera enriquecimiento sin causa.' },
      { tipo: 'alternativas', seccion: 'cj-forum', sub: 'cj-mecanismos', enunciado: 'En Joyvio con Isidoro (caso Australis, 2024), ¿qué hizo la High Court inglesa?', opciones: ['Suspendió el juicio por forum non conveniens, porque Chile era el foro natural', 'Dictó una anti-suit injunction contra los tribunales chilenos', 'Se declaró incompetente por falta de domicilio', 'Condenó a los demandados'], correcta: 0, explicacion: 'Párrs. 525-527: no negó su competencia formal; se abstuvo, sujeto a compromisos de los demandados.' },
      { tipo: 'alternativas', seccion: 'cj-forum', sub: 'cj-mecanismos', enunciado: 'Según Laker Airways v. Sabena, ¿cuándo procede una anti-suit injunction?', opciones: ['Solo para proteger la propia jurisdicción o el orden público del foro', 'Siempre que el demandado lo pida', 'Cuando el otro foro es más caro', 'Nunca'], correcta: 0, explicacion: 'Párr. 529.' },
      { tipo: 'alternativas', seccion: 'cj-foros', sub: 'cj-estructura', enunciado: '¿Qué diferencia la conexión de la norma de competencia de la de la norma de conflicto?', opciones: ['Para la competencia basta un vínculo suficiente; la ley aplicable debe ser la mejor localizada', 'Son idénticas', 'La norma de competencia busca el vínculo más estrecho', 'La norma de conflicto no tiene factor de conexión'], correcta: 0, explicacion: 'Párr. 538.' },
      { tipo: 'relacionar', seccion: 'cj-foros', sub: 'cj-foros-fund', enunciado: 'Relaciona cada fundamento de los foros con su idea.', pares: [['Seguridad jurídica', 'Saber de antemano dónde se puede demandar'], ['Proximidad', 'Tribunales cercanos y previsibles, litigación a menor costo'], ['Buena administración de justicia', 'Labor efectiva, con prueba fiable']], explicacion: 'Párr. 540.' },
      { tipo: 'alternativas', seccion: 'cj-chile', sub: 'cj-cl-competencia', enunciado: '¿Cuántas normas de competencia judicial internacional en materia civil tiene el derecho chileno, según el apunte?', opciones: ['Tres: arts. 148 y 149 COT y art. 81 N°1 CC', 'Ninguna', 'Una: el art. 5 COT', 'Todas las del COT'], correcta: 0, explicacion: 'Párr. 552.' },
      { tipo: 'alternativas', seccion: 'cj-chile', sub: 'cj-holzmann', enunciado: 'En Holzmann con Gainsborg, ¿qué alcance dio la Corte Suprema a la expresión «orden temporal» del art. 5 COT?', opciones: ['Se opone al orden espiritual: eliminó la jurisdicción eclesiástica, no regula la competencia internacional', 'Limita la soberanía del Estado', 'Da competencia a los tribunales chilenos sobre todo asunto del mundo', 'Se refiere a los plazos procesales'], correcta: 0, explicacion: 'Párr. 556, cons. 5° y 6°.' },
      { tipo: 'alternativas', seccion: 'cj-chile', sub: 'cj-holzmann', enunciado: '¿Cuál es el orden de fuentes de Holzmann con Gainsborg?', opciones: ['Tratados, legislación interna y principios generales del derecho internacional', 'Legislación interna, tratados y costumbre', 'Principios generales, tratados y ley', 'CDIPr, CPC y COT'], correcta: 0, explicacion: 'Párr. 556, cons. 7°.' },
      { tipo: 'vf', seccion: 'cj-chile', sub: 'cj-orden', enunciado: 'Según el apunte, el tribunal chileno revisa primero la inmunidad y después si hay pacto de sumisión.', respuesta: false, explicacion: 'Párrs. 557-558: primero la sumisión, porque un Estado puede renunciar a la inmunidad al celebrar un pacto de sumisión.' },
      { tipo: 'alternativas', seccion: 'cj-chile-sumision', sub: 'cj-cl-validez', enunciado: '¿Qué resolvió la Corte Suprema en Broom y Cía. con Exportadora Frutícola Antumalal (1999)?', opciones: ['Que era inválida la sumisión a tribunales españoles de un conocimiento de embarque', 'Que los pactos de sumisión son siempre válidos', 'Que el CDIPr se aplica a España', 'Que el art. 1462 CC no se refiere a tribunales'], correcta: 0, explicacion: 'Párr. 562: por las reglas imperativas del transporte marítimo y el art. 1462 CC.' },
      { tipo: 'alternativas', seccion: 'cj-chile-sumision', sub: 'cj-cl-validez', enunciado: 'Según la doctrina mayoritaria, ¿a qué se refiere la «jurisdicción no reconocida» del art. 1462 CC?', opciones: ['A Estados cuya soberanía Chile no ha reconocido', 'A cualquier tribunal extranjero', 'A los árbitros', 'A los tribunales eclesiásticos chilenos'], correcta: 0, explicacion: 'Párr. 563 (Ramírez Necochea).' },
      { tipo: 'vf', seccion: 'cj-chile-sumision', sub: 'cj-cl-validez', enunciado: 'El D.L. 2.349 de 1978 permite que el Estado chileno se someta a tribunales extranjeros en contratos internacionales del sector público.', respuesta: true, explicacion: 'Párr. 565 b.: art. 1 inc. 2°; así puede renunciar a la inmunidad.' },
      { tipo: 'alternativas', seccion: 'cj-chile-sumision', sub: 'cj-cl-requisitos', enunciado: 'Según el art. 318 CDIPr, ¿qué vínculo debe tener al menos una de las partes con el Estado del juez elegido?', opciones: ['Ser nacional de ese Estado o tener en él su domicilio', 'Tener bienes allí', 'Haber celebrado allí el contrato', 'Ninguno'], correcta: 0, explicacion: 'Párr. 568 a.' },
      { tipo: 'alternativas', seccion: 'cj-chile-sumision', sub: 'cj-cl-inmunidad', enunciado: '¿Qué dispone el art. 9 del D.L. 2.349 sobre la inmunidad de Estados extranjeros en Chile?', opciones: ['La pueden invocar con la misma amplitud con que su ley se la reconozca a Chile', 'Es siempre absoluta', 'No existe en Chile', 'Solo la tienen los Estados del CDIPr'], correcta: 0, explicacion: 'Párr. 571.' },
      { tipo: 'vf', seccion: 'cj-chile-sumision', sub: 'cj-cl-inmunidad', enunciado: 'En Zavala Farfán con Consulado de Argentina (2023), la Corte Suprema acogió la inmunidad frente a una demanda de tutela laboral.', respuesta: false, explicacion: 'Párr. 572: la rechazó y confirmó la distinción jure imperii / jure gestionis.' },
      { tipo: 'relacionar', seccion: 'cj-chile-foros', sub: 'cj-cdipr', enunciado: 'Relaciona cada acción con su foro en el CDIPr.', pares: [['Acción personal (art. 323)', 'Lugar de cumplimiento; luego domicilio y residencia del demandado'], ['Acción real sobre muebles (art. 324)', 'Lugar donde están los bienes'], ['Acción real sobre inmuebles (art. 325)', 'Lugar de situación']], explicacion: 'Párr. 577.' },
      { tipo: 'alternativas', seccion: 'cj-chile-foros', sub: 'cj-domicilio', enunciado: 'Sin tratado aplicable, ¿qué criterio usa la Corte Suprema para fijar la competencia internacional?', opciones: ['El art. 134 COT por analogía: domicilio del demandado', 'El art. 5 COT: todo asunto promovido en Chile', 'El domicilio del demandante', 'La nacionalidad de las partes'], correcta: 0, explicacion: 'Párrs. 579-584: Bangert con Grob y Marlex.' },
      { tipo: 'vf', seccion: 'cj-chile-foros', sub: 'cj-domicilio', enunciado: 'En CCPartners con Inchcape (2025), el tribunal aceptó que el art. 16 inc. 3° CC funda la competencia chilena.', respuesta: false, explicacion: 'Párr. 583: acogió la incompetencia; el art. 16 inc. 3° es norma de fondo.' },
      { tipo: 'alternativas', seccion: 'cj-chile-foros', sub: 'cj-fuentes', enunciado: '¿Por qué el autor rechaza que los foros del CDIPr sean «principios generales del derecho internacional»?', opciones: ['Porque los principios son mandatos de optimización y esos foros son reglas específicas', 'Porque Chile no ratificó el CDIPr', 'Porque el CDIPr no tiene normas de competencia', 'Porque la Corte Suprema nunca los citó'], correcta: 0, explicacion: 'Párr. 595.' },
      { tipo: 'alternativas', seccion: 'cj-test', sub: 'cj-test-natural', enunciado: '¿Qué domicilio se usa para fijar la competencia internacional frente a una persona natural?', opciones: ['El domicilio civil del art. 59 CC', 'El domicilio político', 'La nacionalidad', 'El lugar de nacimiento'], correcta: 0, explicacion: 'Párrs. 598-600; así se resolvió en Tompkins.' },
      { tipo: 'alternativas', seccion: 'cj-test', sub: 'cj-test-juridica', enunciado: 'Si se extrapola el art. 142 COT, ¿qué es el «asiento» de una persona jurídica demandada, según el apunte?', opciones: ['Su lugar de constitución', 'Su sede real de negocios', 'El domicilio de su gerente', 'El lugar donde tiene más bienes'], correcta: 0, explicacion: 'Párrs. 607-609: Chile sigue el modelo de la constitución.' },
      { tipo: 'alternativas', seccion: 'cj-litis', sub: 'cj-litis-interna', enunciado: 'Dos juicios conectados, pero sin triple identidad. ¿Qué institución corresponde en Chile?', opciones: ['La acumulación de autos', 'La litispendencia', 'La cosa juzgada', 'El forum non conveniens'], correcta: 0, explicacion: 'Párr. 615.' },
      { tipo: 'vf', seccion: 'cj-litis', sub: 'cj-litis-internacional', enunciado: 'El art. 394 CDIPr permite alegar litispendencia por un juicio pendiente en cualquier país del mundo.', respuesta: false, explicacion: 'Párrs. 621-622: solo en otro Estado contratante, y si la sentencia ha de producir cosa juzgada en el otro.' },
      { tipo: 'alternativas', seccion: 'cj-litis', sub: 'cj-tompkins', enunciado: '¿Por qué el Juzgado de Puerto Varas rechazó la litispendencia internacional en Tompkins?', opciones: ['No había triple identidad, debía ejercer su jurisdicción y el CDIPr no se aplicaba', 'Porque el juicio de California ya había terminado', 'Porque la demandante no era hija del causante', 'Porque EE. UU. ratificó el CDIPr con reserva'], correcta: 0, explicacion: 'Párrs. 623-624 y nota 260.' },
      { tipo: 'oral', seccion: 'cj-nociones', sub: 'cj-caracteristicas', enunciado: 'Explique qué es la competencia judicial internacional y sus características.', puntos: ['Jurisdicción, competencia y competencia judicial internacional (Marlex).', 'Cuestión previa y presupuesto del proceso.', 'Global, libre configuración: conflictos positivos y negativos.', 'Único (sin reenvío) y unilateral.'], norma: 'Apunte oficial, párrs. 473-485' },
      { tipo: 'oral', seccion: 'cj-inmunidad', sub: 'cj-inm-alcance', enunciado: 'Explique la inmunidad de jurisdicción y cómo se aplica en Chile.', puntos: ['Titulares: Estados, organizaciones, diplomáticos, cónsules, buques.', 'De absoluta a relativa: jure imperii y jure gestionis; criterios.', 'Alemania c. Italia (2012).', 'Renuncia expresa.', 'Chile: tratados, D.L. 2.349 art. 9, Zavala Farfán (2023).'], norma: 'Apunte oficial, párrs. 486-499 y 569-572' },
      { tipo: 'oral', seccion: 'cj-chile-sumision', sub: 'cj-cl-validez', enunciado: '¿Son válidos los pactos de sumisión a tribunales extranjeros en Chile? ¿Qué requisitos deben cumplir?', puntos: ['Efectos positivo y negativo; límites.', 'Art. 1462 CC y Broom (1999).', 'Doctrina y jurisprudencia actual: State Street Bank, Marlex.', 'Fuentes: CDIPr, D.L. 2.349, LACI, CNY, Panamá.', 'Requisitos: arts. 318-319 CDIPr.'], norma: 'Arts. 1462 CC; 318-319 CDIPr' },
      { tipo: 'oral', seccion: 'cj-chile-foros', sub: 'cj-domicilio', enunciado: '¿Cómo determina un tribunal chileno si es competente en un litigio internacional sin norma expresa?', puntos: ['Vacío: arts. 5, 148, 149 COT y 81 CC.', 'Holzmann con Gainsborg y el orden de análisis.', 'CDIPr, arts. 323-326.', 'Extrapolación del art. 134 COT: Bangert con Grob, Marlex.', 'Test del domicilio: art. 59 CC y art. 142 COT.'], norma: 'Arts. 134 y 142 COT; art. 323 CDIPr' },
      { tipo: 'oral', seccion: 'cj-litis', sub: 'cj-litis-internacional', enunciado: '¿Puede un tribunal chileno abstenerse porque hay un juicio idéntico pendiente en el extranjero?', puntos: ['Riesgos de los procedimientos paralelos y mecanismos comparados.', 'Litispendencia interna: triple identidad, conexidad, primero en conocer.', 'Art. 394 CDIPr y su alcance.', 'Tesis negativa (inexcusabilidad, soberanía) y caso Tompkins.', 'Tesis favorable (art. 76 y art. 7 CPR).'], norma: 'Art. 394 CDIPr; art. 76 CPR; art. 10 COT' }
    ]
  });
})();
