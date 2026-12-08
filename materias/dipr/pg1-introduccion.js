/* Unidad 1 — Introducción y fuentes (Parte General).
   Fuente: apunte oficial «Curso de Derecho Internacional Privado. Parte Especial» (2026), Capítulo Primero
   (Introducción, párrs. 1-46) y Capítulo Segundo (Fuentes, párrs. 47-51). Complemento: apuntes de Lukas y Tomás
   (clases del 06/08, 22/09 y 24/09).
   Orden y numeración: los del apunte oficial (capítulo, punto romano y número de párrafo).
   Pendiente: programa I.1.4 «Evolución del DIPr» (no está en el apunte). */
(function () {
  Estudio.registrarUnidad({
    id: 'pg1', numero: 1, bloque: 'Parte General',
    titulo: 'Introducción y fuentes',
    resumen: 'Qué es el DIPr, su objeto y su nombre. Los tres sectores (competencia judicial internacional, derecho aplicable y eficacia extraterritorial) y cómo se articulan en un caso. Globalización, multiculturalismo y sociedad abierta: tolerancia, autonomía privada y sus límites. Fuentes del DIPr chileno: estatales, convencionales (Código de Bustamante y su reserva) y lex mercatoria.',
    lecturas: 'Apunte oficial del curso, Capítulo Primero (Introducción) y Capítulo Segundo (Fuentes del derecho internacional privado chileno), párrs. 1-51. Complemento: apuntes de clases de Lukas y Tomás. El orden y la numeración siguen el apunte oficial. Evaluaciones (formulario 2° semestre 2026): solemne escrita con caso práctico, lecturas y materia de clases (35 %), trabajo de investigación (15 %) y examen oral (50 %). Pendiente: «Evolución del DIPr» (punto I.1.4 del programa), que el apunte no trata.',

    glosario: [
      { termino: 'Derecho internacional privado', definicion: 'Disciplina que regula las situaciones jurídicas privadas con elementos transfronterizos. Se basa en dos hechos: la pluralidad de ordenamientos jurídicos y la necesidad de seguridad jurídica de los actores privados.', fuente: 'Apunte oficial, párrs. 1-2', seccion: 'nociones', sub: 'no-concepto', alias: ['dipr', 'dip', 'derecho internacional privado concepto'] },
      { termino: 'Elemento transfronterizo', definicion: 'Elemento extranjero de una relación privada que la conecta con más de un ordenamiento. El apunte prefiere «transfronterizo» a «internacional» para no confundir estas relaciones con las relaciones entre Estados.', fuente: 'Apunte oficial, párrs. 2-3 y nota 3', seccion: 'nociones', sub: 'no-denominacion', alias: ['elemento extranjero', 'transfronterizo'] },
      { termino: 'Competencia judicial internacional', definicion: 'Primer sector del DIPr: determina si los tribunales de un Estado están habilitados para conocer de una relación privada transfronteriza. Es una cuestión previa al fondo.', fuente: 'Apunte oficial, párrs. 5-7', seccion: 'sectores', sub: 'se-competencia', alias: ['cji', 'conflicto de jurisdiccion', 'conflictos de jurisdiccion'] },
      { termino: 'Determinación del derecho aplicable', definicion: 'Segundo sector del DIPr: establece qué ordenamiento regula el fondo de la relación. Es el núcleo clásico de la disciplina y se realiza normalmente con normas de conflicto.', fuente: 'Apunte oficial, párrs. 8-12', seccion: 'sectores', sub: 'se-derecho', alias: ['derecho aplicable', 'conflicto de leyes', 'ley aplicable'] },
      { termino: 'Eficacia extraterritorial de actos y decisiones extranjeras', definicion: 'Tercer sector del DIPr: determina bajo qué condiciones un acto, situación, sentencia o decisión formada en el extranjero produce efectos en el Estado receptor.', fuente: 'Apunte oficial, párrs. 13-17', seccion: 'sectores', sub: 'se-eficacia', alias: ['eficacia extraterritorial', 'reconocimiento', 'tercer sector'] },
      { termino: 'Norma de conflicto', definicion: 'Norma que no regula directamente el fondo de la relación, sino que remite al ordenamiento llamado a hacerlo, mediante un factor de conexión.', fuente: 'Apunte oficial, párr. 10', seccion: 'sectores', sub: 'se-derecho', alias: ['normas de conflicto', 'norma conflictual'] },
      { termino: 'Factor de conexión', definicion: 'Punto de vinculación elegido por el legislador para localizar una relación en un sistema jurídico: domicilio, nacionalidad, lugar de celebración, lugar de ejecución, lugar de situación de los bienes o lugar del daño, entre otros.', fuente: 'Apunte oficial, párr. 10', seccion: 'sectores', sub: 'se-derecho', alias: ['factores de conexion', 'punto de conexion'] },
      { termino: 'Exequátur', definicion: 'Procedimiento de control por el que el Estado receptor verifica si una decisión extranjera cumple ciertos requisitos formales y sustantivos para producir efectos, sin revisar por regla general el fondo de lo resuelto.', fuente: 'Apunte oficial, párrs. 15-16', seccion: 'sectores', sub: 'se-eficacia', alias: ['exequatur', 'execuatur'] },
      { termino: 'Sociedad abierta', definicion: 'Sociedad en que las formas de vida modernas amplían el campo de decisión individual y permiten reflexionar racionalmente sobre costumbres y leyes. Popper la vincula con la tolerancia; Basedow proyecta esa idea al DIPr.', fuente: 'Apunte oficial, párrs. 22 y 29', seccion: 'multicultural', sub: 'mu-tolerancia', alias: ['sociedad cerrada'] },
      { termino: 'Derecho de la tolerancia', definicion: 'Expresión de Werner Goldschmidt para describir el DIPr: reconoce situaciones jurídicas constituidas en el extranjero y acepta diferencias normativas y culturales, salvo el orden público internacional.', fuente: 'Apunte oficial, párr. 30 y nota 16', seccion: 'multicultural', sub: 'mu-tolerancia', alias: ['goldschmidt', 'tolerancia juridica'] },
      { termino: 'Law shopping', definicion: 'En sentido neutro, elección o configuración de los elementos de una relación jurídica para someterla a un derecho determinado. No es necesariamente abusivo.', fuente: 'Apunte oficial, párr. 42', seccion: 'sociedad-abierta', sub: 'sa-autonomia', alias: ['eleccion de ley'] },
      { termino: 'Forum shopping', definicion: 'Selección estratégica del tribunal, jurisdicción o mecanismo de solución de controversias ante el cual se presenta una acción, por su mayor idoneidad o conveniencia. Puede ser una planificación legítima.', fuente: 'Apunte oficial, párr. 42', seccion: 'sociedad-abierta', sub: 'sa-autonomia', alias: ['eleccion de foro'] },
      { termino: 'Código de Bustamante', definicion: 'Tratado de vocación panamericana (CDIPr) que regula de forma amplia las materias del DIPr. Se compone de la Convención de La Habana y del Código, que va como anexo. En Chile su aplicación está restringida por la reserva general.', fuente: 'Apunte oficial, párr. 50', seccion: 'fuentes', sub: 'fu-convencional', alias: ['cdipr', 'codigo de derecho internacional privado', 'bustamante'] },
      { termino: 'Reserva general al Código de Bustamante', definicion: '«Ante el Derecho Chileno y con relación a los conflictos de leyes que se produzcan entre la legislación chilena y alguna extranjera, los preceptos de la legislación actual o futura de Chile prevalecerán sobre dicho Código en caso de desacuerdo entre unos y otros».', fuente: 'Reserva chilena al CDIPr (apunte oficial, nota 22)', seccion: 'fuentes', sub: 'fu-convencional', literal: true, alias: ['reserva chilena', 'reserva del cdipr'] },
      { termino: 'Lex mercatoria', definicion: 'Conjunto de normas materiales consuetudinarias que nacen de la práctica constante, pública y uniforme de los operadores del comercio internacional. Su eficacia práctica suele depender del reconocimiento de tribunales, árbitros o partes.', fuente: 'Apunte oficial, párr. 51', seccion: 'fuentes', sub: 'fu-mercatoria', alias: ['usos del comercio internacional', 'derecho anacional'] }
    ],

    secciones: [
      {
        id: 'nociones', grupo: 'Cap. 1. Introducción', titulo: 'I. Nociones generales (párrs. 1-3)',
        html: `
<h3 data-sub="no-concepto">1. Concepto</h3>
<p>El apunte describe el DIPr como la <b>clave hacia el derecho privado</b> de los asuntos globales en un mundo con muchas jurisdicciones. Su punto de partida es que personas y empresas necesitan orientación y <b>seguridad jurídica</b> cuando actúan en más de un país.</p>
<p>En las últimas décadas cambió de carácter y de función por tres razones: fronteras más permeables, sociedades y economías más conectadas y vidas personales cada vez más internacionales.</p>
<div class="grid dos">
  <div class="card"><b>a. Pluralidad de ordenamientos</b><p>Hay muchos sistemas jurídicos distintos. Se pueden uniformar algunas áreas, y solo hasta cierto punto. Un derecho único mundial es una visión utópica.</p></div>
  <div class="card"><b>b. Seguridad jurídica de los privados</b><p>Los derechos adquiridos en un país deberían respetarse en los demás, y los acuerdos no deberían anularse por leyes de otros Estados. Ese es el fundamento mismo del DIPr.</p></div>
</div>
<p class="small">Es una disciplina orientada a los intereses privados: integra el derecho privado.</p>
<h3 data-sub="no-objeto">2. Objeto</h3>
<p>Regular las <b>situaciones jurídicas privadas con elementos transfronterizos</b>. En la concepción clásica o conflictualista, su finalidad era resolver «conflictos de leyes»: decidir qué ordenamiento regula una relación que podría quedar bajo más de un sistema.</p>
<div class="callout"><p>Para el apunte, la expresión «conflicto de leyes» es algo desafortunada: en sentido estricto, los conflictos de leyes no existen. Al final, una sola legislación da la solución, después de aplicar la norma de conflicto.</p></div>
<h3 data-sub="no-denominacion">3. Denominación</h3>
<div class="grid dos">
  <div class="card"><b>¿Por qué «internacional»?</b><p>Porque la relación siempre tiene al menos un elemento extranjero o transfronterizo. No trata de las relaciones entre Estados, que son materia del derecho internacional público.</p></div>
  <div class="card"><b>¿Por qué «privado»?</b><p>Porque regula relaciones entre particulares. Con todo, sus normas también llegan a áreas con más intervención estatal: tributario, laboral, penal, concursal o procesal.</p></div>
</div>
<p class="small">La noción fue acuñada por Joseph Story (Corte Suprema de EE. UU., Harvard), según el apunte. El apunte habla de «elementos transfronterizos», «comercio transfronterizo» o «sucesión transfronteriza», y no de «internacional», a propósito: así distingue las relaciones privadas de las relaciones entre Estados.</p>`
      },
      {
        id: 'sectores', grupo: 'Cap. 1. Introducción', titulo: 'II. Los tres sectores del DIPr (párrs. 4-17)',
        html: `
<p>Los tres sectores responden a una misma pregunta: cómo tratar una relación privada que no se agota en un solo Estado.</p>
<div class="flow"><div class="node">A. Competencia judicial internacional<small>¿puede conocer este tribunal?</small></div><div class="arrow">→</div><div class="node">B. Derecho aplicable<small>¿qué derecho rige el fondo?</small></div><div class="arrow">→</div><div class="node">C. Eficacia extraterritorial<small>¿produce efectos aquí lo resuelto afuera?</small></div></div>
<h3 data-sub="se-competencia">A. Competencia judicial internacional</h3>
<ul>
  <li>Determina si los tribunales de un Estado pueden conocer de una relación privada transfronteriza.</li>
  <li>Es una <b>cuestión previa</b> al fondo: antes de saber qué derecho se aplica, hay que saber si el tribunal tiene jurisdicción y competencia.</li>
  <li>No es lo mismo que las reglas internas de distribución de competencia. Delimita la potestad jurisdiccional del Estado frente a casos conectados con varios ordenamientos: resuelve los «<b>conflictos de jurisdicción</b>».</li>
  <li>Es el presupuesto procesal internacional sobre el que descansan los otros dos sectores.</li>
</ul>
<h3 data-sub="se-derecho">B. Determinación del derecho aplicable</h3>
<ul>
  <li>Una vez afirmada la competencia, hay que decidir qué ordenamiento regula el fondo. Es el <b>núcleo clásico</b> del DIPr.</li>
  <li>Se hace, normalmente, con <b>normas de conflicto</b>: no resuelven el fondo, sino que remiten al ordenamiento que debe hacerlo, mediante <b>factores de conexión</b> (domicilio, nacionalidad, lugar de celebración, de ejecución, de situación de los bienes o del daño).</li>
  <li>Hoy el método conflictual ya no es exclusivo: conviven normas materiales, normas imperativas o de policía, cláusulas de excepción y mecanismos de corrección.</li>
  <li>Un tribunal competente puede tener que aplicar <b>derecho extranjero</b>, o una norma material del derecho nacional o de un tratado.</li>
</ul>
<h3 data-sub="se-eficacia">C. Eficacia extraterritorial de actos y decisiones extranjeras</h3>
<ul>
  <li>Determina si una realidad jurídica ya constituida o declarada en el extranjero puede ser reconocida, homologada o ejecutada en el foro.</li>
  <li>Ejemplo paradigmático: reconocimiento y ejecución de sentencias extranjeras mediante el <b>exequátur</b>, sin revisar, por regla general, el fondo.</li>
  <li>Se suelen examinar: autenticidad, firmeza o ejecutoriedad, competencia del tribunal de origen, garantías procesales básicas, ausencia de decisiones locales incompatibles y orden público internacional del foro.</li>
  <li>No se limita a sentencias: también actos jurídicos, documentos públicos, laudos arbitrales, jurisdicción voluntaria, estados civiles, adopciones, matrimonios, divorcios, poderes y certificaciones extranjeras.</li>
</ul>
<div class="callout yellow"><p><b>Diferencia entre fuentes.</b> El apunte oficial ordena la disciplina en <b>tres</b> sectores. En su clase del 06/08, el apunte de Lukas y Tomás habla de <b>cuatro</b> materias: agrega «la nacionalidad y condición de los extranjeros». En sus clases del 22/09 y 24/09 vuelve a la tríada. Aquí se sigue el apunte oficial.</p></div>`
      },
      {
        id: 'articulacion', grupo: 'Cap. 1. Introducción', titulo: 'III. Articulación sistemática de los tres sectores (párrs. 18-21)',
        html: `
<p>Los sectores están unidos, pero no deben confundirse: cada uno responde a una pregunta distinta y, a veces, se suceden en orden. El apunte lo muestra con un ejemplo.</p>
<div class="card"><b>El caso de la batería</b><p>Un consumidor chileno compra en Chile una batería externa fabricada por una empresa china. La usa normalmente en su domicilio, explota, provoca un incendio y le causa lesiones graves y la destrucción de varios bienes.</p></div>
<h3 data-sub="ar-preguntas">Las tres preguntas del caso</h3>
<table class="tabla">
  <tr><th>Sector</th><th>Pregunta en el caso</th><th>Lo que todavía no decide</th></tr>
  <tr><td>Competencia judicial internacional</td><td>¿Puede demandar en Chile (compra, uso y daño ocurrieron aquí) o debe hacerlo en China (donde está el fabricante)?</td><td>Si la empresa es responsable y cuánto debe pagar.</td></tr>
  <tr><td>Derecho aplicable</td><td>Aun demandando en Chile, ¿la responsabilidad se rige por el derecho chileno, el chino u otro? El factor podría ser el lugar del daño, el de comercialización, el domicilio del demandado o la protección del consumidor.</td><td>Que el tribunal sea chileno <b>no</b> significa que aplique derecho chileno.</td></tr>
  <tr><td>Eficacia extraterritorial</td><td>Si demanda en China y gana, ¿puede ejecutar esa sentencia sobre bienes de la empresa en Chile?</td><td>No se vuelve a discutir, en principio, toda la responsabilidad: se revisa si la sentencia cumple los requisitos, normalmente por exequátur.</td></tr>
</table>
<h3 data-sub="ar-complemento">Complemento (Lukas y Tomás)</h3>
<ul>
  <li>En la práctica profesional, los tres sectores son obstáculos que se superan en orden: primero la potestad del tribunal, luego el derecho sustantivo y al final la eficacia de lo resuelto.</li>
  <li>Su ejemplo: si una empresa británica domiciliada en Londres contrata en esa ciudad con un chileno, el tribunal chileno en principio carecería de competencia si todos los factores están afuera. Si la empresa tiene domicilio en Chile, ese factor basta para que el tribunal chileno se declare competente.</li>
</ul>`
      },
      {
        id: 'globalizacion', grupo: 'Cap. 1. Introducción', titulo: 'IV. Globalización económica y el DIPr (párrs. 22-27)',
        html: `
<p>Desde la segunda mitad del siglo XX la globalización económica se aceleró. Bajaron las barreras a la circulación de bienes, personas, capitales y datos. Resultado: una <b>sociedad abierta</b>, interconectada y dependiente de relaciones transfronterizas.</p>
<h3 data-sub="gl-transporte">Transporte de pasajeros, mercancías y datos (párrs. 23-25)</h3>
<div class="grid dos">
  <div class="card"><b>Pasajeros</b><p>El jumbo jet y la desregulación aérea abarataron los viajes largos: nació el turismo internacional masivo.</p></div>
  <div class="card"><b>Mercancías</b><p>El contenedor estandarizó la carga, bajó costos y tiempos portuarios y amplió los mercados.</p></div>
  <div class="card"><b>Datos</b><p>Internet, las comunicaciones electrónicas y los satélites permiten circular información al instante e integran los mercados financieros.</p></div>
</div>
<h3 data-sub="gl-comercio">Comercio e inversión (párrs. 26-27)</h3>
<ul>
  <li>El comercio internacional creció de forma exponencial. La crisis de 2008-2009 fue un retroceso coyuntural, no su fin.</li>
  <li>Entre 2024 y 2026 hubo guerras, tensiones geopolíticas, disputa arancelaria entre EE. UU. y China y proteccionismo. Aun así, según el apunte, la OMC informó que el volumen del comercio mundial de mercancías creció 4,6 % en 2025 y proyectó una desaceleración para 2026.</li>
  <li>Conclusión del apunte: la globalización no desapareció; entró en una fase más conflictiva, fragmentada y contingente.</li>
  <li>La inversión extranjera directa creció desde la posguerra, sobre todo desde los años noventa, junto con las empresas transnacionales.</li>
</ul>`
      },
      {
        id: 'multicultural', grupo: 'Cap. 1. Introducción', titulo: 'V. DIPr multicultural (párrs. 28-36)',
        html: `
<h3 data-sub="mu-tolerancia">Tolerancia y sus límites (párrs. 28-32)</h3>
<p>La globalización multiplicó las relaciones privadas con elementos extranjeros y formó sociedades multiculturales.</p>
<ul>
  <li><b>Popper:</b> en la sociedad cerrada, tabúes y ritos dominan la vida social; en la <b>sociedad abierta</b>, crece la decisión individual y la reflexión racional sobre costumbres y leyes.</li>
  <li><b>Basedow</b> lleva la idea al DIPr: el aumento de la tolerancia interna se refleja en tolerancia hacia los hábitos de otros pueblos.</li>
  <li><b>Goldschmidt</b> llamó al DIPr el «<b>derecho de la tolerancia</b>»: reconoce situaciones constituidas en el extranjero y acepta diferencias normativas y culturales.</li>
</ul>
<div class="callout red"><p><b>La tolerancia no es absoluta.</b> Los Estados pueden rechazar instituciones extranjeras incompatibles con sus principios fundamentales, mediante el <b>orden público internacional</b> y las <b>normas de policía</b> o internacionalmente imperativas (el apunte cita a Habermas).</p></div>
<div class="grid dos">
  <div class="card"><b>Familia y sucesiones</b><p>Repudio unilateral, poligamia, matrimonios sin capacidad y consentimiento básicos, rechazo a la maternidad subrogada, reglas sucesorias que dejan en desventaja injustificada a ciertos herederos.</p></div>
  <div class="card"><b>Ámbito económico</b><p>Libre competencia, acceso al mercado, reglas antimonopólicas y protección de trabajadores, consumidores y partes débiles.</p></div>
</div>
<h3 data-sub="mu-identidad">De la homogeneización al multiculturalismo (párrs. 33-36)</h3>
<ul>
  <li>Al principio se pensó que la globalización traería homogeneización mundial y una sociedad cosmopolita. El apunte califica ese diagnóstico de «bastante ingenuo».</li>
  <li>La globalización de los mercados muchas veces <b>intensificó</b> las identidades locales: lo primero que vino fue el multiculturalismo (cierta literatura prefiere hablar de «deslocalización»).</li>
  <li>Después, el individualismo dio lugar a la política de la identidad, que puede enriquecer la vida social, pero también fragmentarla.</li>
  <li>Desafío: el DIPr debe permitir que personas, bienes, decisiones y relaciones familiares circulen entre fronteras, y a la vez fijar límites. Es una herramienta para administrar la convivencia entre diversidad cultural, integración económica y pluralismo normativo.</li>
</ul>`
      },
      {
        id: 'sociedad-abierta', grupo: 'Cap. 1. Introducción', titulo: 'VI. Sociedad abierta, autonomía privada y DIPr contemporáneo (párrs. 37-46)',
        html: `
<h3 data-sub="sa-foco">Del Estado a los particulares (párrs. 37-40)</h3>
<div class="grid dos">
  <div class="card"><b>Formulación clásica</b><p>El DIPr delimitaba la soberanía: decía cuándo se aplicaba la ley del foro y cuándo una extranjera. Protegía el ordenamiento nacional.</p></div>
  <div class="card"><b>Escenario contemporáneo</b><p>El foco pasa a los particulares: un marco previsible, estable y confiable para actuar más allá de las fronteras.</p></div>
</div>
<ul>
  <li>Cambio de método: además de una perspectiva <b>retrospectiva</b> (resolver el conflicto ya producido), una <b>prospectiva</b>: dar certeza <i>ex ante</i>, antes de contratar, invertir, casarse o constituir una sociedad.</li>
  <li>Como enseña <b>Hayek</b> (citado por el apunte), los privados suelen estar en mejor posición que el Estado para ver los riesgos de una operación transfronteriza y elegir el régimen que les conviene.</li>
</ul>
<h3 data-sub="sa-autonomia">Autonomía de la voluntad, law shopping y forum shopping (párrs. 41-44)</h3>
<ul>
  <li>La autonomía cumple una <b>función ordenadora</b>: las partes reducen la incertidumbre pactando ley aplicable, tribunal, solución de controversias, riesgos, garantías y ejecución.</li>
  <li><b>Law shopping</b> (elegir o configurar la relación para someterla a un derecho) y <b>forum shopping</b> (elegir estratégicamente el tribunal o mecanismo) no son necesariamente abusivos: pueden ser planificación legítima.</li>
  <li>La autonomía ya no se limita al contrato comercial: aparece en sociedades, finanzas, propiedad intelectual, cesión de créditos, garantías mobiliarias, representación, sucesiones y regímenes matrimoniales. Es una <b>técnica general</b> de coordinación.</li>
  <li>Surgen formas no estatales: lex mercatoria, principios contractuales transnacionales, contratos modelo, cláusulas estándar y arbitraje.</li>
</ul>
<h3 data-sub="sa-limites">Límites: entre libertad y control (párrs. 45-46)</h3>
<p>La autonomía no es ilimitada. Siguen vigentes el orden público internacional, las normas internacionalmente imperativas y de policía, las reglas protectoras de consumidores y trabajadores, las restricciones en familia, alimentos, filiación, matrimonio o sucesiones y el debido proceso mínimo.</p>
<div class="callout"><p>El DIPr contemporáneo vive una <b>tensión entre regulación privada y pública</b>: entre libertad y control, apertura y protección, coordinación internacional y defensa de valores básicos del foro.</p></div>`
      },
      {
        id: 'fuentes', grupo: 'Cap. 2. Fuentes', titulo: 'Fuentes del DIPr chileno (párrs. 47-51)',
        html: `
<p>La regulación chilena del DIPr es <b>extremadamente dispersa</b>. Sus fuentes se ordenan en tres categorías.</p>
<div class="flow"><div class="node">(i) Estatal<small>normas internas</small></div><div class="arrow">+</div><div class="node">(ii) Convencional<small>tratados ratificados</small></div><div class="arrow">+</div><div class="node">(iii) Lex mercatoria<small>práctica del comercio</small></div></div>
<h3 data-sub="fu-estatal">48. DIPr estatal</h3>
<p>No hay un código único. Las reglas están repartidas en la CPR, el CC, el COT, el CPC, el Código de Comercio y leyes especiales. Cubren los tres sectores y, además, arbitraje comercial internacional y cooperación jurídica internacional.</p>
<h3 data-sub="fu-convencional">49-50. DIPr convencional y Código de Bustamante</h3>
<p>Tratados ratificados por Chile: el <b>Código de Bustamante (CDIPr)</b>, convenciones interamericanas sobre exhortos, prueba e información del derecho extranjero, la Convención de Nueva York (CNY), la CISG, la Convención de La Haya sobre Apostilla y tratados de familia, adopción, alimentos, sustracción de menores, arbitraje y cooperación judicial.</p>
<div class="grid dos">
  <div class="card"><b>Qué es el CDIPr</b><p>Tratado de vocación panamericana. Tiene dos partes: la <b>Convención de La Habana</b>, que le da vida, y el <b>Código</b>, que va como anexo.</p></div>
  <div class="card"><b>Sus problemas</b><p>Varios Estados americanos no lo suscribieron o ratificaron. No siempre da soluciones uniformes: deja margen a los Estados. Ej.: su art. 7 permite que cada Estado rija el estado civil y la capacidad por nacionalidad o por domicilio.</p></div>
</div>
<p>En Chile, su aplicación está muy restringida por la <b>reserva general</b> hecha al ratificarlo:</p>
<div class="cita">«Ante el Derecho Chileno y con relación a los conflictos de leyes que se produzcan entre la legislación chilena y alguna extranjera, los preceptos de la legislación actual o futura de Chile prevalecerán sobre dicho Código en caso de desacuerdo entre unos y otros».<span class="fuente">Reserva de Chile al CDIPr (apunte oficial, nota 22)</span></div>
<table class="tabla">
  <tr><th>Situación</th><th>¿Se aplica el CDIPr?</th></tr>
  <tr><td>El derecho chileno tiene una regla positiva aplicable</td><td>No: prevalece la ley chilena.</td></tr>
  <tr><td>Vacío legal</td><td>Puede operar.</td></tr>
  <tr><td>El derecho chileno remite a tratados o principios internacionales</td><td>Puede operar.</td></tr>
  <tr><td>Como criterio doctrinal</td><td>Sí: la Corte Suprema lo ha usado como expresión de principios generales del derecho internacional, incluso cuando no era formalmente aplicable.</td></tr>
</table>
<p class="small">Fallos que cita el apunte para este uso: CS, 24 de abril de 1959, «Avilez Jara y Bader Roux»; CS, 29 de mayo de 1964, «Bangert con Grob»; CS, 2 de diciembre de 2024, Rol 55.432-2024, «Germel Stewart Lainee Herrera».</p>
<h3 data-sub="fu-mercatoria">51. Lex mercatoria</h3>
<ul>
  <li>No viene del legislador ni de un tratado, sino de la <b>práctica constante, pública y uniforme</b> de los operadores del comercio internacional.</li>
  <li>Son normas materiales consuetudinarias, desarrolladas espontáneamente. En sentido estricto, solo los usos formados en el comercio global son verdaderamente <b>anacionales</b>.</li>
  <li>Su valor: soluciones adaptadas al tráfico mercantil internacional.</li>
  <li>Su límite: su eficacia práctica depende del reconocimiento de tribunales, árbitros o partes. El Estado puede intervenir si su aplicación es contraria al orden público o impone una carga excesiva e injusta a una parte.</li>
</ul>`
      }
    ],

    interactivos: [
      {
        id: 'sector', titulo: '¿Qué sector del DIPr?', seccion: 'sectores',
        descripcion: 'Para cada pregunta, elige a cuál de los tres sectores pertenece.',
        montar: function (el) {
          var casos = [
            ['¿Pueden los tribunales chilenos conocer de la demanda contra el fabricante chino?', 'c', 'Es la cuestión previa: si el tribunal está habilitado para conocer.'],
            ['El tribunal chileno ya es competente: ¿la responsabilidad se rige por el derecho chileno o por el chino?', 'd', 'Es la selección del derecho que rige el fondo.'],
            ['Una sentencia china condenó al fabricante: ¿puede ejecutarse sobre sus bienes en Chile?', 'e', 'Es la eficacia en Chile de una decisión extranjera, normalmente por exequátur.'],
            ['¿Produce efectos en Chile una adopción constituida en el extranjero?', 'e', 'El tercer sector también comprende estados civiles y actos constituidos afuera, no solo sentencias.'],
            ['¿Qué factor de conexión usa la norma: domicilio, nacionalidad o lugar del daño?', 'd', 'Los factores de conexión son la herramienta de las normas de conflicto, que determinan el derecho aplicable.'],
            ['¿Hay un «conflicto de jurisdicción» porque varios Estados tienen conexiones plausibles con la disputa?', 'c', 'La competencia judicial internacional resuelve los conflictos de jurisdicción.']
          ];
          var et = { c: 'Competencia judicial internacional', d: 'Derecho aplicable', e: 'Eficacia extraterritorial' };
          var i = 0, ok = 0;
          function pintar() {
            if (i >= casos.length) { el.innerHTML = '<div class="resultado ok"><b>Resultado: ' + ok + ' de ' + casos.length + '.</b> <button class="btn sec" id="re">Repetir</button></div>'; el.querySelector('#re').onclick = function () { i = 0; ok = 0; pintar(); }; return; }
            var c = casos[i];
            el.innerHTML = '<p class="small">Pregunta ' + (i + 1) + ' de ' + casos.length + '</p><p style="font-size:18px;font-weight:700">' + c[0] + '</p><div class="opciones-chip">' + Object.keys(et).map(function (k) { return '<button data-v="' + k + '">' + et[k] + '</button>'; }).join('') + '</div><div id="fb"></div>';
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
        id: 'bateria', titulo: 'El caso de la batería, paso a paso', seccion: 'articulacion',
        descripcion: 'El ejemplo del apunte: recorre los tres sectores en orden y mira qué decide cada uno.',
        montar: function (el) {
          var pasos = [
            ['1. Competencia judicial internacional', '¿Ante qué tribunales demanda el consumidor? ¿Chile (compra, uso y daño aquí) o China (sede del fabricante)?', 'Todavía no se sabe si la empresa es responsable ni cuánto debe pagar.'],
            ['2. Derecho aplicable', 'Supón que demanda en Chile. ¿La responsabilidad se rige por el derecho chileno, el chino u otro régimen?', 'Que el tribunal sea chileno no obliga a aplicar derecho chileno: hay que buscar la norma de conflicto y su factor de conexión.'],
            ['3. Eficacia extraterritorial', 'Ahora supón que demandó en China y ganó. ¿Puede cobrar sobre bienes de la empresa en Chile?', 'No se discute de nuevo toda la responsabilidad: se revisa si la sentencia cumple los requisitos para ser reconocida, normalmente por exequátur.']
          ];
          var i = 0;
          function pintar() {
            var p = pasos[i];
            el.innerHTML = '<div class="card"><div class="kicker">' + p[0] + '</div><p style="font-size:17px;font-weight:700">' + p[1] + '</p><p class="small">' + p[2] + '</p></div>' +
              '<div style="display:flex;gap:8px;margin-top:10px">' + (i > 0 ? '<button class="btn sec" id="ant">Anterior</button>' : '') + (i < pasos.length - 1 ? '<button class="btn" id="sig">Siguiente sector</button>' : '<button class="btn sec" id="re">Volver al inicio</button>') + '</div>';
            var a = el.querySelector('#ant'), s = el.querySelector('#sig'), r = el.querySelector('#re');
            if (a) a.onclick = function () { i--; pintar(); };
            if (s) s.onclick = function () { i++; pintar(); };
            if (r) r.onclick = function () { i = 0; pintar(); };
          }
          pintar();
        }
      },
      {
        id: 'bustamante', titulo: '¿Se aplica el Código de Bustamante?', seccion: 'fuentes',
        descripcion: 'Situaciones ilustrativas. Decide si el CDIPr opera en Chile, considerando la reserva general.',
        montar: function (el) {
          var casos = [
            ['Un juez chileno debe resolver un punto que la ley chilena regula expresamente, y el CDIPr da otra solución.', 'n', 'Por la reserva general, la legislación chilena actual o futura prevalece en caso de desacuerdo.'],
            ['No hay ninguna norma chilena sobre el punto discutido.', 's', 'Ante un vacío legal, el CDIPr puede operar.'],
            ['La Corte Suprema busca un principio general del derecho internacional en un caso en que el CDIPr no es formalmente aplicable.', 's', 'La Corte lo ha usado como criterio doctrinal, como expresión de principios generales (p. ej., «Bangert con Grob»).'],
            ['Una ley chilena dictada después de la ratificación contradice al CDIPr.', 'n', 'La reserva alcanza a la legislación «actual o futura» de Chile.']
          ];
          var et = { s: 'Puede operar', n: 'No se aplica' };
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
      { tipo: 'alternativas', seccion: 'nociones', sub: 'no-concepto', enunciado: 'Según el apunte oficial, ¿en qué dos hechos fundamentales se basa el desarrollo del DIPr?', opciones: ['La pluralidad de ordenamientos jurídicos y la necesidad de seguridad jurídica de los actores privados', 'La soberanía de los Estados y la igualdad entre ellos', 'La codificación decimonónica y el método savigniano', 'La existencia de un derecho mundial uniforme y su aplicación por tribunales internacionales'], correcta: 0, explicacion: 'Párr. 1: (a) pluralidad de ordenamientos divergentes; (b) necesidad de los privados de seguridad jurídica.' },
      { tipo: 'vf', seccion: 'nociones', sub: 'no-concepto', enunciado: 'Para el apunte, un ordenamiento jurídico completo y uniforme a nivel mundial es una meta realista a mediano plazo.', respuesta: false, explicacion: 'Es una visión utópica: solo se pueden reducir las divergencias uniformando áreas específicas y hasta cierto punto.' },
      { tipo: 'alternativas', seccion: 'nociones', sub: 'no-objeto', enunciado: '¿Cuál es el objeto del DIPr según el apunte oficial?', opciones: ['La regulación de las situaciones jurídicas privadas con elementos transfronterizos', 'La regulación de las relaciones entre Estados soberanos', 'La extradición y la cooperación penal internacional', 'La regulación de la nacionalidad de las personas'], correcta: 0, explicacion: 'Párr. 2. Las relaciones entre Estados son materia del derecho internacional público.' },
      { tipo: 'vf', seccion: 'nociones', sub: 'no-objeto', enunciado: 'El apunte considera que la expresión «conflicto de leyes» es algo desafortunada, porque en sentido estricto esos conflictos no existen.', respuesta: true, explicacion: 'Nota 4: al final, solo una legislación da la solución, después de aplicar la norma de conflicto.' },
      { tipo: 'alternativas', seccion: 'nociones', sub: 'no-denominacion', enunciado: '¿Por qué el apunte prefiere hablar de «elementos transfronterizos» y no de «elementos internacionales»?', opciones: ['Para distinguir claramente las relaciones privadas que cruzan fronteras de las relaciones jurídicas entre Estados', 'Porque «internacional» solo se usa para tratados', 'Porque el CDIPr usa esa palabra', 'Porque la Corte Suprema lo exige'], correcta: 0, explicacion: 'Nota 3: el uso es intencional, para facilitar esa diferencia.' },
      { tipo: 'relacionar', seccion: 'sectores', sub: 'se-competencia', enunciado: 'Relaciona cada sector con la pregunta que responde.', pares: [['Competencia judicial internacional', '¿Puede conocer este tribunal?'], ['Determinación del derecho aplicable', '¿Qué derecho rige el fondo?'], ['Eficacia extraterritorial', '¿Produce efectos aquí lo resuelto en el extranjero?']], explicacion: 'Párr. 14 del apunte.' },
      { tipo: 'vf', seccion: 'sectores', sub: 'se-competencia', enunciado: 'La competencia judicial internacional se identifica con las reglas internas que reparten la competencia entre tribunales nacionales.', respuesta: false, explicacion: 'Párr. 6: su función es anterior y más amplia: delimitar la potestad jurisdiccional del Estado frente a relaciones conectadas con varios ordenamientos.' },
      { tipo: 'alternativas', seccion: 'sectores', sub: 'se-derecho', enunciado: '¿Cómo opera ordinariamente la determinación del derecho aplicable?', opciones: ['Mediante normas de conflicto que, con un factor de conexión, remiten al ordenamiento que regula el fondo', 'Aplicando siempre la ley del tribunal que conoce', 'Mediante el exequátur', 'Aplicando el CDIPr en todos los casos'], correcta: 0, explicacion: 'Párr. 10. Hoy conviven además normas materiales, de policía y cláusulas de excepción (párr. 11).' },
      { tipo: 'vf', seccion: 'sectores', sub: 'se-derecho', enunciado: 'Un tribunal chileno competente para conocer de un caso transfronterizo puede tener que aplicar derecho extranjero.', respuesta: true, explicacion: 'Párr. 12: competencia y derecho aplicable son cuestiones distintas.' },
      { tipo: 'alternativas', seccion: 'sectores', sub: 'se-eficacia', enunciado: '¿Qué se revisa, por regla general, en el exequátur?', opciones: ['Si la decisión extranjera cumple requisitos formales y sustantivos, sin revisar íntegramente el fondo', 'Todo el fondo del asunto, como una segunda instancia', 'Solo la traducción del documento', 'Si el juez extranjero aplicó bien su propio derecho'], correcta: 0, explicacion: 'Párr. 15-16: autenticidad, firmeza, competencia de origen, garantías procesales, decisiones incompatibles y orden público.' },
      { tipo: 'vf', seccion: 'sectores', sub: 'se-eficacia', enunciado: 'El tercer sector del DIPr comprende solo sentencias judiciales extranjeras.', respuesta: false, explicacion: 'Párr. 17: también actos, documentos públicos, laudos, jurisdicción voluntaria, estados civiles, adopciones, matrimonios, divorcios, poderes y certificaciones.' },
      { tipo: 'alternativas', seccion: 'articulacion', sub: 'ar-preguntas', enunciado: 'En el caso de la batería, el consumidor demanda en Chile. ¿Qué afirmación es correcta?', opciones: ['Aunque el tribunal chileno sea competente, puede no corresponder aplicar derecho chileno a la responsabilidad', 'Si el tribunal chileno es competente, debe aplicar siempre derecho chileno', 'El tribunal chileno nunca puede conocer, porque el fabricante está en China', 'El caso se resuelve directamente por exequátur'], correcta: 0, explicacion: 'Párr. 20: la competencia no determina el derecho aplicable.' },
      { tipo: 'vf', seccion: 'articulacion', sub: 'ar-preguntas', enunciado: 'Si el consumidor obtiene en China una sentencia condenatoria y quiere ejecutarla en Chile, en principio se vuelve a discutir toda la responsabilidad del fabricante.', respuesta: false, explicacion: 'Párr. 21: se revisa si la sentencia cumple los requisitos para ser reconocida, normalmente por exequátur.' },
      { tipo: 'alternativas', seccion: 'articulacion', sub: 'ar-complemento', enunciado: 'Según el ejemplo del apunte de Lukas y Tomás, ¿qué basta para que un tribunal chileno se declare competente frente a una empresa británica que contrató en Londres con un chileno?', opciones: ['Que la empresa tenga domicilio en Chile', 'Que el contrato esté escrito en español', 'Que el chileno sea el demandante', 'Nada: nunca podría ser competente'], correcta: 0, explicacion: 'El domicilio en Chile es un factor de conexión suficiente, con independencia del lugar de firma.' },
      { tipo: 'alternativas', seccion: 'globalizacion', sub: 'gl-transporte', enunciado: '¿Qué innovación modificó profundamente el transporte internacional de mercancías, según el apunte?', opciones: ['El contenedor', 'El jumbo jet', 'El telégrafo', 'El ferrocarril transandino'], correcta: 0, explicacion: 'Párr. 24: la estandarización de la carga redujo costos y tiempos portuarios. El jumbo jet transformó el transporte de pasajeros.' },
      { tipo: 'vf', seccion: 'globalizacion', sub: 'gl-comercio', enunciado: 'Para el apunte, las tensiones de 2024-2026 (guerras, disputa arancelaria EE. UU.-China, proteccionismo) pusieron fin a la globalización económica.', respuesta: false, explicacion: 'Párr. 26: entró en una fase más conflictiva, fragmentada y contingente; la OMC informó un crecimiento de 4,6 % del comercio de mercancías en 2025.' },
      { tipo: 'alternativas', seccion: 'multicultural', sub: 'mu-tolerancia', enunciado: '¿Quién describió al DIPr como el «derecho de la tolerancia»?', opciones: ['Werner Goldschmidt', 'Karl Popper', 'Joseph Story', 'Friedrich Hayek'], correcta: 0, explicacion: 'Párr. 30. Popper desarrolló la idea de sociedad abierta; Basedow la proyectó al DIPr.' },
      { tipo: 'alternativas', seccion: 'multicultural', sub: 'mu-tolerancia', enunciado: '¿Mediante qué mecanismos puede un Estado rechazar instituciones extranjeras incompatibles con sus principios fundamentales?', opciones: ['El orden público internacional y las normas de policía o internacionalmente imperativas', 'El exequátur y la apostilla', 'La lex mercatoria y los contratos modelo', 'El forum shopping'], correcta: 0, explicacion: 'Párr. 31: la tolerancia del DIPr no es absoluta.' },
      { tipo: 'vf', seccion: 'multicultural', sub: 'mu-identidad', enunciado: 'Según el apunte, lo primero que siguió a la globalización fue una homogeneización cosmopolita de las identidades.', respuesta: false, explicacion: 'Párr. 34: el primer fenómeno fue el multiculturalismo; la globalización muchas veces intensificó las identidades locales.' },
      { tipo: 'alternativas', seccion: 'sociedad-abierta', sub: 'sa-foco', enunciado: '¿Qué cambio metodológico describe el apunte en el DIPr contemporáneo?', opciones: ['Sumar a la perspectiva retrospectiva una prospectiva, que dé certeza antes de actuar', 'Abandonar las normas de conflicto', 'Aplicar siempre la ley del foro', 'Eliminar la autonomía de la voluntad'], correcta: 0, explicacion: 'Párr. 39: en una sociedad abierta la certeza ex ante gana importancia.' },
      { tipo: 'vf', seccion: 'sociedad-abierta', sub: 'sa-autonomia', enunciado: 'Para el apunte, el law shopping y el forum shopping son siempre conductas abusivas.', respuesta: false, explicacion: 'Párr. 42: en sentido neutro pueden ser planificación jurídica legítima, dentro de los márgenes de los ordenamientos involucrados.' },
      { tipo: 'alternativas', seccion: 'sociedad-abierta', sub: 'sa-limites', enunciado: '¿Cuál de estos NO es, según el apunte, un mecanismo que limita la autonomía privada en el DIPr?', opciones: ['La lex mercatoria', 'El orden público internacional', 'Las reglas protectoras de consumidores y trabajadores', 'Las exigencias mínimas del debido proceso'], correcta: 0, explicacion: 'Párr. 45. La lex mercatoria es una forma normativa no estatal que reduce la centralidad de las normas de conflicto (párr. 44).' },
      { tipo: 'relacionar', seccion: 'fuentes', sub: 'fu-estatal', enunciado: 'Relaciona cada fuente con su origen.', pares: [['DIPr estatal', 'Normas internas dictadas por el legislador chileno'], ['DIPr convencional', 'Tratados ratificados por Chile'], ['Lex mercatoria', 'Práctica constante, pública y uniforme de los comerciantes']], explicacion: 'Párrs. 47-51.' },
      { tipo: 'vf', seccion: 'fuentes', sub: 'fu-estatal', enunciado: 'Chile tiene un código único de derecho internacional privado.', respuesta: false, explicacion: 'Párr. 48: las reglas están dispersas en la CPR, el CC, el COT, el CPC, el Código de Comercio y leyes especiales.' },
      { tipo: 'alternativas', seccion: 'fuentes', sub: 'fu-convencional', enunciado: '¿Qué efecto tiene la reserva general de Chile al Código de Bustamante?', opciones: ['La legislación chilena, actual o futura, prevalece sobre el Código en caso de desacuerdo', 'El Código prevalece sobre toda ley chilena', 'El Código solo se aplica a asuntos penales', 'Chile no quedó obligado por ninguna norma del Código'], correcta: 0, explicacion: 'Párr. 50 y nota 22. El CDIPr puede operar ante vacíos, por remisión o como criterio doctrinal.' },
      { tipo: 'alternativas', seccion: 'fuentes', sub: 'fu-convencional', enunciado: '¿De qué dos partes se compone el CDIPr?', opciones: ['La Convención de La Habana y el Código, que va como anexo', 'La Convención de Nueva York y su protocolo', 'Un preámbulo y un reglamento', 'Una parte general y una ley modelo de la CNUDMI'], correcta: 0, explicacion: 'Párr. 50.' },
      { tipo: 'vf', seccion: 'fuentes', sub: 'fu-convencional', enunciado: 'Según el apunte, el CDIPr no siempre ofrece soluciones uniformes: por ejemplo, su art. 7 deja a cada ordenamiento decidir si el estado civil y la capacidad se rigen por la nacionalidad o el domicilio.', respuesta: true, explicacion: 'Nota 21 del apunte.' },
      { tipo: 'alternativas', seccion: 'fuentes', sub: 'fu-mercatoria', enunciado: '¿De qué depende normalmente la eficacia práctica de la lex mercatoria?', opciones: ['Del reconocimiento que le otorguen los tribunales estatales, los árbitros o las propias partes', 'De su ratificación por el Congreso', 'De su publicación en el Diario Oficial', 'De que la CNUDMI la apruebe'], correcta: 0, explicacion: 'Párr. 51: su carácter anacional no excluye del todo la intervención del Estado.' },

      { tipo: 'oral', seccion: 'nociones', sub: 'no-concepto', enunciado: 'Explique el concepto, el objeto y la denominación del derecho internacional privado.', puntos: ['Clave hacia el derecho privado de los asuntos globales en un mundo multijurisdiccional.', 'Dos hechos: pluralidad de ordenamientos y necesidad de seguridad jurídica de los privados.', 'Objeto: situaciones privadas con elementos transfronterizos; crítica a «conflicto de leyes».', 'Internacional por el elemento extranjero (no relaciones entre Estados); privado por los particulares, aunque toca áreas públicas.', 'Uso intencional de «transfronterizo».'], norma: 'Apunte oficial, párrs. 1-3' },
      { tipo: 'oral', seccion: 'sectores', sub: 'se-competencia', enunciado: 'Explique los tres sectores del DIPr y cómo se articulan, con el ejemplo de la batería.', puntos: ['Competencia judicial internacional: cuestión previa; conflictos de jurisdicción.', 'Derecho aplicable: normas de conflicto y factores de conexión; el tribunal competente puede aplicar derecho extranjero.', 'Eficacia extraterritorial: exequátur y su control limitado; también actos y estados civiles.', 'Ejemplo: consumidor chileno y batería china; las tres preguntas en orden.', 'Diferencia: Lukas y Tomás hablan una vez de cuatro materias (condición de extranjeros).'], norma: 'Apunte oficial, párrs. 4-21' },
      { tipo: 'oral', seccion: 'multicultural', sub: 'mu-tolerancia', enunciado: '¿Por qué se dice que el DIPr es el «derecho de la tolerancia» y cuáles son sus límites?', puntos: ['Globalización y sociedades multiculturales.', 'Popper (sociedad abierta), Basedow (tolerancia hacia otros pueblos), Goldschmidt («derecho de la tolerancia»).', 'Límites: orden público internacional y normas de policía.', 'Ejemplos en familia y sucesiones (repudio, poligamia, maternidad subrogada) y en lo económico (libre competencia, partes débiles).', 'Del ideal cosmopolita al multiculturalismo y la política de la identidad.'], norma: 'Apunte oficial, párrs. 28-36' },
      { tipo: 'oral', seccion: 'sociedad-abierta', sub: 'sa-autonomia', enunciado: 'Explique el papel de la autonomía privada en el DIPr contemporáneo y sus límites.', puntos: ['Del Estado a los particulares; perspectiva prospectiva y certeza ex ante.', 'Hayek: los privados conocen mejor sus riesgos.', 'Función ordenadora: ley aplicable, foro, garantías; law shopping y forum shopping no son necesariamente abusivos.', 'Expansión más allá del contrato y formas no estatales (lex mercatoria, arbitraje).', 'Límites: orden público, normas imperativas, partes débiles, familia, debido proceso; tensión libertad-control.'], norma: 'Apunte oficial, párrs. 37-46' },
      { tipo: 'oral', seccion: 'fuentes', sub: 'fu-convencional', enunciado: 'Explique las fuentes del DIPr chileno y la aplicación del Código de Bustamante en Chile.', puntos: ['Dispersión; tres categorías: estatal, convencional y lex mercatoria.', 'Estatal: CPR, CC, COT, CPC, Código de Comercio, leyes especiales.', 'Convencional: CDIPr (Convención de La Habana + Código), CNY, CISG, Apostilla, convenciones interamericanas.', 'Problemas del CDIPr y reserva general: prevalece la ley chilena actual o futura; opera ante vacíos, remisiones o como criterio doctrinal (Bangert con Grob).', 'Lex mercatoria: usos anacionales; eficacia según reconocimiento; límite del orden público.'], norma: 'Apunte oficial, párrs. 47-51' }
    ]
  });
})();
