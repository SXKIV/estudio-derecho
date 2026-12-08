/* Unidad 14 — Arbitraje comercial internacional I (Parte Especial).
   Fuente: apunte oficial «Curso de Derecho Internacional Privado. Parte Especial» (2026), Capítulo Sexto,
   I-VIII (párrs. 682-789). Los apuntes de Lukas y Tomás no cubren estas clases. Orden y numeración: los del
   apunte oficial. */
(function () {
  Estudio.registrarUnidad({
    id: 'pe9', numero: 14, bloque: 'Parte Especial',
    titulo: 'Arbitraje comercial internacional I',
    resumen: 'Definición, ventajas y desventajas del arbitraje comercial internacional y su relación con el DIPr. Regulación: costumbre, Convención de Nueva York, Ley Modelo CNUDMI y Ley 19.971 (LACI), reglamentos y soft law (IBA). Arbitraje ad hoc e institucional. Ámbito de la LACI: arbitrabilidad (arts. 229-230 COT), comercialidad amplia (art. 2 g) e internacionalidad (art. 1). Principios: intervención mínima y sede, pro arbitri, no discriminación, Kompetenz-Kompetenz, autonomía, imparcialidad y debido proceso. Acuerdo arbitral: art. 7 LACI y art. II CNY, compromiso y cláusula compromisoria, separabilidad, ley aplicable (SulAmérica), sumisión tácita, redacción y extensión a terceros.',
    lecturas: 'Apunte oficial del curso, Capítulo Sexto (Arbitraje comercial internacional), I-VIII, párrs. 682-789. El apunte se apoya, entre otros, en Gaillard, Born (2021), Redfern y Hunter (2015), Picand y Coulon, Puga Vial y Basedow. Normas: Ley 19.971 (LACI), Convención de Nueva York de 1958 (CNY), Ley Modelo CNUDMI (1985 y 2006), arts. 229-230 COT. Fallos: SulAmérica con Enesa (Court of Appeal inglesa, 2012); Enka con Chubb (Corte Suprema inglesa, 2020); C con D (2007). Los apuntes de Lukas y Tomás no cubren estas clases. El orden y la numeración siguen el apunte oficial.',

    glosario: [
      { termino: 'Arbitraje comercial internacional', definicion: 'Método de solución de controversias en que se entrega a uno o más árbitros un conflicto, actual o futuro, nacido de un acuerdo arbitral y conectado, actual o potencialmente, con varios ordenamientos nacionales. Los árbitros ejercen jurisdicción: el laudo es jurisdiccional.', fuente: 'Apunte oficial, párrs. 684-685', seccion: 'ar-nociones', sub: 'ar-definicion', alias: ['arbitraje internacional', 'aci'] },
      { termino: 'Convención de Nueva York (CNY)', definicion: 'Convención de 1958 sobre reconocimiento y ejecución de sentencias arbitrales extranjeras. Casi universal: los Estados se obligan a reconocer acuerdos arbitrales y laudos extranjeros, a cambio de conservar su soberanía en la regulación de la jurisdicción.', fuente: 'Apunte oficial, párrs. 697-698', seccion: 'ar-regulacion', sub: 'ar-di', alias: ['cny', 'convencion de nueva york de 1958'] },
      { termino: 'LACI (Ley 19.971)', definicion: 'Ley chilena de 2004 sobre arbitraje comercial internacional. Copia la Ley Modelo CNUDMI de 1985. Los tribunales la han considerado ley procesal, de aplicación in actum.', fuente: 'Apunte oficial, párrs. 701-703', seccion: 'ar-regulacion', sub: 'ar-laci', alias: ['laci', 'ley 19.971', 'ley de arbitraje comercial internacional', 'ley modelo cnudmi'] },
      { termino: 'Arbitraje institucional', definicion: 'Arbitraje administrado por una institución especializada que publica sus reglas de procedimiento (CCI, LCIA, SIAC; en Chile, el CAM). Se opone al arbitraje ad hoc, en que los árbitros se eligen para el caso, sin institución.', fuente: 'Apunte oficial, párrs. 710-713', seccion: 'ar-regulacion', sub: 'ar-clases', alias: ['arbitraje ad hoc', 'cam', 'centro de arbitraje y mediacion'] },
      { termino: 'Arbitrabilidad', definicion: 'Aptitud de una materia para ser resuelta por árbitros. Se rige por la ley de la sede. En Chile, arbitraje prohibido: alimentos y separación de bienes (art. 229 COT), causas criminales, de policía local, con fiscal judicial y entre representante y representado (art. 230 COT).', fuente: 'Apunte oficial, párrs. 715-718', seccion: 'ar-ambito', sub: 'ar-arbitrabilidad', alias: ['inarbitrabilidad', 'arbitraje prohibido'] },
      { termino: 'Internacionalidad del arbitraje', definicion: 'Art. 1 N°3 LACI: el arbitraje es internacional si las partes tienen establecimientos en Estados distintos; si la sede o el lugar de cumplimiento sustancial (o del vínculo más estrecho) está fuera del Estado de sus establecimientos; o si pactan que el asunto se relaciona con más de un Estado.', fuente: 'Apunte oficial, párrs. 722-736', seccion: 'ar-ambito', sub: 'ar-internacionalidad', alias: ['arbitraje internacional art. 1', 'internacionalidad ficticia'] },
      { termino: 'Sede del arbitraje', definicion: 'Concepto jurídico, no físico: la jurisdicción elegida por las partes a la que se vincula el arbitraje. Es una sola y fija la lex arbitri y los tribunales que asisten y controlan (en Chile, el Presidente de la Corte de Apelaciones y la Corte de Apelaciones).', fuente: 'Apunte oficial, párrs. 738-742', seccion: 'ar-principios', sub: 'ar-intervencion', alias: ['sede', 'lugar del arbitraje', 'lex arbitri'] },
      { termino: 'Principio pro arbitri', definicion: 'Favor por el arbitraje: legal, interpretativo (validation principle), competencial (en duda, remitir al arbitraje) y del fallo (presunción de validez del laudo).', fuente: 'Apunte oficial, párr. 748', seccion: 'ar-principios', sub: 'ar-proarbitri', alias: ['pro arbitri', 'favor arbitri', 'pro arbitraje'] },
      { termino: 'Kompetenz-Kompetenz', definicion: 'El tribunal arbitral puede decidir sobre su propia competencia, incluso sobre la existencia o validez del acuerdo arbitral (art. 16 N°1 LACI). También se llama competencia de la competencia.', fuente: 'Art. 16 N°1 LACI; apunte oficial, párr. 751 y nota 294', seccion: 'ar-principios', sub: 'ar-kk', alias: ['competencia de la competencia', 'kompetenz kompetenz'] },
      { termino: 'Acuerdo de arbitraje', definicion: 'Acuerdo por el que las partes someten a arbitraje todas o algunas controversias, surgidas o futuras, de una relación jurídica contractual o no. Puede ser cláusula de un contrato o acuerdo independiente; debe constar por escrito (art. 7 LACI).', fuente: 'Art. 7 LACI; apunte oficial, VIII.A', seccion: 'ar-acuerdo', sub: 'ar-ac-definicion', alias: ['acuerdo arbitral', 'convenio arbitral'] },
      { termino: 'Cláusula compromisoria', definicion: 'Contrato por el que las partes sustraen asuntos de la justicia ordinaria y se obligan a designar después al árbitro, de común acuerdo o, en subsidio, por el juez. En el compromiso, en cambio, el árbitro se designa al celebrarlo.', fuente: 'Apunte oficial, párrs. 759-760', seccion: 'ar-acuerdo', sub: 'ar-ac-formas', alias: ['compromiso', 'clausula arbitral'] },
      { termino: 'Separabilidad', definicion: 'Ficción por la que la cláusula arbitral es independiente del contrato: la nulidad del contrato no acarrea por sí sola la de la cláusula (art. 16 N°1 LACI). Así el propio tribunal arbitral resuelve sobre la ineficacia del contrato.', fuente: 'Apunte oficial, párrs. 765-766', seccion: 'ar-acuerdo', sub: 'ar-separabilidad', alias: ['autonomia de la clausula arbitral', 'separability'] },
      { termino: 'SulAmérica con Enesa', definicion: 'Court of Appeal inglesa, 16 de mayo de 2012. Fijó la investigación en tres etapas para la ley del acuerdo arbitral: elección expresa, elección implícita y, en su defecto, la ley con el vínculo más cercano y real.', fuente: 'Apunte oficial, párr. 770', seccion: 'ar-acuerdo-ley', sub: 'ar-ac-ley', alias: ['sulamerica', 'three-stage enquiry'] },
      { termino: 'Teoría del grupo de empresas', definicion: 'El acuerdo arbitral firmado por una sociedad puede vincular a otras del mismo grupo que participaron en el contrato o que, como realidad económica única, consintieron implícitamente. Es una hipótesis de extensión a terceros no signatarios.', fuente: 'Apunte oficial, párr. 789 a. ii.', seccion: 'ar-acuerdo-ley', sub: 'ar-terceros', alias: ['grupo de empresas', 'terceros no signatarios', 'extension del acuerdo arbitral'] }
    ],

    secciones: [
      {
        id: 'ar-nociones', grupo: 'Cap. 6. Arbitraje comercial internacional', titulo: 'I–III. Definición, ventajas y método del DIPr (párrs. 682-694)',
        html: `
<p>El arbitraje es un ámbito <b>autónomo</b>, con lógica, fuentes y métodos propios (Gaillard). Se estudia en DIPr por su estrecho vínculo con la contratación transfronteriza.</p>
<h3 data-sub="ar-definicion">Definición (párrs. 684-685)</h3>
<p>Método de solución de controversias en que se entrega a uno o más árbitros un problema, actual o futuro, nacido de un <b>acuerdo arbitral</b> y conectado con <b>varios ordenamientos</b>. Los árbitros ejercen <b>jurisdicción</b>: el laudo es jurisdiccional, no un «equivalente jurisdiccional».</p>
<ul>
  <li><b>Conectado con varios ordenamientos</b>: actores de culturas distintas, varios tribunales que intervienen, derechos de varios países y posibles procesos paralelos.</li>
  <li><b>Basado en la autonomía privada</b>: amplia arbitrabilidad, lex arbitri dispositiva, discrecionalidad y recursos restringidos.</li>
  <li><b>Régimen especial</b> de la lex arbitri frente al arbitraje doméstico.</li>
</ul>
<h3 data-sub="ar-ventajas">Ventajas y desventajas (párrs. 686-691)</h3>
<p>En lo doméstico, el arbitraje es una alternativa. En lo internacional, es el método <b>por antonomasia</b>: lo excepcional es ir a la justicia nacional.</p>
<div class="grid dos">
  <div class="card g"><b>Para las partes</b><ul><li>Rapidez (no siempre).</li><li>Flexibilidad procesal.</li><li>Justicia personalizada y especializada.</li><li>Confidencialidad.</li><li>Ejecución directa del laudo en países de la CNY.</li><li>Neutralidad.</li></ul></div>
  <div class="card g"><b>Para los Estados</b><ul><li>Industria de resolución de controversias.</li><li>Menos gasto público.</li><li>Protege el libre emprendimiento.</li></ul></div>
  <div class="card r"><b>Desventajas</b><ul><li>Falta de transparencia.</li><li>Sin imperio: necesita a los tribunales estatales.</li><li>Costos altos (no hay gratuidad), aunque puede convenir más que perder utilidades.</li></ul></div>
</div>
<h3 data-sub="ar-metodologia">El DIPr en el arbitraje (párrs. 692-694)</h3>
<p>El arbitraje plantea los cuatro problemas del DIPr: foro apropiado, derecho aplicable, reconocimiento y ejecución del laudo (CNY) y cooperación internacional (exhortos para cautelares o prueba).</p>
<ul>
  <li><b>Se supera la visión simple</b> «fondo = contrato; procedimiento = ley de la sede»: pueden aplicarse otros derechos (sociedad, insolvencia, mercado de valores), la frontera entre fondo y procedimiento varía (prescripción, carga de la prueba) y la elección de ley puede estar limitada.</li>
  <li><b>Calificación</b>: el árbitro no tiene lex fori; puede calificar según cualquier derecho o en forma autónoma. Los jueces no revisan esa decisión, salvo el orden público.</li>
</ul>`
      },
      {
        id: 'ar-regulacion', grupo: 'Cap. 6. Arbitraje comercial internacional', titulo: 'IV–V. Regulación y clases de arbitraje (párrs. 695-714)',
        html: `
<h3 data-sub="ar-di">Derecho internacional público (párrs. 695-699)</h3>
<ul>
  <li><b>Costumbre</b>: el acceso a la justicia es parte del estándar mínimo de trato a los extranjeros; frustrar el arbitraje pactado puede ser denegación de justicia, sobre todo si una parte es estatal. La <b>inmunidad</b> limita la arbitrabilidad, pero es renunciable.</li>
  <li><b>Convención de Nueva York de 1958</b>: casi universal y fuente de obligaciones <i>erga omnes partes</i>. Se interpreta en forma <b>autónoma</b> (art. 2 A Ley Modelo 2006, art. 7 N°1 CISG) y <b>pro arbitraje</b>: se excluyen lecturas que frustren su efecto útil.</li>
  <li><b>Otros tratados</b>: regionales (Convención de Panamá de 1976), de derechos humanos y de inversión.</li>
</ul>
<h3 data-sub="ar-laci">Ley nacional: Ley Modelo y LACI (párrs. 700-704)</h3>
<p>La <b>Ley Modelo CNUDMI</b> (1985) es el instrumento legislativo más importante: más de 120 jurisdicciones la siguen. Si las partes nada dicen, la suple por completo.</p>
<ul>
  <li><b>Chile</b>: Ley 19.971 de 2004 (<b>LACI</b>), copia de la Ley Modelo. Para los tribunales es ley procesal: rige in actum.</li>
  <li>Antes, el arbitraje internacional se regía por el COT y el CPC. El ex art. 526 COT (solo chilenos podían ser abogados) llegó a exigir árbitros chilenos; en 1943 el arbitraje internacional era «la manzana prohibida».</li>
  <li>Se buscó hacer de Santiago un centro de arbitraje (el CAM), pero la LACI no aumentó mucho el número de arbitrajes.</li>
</ul>
<table class="tabla">
  <tr><th>Enmiendas de 2006 a la Ley Modelo</th><th>Contenido</th></tr>
  <tr><td>Art. 2 A</td><td>Interpretación según su origen internacional y uniformidad: mirar fallos de otras jurisdicciones.</td></tr>
  <tr><td>Art. 7</td><td>Basta demostrar la intención de arbitrar: se elimina la solemnidad.</td></tr>
  <tr><td>Art. 17 (cap. IV A)</td><td>Régimen amplio de medidas provisionales, ejecutables en el extranjero.</td></tr>
</table>
<p class="small">La LACI sigue el texto de 1985: su art. 7 exige escrituración (nota 297).</p>
<h3 data-sub="ar-reglamentos">Reglamentos y soft law (párrs. 705-707)</h3>
<p>Los <b>reglamentos</b> son verdaderos códigos de procedimiento (CCI 2021, CNUDMI 2013, CAM 2006). Regulan también lo que la ley ignora: <i>joinder</i>, audiencias virtuales, <i>discovery</i>.</p>
<p>El <b>soft law</b> de la IBA es casi vinculante en la práctica:</p>
<ul>
  <li><b>Directrices sobre conflictos de intereses (2024)</b>: listas por colores como indicadores de falta de independencia e imparcialidad.</li>
  <li><b>Reglas sobre prueba (2020)</b>: acercan common law y civil law («fertilización cruzada»). Ejemplos: el <i>Redfern schedule</i> para la exhibición de documentos y la presentación de testigos y peritos junto a los escritos, con contrainterrogatorio en una audiencia única.</li>
  <li><b>Directrices sobre representación de parte (2013)</b>: menor aceptación.</li>
</ul>
<div class="callout yellow"><b>Colores de las listas IBA.</b> El apunte habla primero de banderas «verdes, naranjas o rojas» y luego describe una «lista amarilla» como la intermedia (párr. 707 a.).</div>
<h3 data-sub="ar-clases">Clases de arbitraje (párrs. 708-714)</h3>
<p>Hay arbitraje comercial, de inversiones (Convenio de Washington), deportivo (TAS), de propiedad intelectual (OMPI), entre otros. En el comercial internacional, el <b>acuerdo arbitral es condición sine qua non</b>: no hay arbitraje forzoso.</p>
<div class="grid dos">
  <div class="card"><b>Ad hoc</b><p>Árbitros elegidos para el caso, o todo arbitraje no institucional.</p></div>
  <div class="card"><b>Institucional</b><p>Administrado por una institución que publica reglas: SCC, SIAC, ICC, AAA, LCIA, SCAI, HKIAC, DIS, CIETAC; en Chile, el CAM. Cuidan la legitimidad del arbitraje y su reputación.</p></div>
</div>
<div class="cita">«Cuando una disposición de esta ley, excepto el artículo 28, deje a las partes la facultad de decidir libremente sobre un asunto, esa facultad entraña la de autorizar a un tercero, incluida una institución, a que adopte esa decisión.»<span class="fuente">Art. 2 d) LACI</span></div>`
      },
      {
        id: 'ar-ambito', grupo: 'Cap. 6. Arbitraje comercial internacional', titulo: 'VI. Ámbito de aplicación de la LACI (párrs. 715-736)',
        html: `
<h3 data-sub="ar-arbitrabilidad">Arbitrabilidad (párrs. 715-718)</h3>
<p>Se rige por la <b>ley de la sede</b>. Con sede en Chile, hay que mirar el COT; el art. 1 N°5 LACI deja a salvo las leyes que excluyen ciertas materias del arbitraje. Si se designa árbitro en una materia prohibida, la designación es <b>nula absolutamente</b> (arts. 1466 y 1682 CC).</p>
<table class="tabla">
  <tr><th>Arbitraje prohibido en Chile</th><th>Norma</th></tr>
  <tr><td>Alimentos; separación de bienes entre cónyuges</td><td>Art. 229 COT</td></tr>
  <tr><td>Causas criminales y de policía local</td><td>Art. 230 COT</td></tr>
  <tr><td>Causas en que debe oírse al fiscal judicial</td><td>Arts. 230 y 357 COT</td></tr>
  <tr><td>Causas entre un representante legal y su representado</td><td>Art. 230 COT</td></tr>
</table>
<p>Ejemplo: si se resiste en Chile un laudo dictado en Argentina por inarbitrabilidad, el juez chileno mira si la <b>ley argentina</b> prohíbe arbitrar esa materia (párr. 718).</p>
<h3 data-sub="ar-comercialidad">Comercialidad (párrs. 719-721)</h3>
<p>«Comercial» se entiende en sentido <b>amplio</b> (art. 2 g) LACI): no se aplica el art. 3 del Código de Comercio. Incluye suministro, distribución, construcción, consultoría, ingeniería, licencias, inversión, banca, seguros, transporte. En suma, cualquier actividad económica con fines de lucro de entes privados (Puga Vial).</p>
<p>Pero los <b>actos de consumo</b> no son comerciales: no van a arbitraje comercial internacional.</p>
<h3 data-sub="ar-internacionalidad">Internacionalidad (párrs. 722-736)</h3>
<p>Chile sigue un sistema <b>dualista</b>: regula distinto el arbitraje doméstico y el internacional (otros, como México, son monistas). La internacionalidad exige un ámbito <b>territorial</b> (sede en Chile: art. 1 N°2, salvo arts. 8, 9, 35 y 36) y uno <b>material</b> (art. 1 N°3):</p>
<table class="tabla">
  <tr><th>Supuesto</th><th>Ejemplo del apunte</th></tr>
  <tr><td>a) Establecimientos en Estados distintos</td><td>Una parte en Santiago y otra en Buenos Aires.</td></tr>
  <tr><td>b) i) Sede fuera del Estado de los establecimientos</td><td>Dos argentinos con sede en Santiago.</td></tr>
  <tr><td>b) ii) Cumplimiento sustancial (50% + 1) o vínculo más estrecho fuera de ese Estado</td><td>Dos chilenos con sede en Santiago y obligaciones que se cumplen en el extranjero.</td></tr>
  <tr><td>c) Pacto expreso de que el asunto se relaciona con más de un Estado</td><td>Solo con otro elemento de internacionalidad.</td></tr>
</table>
<ul>
  <li><b>Sede</b>: concepto jurídico. Sin sede la cláusula es <b>patológica</b> y no produce sus efectos, salvo que la fije el tribunal o la institución.</li>
  <li><b>Internacionalidad ficticia</b>: la historia de la ley rechaza que la mera declaración de las partes haga internacional el arbitraje, porque permitiría eludir el COT y el CPC.</li>
  <li>La Corte Suprema mira varios elementos (nacionalidad, domicilio, negociación, celebración, ejecución…). Picand y Coulon admiten el pacto para obligaciones <b>no sustanciales</b> que se cumplen fuera de Chile.</li>
</ul>`
      },
      {
        id: 'ar-principios', grupo: 'Cap. 6. Arbitraje comercial internacional', titulo: 'VII. Principios (párrs. 737-758)',
        html: `
<h3 data-sub="ar-intervencion">Intervención mínima del Estado y sede (párrs. 737-747)</h3>
<p>Art. 5 LACI: ningún tribunal interviene salvo que la ley lo disponga. Se manifiesta en la <b>remisión al arbitraje</b> (art. 8), en las causales taxativas de <b>nulidad</b> y en el <b>reconocimiento</b> sin revisar el fondo. El comportamiento de los árbitros solo se cuestiona por queja disciplinaria, no por recurso de queja (nota 288).</p>
<p><b>La sede</b> es jurídica, no física: el juicio puede desarrollarse en varios países, pero la sede es <b>una</b> y la eligen las partes. Determina la <b>lex arbitri</b> y los <b>tribunales de asistencia y control</b>. Desatender la sede elegida sería romper la palabra dada.</p>
<p>El arbitraje no es un sistema ajeno al Estado: los árbitros suelen aplicar un derecho estatal, y el Estado fija la arbitrabilidad, la anulación, las normas imperativas y la ejecución (Basedow).</p>
<table class="tabla">
  <tr><th>Tribunal chileno</th><th>Funciones (art. 6 LACI)</th></tr>
  <tr><td>Presidente de la Corte de Apelaciones</td><td>Medidas cautelares (art. 9), nombramiento de árbitros (art. 11), recusación (art. 13), cesación del mandato (art. 14) y revisión de la competencia (art. 16 N°3).</td></tr>
  <tr><td>Corte de Apelaciones</td><td>Recurso de nulidad (art. 34).</td></tr>
  <tr><td>Tribunal competente</td><td>Asistencia en la prueba (art. 27).</td></tr>
  <tr><td>Corte Suprema</td><td>Reconocimiento y ejecución de laudos extranjeros.</td></tr>
</table>
<p>Las partes <b>no pueden ampliar</b> las facultades de los tribunales: las causales de intervención son numerus clausus (párr. 747).</p>
<h3 data-sub="ar-proarbitri">Pro arbitri y no discriminación (párrs. 748-750)</h3>
<div class="grid dos">
  <div class="card"><b>Favor legal</b><p>El Estado reconoce el arbitraje.</p></div>
  <div class="card"><b>Favor interpretativo</b><p>Preferir la solución que más aplique el arbitraje (validation principle).</p></div>
  <div class="card"><b>Favor competencial</b><p>Art. II CNY: en caso de duda, remitir al arbitraje.</p></div>
  <div class="card"><b>Favor del fallo</b><p>Presunción de validez del laudo; quien alega su invalidez debe probarla.</p></div>
</div>
<p><b>No discriminación</b>: el laudo internacional recibe el mismo trato que el doméstico. Es el objetivo principal de la CNY, que incluye los laudos «no nacionales».</p>
<h3 data-sub="ar-kk">Kompetenz-Kompetenz y autonomía de la voluntad (párrs. 751-754)</h3>
<div class="cita">«El tribunal arbitral estará facultado para decidir acerca de su propia competencia, incluso sobre las excepciones relativas a la existencia o a la validez del acuerdo de arbitraje.»<span class="fuente">Art. 16 N°1 LACI</span></div>
<p>El principio nació en un fallo alemán de 1955 (nota 295). La controversia puede ser extracontractual; si hay contrato con cláusula, ambos acuerdos son independientes.</p>
<p><b>Autonomía</b>: las partes deciden casi todo; la ley suple su silencio («a falta de acuerdo», «salvo acuerdo en contrario»). Límites: arbitrabilidad, forma del acuerdo, debido proceso, revisión del laudo y oposición a su ejecución.</p>
<h3 data-sub="ar-debido">Imparcialidad y debido proceso (párrs. 755-758)</h3>
<ul>
  <li>El árbitro debe estar libre de presiones; las implicancias y recusaciones generan su incompetencia subjetiva.</li>
  <li>El arbitraje no escapa del art. 19 N°3 CPR.</li>
  <li>Art. 18 LACI: «Deberá tratarse a las partes con igualdad y darse a cada una de ellas plena oportunidad de hacer valer sus derechos».</li>
  <li>Su infracción permite pedir la nulidad (art. 34 N°2 a) ii) LACI) u oponerse a la ejecución (art. V(1)(b) CNY).</li>
</ul>`
      },
      {
        id: 'ar-acuerdo', grupo: 'Cap. 6. Arbitraje comercial internacional', titulo: 'VIII.A–E. El acuerdo arbitral (párrs. 759-766)',
        html: `
<h3 data-sub="ar-ac-definicion">Definición (art. 7 LACI y art. II CNY)</h3>
<div class="cita">«El "acuerdo de arbitraje" es un acuerdo por el que las partes deciden someter a arbitraje todas las controversias o ciertas controversias que hayan surgido o puedan surgir entre ellas respecto de una determinada relación jurídica, contractual o no contractual. El acuerdo de arbitraje podrá adoptar la forma de una cláusula compromisoria incluida en un contrato o la forma de un acuerdo independiente.»<span class="fuente">Art. 7 N°1 LACI</span></div>
<ul>
  <li><b>Por escrito</b> (art. 7 N°2): documento firmado, intercambio de cartas, télex u otros medios, o demanda y contestación en que una parte afirma el acuerdo y la otra no lo niega. También vale la <b>referencia</b> a un documento con cláusula arbitral.</li>
  <li><b>Art. II CNY</b>: los Estados reconocen el acuerdo por escrito, y el tribunal remite a las partes al arbitraje salvo que el acuerdo sea nulo, ineficaz o inaplicable.</li>
  <li>La LACI sigue el texto de 1985; el art. 7 también se usa para defender los pactos de sumisión en Chile (nota 298).</li>
</ul>
<h3 data-sub="ar-ac-formas">Compromiso y cláusula compromisoria (párrs. 759-760)</h3>
<p>En los negocios internacionales se habla solo de «acuerdo»; la distinción es didáctica. Consejo práctico: copiar la cláusula tipo de la institución elegida (nota 300).</p>
<div class="grid dos">
  <div class="card"><b>Compromiso</b><p>Se sustrae el asunto a la justicia ordinaria y se <b>designa al árbitro</b> en el mismo acto.</p><p class="small">Efecto negativo: excepción de compromiso o litispendencia (art. 303 N°6 y N°3 CPC); si no se alega, sumisión tácita a la justicia ordinaria. Efecto positivo: el árbitro conoce; el compromiso es ley para las partes (art. 1545 CC).</p></div>
  <div class="card"><b>Cláusula compromisoria</b><p>Contrato innominado que obliga a <b>designar después</b> al árbitro: de común acuerdo o, en subsidio, por el juez. Más flexible; el compromiso es intuito personae (nota 301).</p></div>
</div>
<h3 data-sub="ar-ac-requisitos">Requisitos y alcance (párrs. 761-764)</h3>
<div class="grid dos">
  <div class="card"><b>Existencia</b><p>Voluntad, objeto, causa y solemnidad (escrito).</p></div>
  <div class="card"><b>Validez</b><p>Consentimiento sin vicios, objeto lícito, causa lícita y capacidad.</p></div>
</div>
<p><b>Ámbito objetivo</b>: qué disputas cubre («todas las que surjan del contrato o guarden relación con él»; Fiona Trust, 2007). <b>Ámbito subjetivo</b>: a quiénes obliga; en general, solo a los firmantes.</p>
<h3 data-sub="ar-separabilidad">Autonomía de la cláusula arbitral (párrs. 765-766)</h3>
<div class="cita">«…una cláusula compromisoria que forme parte de un contrato se considerará como un acuerdo independiente de las demás estipulaciones del contrato. La decisión del tribunal arbitral de que el contrato es nulo no entrañará ipso jure la nulidad de la cláusula compromisoria.»<span class="fuente">Art. 16 N°1 LACI</span></div>
<p>Es una <b>ficción</b>: así, el propio tribunal arbitral resuelve si el contrato es nulo o ineficaz, y se protege la tutela arbitral efectiva.</p>`
      },
      {
        id: 'ar-acuerdo-ley', grupo: 'Cap. 6. Arbitraje comercial internacional', titulo: 'VIII.F–I. Ley del acuerdo, sumisión tácita, redacción y terceros (párrs. 767-789)',
        html: `
<h3 data-sub="ar-ac-ley">¿Qué ley rige el acuerdo arbitral? (párrs. 767-781)</h3>
<p>Como es autónomo, las partes pueden elegirle una ley distinta a la del contrato. Pero casi siempre solo eligen la ley del contrato. Y la ley del acuerdo decide su validez.</p>
<div class="flow"><div class="node">1. Elección expresa</div><div class="arrow">→</div><div class="node">2. Elección implícita</div><div class="arrow">→</div><div class="node y">3. Vínculo más cercano y real</div></div>
<p class="small">Investigación en tres etapas de SulAmérica con Enesa (Court of Appeal inglesa, 2012). En las etapas 2 y 3 hay dos respuestas, recogidas de forma pareja por la jurisprudencia comparada.</p>
<div class="grid dos">
  <div class="card"><b>Ley del contrato principal</b><ul><li>Separabilidad no es dépeçage: sirve solo para que el tribunal decida su competencia (art. 16).</li><li>Contratantes razonables eligen una ley para todo el contrato (Enka con Chubb, 2020; Sonatrach, 2001).</li><li>Enfoque pragmático: menos incertidumbre y costos.</li></ul></div>
  <div class="card"><b>Ley de la sede</b><ul><li>Art. V CNY y arts. 34 y 36 LACI: a falta de elección, la validez se juzga por la ley del país del laudo.</li><li>Son dos relaciones distintas: fondo y mecanismo de solución.</li><li>Neutralidad.</li><li>La sede es el centro de gravedad: coherencia con la lex arbitri y laudo ejecutable.</li><li>Recursos del foro (C con D, 2007).</li></ul></div>
</div>
<h3 data-sub="ar-ac-tacita">Sumisión tácita y redacción del acuerdo (párrs. 782-785)</h3>
<div class="cita">«Se considerará que la parte que prosiga el arbitraje conociendo que no se ha cumplido alguna disposición de esta ley de la que las partes puedan apartarse o algún requisito del acuerdo de arbitraje y no exprese su objeción a tal incumplimiento sin demora injustificada o, si se prevé un plazo para hacerlo, dentro de ese plazo, ha renunciado a su derecho a objetar.»<span class="fuente">Art. 4 LACI</span></div>
<p>Si no se alega la incompetencia o litispendencia al comienzo, hay <b>sumisión tácita</b> al tribunal arbitral: aplicación de los actos propios.</p>
<p><b>Un buen acuerdo</b> dice: intención clara de arbitrar en forma única y definitiva; objeto (la jurisprudencia chilena acepta fórmulas genéricas, pero ni muy genéricas ni muy detalladas, que pueden ser patológicas); sede; número de árbitros (si no se dice, son <b>tres</b>, más caro); idioma; derecho aplicable a la controversia y al acuerdo; arbitraje ad hoc o institucional; reglamento.</p>
<h3 data-sub="ar-terceros">Extensión a terceros no signatarios (párrs. 786-789)</h3>
<p>Regla: el acuerdo solo obliga a quienes lo consintieron. Pero a veces conviene extenderlo, para evitar laudos contradictorios o ineficaces. Lo decide el <b>tribunal arbitral</b> (Kompetenz-Kompetenz); prueba quien lo alega.</p>
<table class="tabla">
  <tr><th>Hipótesis</th><th>Idea</th></tr>
  <tr><td>Actos propios y estoppel</td><td>El tercero actuó como parte: cumplió deberes o aprovechó derechos del contrato.</td></tr>
  <tr><td>Grupo de empresas</td><td>Sociedades del grupo que participaron en el contrato o consintieron implícitamente.</td></tr>
  <tr><td>Levantamiento del velo</td><td>La parte es una fachada para ocultar la responsabilidad del tercero (p. ej., en fusiones).</td></tr>
  <tr><td>Sucesión</td><td>¿Se transmite a los herederos la obligación de arbitrar?</td></tr>
</table>`
      }
    ],

    interactivos: [
      {
        id: 'internacional', titulo: '¿Es internacional el arbitraje? ¿Se aplica la LACI?', seccion: 'ar-ambito',
        descripcion: 'Elige dónde están los establecimientos, la sede y el cumplimiento. Muestra la respuesta según el art. 1 LACI y el apunte (párrs. 722-736).',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Establecimientos de las partes</label><select id="e"><option value="cl">Ambas en Chile</option><option value="ar">Ambas en Argentina</option><option value="d">En Estados distintos</option></select></div>' +
            '<div class="campo"><label>Sede del arbitraje</label><select id="s"><option value="cl">Santiago</option><option value="x">Extranjero (p. ej., Ginebra)</option><option value="n">No se fijó</option></select></div>' +
            '<div class="campo"><label>Cumplimiento sustancial</label><select id="c"><option value="in">En el Estado de los establecimientos</option><option value="out">Fuera de ese Estado</option></select></div>' +
            '<div class="campo"><label>Pacto de internacionalidad</label><select id="p"><option value="n">No</option><option value="s">Sí</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var e = el.querySelector('#e').value, s = el.querySelector('#s').value, c = el.querySelector('#c').value, p = el.querySelector('#p').value, r = [], tipo, txt;
            if (s === 'n') {
              el.querySelector('#out').innerHTML = '<div class="resultado mal"><b>Cláusula patológica.</b> Sin sede no se producen los efectos positivo y negativo del acuerdo, salvo que la fije el tribunal arbitral o la institución según su reglamento; si no, conocen los tribunales ordinarios (párr. 728).</div>';
              return;
            }
            if (e === 'd') r.push('a) establecimientos en Estados distintos');
            if ((e === 'cl' && s === 'x') || (e === 'ar' && s === 'cl')) r.push('b) i) sede fuera del Estado de los establecimientos');
            if (e !== 'd' && c === 'out') r.push('b) ii) cumplimiento sustancial fuera de ese Estado');
            if (r.length) { tipo = 'ok'; txt = 'Es internacional por: ' + r.join('; ') + '.'; }
            else if (p === 's') { tipo = 'mal'; txt = 'Solo hay un pacto: la internacionalidad ficticia no se admite. El pacto (letra c) sirve si hay otro elemento, como obligaciones no sustanciales que se cumplen fuera de Chile (párrs. 733-736).'; }
            else { tipo = 'mal'; txt = 'No es internacional: es un arbitraje doméstico, regido por el COT y el CPC.'; }
            var ley = s === 'cl' ? (tipo === 'ok' ? 'Con sede en Chile se aplica toda la LACI (art. 1 N°2).' : '') : 'Con sede en el extranjero, de la LACI solo se aplican los arts. 8, 9, 35 y 36; el arbitraje se rige por la lex arbitri de la sede (art. 1 N°2).';
            el.querySelector('#out').innerHTML = '<div class="resultado ' + tipo + '"><b>' + txt + '</b> ' + ley + '</div>';
          }
          el.querySelectorAll('select').forEach(function (x) { x.onchange = calc; }); calc();
        }
      },
      {
        id: 'arbitrable', titulo: '¿Puede ir a arbitraje comercial internacional con sede en Chile?', seccion: 'ar-ambito',
        descripcion: 'Clasifica cada materia según el apunte (párrs. 715-721).',
        montar: function (el) {
          var casos = [
            ['Un juicio de alimentos entre padres que viven en Chile y en Perú.', 'p', 'Arbitraje prohibido: art. 229 COT.'],
            ['El cobro de una compraventa internacional de cobre entre empresas.', 'a', 'Materia comercial y arbitrable.'],
            ['Una licencia de patente industrial entre una empresa chilena y una alemana.', 'a', 'La LACI califica las licencias como comerciales, en un sentido más amplio que el art. 3 del Código de Comercio (párr. 721).'],
            ['El reclamo de un consumidor por un celular defectuoso comprado por internet.', 'c', 'Los actos de consumo no son comerciales para estos efectos (párr. 720).'],
            ['Una querella por estafa en un negocio internacional.', 'p', 'Causa criminal: art. 230 COT.'],
            ['La separación de bienes entre cónyuges de distinta nacionalidad.', 'p', 'Arbitraje prohibido: art. 229 COT.']
          ];
          var et = { a: 'Arbitrable', p: 'Arbitraje prohibido', c: 'No es comercial' };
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
        id: 'leyacuerdo', titulo: '¿Qué ley rige el acuerdo arbitral?', seccion: 'ar-acuerdo-ley',
        descripcion: 'Elige qué pactaron las partes. Muestra la etapa de SulAmérica y las dos respuestas del apunte (párrs. 767-781).',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Ley elegida para el acuerdo arbitral</label><select id="a"><option value="n">No</option><option value="s">Sí, en forma expresa</option></select></div>' +
            '<div class="campo"><label>Ley elegida para el contrato</label><select id="c"><option value="s">Sí (p. ej., ley inglesa)</option><option value="n">No</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var a = el.querySelector('#a').value, c = el.querySelector('#c').value, o;
            if (a === 's') o = ['ok', 'Etapa 1: la ley elegida para el acuerdo.', 'Como el acuerdo es autónomo, puede regirse por una ley distinta a la del contrato (párr. 768).'];
            else if (c === 's') o = ['ok', 'Etapa 2: elección implícita. Hay dos respuestas.', '<b>Ley del contrato</b>: contratantes razonables eligen una ley para todo (Enka con Chubb, 2020). <b>Ley de la sede</b>: el art. V CNY y los arts. 34 y 36 LACI usan la ley del país del laudo a falta de elección expresa para el acuerdo; además, neutralidad y coherencia con la lex arbitri.'];
            else o = ['ok', 'Etapa 3: la ley con el vínculo más cercano y real.', 'Normalmente la sede: es el centro de gravedad del acuerdo y determina los recursos contra el laudo (C con D, 2007).'];
            el.querySelector('#out').innerHTML = '<div class="resultado ' + o[0] + '"><b>' + o[1] + '</b> ' + o[2] + '</div>';
          }
          el.querySelectorAll('select').forEach(function (x) { x.onchange = calc; }); calc();
        }
      }
    ],

    preguntas: [
      { tipo: 'vf', seccion: 'ar-nociones', sub: 'ar-definicion', enunciado: 'Según el apunte, el laudo arbitral es un equivalente jurisdiccional, porque los árbitros no ejercen jurisdicción.', respuesta: false, explicacion: 'Párr. 684: los árbitros ejercen jurisdicción y el laudo es jurisdiccional.' },
      { tipo: 'alternativas', seccion: 'ar-nociones', sub: 'ar-definicion', enunciado: '¿Por qué se estudia el arbitraje comercial internacional en DIPr, si es un ámbito autónomo?', opciones: ['Por su estrecho vínculo con la contratación transfronteriza', 'Porque es una rama del derecho procesal chileno', 'Porque lo exige el CDIPr', 'Porque solo resuelve conflictos de leyes'], correcta: 0, explicacion: 'Párrs. 682-683.' },
      { tipo: 'alternativas', seccion: 'ar-nociones', sub: 'ar-ventajas', enunciado: '¿Qué ventaja del arbitraje se relaciona con la Convención de Nueva York?', opciones: ['La ejecución directa del laudo en los países parte, sin exequátur de sentencia', 'La gratuidad', 'La publicidad de los laudos', 'El imperio propio del árbitro'], correcta: 0, explicacion: 'Párr. 688 b.' },
      { tipo: 'relacionar', seccion: 'ar-nociones', sub: 'ar-ventajas', enunciado: 'Relaciona cada rasgo con su categoría.', pares: [['Neutralidad', 'Ventaja para las partes'], ['Reducción del gasto público', 'Ventaja para los Estados'], ['Facultad de imperio restringida', 'Desventaja']], explicacion: 'Párrs. 687-691.' },
      { tipo: 'alternativas', seccion: 'ar-nociones', sub: 'ar-metodologia', enunciado: 'Según el apunte, ¿cómo califica un árbitro internacional?', opciones: ['Puede basarse en cualquier derecho o calificar en forma autónoma: no tiene lex fori', 'Siempre según la ley de la sede', 'Siempre según la ley chilena', 'Según la ley del demandado'], correcta: 0, explicacion: 'Párr. 694.' },
      { tipo: 'vf', seccion: 'ar-regulacion', sub: 'ar-di', enunciado: 'La inmunidad de jurisdicción impide siempre que un Estado sea parte de un arbitraje comercial internacional.', respuesta: false, explicacion: 'Párr. 696: es renunciable.' },
      { tipo: 'alternativas', seccion: 'ar-regulacion', sub: 'ar-di', enunciado: 'Según el apunte, ¿cómo debe interpretarse la Convención de Nueva York?', opciones: ['En forma autónoma y pro arbitraje, considerando su carácter internacional', 'Según el derecho interno de cada juez', 'Restrictivamente, en favor de la jurisdicción estatal', 'Solo según su texto en inglés'], correcta: 0, explicacion: 'Párr. 698.' },
      { tipo: 'alternativas', seccion: 'ar-regulacion', sub: 'ar-laci', enunciado: '¿En qué se basa la Ley 19.971 de 2004 (LACI)?', opciones: ['En la Ley Modelo CNUDMI', 'En el CDIPr', 'En el Código de Procedimiento Civil francés', 'En el Reglamento de la CCI'], correcta: 0, explicacion: 'Párrs. 701 y 703.' },
      { tipo: 'vf', seccion: 'ar-regulacion', sub: 'ar-laci', enunciado: 'Los tribunales chilenos han considerado que la LACI es una ley procesal, que se aplica in actum.', respuesta: true, explicacion: 'Párr. 701.' },
      { tipo: 'alternativas', seccion: 'ar-regulacion', sub: 'ar-reglamentos', enunciado: '¿Qué es el «Redfern schedule»?', opciones: ['Una forma propia del arbitraje internacional de regular la exhibición de documentos', 'Una lista de árbitros', 'Un recurso contra el laudo', 'Una regla de conflicto suiza'], correcta: 0, explicacion: 'Párr. 707 b. i.: no existe en ninguna tradición jurídica; nació en el ámbito transnacional.' },
      { tipo: 'alternativas', seccion: 'ar-regulacion', sub: 'ar-clases', enunciado: '¿Qué dos elementos definen el arbitraje institucional?', opciones: ['La administración por una institución y la publicación de reglas de procedimiento', 'La sede en Chile y la ley chilena', 'Tres árbitros y un idioma', 'La participación de un Estado'], correcta: 0, explicacion: 'Párr. 711.' },
      { tipo: 'vf', seccion: 'ar-regulacion', sub: 'ar-clases', enunciado: 'En el arbitraje comercial internacional puede haber arbitraje forzoso sin acuerdo de las partes.', respuesta: false, explicacion: 'Párr. 709: el acuerdo arbitral es condición sine qua non.' },
      { tipo: 'alternativas', seccion: 'ar-ambito', sub: 'ar-arbitrabilidad', enunciado: 'Se pide ejecutar en Chile un laudo dictado en Argentina y se alega inarbitrabilidad. ¿Qué ley debe mirar el juez chileno, según el apunte?', opciones: ['La ley argentina, porque la arbitrabilidad la rige la ley de la sede', 'Siempre la ley chilena', 'La ley del contrato', 'La CNY, que tiene una lista de materias'], correcta: 0, explicacion: 'Párr. 718.' },
      { tipo: 'alternativas', seccion: 'ar-ambito', sub: 'ar-arbitrabilidad', enunciado: '¿Cuál de estas materias es de arbitraje prohibido en Chile?', opciones: ['Alimentos (art. 229 COT)', 'Distribución comercial', 'Construcción de obras', 'Seguro de crédito'], correcta: 0, explicacion: 'Párr. 717.' },
      { tipo: 'vf', seccion: 'ar-ambito', sub: 'ar-comercialidad', enunciado: 'Para la LACI, «comercial» se define según el art. 3 del Código de Comercio.', respuesta: false, explicacion: 'Párrs. 719-721: es un concepto más amplio (art. 2 g) LACI).' },
      { tipo: 'alternativas', seccion: 'ar-ambito', sub: 'ar-comercialidad', enunciado: '¿Qué controversias quedan fuera del arbitraje comercial internacional por no ser comerciales?', opciones: ['Las de derecho del consumo', 'Las de licencias de marcas', 'Las de consultoría financiera', 'Las de transporte'], correcta: 0, explicacion: 'Párr. 720.' },
      { tipo: 'alternativas', seccion: 'ar-ambito', sub: 'ar-internacionalidad', enunciado: 'Dos empresas argentinas, ambas establecidas en Argentina, fijan la sede del arbitraje en Santiago. ¿Es internacional?', opciones: ['Sí: la sede está fuera del Estado de sus establecimientos', 'No: ambas son argentinas', 'Solo si lo pactan expresamente', 'Solo si aplican la ley chilena'], correcta: 0, explicacion: 'Párr. 729 (art. 1 N°3 b) i) LACI).' },
      { tipo: 'vf', seccion: 'ar-ambito', sub: 'ar-internacionalidad', enunciado: 'Basta que las partes declaren que su arbitraje es internacional para que lo sea.', respuesta: false, explicacion: 'Párrs. 733-734: la internacionalidad ficticia no se admite; se requieren otros elementos.' },
      { tipo: 'alternativas', seccion: 'ar-ambito', sub: 'ar-internacionalidad', enunciado: '¿Qué sistema sigue Chile para regular el arbitraje doméstico y el internacional?', opciones: ['Dualista: los regula en forma diferenciada', 'Monista: una sola regulación', 'Mixto: depende del árbitro', 'Ninguno: no hay ley'], correcta: 0, explicacion: 'Párr. 722.' },
      { tipo: 'alternativas', seccion: 'ar-principios', sub: 'ar-intervencion', enunciado: 'Con sede en Chile, ¿quién resuelve la recusación de un árbitro si no prospera ante el propio tribunal arbitral?', opciones: ['El Presidente de la Corte de Apelaciones', 'La Corte Suprema', 'El juez de letras', 'La institución arbitral siempre'], correcta: 0, explicacion: 'Art. 6 LACI; párr. 745 a. iii.' },
      { tipo: 'vf', seccion: 'ar-principios', sub: 'ar-intervencion', enunciado: 'La sede del arbitraje es el lugar físico donde se celebran las audiencias.', respuesta: false, explicacion: 'Párr. 739: es un concepto jurídico; las audiencias pueden ser en varios países.' },
      { tipo: 'vf', seccion: 'ar-principios', sub: 'ar-intervencion', enunciado: 'Las partes pueden pactar que los tribunales ordinarios tengan más facultades de intervención que las que da la LACI.', respuesta: false, explicacion: 'Párr. 747: las causales de intervención son numerus clausus.' },
      { tipo: 'relacionar', seccion: 'ar-principios', sub: 'ar-proarbitri', enunciado: 'Relaciona cada manifestación del principio pro arbitri.', pares: [['Favor competencial', 'En caso de duda, remitir al arbitraje (art. II CNY)'], ['Favor del fallo', 'Presunción de validez del laudo'], ['Favor interpretativo', 'Validation principle']], explicacion: 'Párr. 748.' },
      { tipo: 'alternativas', seccion: 'ar-principios', sub: 'ar-proarbitri', enunciado: '¿Cuál es la finalidad principal de la CNY, según el texto que cita el apunte?', opciones: ['Evitar que los laudos extranjeros y no nacionales sean discriminados', 'Crear tribunales arbitrales internacionales', 'Unificar el derecho de los contratos', 'Fijar los honorarios de los árbitros'], correcta: 0, explicacion: 'Párr. 750.' },
      { tipo: 'alternativas', seccion: 'ar-principios', sub: 'ar-kk', enunciado: '¿Qué establece el principio Kompetenz-Kompetenz (art. 16 N°1 LACI)?', opciones: ['Que el tribunal arbitral puede decidir sobre su propia competencia', 'Que el juez estatal decide siempre la competencia del árbitro', 'Que la competencia la fija la CNY', 'Que el árbitro debe ser de la nacionalidad de la sede'], correcta: 0, explicacion: 'Art. 16 N°1 LACI.' },
      { tipo: 'alternativas', seccion: 'ar-principios', sub: 'ar-debido', enunciado: 'Si una parte no pudo hacer valer sus derechos en el arbitraje, ¿qué puede hacer?', opciones: ['Pedir la nulidad del laudo o oponerse a su ejecución', 'Apelar ante la Corte Suprema', 'Interponer recurso de queja', 'Nada: el laudo es inatacable'], correcta: 0, explicacion: 'Párr. 758: art. 34 N°2 a) ii) LACI y art. V(1)(b) CNY.' },
      { tipo: 'vf', seccion: 'ar-acuerdo', sub: 'ar-ac-definicion', enunciado: 'Según el art. 7 LACI, hay acuerdo escrito si una parte lo afirma en su demanda y la otra no lo niega en su contestación.', respuesta: true, explicacion: 'Art. 7 N°2 LACI.' },
      { tipo: 'alternativas', seccion: 'ar-acuerdo', sub: 'ar-ac-formas', enunciado: '¿Qué distingue la cláusula compromisoria del compromiso?', opciones: ['En la cláusula, el árbitro se designa después; en el compromiso, al celebrarlo', 'La cláusula no necesita escrito', 'El compromiso solo vale para controversias futuras', 'La cláusula solo vale en arbitraje doméstico'], correcta: 0, explicacion: 'Párrs. 759-760.' },
      { tipo: 'alternativas', seccion: 'ar-acuerdo', sub: 'ar-ac-formas', enunciado: 'Hay compromiso, pero una parte demanda ante el juez ordinario y la otra no opone la excepción. ¿Qué ocurre?', opciones: ['Hay sumisión tácita a la justicia ordinaria', 'El juez debe declararse incompetente de oficio', 'El compromiso se transforma en cláusula compromisoria', 'El proceso es nulo'], correcta: 0, explicacion: 'Párr. 759 a. i.' },
      { tipo: 'alternativas', seccion: 'ar-acuerdo', sub: 'ar-ac-requisitos', enunciado: '¿Qué es el ámbito subjetivo del acuerdo arbitral?', opciones: ['Qué partes quedan obligadas por él', 'Qué disputas cubre', 'Qué ley lo rige', 'Dónde está la sede'], correcta: 0, explicacion: 'Párr. 764.' },
      { tipo: 'vf', seccion: 'ar-acuerdo', sub: 'ar-separabilidad', enunciado: 'Si el tribunal arbitral declara nulo el contrato, la cláusula arbitral es nula de pleno derecho.', respuesta: false, explicacion: 'Art. 16 N°1 LACI; párrs. 765-766.' },
      { tipo: 'alternativas', seccion: 'ar-acuerdo-ley', sub: 'ar-ac-ley', enunciado: 'En SulAmérica con Enesa, ¿cuál es la tercera etapa para determinar la ley del acuerdo arbitral?', opciones: ['La ley con el vínculo más cercano y real', 'La ley del foro', 'La ley del demandado', 'La lex mercatoria'], correcta: 0, explicacion: 'Párr. 770.' },
      { tipo: 'relacionar', seccion: 'ar-acuerdo-ley', sub: 'ar-ac-ley', enunciado: 'Relaciona cada argumento con la tesis que apoya.', pares: [['Contratantes razonables eligen una ley para todo el contrato', 'Ley del contrato principal'], ['Art. V CNY: a falta de elección, ley del país del laudo', 'Ley de la sede'], ['La separabilidad sirve solo para decidir la competencia', 'Ley del contrato principal']], explicacion: 'Párrs. 773-781.' },
      { tipo: 'alternativas', seccion: 'ar-acuerdo-ley', sub: 'ar-ac-tacita', enunciado: 'Si el acuerdo no dice cuántos árbitros habrá, ¿cuántos son, según el apunte?', opciones: ['Tres', 'Uno', 'Dos', 'Los que decida el juez'], correcta: 0, explicacion: 'Párr. 785 b.: por eso se recomienda fijarlo antes.' },
      { tipo: 'vf', seccion: 'ar-acuerdo-ley', sub: 'ar-ac-tacita', enunciado: 'La parte que sigue el arbitraje sabiendo de un incumplimiento y no objeta a tiempo renuncia a su derecho a objetar.', respuesta: true, explicacion: 'Art. 4 LACI; párrs. 782-783.' },
      { tipo: 'alternativas', seccion: 'ar-acuerdo-ley', sub: 'ar-terceros', enunciado: '¿Quién decide si el acuerdo arbitral se extiende a un tercero no signatario?', opciones: ['El tribunal arbitral, por Kompetenz-Kompetenz', 'La Corte Suprema', 'El Presidente de la Corte de Apelaciones', 'La institución arbitral'], correcta: 0, explicacion: 'Párr. 788.' },
      { tipo: 'oral', seccion: 'ar-nociones', sub: 'ar-metodologia', enunciado: 'Defina el arbitraje comercial internacional y explique sus ventajas, desventajas y relación con el DIPr.', puntos: ['Definición; laudo jurisdiccional.', 'Método por antonomasia en lo internacional.', 'Ventajas para partes y Estados; desventajas.', 'Los cuatro problemas del DIPr en el arbitraje; calificación sin lex fori.'], norma: 'Apunte oficial, párrs. 682-694' },
      { tipo: 'oral', seccion: 'ar-regulacion', sub: 'ar-laci', enunciado: '¿Cómo se regula el arbitraje comercial internacional? Explique el papel de la CNY, la Ley Modelo y la LACI.', puntos: ['Costumbre: acceso a la justicia; inmunidad renunciable.', 'CNY: casi universal; interpretación autónoma y pro arbitraje.', 'Ley Modelo y LACI; historia en Chile.', 'Reglamentos y soft law de la IBA.', 'Ad hoc e institucional.'], norma: 'CNY; Ley 19.971' },
      { tipo: 'oral', seccion: 'ar-ambito', sub: 'ar-internacionalidad', enunciado: '¿Cuándo se aplica la LACI? Explique arbitrabilidad, comercialidad e internacionalidad.', puntos: ['Arbitrabilidad por ley de la sede; arts. 229-230 COT.', 'Comercialidad amplia (art. 2 g); exclusión del consumo.', 'Sistema dualista; ámbito territorial (sede).', 'Supuestos del art. 1 N°3; internacionalidad ficticia.'], norma: 'Arts. 1 y 2 LACI; arts. 229-230 COT' },
      { tipo: 'oral', seccion: 'ar-principios', sub: 'ar-intervencion', enunciado: 'Explique los principios del arbitraje comercial internacional.', puntos: ['Intervención mínima (art. 5) y sede; tribunales del art. 6.', 'Pro arbitri y no discriminación.', 'Kompetenz-Kompetenz.', 'Autonomía de la voluntad y sus límites.', 'Imparcialidad y debido proceso (art. 18).'], norma: 'Arts. 5, 6, 16 y 18 LACI' },
      { tipo: 'oral', seccion: 'ar-acuerdo-ley', sub: 'ar-ac-ley', enunciado: 'Explique el acuerdo arbitral: forma, separabilidad, ley aplicable y extensión a terceros.', puntos: ['Art. 7 LACI y art. II CNY.', 'Compromiso y cláusula compromisoria.', 'Separabilidad (art. 16 N°1).', 'SulAmérica; ley del contrato vs. ley de la sede.', 'Sumisión tácita y terceros no signatarios.'], norma: 'Arts. 4, 7 y 16 LACI; art. II CNY' }
    ]
  });
})();
