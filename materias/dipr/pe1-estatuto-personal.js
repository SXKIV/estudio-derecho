/* Unidad 6 — Estatuto personal y lex societatis (Parte Especial).
   Fuente: apunte oficial «Curso de Derecho Internacional Privado. Parte Especial» (2026), Capítulo Tercero,
   I (Estatuto personal, párrs. 52-107) y II (Lex societatis, párrs. 108-137). Complemento: apuntes de Lukas y
   Tomás (clases del 22/09, 24/09 y 29/09).
   Orden y numeración: los del apunte oficial.
   Pendiente: programa II.1.1.2 «condición jurídica de los extranjeros en Chile» (no está en el apunte). */
(function () {
  Estudio.registrarUnidad({
    id: 'pe1', numero: 6, bloque: 'Parte Especial',
    titulo: 'Estatuto personal y lex societatis',
    resumen: 'Estatuto personal: concepto, materias (estado civil y capacidad de ejercicio), domicilio frente a nacionalidad y territorialidad frente a personalidad de las leyes. Insuficiencias de los arts. 14, 15 y 60 del CC y las cinco posiciones doctrinales. Estado civil, capacidad y relaciones de familia según el art. 15. Lex societatis: por qué no es «estatuto personal», sus materias, los modelos de incorporación y sede real, la competencia regulatoria (Centros, Delaware) y la regulación chilena.',
    lecturas: 'Apunte oficial del curso, Capítulo Tercero, I (Estatuto personal) y II (Lex societatis), párrs. 52-137. Complemento: apuntes de clases de Lukas y Tomás. Lecturas del curso (Materiales III): Villarroel y Villarroel, pp. 183-227; CS, 31 de marzo de 2008, Rol 16-2008, «Urizar con Dawidowicz»; Mardones (tesis, 2014); Basedow (2017), pp. 59-67; Palavecino (2022). El orden y la numeración siguen el apunte oficial. Pendiente: condición jurídica de los extranjeros en Chile (programa), que el apunte no trata.',

    glosario: [
      { termino: 'Estatuto personal', definicion: 'Categoría de DIPr que agrupa las materias que, por referirse directamente a la persona, requieren una conexión estable con un ordenamiento: «el conjunto de materias sometidas a la ley que sigue a la persona». En Chile se vincula con el estado civil y la capacidad de ejercicio de las personas naturales.', fuente: 'Apunte oficial, párrs. 55-56 (cita a Villarroel)', seccion: 'ep-concepto', sub: 'ep-concepto', alias: ['estado de las personas', 'ley personal'] },
      { termino: 'Principio de territorialidad', definicion: 'Las leyes rigen dentro del territorio del Estado y solo producen efectos en sus límites. Es la característica general de las leyes.', fuente: 'Apunte oficial, párr. 60', seccion: 'ep-concepto', sub: 'ep-territorialidad', alias: ['territorialidad'] },
      { termino: 'Personalidad de las leyes', definicion: 'Principio según el cual las leyes se dictan en función de las personas y producen efectos incluso fuera del territorio del Estado. El estatuto personal nace como excepción a la territorialidad.', fuente: 'Apunte oficial, párr. 60', seccion: 'ep-concepto', sub: 'ep-territorialidad', alias: ['extraterritorialidad'] },
      { termino: 'Unilateralismo', definicion: 'Técnica que solo determina el ámbito espacial de la ley del foro: dice cuándo se aplica la ley chilena, sin indicar qué derecho rige las situaciones que quedan fuera.', fuente: 'Apunte oficial, párr. 64', seccion: 'ep-tesis', sub: 'ep-insuficiencias', alias: ['norma unilateral', 'norma de conflicto unilateral'] },
      { termino: 'Bilateralismo', definicion: 'Técnica de normas de conflicto formales, generales y abstractas que localizan la relación en cualquier ordenamiento, según el factor de conexión (método savigniano).', fuente: 'Apunte oficial, párr. 64', seccion: 'ep-tesis', sub: 'ep-insuficiencias', alias: ['norma bilateral', 'norma de conflicto bilateral'] },
      { termino: 'Tesis de la habitación', definicion: 'Tesis de Pola y Guzmán: el art. 14 del CC regula el estatuto personal con el factor «habitación» (presencia física). Bilateralizado, el estatuto de quienes habitan fuera de Chile se rige por la ley del lugar donde habitan.', fuente: 'Apunte oficial, párrs. 71-73', seccion: 'ep-tesis', sub: 'ep-habitacion', alias: ['pola y guzman', 'habitacion'] },
      { termino: 'Tesis de la nacionalidad', definicion: 'Tesis de Duncker, Hamilton y Gesche: el art. 15 del CC muestra que, si el Código reconoce una ley personal, es la nacional. Bilateralizada, llevaría a regir a los extranjeros en Chile por su ley nacional.', fuente: 'Apunte oficial, párrs. 74-76', seccion: 'ep-tesis', sub: 'ep-nacionalidad', alias: ['duncker', 'hamilton', 'gesche'] },
      { termino: 'Tesis del domicilio', definicion: 'Tesis de Jaime Navarrete: el art. 14 es una norma de competencia legislativa y la verdadera norma de conflicto del estatuto personal está en el art. 60 (domicilio político). El art. 15 es una excepción a esa regla.', fuente: 'Apunte oficial, párrs. 77-80', seccion: 'ep-tesis', sub: 'ep-domicilio', alias: ['navarrete', 'domicilio politico'] },
      { termino: 'Estado de las personas (art. 15 N°1)', definicion: 'En el DIPr chileno se entiende en sentido restringido: el estado civil considerado en su constitución y extinción (adquirir o perder la calidad de casado, divorciado, viudo, padre, hijo, etc.). La capacidad se trata aparte.', fuente: 'Apunte oficial, párrs. 83-84', seccion: 'ep-estado', sub: 'ep-estado-nocion', alias: ['estado civil'] },
      { termino: 'Capacidad para ejecutar ciertos actos', definicion: 'Capacidad de ejercicio: aptitud para obligarse por sí mismo y ejecutar válidamente actos jurídicos (art. 1445 CC). El art. 15 N°1 no se refiere a la capacidad de goce.', fuente: 'Apunte oficial, párrs. 92-93', seccion: 'ep-capacidad', sub: 'ep-cap-alcance', alias: ['capacidad de ejercicio'] },
      { termino: 'Efecto en Chile', definicion: 'Requisito para que la ley chilena siga al chileno en el extranjero en su capacidad (art. 15 N°1). Para el apunte, en una lectura estrictamente positiva basta un efecto jurídicamente relevante en Chile, sin distinguir principales o secundarios.', fuente: 'Apunte oficial, párrs. 95-97', seccion: 'ep-capacidad', sub: 'ep-cap-efectos', alias: ['efectos en chile', 'haya de tener efecto en chile'] },
      { termino: 'Lex societatis', definicion: 'Ley que rige a la sociedad como organización creada por un ordenamiento: existencia, constitución, relaciones internas y externas y extinción. Es la categoría técnicamente correcta para las personas jurídicas, en vez de «estatuto personal».', fuente: 'Apunte oficial, párrs. 108-112 y 119-123', seccion: 'ls-concepto', sub: 'ls-categoria', alias: ['ley de la sociedad', 'estatuto societario'] },
      { termino: 'Principio de unidad de la lex societatis', definicion: 'Los aspectos estructurales de la sociedad deben someterse, en principio, a un mismo ordenamiento, por coherencia y previsibilidad. No es absoluto: otros estatutos intervienen cuando hay intereses de terceros, acreedores o autoridades.', fuente: 'Apunte oficial, párr. 124', seccion: 'ls-concepto', sub: 'ls-materias', alias: ['unidad de la lex societatis'] },
      { termino: 'Modelo de la incorporación', definicion: 'Modelo que localiza a la sociedad en el ordenamiento conforme al cual fue constituida. Privilegia la certeza y la autonomía; cambiar la sede administrativa no altera la ley aplicable.', fuente: 'Apunte oficial, párr. 126', seccion: 'ls-modelos', sub: 'ls-modelos', alias: ['modelo de la constitucion', 'incorporacion', 'teoria de la incorporacion'] },
      { termino: 'Modelo de la sede real', definicion: 'Modelo que localiza a la sociedad en el Estado con el que mantiene el vínculo material más estrecho (administración central, dirección efectiva, centro de operaciones). Es más regulatorio, pero da menos certeza.', fuente: 'Apunte oficial, párr. 127', seccion: 'ls-modelos', sub: 'ls-modelos', alias: ['sede real', 'teoria de la sede'] },
      { termino: 'Competencia regulatoria', definicion: 'Fenómeno por el cual los Estados compiten ofreciendo marcos jurídicos más atractivos para constituir sociedades. Es consecuencia del modelo de la incorporación (Centros en Europa, efecto Delaware en EE. UU.).', fuente: 'Apunte oficial, párrs. 129-134', seccion: 'ls-modelos', sub: 'ls-competencia', alias: ['efecto delaware', 'delaware effect', 'competencia entre ordenamientos'] }
    ],

    secciones: [
      {
        id: 'ep-concepto', grupo: 'I. Estatuto personal', titulo: 'I.A-D. Concepto, materias y factor de conexión (párrs. 55-61)',
        html: `
<p class="small">El Capítulo Tercero estudia cómo el DIPr regula las categorías del derecho privado. Por extensión, el apunte se limita a las más relevantes en Chile: estatuto personal, lex societatis, estatuto real, matrimonio, sucesión, forma de los actos y contratos (párrs. 52-54).</p>
<h3 data-sub="ep-concepto">A. Concepto (párr. 55)</h3>
<p>El concepto es <b>equívoco</b>. No es una categoría del derecho privado interno, sino del DIPr: agrupa las materias que, por referirse a la persona, necesitan una <b>conexión estable</b> con un ordenamiento. En términos generales: «el conjunto de materias sometidas a la ley que sigue a la persona».</p>
<p>Su función es de <b>continuidad y coordinación</b>: qué ordenamiento rige la condición jurídica de una persona que se desplaza o actúa en varios Estados, y cuándo esa condición se reconoce en otros.</p>
<h3 data-sub="ep-materias">B. Materias (párr. 56)</h3>
<div class="grid dos">
  <div class="card"><b>Derecho comparado</b><p>La mayoría incluye el estado civil y la capacidad de las personas naturales. EE. UU. trata la capacidad como presupuesto de cada acto; Francia usa un sentido amplio que puede incluir a las personas jurídicas.</p></div>
  <div class="card"><b>Chile</b><p>El estatuto personal («estado de las personas») se vincula con el <b>estado civil</b> y la <b>capacidad de ejercicio</b> de las <b>personas naturales</b>.</p></div>
</div>
<p class="small">Complemento (Lukas y Tomás): por eso el nombre, la nacionalidad o el patrimonio quedan fuera de esta categoría técnica y se analizan con sus propias reglas.</p>
<h3 data-sub="ep-factores">C. Domicilio o nacionalidad (párrs. 57-59)</h3>
<p>El <i>common law</i> usa en general el <b>domicilio</b>; la tradición continental, la <b>nacionalidad</b>.</p>
<table class="tabla">
  <tr><th></th><th>Domicilio</th><th>Nacionalidad</th></tr>
  <tr><td>Idea</td><td>Ley del lugar donde la persona tiene el centro efectivo de su vida o intereses.</td><td>Mancini: el carácter de la persona lo forma su nación (geografía, idioma, costumbres, historia, religión).</td></tr>
  <tr><td>Ventajas</td><td>Ley más ligada a la vida real; favorece la libertad y la integración. Útil para países que reciben inmigración.</td><td>Estabilidad: más permanente y fácil de determinar; da continuidad a la ley aplicable.</td></tr>
  <tr><td>Problemas</td><td>El concepto varía entre sistemas y es menos estable.</td><td>Puede no coincidir con el medio social real; difícil con migrantes, refugiados, doble nacionalidad o apátridas.</td></tr>
</table>
<p class="small">Algunos autores atribuyen el paso del domicilio a la nacionalidad a la exaltación del sentimiento nacional y al espíritu codificador del siglo XIX.</p>
<h3 data-sub="ep-territorialidad">D. Territorialidad y «personalidad de las leyes» (párrs. 60-61)</h3>
<div class="cita">«La ley es obligatoria para todos los habitantes de la República, inclusos los extranjeros.»<span class="fuente">Art. 14 CC</span></div>
<ul>
  <li><b>Territorialidad:</b> las leyes rigen dentro del territorio. Es la característica <b>general</b>.</li>
  <li><b>Personalidad:</b> las leyes siguen a las personas fuera del territorio. Es la característica <b>especial</b>.</li>
  <li>Por eso el estatuto personal nace como <b>excepción</b> a la territorialidad, admitida «por consideración a la utilidad recíproca y a la <i>comitas gentium</i>». Toda extraterritorialidad es excepcional.</li>
  <li><b>Permanencia:</b> quien es capaz según la ley de un país no pierde su capacidad por trasladarse; el estado civil válidamente adquirido no se extingue por entrar a otro Estado.</li>
</ul>`
      },
      {
        id: 'ep-tesis', grupo: 'I. Estatuto personal', titulo: 'I.E-F. Insuficiencias y teorías sobre los arts. 14, 15 y 60 del CC (párrs. 62-81)',
        html: `
<h3 data-sub="ep-insuficiencias">E. Insuficiencias de la regulación chilena (párrs. 62-66)</h3>
<p>El CC no tiene una norma general, expresa y <b>bilateral</b> sobre el estatuto personal. Su regulación es fragmentaria. Una regulación completa debería resolver cuatro situaciones:</p>
<div class="grid dos">
  <div class="card"><b>(i) Chilenos en Chile</b></div>
  <div class="card"><b>(ii) Extranjeros en Chile</b></div>
  <div class="card"><b>(iii) Chilenos en el extranjero</b></div>
  <div class="card"><b>(iv) Extranjeros en el extranjero</b><p class="small">especialmente si su estado o capacidad deben producir efectos en Chile</p></div>
</div>
<div class="grid dos">
  <div class="card"><b>Unilateralismo</b><p>Solo dice cuándo se aplica la ley del foro. Se vincula con la delimitación de la soberanía.</p></div>
  <div class="card"><b>Bilateralismo</b><p>Normas de conflicto generales y abstractas que localizan la relación en cualquier ordenamiento (método savigniano).</p></div>
</div>
<div class="cita">«A las leyes patrias que reglan las obligaciones y derechos civiles, permanecerán sujetos los chilenos, no obstante su residencia o domicilio en país extranjero. 1° En lo relativo al estado de las personas y a su capacidad para ejecutar ciertos actos, que hayan de tener efecto en Chile; 2° En las obligaciones y derechos que nacen de las relaciones de familia; pero sólo respecto de sus cónyuges y parientes chilenos.»<span class="fuente">Art. 15 CC</span></div>
<div class="cita">«El domicilio político es relativo al territorio del Estado en general. El que lo tiene o adquiere es o se hace miembro de la sociedad chilena, aunque conserve la calidad de extranjero. La constitución y efectos del domicilio político pertenecen al Derecho Internacional.»<span class="fuente">Art. 60 CC</span></div>
<p>La doctrina discute si alguna de estas normas es una verdadera norma de conflicto del estatuto personal y con qué factor: territorialidad, habitación, nacionalidad o domicilio. Ninguna tesis está libre de dificultades.</p>
<h3 data-sub="ep-dominante">F.1. Tesis dominante: territorialidad del art. 14 (párrs. 68-70)</h3>
<p>Doctrina tradicional (Fabres, Claro Solar, Albónico, Borja, Bezanilla).</p>
<ul>
  <li><b>Art. 14:</b> principio general de territorialidad para <b>todas</b> las materias (personas, bienes, actos, normas procesales y penales). El estado civil y la capacidad de quienes están en Chile, chilenos o extranjeros, se rigen por la ley chilena.</li>
  <li><b>Art. 15:</b> somete a los chilenos en el extranjero a la ley chilena solo en los casos previstos; no da una regla general.</li>
  <li><b>Crítica:</b> es unilateral. No dice qué ley rige a extranjeros en el extranjero ni a chilenos fuera de las hipótesis del art. 15.</li>
</ul>
<h3 data-sub="ep-habitacion">F.2. Tesis de Guzmán y Pola: la habitación (párrs. 71-73)</h3>
<ul>
  <li><b>Art. 14:</b> regula específicamente el estatuto personal (los arts. 16 y 17 regularían bienes y actos). Factor: la <b>habitación</b>, es decir, la presencia física. Bilateralizado: quien habita en otro Estado se rige por la ley de ese lugar.</li>
  <li><b>Art. 15:</b> excepción a esa regla general.</li>
  <li><b>Críticas:</b> la habitación es inestable; facilita el fraude a la ley (basta desplazarse); territorializa una categoría pensada como personal.</li>
</ul>
<h3 data-sub="ep-nacionalidad">F.3. Tesis de Duncker, Hamilton y Gesche: la nacionalidad (párrs. 74-76)</h3>
<ul>
  <li><b>Art. 14:</b> rechazan su bilateralización; la mera habitación no es un factor personal.</li>
  <li><b>Art. 15:</b> es la única norma que da efectos extraterritoriales en estado y capacidad, y lo hace por la <b>nacionalidad</b>. Si el CC reconoce una ley personal, es la nacional.</li>
  <li><b>Críticas:</b> el art. 15 es una regla limitada, no general. Bilateralizado, los extranjeros en Chile se regirían por su ley nacional, lo que choca con el art. 14.</li>
</ul>
<h3 data-sub="ep-domicilio">F.4. Tesis de Navarrete: el domicilio (párrs. 77-80)</h3>
<ul>
  <li><b>Art. 14:</b> no es norma de conflicto, sino de competencia legislativa: la ley chilena rige en Chile, lo que no impide que normas de conflicto remitan a leyes extranjeras.</li>
  <li><b>Art. 60:</b> la verdadera norma de conflicto. Bilateralizado: los domiciliados en Chile se rigen por la ley chilena; los domiciliados afuera, por la de su domicilio.</li>
  <li><b>Art. 15:</b> excepción a la regla del domicilio; la frase «no obstante su residencia o domicilio en país extranjero» lo confirmaría.</li>
  <li><b>Crítica:</b> el art. 60 regula el domicilio político, no el estado civil ni la capacidad.</li>
</ul>
<h3 data-sub="ep-villarroel">F.5. Posición de Carlos y Gabriel Villarroel (párr. 81)</h3>
<p>Ninguna tesis es plenamente satisfactoria. Lo más prudente es reconocer que el derecho chileno <b>carece de una norma general, expresa y bilateral</b>: la ley chilena rige a los habitantes de Chile (art. 14) y ciertos aspectos de los chilenos en el extranjero (art. 15). Fuera de eso no hay un factor general inequívoco. El sistema es marcadamente <b>territorialista y fragmentario</b>.</p>
<div class="callout yellow"><p><b>Diferencias con el apunte de Lukas y Tomás.</b> En su clase del 24/09, llaman «tesis dominante (Villarroel)» a la territorialidad del art. 14; el apunte oficial atribuye esa tesis a la doctrina tradicional (Fabres, Claro Solar, Albónico, Borja, Bezanilla) y trata a los Villarroel en una posición aparte (F.5). En su clase del 22/09, nombran a «Duncker, Hamilton y Guevara» como defensores de la nacionalidad; el oficial dice Duncker, Hamilton y <b>Gesche</b>. Aquí se sigue el apunte oficial.</p></div>`
      },
      {
        id: 'ep-estado', grupo: 'I. Estatuto personal', titulo: 'I.G.1. Estado de las personas (art. 15 N°1 CC) (párrs. 82-91)',
        html: `
<h3 data-sub="ep-estado-nocion">a) Noción comparada y chilena (párrs. 82-84)</h3>
<div class="grid dos">
  <div class="card"><b>Sentido amplio (comparado)</b><p>Nombre, domicilio, estado civil, matrimonio, filiación, AUC, convivencias; se relaciona con los atributos de la personalidad.</p></div>
  <div class="card"><b>Sentido del art. 15 N°1</b><p>Restringido: el <b>estado civil</b> en su <b>constitución y extinción</b> (ser o dejar de ser casado, divorciado, viudo, padre, madre, hijo).</p></div>
</div>
<p>Argumento de texto: el art. 15 separa «estado de las personas» y «capacidad». Si la capacidad estuviera dentro del estado, no habría que nombrarla.</p>
<h3 data-sub="ep-estado-efectos">b) Constitución, extinción y efectos (párrs. 85-87)</h3>
<div class="flow"><div class="node">Art. 15 N°1<small>constitución y extinción del estado civil: celebrar o disolver un matrimonio, filiación, adopción</small></div><div class="arrow">≠</div><div class="node">Art. 15 N°2<small>efectos de las relaciones de familia: personales (deberes entre cónyuges, parentales) y patrimoniales (alimentos, derechos sucesorios)</small></div></div>
<h3 data-sub="ep-estado-chilenos">c) Estado civil de chilenos (párrs. 88-89)</h3>
<ul>
  <li><b>En Chile:</b> ley chilena, sea cual sea la tesis (art. 14 para la dominante y para Pola y Guzmán; art. 60 para Navarrete; nacionalidad para Duncker, Hamilton y Gesche).</li>
  <li><b>En el extranjero:</b> el art. 15 permite aplicar extraterritorialmente la ley chilena a su constitución y extinción.</li>
</ul>
<h3 data-sub="ep-estado-extranjeros">d) Estado civil de extranjeros (párrs. 90-91)</h3>
<ul>
  <li><b>En Chile:</b> depende de la tesis. Ley chilena para la tesis dominante (art. 14), para Pola y Guzmán (habitación) y para Navarrete si hay domicilio político en Chile (art. 60). Ley nacional extranjera para la tesis de la nacionalidad, lo que contradice el art. 14.</li>
  <li><b>En el extranjero:</b> todas las tesis tienden a excluir la ley chilena.</li>
</ul>`
      },
      {
        id: 'ep-capacidad', grupo: 'I. Estatuto personal', titulo: 'I.G.2. Capacidad para ejecutar ciertos actos (art. 15 N°1 CC) (párrs. 92-101)',
        html: `
<h3 data-sub="ep-cap-alcance">a) Alcance de «capacidad» (párrs. 92-94)</h3>
<ul>
  <li>«Capacidad para ejecutar ciertos actos» = <b>capacidad de ejercicio</b>: aptitud para obligarse por sí mismo (art. 1445 CC). No la capacidad de goce.</li>
  <li>La regla mira la validez subjetiva del acto del chileno en el extranjero cuando ese acto ha de producir efectos en Chile.</li>
  <li>Hay que distinguir incapacidades generales de <b>incapacidades particulares</b>: ciertas prohibiciones (p. ej., restricciones para contratar entre cónyuges, art. 1796 CC) responden a razones imperativas o de orden público, y su aplicación no depende necesariamente del estatuto personal.</li>
</ul>
<h3 data-sub="ep-cap-efectos">b) Que el acto «haya de tener efecto en Chile» (párrs. 95-97)</h3>
<p>Este requisito delimita: la ley chilena no sigue sin límites al chileno, sino solo cuando el acto tiene una conexión funcional con Chile.</p>
<div class="grid dos">
  <div class="card"><b>Criterios restrictivos (comparados)</b><p>Atender solo a efectos previstos por las partes, a las obligaciones primarias o a la prestación característica. Efectos accidentales o secundarios no bastarían.</p></div>
  <div class="card"><b>Lectura estrictamente positiva (apunte)</b><p>El texto no distingue: basta un efecto jurídicamente relevante en Chile, principal o secundario, previsto o imprevisto. Se aproxima a la lógica del art. 16 CC.</p></div>
</div>
<div class="callout yellow"><p><b>Diferencia con el apunte de Lukas y Tomás.</b> En su clase del 24/09 proponen una «evaluación del efecto sustancial»: solo los efectos que incidan sustancialmente en la economía del contrato activarían la ley chilena (con apoyo en la Convención de Viena de 1980). El apunte oficial reconoce esos criterios restrictivos en el derecho comparado, pero sostiene que el texto del art. 15 N°1 no los introduce. Aquí se sigue el apunte oficial.</p></div>
<h3 data-sub="ep-cap-chilenos">c) Capacidad de ejercicio de chilenos (párrs. 98-99)</h3>
<table class="tabla">
  <tr><th>Situación</th><th>Solución</th></tr>
  <tr><td>En Chile, acto con efectos en Chile</td><td>Ley chilena, cualquiera sea la tesis.</td></tr>
  <tr><td>En Chile, acto con efectos en el extranjero</td><td>Dominante: chilena (art. 14). Pola y Guzmán: podría ser la extranjera (lugar de efectos). Nacionalidad: chilena. Navarrete: chilena si hay domicilio político en Chile.</td></tr>
  <tr><td>En el extranjero, acto con efectos en Chile</td><td>Supuesto típico del art. 15 N°1: ley chilena extraterritorial.</td></tr>
  <tr><td>En el extranjero, acto con efectos en el extranjero</td><td>No aplica el art. 15 N°1. Territorialidad, habitación y domicilio: extranjera. Nacionalidad: chilena.</td></tr>
</table>
<h3 data-sub="ep-cap-extranjeros">d) Capacidad de ejercicio de extranjeros (párrs. 100-101)</h3>
<table class="tabla">
  <tr><th>Situación</th><th>Solución</th></tr>
  <tr><td>En Chile, efectos en Chile</td><td>Dominante, Pola y Guzmán y Navarrete (si hay domicilio político): chilena. Nacionalidad: su ley extranjera, en tensión con el art. 14.</td></tr>
  <tr><td>En Chile, efectos en el extranjero</td><td>Depende: dominante podría aplicar la chilena; habitación, la extranjera; nacionalidad, la nacional extranjera; Navarrete, la chilena si hay domicilio político en Chile.</td></tr>
  <tr><td>En el extranjero, efectos en Chile</td><td>Más discutible. Dominante y Pola y Guzmán podrían aplicar la chilena (efectos en Chile; analogía con el art. 16 inc. 3°). Duncker, Hamilton y Gesche (nacionalidad) y Navarrete (domicilio): extranjera.</td></tr>
  <tr><td>En el extranjero, efectos en el extranjero</td><td>Ley extranjera: solución común.</td></tr>
</table>
<p class="small">Complemento (Lukas y Tomás): la interdicción por disipación declarada en Chile no produce efectos automáticos en otro país sin exequátur allá. Por eso la misma persona podría ser capaz en el extranjero e incapaz según la ley chilena.</p>`
      },
      {
        id: 'ep-familia', grupo: 'I. Estatuto personal', titulo: 'I.G.3. Relaciones de familia (art. 15 N°2 CC) (párrs. 102-107)',
        html: `
<h3 data-sub="ep-fam-alcance">a) Alcance de la norma (párrs. 102-103)</h3>
<p>El N°2 regula los <b>efectos</b> de los vínculos familiares, no su constitución o extinción. Tiene una <b>doble limitación</b>:</p>
<ol>
  <li>Solo se aplica a <b>chilenos en el extranjero</b>.</li>
  <li>Solo respecto de sus <b>cónyuges y parientes chilenos</b>.</li>
</ol>
<p>Si el chileno en el extranjero tiene cónyuge o parientes extranjeros, el N°2 no ordena aplicar la ley chilena. No es una regla general sobre relaciones familiares transfronterizas.</p>
<h3 data-sub="ep-fam-chilenos">b) Familia de chilenos (párrs. 104-105)</h3>
<table class="tabla">
  <tr><th>Situación</th><th>Solución</th></tr>
  <tr><td>Chileno en Chile, con cónyuge o parientes chilenos o extranjeros</td><td>Ley chilena; las tesis convergen.</td></tr>
  <tr><td>Chileno en el extranjero, con cónyuge o parientes chilenos</td><td>Ley chilena por el art. 15 N°2 (el apunte remite a CS, 2008, «Urizar con Dawidowicz»).</td></tr>
  <tr><td>Chileno en el extranjero, con cónyuge o parientes extranjeros</td><td>Territorialidad, habitación y domicilio: normalmente la extranjera. Nacionalidad: la chilena, extendiendo el art. 15 más allá de su texto.</td></tr>
</table>
<h3 data-sub="ep-fam-extranjeros">c) Familia de extranjeros (párrs. 106-107)</h3>
<ul>
  <li><b>En Chile:</b> tesis dominante, Pola y Guzmán y Navarrete: ley chilena (territorialidad, habitación o domicilio). Nacionalidad: ley extranjera.</li>
  <li><b>En el extranjero:</b> ley extranjera, cualquiera sea la tesis.</li>
</ul>`
      },
      {
        id: 'ls-concepto', grupo: 'II. Lex societatis', titulo: 'II.A-C. Categoría, factores insuficientes y materias (párrs. 108-124)',
        html: `
<h3 data-sub="ls-categoria">A. Una categoría distinta de la ley personal (párrs. 108-112)</h3>
<p>Problema: qué ordenamiento regula la existencia, organización, funcionamiento, representación, responsabilidad y extinción de una sociedad que actúa en varios Estados.</p>
<ul>
  <li>La doctrina civilista tiende a asimilar personas jurídicas y naturales. Para <b>Lyon</b>, son «nacionales» las personas jurídicas vinculadas a los intereses políticos, sociales y económicos de un Estado.</li>
  <li>Para el apunte, esa traslación es problemática: las sociedades no tienen estado civil ni relaciones de familia, y su capacidad depende de la validez de su constitución y de su objeto, órganos y representación, no de la edad o la interdicción.</li>
  <li>La coincidencia de «atributos» (nombre, domicilio, patrimonio, nacionalidad, capacidad) es solo terminológica.</li>
</ul>
<div class="callout green"><p>La categoría correcta es la <b>lex societatis</b>: mira a la sociedad como una <b>organización normativa</b> creada por un ordenamiento, no como una persona natural proyectada.</p></div>
<p class="small">Complemento (Lukas y Tomás): el único atributo verdaderamente sustancial de la persona jurídica sería el <b>patrimonio</b>, por la separación de patrimonios y la limitación de responsabilidad.</p>
<h3 data-sub="ls-factores">B. Nacionalidad y domicilio: factores insuficientes (párrs. 113-118)</h3>
<div class="grid dos">
  <div class="card"><b>Nacionalidad</b><p>Si la ley es la de la nacionalidad, falta saber qué da nacionalidad a una sociedad: un segundo ejercicio conflictual. En Chile no hay norma general; hay criterios sectoriales distintos (Ley General de Bancos, D.L. 1.939, Código Aeronáutico, Ley 19.733). Sirve en tributario, protección diplomática o tratados de inversión, pero no como factor general. La idea de Mancini era cultural, propia de personas naturales.</p></div>
  <div class="card"><b>Domicilio</b><p>El domicilio civil combina residencia y ánimo de permanencia. Una sociedad no tiene voluntad psicológica ni arraigo personal: su «domicilio» se reconstruye con criterios objetivos de organización.</p></div>
</div>
<p>Ambos solo sirven si se reconducen a un <b>modelo</b> de determinación de la lex societatis.</p>
<h3 data-sub="ls-materias">C. Materias de la lex societatis (párrs. 119-124)</h3>
<table class="tabla">
  <tr><th>Materia</th><th>Ejemplos</th></tr>
  <tr><td>Constitución</td><td>Existencia, solemnidades, estatutos, publicidad registral, tipo societario, capital mínimo, número de socios, aportes, razón social.</td></tr>
  <tr><td>Relaciones internas</td><td>Órganos, administración, juntas, quórums, deberes de administradores, derechos de socios, estructura del capital, transferencia de la calidad de socio.</td></tr>
  <tr><td>Relaciones externas</td><td>Representación orgánica, quién obliga a la sociedad, límites de los órganos, responsabilidad estatutaria frente a terceros.</td></tr>
  <tr><td>Extinción</td><td>Disolución, liquidación, cancelación registral, reorganizaciones. En insolvencia puede ceder ante la <i>lex concursus</i>.</td></tr>
</table>
<p><b>Principio de unidad:</b> los aspectos estructurales se someten a un mismo ordenamiento. No es absoluto: cuando hay intereses de terceros intervienen otros estatutos.</p>
<div class="grid dos">
  <div class="card"><b>Mercado de valores</b><p>operaciones bursátiles</p></div>
  <div class="card"><b><i>Lex loci delicti commissi</i></b><p>responsabilidad extracontractual</p></div>
  <div class="card"><b><i>Lex contractus</i></b><p>contratos celebrados por la sociedad</p></div>
  <div class="card"><b><i>Lex concursus</i></b><p>insolvencia colectiva</p></div>
</div>`
      },
      {
        id: 'ls-modelos', grupo: 'II. Lex societatis', titulo: 'II.D-F. Modelos, competencia regulatoria y regulación chilena (párrs. 125-137)',
        html: `
<h3 data-sub="ls-modelos">D. Incorporación y sede real (párrs. 125-128)</h3>
<table class="tabla">
  <tr><th></th><th>Incorporación (constitución)</th><th>Sede real</th></tr>
  <tr><td>Factor</td><td>Ordenamiento conforme al cual se constituyó.</td><td>Estado del vínculo material más estrecho: administración central, dirección efectiva, centro de operaciones.</td></tr>
  <tr><td>Privilegia</td><td>Certeza, verificabilidad, autonomía de los fundadores.</td><td>Control regulatorio del Estado donde la sociedad actúa.</td></tr>
  <tr><td>Si cambia la sede administrativa</td><td>No cambia la ley aplicable.</td><td>Puede cambiar; según el apunte (Puga), en Alemania el traslado de la administración al extranjero es causal de disolución.</td></tr>
  <tr><td>Problema</td><td>Permite constituir en un ordenamiento flexible y operar en otro.</td><td>Difícil de identificar en multinacionales; puede desconocer la personalidad de sociedades válidas en otro Estado.</td></tr>
</table>
<p>La elección no es solo técnica: define cuánto espacio tiene la elección privada y cuánto poder conserva el Estado.</p>
<h3 data-sub="ls-competencia">E. Competencia regulatoria y elección indirecta (párrs. 129-134)</h3>
<ul>
  <li>Con la incorporación, los particulares <b>eligen indirectamente</b> su lex societatis al elegir dónde constituir (<i>law shopping</i>). Los Estados compiten con marcos más atractivos.</li>
  <li><b>Centros (TJUE):</b> dos daneses constituyeron Centros Ltd. en Inglaterra (capital mínimo bajo) para operar en Dinamarca, que exigía 200.000 coronas. El registro danés rechazó la sucursal; el Tribunal resolvió que una sociedad válida en un Estado miembro puede establecerse en otro, aunque busque una regulación más flexible. La libertad de establecimiento limitó la sede real.</li>
  <li><b>Efecto Delaware:</b> Delaware se volvió centro dominante de incorporación por su derecho flexible, sus tribunales especializados y su previsibilidad; obliga a otros Estados a adaptarse.</li>
</ul>
<p class="small">Complemento (Lukas y Tomás): en Centros no hubo fraude a la ley, sino ejercicio legítimo de la libertad de establecimiento.</p>
<h3 data-sub="ls-chile">F. Regulación chilena (párrs. 135-137)</h3>
<p>No hay una norma que fije la ley aplicable a sociedades con elementos extranjeros, ni una norma general de competencia judicial en materia societaria. Se reconstruye con normas dispersas:</p>
<ul>
  <li><b>Convencionales:</b> el CDIPr regula nacionalidad, reconocimiento y actuación de personas jurídicas extranjeras, pero se limita a Estados contratantes y descansa en la nacionalidad. Las convenciones interamericanas de 1979 (sociedades mercantiles) y 1984 (personalidad y capacidad) adoptan la ley del lugar de constitución; Chile no las ha ratificado, pero muestran una tendencia regional.</li>
  <li><b>Agencias:</b> el art. 121 LSA y el art. 447 del Código de Comercio exigen a la sociedad extranjera acreditar que fue válidamente constituida según la ley de su Estado y un certificado de vigencia de ese Estado. Para el estudio más exhaustivo disponible, recogen el <b>modelo de la constitución</b>.</li>
  <li><b>Domicilio social:</b> los arts. 352, 355 y 433 del Código de Comercio y 4 y 5 A de la LSA exigen indicar el domicilio y, si falta, lo presumen en el lugar de otorgamiento. Llevado al plano transfronterizo, el domicilio de una sociedad extranjera estaría, como criterio supletorio, en el Estado conforme a cuya ley se constituyó.</li>
  <li><b>Cautela:</b> hay reglas sectoriales cercanas a la sede real, como el centro de principales intereses del art. 301 de la Ley 20.720 en materia concursal.</li>
</ul>
<div class="callout green"><p>Conclusión: la legislación chilena da <b>indicios a favor del modelo de la incorporación</b>, con excepciones sectoriales.</p></div>`
      }
    ],

    interactivos: [
      {
        id: 'cuadrantes', titulo: 'Estatuto personal: ¿qué ley según cada tesis?', seccion: 'ep-estado',
        descripcion: 'Elige persona, lugar y materia. La tabla muestra la solución del apunte oficial (párrs. 88-107) para cada tesis.',
        montar: function (el) {
          var T = ['Dominante (territorialidad, art. 14)', 'Pola y Guzmán (habitación)', 'Duncker, Hamilton y Gesche (nacionalidad)', 'Navarrete (domicilio, art. 60)'];
          var CL = 'Ley chilena', EX = 'Ley extranjera';
          var D = {
            'c-c-e': { todas: CL + ' (cualquier tesis)', p: '88' },
            'c-x-e': { todas: CL + ': el art. 15 N°1 la aplica a la constitución y extinción del estado civil', p: '89' },
            'x-c-e': { t: [CL + ' (art. 14)', CL + ' (habitación)', 'Ley nacional extranjera (contradice el art. 14)', CL + ' si tiene domicilio político en Chile'], p: '90' },
            'x-x-e': { todas: 'Todas tienden a excluir la ley chilena', p: '91' },
            'c-c-ch': { todas: CL + ' (coinciden todos los factores)', p: '98 a.' },
            'c-c-cx': { t: [CL + ' (art. 14)', 'Podría ser la extranjera (lugar de efectos)', CL, CL + ' si tiene domicilio político en Chile'], p: '98 b.' },
            'c-x-ch': { todas: CL + ': supuesto típico del art. 15 N°1', p: '99 a.' },
            'c-x-cx': { t: [EX, EX, CL, EX], p: '99 b. (no aplica el art. 15 N°1)' },
            'x-c-ch': { t: [CL + ' (art. 14)', CL + ' (habitación)', 'Su ley extranjera (tensión con el art. 14)', CL + ' si tiene domicilio político en Chile'], p: '100 a.' },
            'x-c-cx': { t: ['Podría ser la chilena', 'Podría ser la extranjera', 'Ley nacional extranjera', CL + ' si tiene domicilio político en Chile'], p: '100 b.' },
            'x-x-ch': { t: ['Podría ser la chilena (efectos en Chile; analogía art. 16 inc. 3°)', 'Podría ser la chilena (ídem)', EX + ' (nacionalidad)', EX + ' (domicilio)'], p: '101 a.' },
            'x-x-cx': { todas: EX + ': solución común', p: '101 b.' },
            'c-c-fc': { todas: CL + ' (las tesis convergen)', p: '104' },
            'c-c-fx': { todas: CL + ' (las tesis convergen)', p: '104' },
            'c-x-fc': { todas: CL + ' por el art. 15 N°2', p: '105 a.' },
            'c-x-fx': { t: ['Normalmente la extranjera', 'Normalmente la extranjera', CL + ' (extiende el art. 15 más allá de su texto)', 'Normalmente la extranjera'], p: '105 b.' },
            'x-c-fc': { t: [CL, CL, EX, CL], p: '106' },
            'x-c-fx': { t: [CL, CL, EX, CL], p: '106' },
            'x-x-fc': { todas: EX + ', cualquiera sea la tesis', p: '107' },
            'x-x-fx': { todas: EX + ', cualquiera sea la tesis', p: '107' }
          };
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Persona</label><select id="pe"><option value="c">Chileno</option><option value="x">Extranjero</option></select></div>' +
            '<div class="campo"><label>Reside o está domiciliada en</label><select id="lu"><option value="c">Chile</option><option value="x">El extranjero</option></select></div>' +
            '<div class="campo"><label>Materia</label><select id="ma"><option value="e">Estado civil (constitución o extinción)</option><option value="ch">Capacidad: acto con efectos en Chile</option><option value="cx">Capacidad: acto con efectos en el extranjero</option><option value="fc">Familia: con cónyuge o parientes chilenos</option><option value="fx">Familia: con cónyuge o parientes extranjeros</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var k = el.querySelector('#pe').value + '-' + el.querySelector('#lu').value + '-' + el.querySelector('#ma').value;
            var d = D[k];
            var filas = d.todas ? '<tr><td>Todas las tesis</td><td>' + d.todas + '</td></tr>' : T.map(function (n, i) { return '<tr><td>' + n + '</td><td>' + d.t[i] + '</td></tr>'; }).join('');
            el.querySelector('#out').innerHTML = '<table class="tabla"><tr><th>Tesis</th><th>Ley aplicable</th></tr>' + filas + '</table><p class="small">Apunte oficial, párr. ' + d.p + '. Recuerda: para los Villarroel, el CC no tiene una norma general y bilateral (párr. 81).</p>';
          }
          el.querySelectorAll('select').forEach(function (s) { s.onchange = calc; }); calc();
        }
      },
      {
        id: 'lexsoc', titulo: '¿Lex societatis u otro estatuto?', seccion: 'ls-concepto',
        descripcion: 'Para cada cuestión, decide si la rige la lex societatis o si interviene otro estatuto (principio de unidad y sus límites, párr. 124).',
        montar: function (el) {
          var casos = [
            ['El quórum para que la junta de accionistas apruebe una fusión.', 's', 'Relaciones internas: órganos, juntas y quórums (párr. 121).'],
            ['Si el gerente general puede obligar a la sociedad frente a un proveedor.', 's', 'Relaciones externas: representación orgánica y límites de los órganos (párr. 122).'],
            ['El incumplimiento de un contrato de suministro que celebró la sociedad con una empresa argentina.', 'o', 'Rige la lex contractus, no la lex societatis (párr. 124).'],
            ['La liquidación de la sociedad dentro de un procedimiento colectivo de insolvencia.', 'o', 'En insolvencia la lex societatis puede ceder ante la lex concursus (párrs. 123-124).'],
            ['El capital mínimo exigido para constituir la sociedad.', 's', 'Constitución de la persona jurídica (párr. 120).'],
            ['Una oferta de acciones de la sociedad en bolsa.', 'o', 'El derecho del mercado de valores puede desplazar a la lex societatis en operaciones bursátiles (párr. 124).']
          ];
          var et = { s: 'Lex societatis', o: 'Otro estatuto' };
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
        id: 'modelos', titulo: '¿Incorporación o sede real?', seccion: 'ls-modelos',
        descripcion: 'Una sociedad se constituye en el Estado A y tiene su administración en el Estado B. Elige el modelo y mira qué ley rige y qué pasa si traslada su administración.',
        montar: function (el) {
          el.innerHTML = '<div class="opciones-chip"><button data-m="i">Incorporación</button><button data-m="s">Sede real</button></div><div id="out"><p class="small">Elige un modelo.</p></div>';
          var R = {
            i: '<b>Ley aplicable: la del Estado A</b> (donde se constituyó). Si traslada la administración a C, sigue rigiéndose por A. Favorece la certeza, la autonomía y la movilidad, y permite elegir indirectamente la ley (Centros, efecto Delaware). Chile muestra indicios a favor de este modelo (art. 121 LSA, art. 447 C. de Comercio).',
            s: '<b>Ley aplicable: la del Estado B</b> (vínculo material más estrecho). Si traslada la administración a C, puede cambiar la ley; en Alemania, según el apunte, ese traslado es causal de disolución. Preserva el control del Estado donde actúa, pero da menos certeza en grupos multinacionales.'
          };
          el.querySelectorAll('[data-m]').forEach(function (b) {
            b.onclick = function () {
              el.querySelectorAll('[data-m]').forEach(function (x) { x.classList.toggle('activo', x === b); });
              el.querySelector('#out').innerHTML = '<div class="resultado">' + R[b.dataset.m] + '</div>';
            };
          });
        }
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'ep-concepto', sub: 'ep-concepto', enunciado: 'En términos generales, ¿cómo define el apunte el estatuto personal?', opciones: ['El conjunto de materias sometidas a la ley que sigue a la persona', 'El conjunto de bienes de una persona', 'La ley del lugar donde se celebra un acto', 'La nacionalidad de una persona'], correcta: 0, explicacion: 'Párr. 55, citando a Villarroel. Es una categoría del DIPr, no del derecho interno.' },
      { tipo: 'alternativas', seccion: 'ep-concepto', sub: 'ep-materias', enunciado: 'En el DIPr chileno, ¿qué materias comprende el estatuto personal?', opciones: ['El estado civil y la capacidad de ejercicio de las personas naturales', 'El nombre, el domicilio y el patrimonio', 'La nacionalidad y los derechos políticos', 'El estado civil de personas naturales y jurídicas'], correcta: 0, explicacion: 'Párr. 56. En Francia el sentido es más amplio y puede incluir personas jurídicas.' },
      { tipo: 'relacionar', seccion: 'ep-concepto', sub: 'ep-factores', enunciado: 'Relaciona cada factor de conexión con su característica.', pares: [['Domicilio', 'Centro efectivo de la vida; usado por el common law'], ['Nacionalidad', 'Estabilidad; desarrollado por Mancini'], ['Habitación', 'Mera presencia física (Pola y Guzmán)']], explicacion: 'Párrs. 57-59 y 71.' },
      { tipo: 'vf', seccion: 'ep-concepto', sub: 'ep-factores', enunciado: 'Según el apunte, el domicilio suele considerarse especialmente adecuado para Estados receptores de inmigración.', respuesta: true, explicacion: 'Párr. 58: evita que los extranjeros queden sujetos indefinidamente a leyes de origen desconectadas de su vida actual.' },
      { tipo: 'vf', seccion: 'ep-concepto', sub: 'ep-territorialidad', enunciado: 'En el sistema descrito por el apunte, la personalidad de las leyes es la regla general y la territorialidad, la excepción.', respuesta: false, explicacion: 'Párr. 60: la territorialidad es la característica general; la personalidad, la especial. El estatuto personal nace como excepción.' },
      { tipo: 'alternativas', seccion: 'ep-concepto', sub: 'ep-territorialidad', enunciado: '¿Qué expresa la «permanencia» del estatuto personal?', opciones: ['Que quien es capaz según la ley de un país no pierde su capacidad por trasladarse, y que el estado civil adquirido no se extingue por entrar a otro Estado', 'Que la ley chilena se aplica siempre a los chilenos', 'Que el estado civil solo puede cambiar en el país de origen', 'Que la capacidad se rige siempre por la ley del lugar del acto'], correcta: 0, explicacion: 'Párr. 61.' },
      { tipo: 'alternativas', seccion: 'ep-tesis', sub: 'ep-insuficiencias', enunciado: '¿Cuál es la principal insuficiencia del CC en materia de estatuto personal, según el apunte?', opciones: ['No contiene una norma general de conflicto, expresa y bilateral, sobre el estado civil y la capacidad', 'No menciona a los extranjeros', 'Somete todo el estatuto personal a la ley del domicilio', 'Remite siempre al CDIPr'], correcta: 0, explicacion: 'Párrs. 62-66: la regulación es fragmentaria.' },
      { tipo: 'vf', seccion: 'ep-tesis', sub: 'ep-insuficiencias', enunciado: 'El unilateralismo responde a cuándo se aplica la ley del foro, sin necesariamente indicar qué derecho rige las situaciones fuera de su alcance.', respuesta: true, explicacion: 'Párr. 64. El bilateralismo localiza la relación en cualquier ordenamiento.' },
      { tipo: 'relacionar', seccion: 'ep-tesis', sub: 'ep-dominante', enunciado: 'Relaciona cada tesis con su factor de conexión.', pares: [['Tesis dominante (Fabres, Claro Solar y otros)', 'Territorialidad del art. 14'], ['Pola y Guzmán', 'Habitación'], ['Duncker, Hamilton y Gesche', 'Nacionalidad'], ['Navarrete', 'Domicilio (art. 60)']], explicacion: 'Párrs. 67-80.' },
      { tipo: 'alternativas', seccion: 'ep-tesis', sub: 'ep-dominante', enunciado: '¿Cuál es la principal crítica a la tesis territorialista dominante?', opciones: ['Opera con lógica unilateral: no dice qué ley rige a quienes no están en Chile', 'Deja a los extranjeros en Chile sujetos a su ley nacional', 'Confunde domicilio político con domicilio civil', 'Facilita el fraude a la ley por mera presencia física'], correcta: 0, explicacion: 'Párr. 70. La crítica del fraude por desplazamiento se dirige a la tesis de la habitación (párr. 73).' },
      { tipo: 'alternativas', seccion: 'ep-tesis', sub: 'ep-habitacion', enunciado: '¿Qué crítica NO formula el apunte a la tesis de la habitación?', opciones: ['Que contradice el art. 14 al someter a los extranjeros en Chile a su ley nacional', 'Que la habitación es un factor inestable', 'Que facilita el fraude a la ley', 'Que territorializa una categoría pensada como personal'], correcta: 0, explicacion: 'Esa crítica corresponde a la tesis de la nacionalidad (párr. 76). Las otras tres están en el párr. 73.' },
      { tipo: 'vf', seccion: 'ep-tesis', sub: 'ep-nacionalidad', enunciado: 'Si se bilateralizara el art. 15 siguiendo la tesis de la nacionalidad, los extranjeros en Chile quedarían sometidos a su ley nacional en estado civil y capacidad.', respuesta: true, explicacion: 'Párr. 76: consecuencia difícil de conciliar con el art. 14.' },
      { tipo: 'alternativas', seccion: 'ep-tesis', sub: 'ep-domicilio', enunciado: 'Para Navarrete, ¿qué es el art. 14 del CC?', opciones: ['Una norma de competencia legislativa: la ley chilena rige en Chile, sin determinar la ley del estatuto personal', 'La norma de conflicto del estatuto personal, con factor habitación', 'Una excepción al art. 15', 'Una norma de competencia judicial internacional'], correcta: 0, explicacion: 'Párr. 77. Para él, la norma de conflicto está en el art. 60.' },
      { tipo: 'alternativas', seccion: 'ep-tesis', sub: 'ep-villarroel', enunciado: '¿Cuál es la posición de Carlos y Gabriel Villarroel?', opciones: ['El derecho chileno carece de una norma general, expresa y bilateral; el sistema es territorialista y fragmentario', 'El art. 60 es la norma de conflicto del estatuto personal', 'El estatuto personal se rige siempre por la nacionalidad', 'El CDIPr llena todos los vacíos del CC'], correcta: 0, explicacion: 'Párr. 81.' },
      { tipo: 'vf', seccion: 'ep-estado', sub: 'ep-estado-nocion', enunciado: 'En el art. 15 N°1, la expresión «estado de las personas» incluye la capacidad.', respuesta: false, explicacion: 'Párr. 84: la norma separa «estado de las personas» y «capacidad para ejecutar ciertos actos».' },
      { tipo: 'alternativas', seccion: 'ep-estado', sub: 'ep-estado-efectos', enunciado: '¿Qué distingue al N°1 del N°2 del art. 15 CC?', opciones: ['El N°1 se refiere a la constitución y extinción del estado civil; el N°2, a los efectos de las relaciones de familia', 'El N°1 rige a extranjeros y el N°2 a chilenos', 'El N°1 trata de bienes y el N°2 de contratos', 'No hay diferencia: ambos regulan la capacidad'], correcta: 0, explicacion: 'Párrs. 85-87.' },
      { tipo: 'alternativas', seccion: 'ep-estado', sub: 'ep-estado-chilenos', enunciado: '¿Qué ley rige el estado civil de un chileno domiciliado en Chile?', opciones: ['La ley chilena, cualquiera sea la tesis que se adopte', 'Depende de la tesis: solo la dominante aplica la ley chilena', 'La ley del lugar donde se celebró el acto', 'El CDIPr'], correcta: 0, explicacion: 'Párr. 88: todas las tesis llegan a la ley chilena, por distintas vías.' },
      { tipo: 'alternativas', seccion: 'ep-estado', sub: 'ep-estado-extranjeros', enunciado: 'Un extranjero domiciliado en Chile: ¿qué tesis lleva a aplicar su ley nacional extranjera a su estado civil?', opciones: ['La de Duncker, Hamilton y Gesche', 'La tesis dominante', 'La de Pola y Guzmán', 'La de Navarrete'], correcta: 0, explicacion: 'Párr. 90. Las otras tesis aplican la ley chilena (Navarrete, si hay domicilio político en Chile).' },
      { tipo: 'alternativas', seccion: 'ep-capacidad', sub: 'ep-cap-alcance', enunciado: '¿A qué capacidad se refiere el art. 15 N°1 CC?', opciones: ['A la capacidad de ejercicio', 'A la capacidad de goce', 'A ambas por igual', 'A la capacidad procesal'], correcta: 0, explicacion: 'Párrs. 92-93: habla de capacidad «para ejecutar ciertos actos» (art. 1445 CC).' },
      { tipo: 'vf', seccion: 'ep-capacidad', sub: 'ep-cap-alcance', enunciado: 'Según el apunte, ciertas prohibiciones, como las restricciones para contratar entre cónyuges, pueden aplicarse por su naturaleza imperativa y no necesariamente por el estatuto personal.', respuesta: true, explicacion: 'Párr. 94: incapacidades particulares (art. 1796 CC).' },
      { tipo: 'alternativas', seccion: 'ep-capacidad', sub: 'ep-cap-efectos', enunciado: 'Según la lectura del apunte oficial, ¿qué efecto en Chile basta para aplicar el art. 15 N°1?', opciones: ['Un efecto jurídicamente relevante en Chile, sin distinguir entre principales o secundarios', 'Solo los efectos previstos por las partes', 'Solo la prestación característica', 'Solo los efectos que incidan sustancialmente en la economía del contrato'], correcta: 0, explicacion: 'Párr. 97. El criterio del efecto sustancial es la propuesta del apunte de Lukas y Tomás (callout amarillo).' },
      { tipo: 'alternativas', seccion: 'ep-capacidad', sub: 'ep-cap-chilenos', enunciado: 'Un chileno domiciliado en Argentina celebra allá un acto con efectos solo en Argentina. ¿Qué tesis aplica la ley chilena a su capacidad?', opciones: ['La de la nacionalidad', 'La tesis dominante', 'La de la habitación', 'La de Navarrete'], correcta: 0, explicacion: 'Párr. 99 b.: no aplica el art. 15 N°1; las demás tesis tienden a la ley extranjera.' },
      { tipo: 'vf', seccion: 'ep-capacidad', sub: 'ep-cap-extranjeros', enunciado: 'Si un extranjero domiciliado en el extranjero celebra allá un acto con efectos exclusivamente en el extranjero, la solución común es aplicar la ley extranjera.', respuesta: true, explicacion: 'Párr. 101 b.' },
      { tipo: 'alternativas', seccion: 'ep-familia', sub: 'ep-fam-alcance', enunciado: '¿Cuál es la doble limitación del art. 15 N°2 CC?', opciones: ['Solo se aplica a chilenos en el extranjero y solo respecto de sus cónyuges y parientes chilenos', 'Solo rige alimentos y solo entre cónyuges', 'Solo se aplica en Chile y solo a extranjeros', 'Solo rige la filiación y solo de hijos menores'], correcta: 0, explicacion: 'Párr. 103.' },
      { tipo: 'alternativas', seccion: 'ep-familia', sub: 'ep-fam-chilenos', enunciado: 'Un chileno domiciliado en España tiene un cónyuge español. Según el apunte, ¿qué ley rige sus derechos y obligaciones de familia?', opciones: ['Depende de la tesis: normalmente la extranjera; la tesis de la nacionalidad llevaría a la chilena', 'Siempre la ley chilena por el art. 15 N°2', 'Siempre la ley española por el art. 14', 'El CDIPr'], correcta: 0, explicacion: 'Párr. 105 b.: el art. 15 N°2 solo opera respecto de cónyuges y parientes chilenos.' },
      { tipo: 'vf', seccion: 'ep-familia', sub: 'ep-fam-extranjeros', enunciado: 'Para las relaciones de familia de extranjeros domiciliados en el extranjero, la solución ordinaria es la ley extranjera, cualquiera sea la tesis.', respuesta: true, explicacion: 'Párr. 107.' },
      { tipo: 'alternativas', seccion: 'ls-concepto', sub: 'ls-categoria', enunciado: '¿Por qué el apunte prefiere hablar de lex societatis y no de «estatuto personal» de las personas jurídicas?', opciones: ['Porque las sociedades no tienen estado civil ni familia y su capacidad depende de su constitución, objeto y órganos', 'Porque la ley chilena prohíbe usar «estatuto personal» para sociedades', 'Porque las sociedades no tienen patrimonio', 'Porque el CDIPr no regula personas jurídicas'], correcta: 0, explicacion: 'Párrs. 110-112: la sociedad es una organización normativa creada por un ordenamiento.' },
      { tipo: 'alternativas', seccion: 'ls-concepto', sub: 'ls-factores', enunciado: '¿Por qué la nacionalidad es un factor problemático para la lex societatis?', opciones: ['Porque obliga a un segundo ejercicio conflictual: determinar qué hace nacional a una sociedad', 'Porque las sociedades no pueden tener nacionalidad', 'Porque la Constitución lo prohíbe', 'Porque es muy inestable'], correcta: 0, explicacion: 'Párr. 114. En Chile hay criterios sectoriales distintos (nota 37).' },
      { tipo: 'vf', seccion: 'ls-concepto', sub: 'ls-factores', enunciado: 'El domicilio de una sociedad se determina igual que el de una persona natural: residencia más ánimo de permanencia.', respuesta: false, explicacion: 'Párr. 117: la sociedad no tiene voluntad psicológica; su domicilio se reconstruye con criterios objetivos.' },
      { tipo: 'alternativas', seccion: 'ls-concepto', sub: 'ls-materias', enunciado: '¿Cuál de estas cuestiones NO queda, en principio, bajo la lex societatis?', opciones: ['La responsabilidad extracontractual de la sociedad por un ilícito', 'Los quórums de las juntas de accionistas', 'El capital mínimo para constituirla', 'Las causales de disolución'], correcta: 0, explicacion: 'Párr. 124: la responsabilidad extracontractual puede quedar bajo la lex loci delicti commissi.' },
      { tipo: 'vf', seccion: 'ls-concepto', sub: 'ls-materias', enunciado: 'El principio de unidad de la lex societatis es absoluto.', respuesta: false, explicacion: 'Párr. 124: cede cuando hay intereses de terceros (mercado de valores, contratos, ilícitos, insolvencia).' },
      { tipo: 'relacionar', seccion: 'ls-modelos', sub: 'ls-modelos', enunciado: 'Relaciona cada modelo con su característica.', pares: [['Incorporación', 'El cambio de sede administrativa no altera la ley aplicable'], ['Sede real', 'Somete la sociedad al Estado donde despliega su vida económica']], explicacion: 'Párrs. 126-127.' },
      { tipo: 'alternativas', seccion: 'ls-modelos', sub: 'ls-competencia', enunciado: '¿Qué resolvió el Tribunal de Justicia en el caso Centros?', opciones: ['Que una sociedad válidamente constituida en un Estado miembro puede establecerse en otro, aunque no actúe en el de constitución', 'Que Dinamarca podía rechazar la sucursal por fraude a la ley', 'Que se aplica siempre la ley de la sede real', 'Que las sociedades inglesas no pueden operar fuera del Reino Unido'], correcta: 0, explicacion: 'Párr. 132 y nota 42: la libertad de establecimiento limitó la sede real.' },
      { tipo: 'vf', seccion: 'ls-modelos', sub: 'ls-competencia', enunciado: 'La competencia regulatoria entre Estados es una consecuencia directa del modelo de la incorporación.', respuesta: true, explicacion: 'Párr. 131: los particulares eligen indirectamente su lex societatis al elegir dónde constituir.' },
      { tipo: 'alternativas', seccion: 'ls-modelos', sub: 'ls-chile', enunciado: '¿Qué normas chilenas recogen, según el estudio más exhaustivo citado por el apunte, el modelo de la constitución?', opciones: ['El art. 121 LSA y el art. 447 del Código de Comercio, sobre agencias de sociedades extranjeras', 'Los arts. 14 y 15 del CC', 'El art. 16 del CC', 'El art. 301 de la Ley 20.720'], correcta: 0, explicacion: 'Párr. 137 a. El art. 301 de la Ley 20.720 usa un criterio cercano a la sede real (nota 45).' },
      { tipo: 'vf', seccion: 'ls-modelos', sub: 'ls-chile', enunciado: 'Chile ratificó la Convención Interamericana sobre Conflictos de Leyes en Materia de Sociedades Mercantiles de 1979.', respuesta: false, explicacion: 'Párr. 136: no han sido ratificadas por Chile, pero muestran una tendencia regional hacia la incorporación.' },

      { tipo: 'oral', seccion: 'ep-concepto', sub: 'ep-concepto', enunciado: 'Explique el concepto de estatuto personal, sus materias en Chile y la discusión entre domicilio y nacionalidad.', puntos: ['Categoría de DIPr: materias que siguen a la persona; función de continuidad.', 'En Chile: estado civil y capacidad de ejercicio de personas naturales.', 'Domicilio (common law; integración) vs. nacionalidad (Mancini; estabilidad).', 'Territorialidad como regla; personalidad como excepción (art. 14).', 'Permanencia del estatuto personal.'], norma: 'Arts. 14 y 15 CC; apunte oficial, párrs. 55-61' },
      { tipo: 'oral', seccion: 'ep-tesis', sub: 'ep-dominante', enunciado: 'Exponga las teorías sobre la norma de conflicto del estatuto personal en Chile y sus críticas.', puntos: ['Insuficiencia: no hay norma general bilateral; cuatro situaciones.', 'Tesis dominante (art. 14, territorialidad) y su crítica unilateral.', 'Pola y Guzmán (habitación) y sus tres críticas.', 'Duncker, Hamilton y Gesche (nacionalidad) y el choque con el art. 14.', 'Navarrete (art. 60) y posición de los Villarroel (sistema territorialista y fragmentario).'], norma: 'Arts. 14, 15 y 60 CC; apunte oficial, párrs. 62-81' },
      { tipo: 'oral', seccion: 'ep-capacidad', sub: 'ep-cap-efectos', enunciado: 'Analice el art. 15 N°1 del CC: estado civil, capacidad y el requisito de que el acto tenga efecto en Chile.', puntos: ['Estado de las personas en sentido restringido: constitución y extinción del estado civil.', 'Capacidad de ejercicio, no de goce; incapacidades particulares.', '«Efecto en Chile»: criterios restrictivos vs. lectura positiva del apunte.', 'Soluciones para chilenos y extranjeros según la tesis.', 'Diferencia con Lukas y Tomás (efecto sustancial).'], norma: 'Art. 15 N°1 CC; apunte oficial, párrs. 82-101' },
      { tipo: 'oral', seccion: 'ep-familia', sub: 'ep-fam-alcance', enunciado: 'Explique el art. 15 N°2 del CC y su aplicación a las relaciones de familia de chilenos y extranjeros.', puntos: ['Regula efectos (personales y patrimoniales), no constitución.', 'Doble limitación: chilenos en el extranjero y solo cónyuges y parientes chilenos.', 'Chilenos en Chile: ley chilena; en el extranjero con parientes chilenos: ley chilena (Urizar con Dawidowicz).', 'Con parientes extranjeros: depende de la tesis.', 'Extranjeros: en Chile depende de la tesis; afuera, ley extranjera.'], norma: 'Art. 15 N°2 CC; apunte oficial, párrs. 102-107' },
      { tipo: 'oral', seccion: 'ls-modelos', sub: 'ls-modelos', enunciado: 'Explique qué es la lex societatis, sus modelos de determinación y la solución chilena.', puntos: ['Por qué no es estatuto personal (Lyon y su crítica); nacionalidad y domicilio insuficientes.', 'Materias: constitución, relaciones internas y externas, extinción; principio de unidad y sus límites.', 'Incorporación vs. sede real: ventajas y problemas.', 'Competencia regulatoria: Centros y efecto Delaware.', 'Chile: CDIPr limitado; arts. 121 LSA y 447 C. de Comercio; domicilio social; indicios a favor de la incorporación.'], norma: 'Art. 121 LSA; art. 447 C. de Comercio; apunte oficial, párrs. 108-137' }
    ]
  });
})();
