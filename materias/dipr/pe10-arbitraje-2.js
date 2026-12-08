/* Unidad 15 — Arbitraje comercial internacional II (Parte Especial).
   Fuente: apunte oficial «Curso de Derecho Internacional Privado. Parte Especial» (2026), Capítulo Sexto,
   IX-XII (párrs. 790-878). Los apuntes de Lukas y Tomás no cubren estas clases. Orden y numeración: los del
   apunte oficial. */
(function () {
  Estudio.registrarUnidad({
    id: 'pe10', numero: 15, bloque: 'Parte Especial',
    titulo: 'Arbitraje comercial internacional II',
    resumen: 'Competencia del tribunal arbitral: el gateway problem, Kompetenz-Kompetenz positivo y negativo, procesos paralelos con tribunales estatales y entre tribunales arbitrales; excepción de incompetencia (art. 16 LACI) y sus causales; litispendencia. Derecho aplicable al fondo (art. 28 LACI): rechazo del reenvío, «normas de derecho», equidad, métodos sin elección de ley (envío indirecto y directo) y normas internacionalmente imperativas. Impugnación: la petición de nulidad (art. 34 LACI) y sus causales. Reconocimiento y ejecución de laudos extranjeros: exequátur y doble exequátur, requisitos (art. 35) y oposición (art. 36 LACI y art. V CNY).',
    lecturas: 'Apunte oficial del curso, Capítulo Sexto (Arbitraje comercial internacional), IX-XII, párrs. 790-878. El apunte se apoya, entre otros, en Bermann, Palavecino, el informe de la ILA (2006), Hayward (2017), Seraglini, Picand, Conejero y Vásquez Palma. Normas: arts. 8, 16, 28, 33-36 LACI; arts. II, III y V CNY; arts. 242 y 246 CPC. Fallos: CS, Transpacific Steamship con Euroamérica (1999); CA de Santiago, Rol 613-2019. Los apuntes de Lukas y Tomás no cubren estas clases. El orden y la numeración siguen el apunte oficial.',

    glosario: [
      { termino: 'Gateway problem', definicion: 'Problema de quién decide la competencia del tribunal arbitral cuando una parte la discute: el propio árbitro o un tribunal estatal. Las distintas lecturas de Kompetenz-Kompetenz y la separabilidad hacen que cada país lo resuelva distinto.', fuente: 'Apunte oficial, párrs. 790-793 (Bermann)', seccion: 'ar2-gateway', sub: 'ar2-gw-factores', alias: ['asignacion de competencia'] },
      { termino: 'Kompetenz-Kompetenz negativo', definicion: 'Efecto dirigido al juez estatal: no debe decidir sobre la competencia del tribunal arbitral y debe remitir la cuestión al árbitro. El efecto positivo, dirigido al árbitro, es su facultad de decidir su propia competencia (art. 16 LACI).', fuente: 'Apunte oficial, párrs. 807 y 812', seccion: 'ar2-gateway', sub: 'ar2-gw-estatal', alias: ['efecto negativo', 'kompetenz-kompetenz positivo', 'efecto positivo de kompetenz-kompetenz'] },
      { termino: 'Excepción de incompetencia (art. 16 LACI)', definicion: 'Se opone ante el tribunal arbitral a más tardar al contestar; la de exceso de mandato, apenas surge la materia. Si el árbitro se declara competente como cuestión previa, cualquiera puede pedir al Presidente de la Corte de Apelaciones, en 30 días, que resuelva; su decisión es inapelable.', fuente: 'Art. 16 N°2 y N°3 LACI; apunte oficial, párrs. 816-821', seccion: 'ar2-excepcion', sub: 'ar2-exc-oportunidad', alias: ['incompetencia del tribunal arbitral', 'articulo 16 laci'] },
      { termino: 'Cláusula patológica', definicion: 'Cláusula arbitral contradictoria, incompleta o imprecisa (sobre la institución, la designación de árbitros o el alcance) que, aun válida, no puede desplegar eficacia: es un caso de «ejecución imposible».', fuente: 'Apunte oficial, párrs. 728 y 825 a. iii.', seccion: 'ar2-excepcion', sub: 'ar2-exc-causales', alias: ['clausulas patologicas', 'ejecucion imposible'] },
      { termino: 'Art. 28 LACI', definicion: 'El árbitro aplica las normas de derecho que elijan las partes (derecho sustantivo, no sus normas de conflicto); si no eligen, la ley que determinen las normas de conflicto que estime aplicables; ex aequo et bono solo con autorización expresa; siempre, el contrato y los usos mercantiles.', fuente: 'Art. 28 LACI', seccion: 'ar2-fondo', sub: 'ar2-eleccion', alias: ['articulo 28', 'derecho aplicable al fondo'] },
      { termino: 'Ex aequo et bono', definicion: 'Facultad, conferida expresamente por las partes, de resolver según la equidad y prudencia o como amigable componedor, sin quedar obligado por las normas de derecho.', fuente: 'Art. 28 N°3 LACI; apunte oficial, párrs. 832-833', seccion: 'ar2-fondo', sub: 'ar2-equidad', alias: ['amigable componedor', 'equidad'] },
      { termino: 'Envío indirecto', definicion: 'Sin elección de ley, el árbitro aplica primero una norma de conflicto. Puro: cualquier norma de conflicto que estime aplicable (art. 28 N°2 LACI). Restringido: una norma específica, como el vínculo más estrecho del art. 187 de la ley suiza.', fuente: 'Apunte oficial, párrs. 837-845', seccion: 'ar2-conflicto', sub: 'ar2-envio', alias: ['via indirecta', 'envio indirecto puro', 'envio indirecto restringido'] },
      { termino: 'Envío directo', definicion: 'Sin elección de ley, el árbitro elige directamente el derecho de fondo apropiado, sin pasar por una norma de conflicto. Puro: art. 21 N°1 Reglamento CCI y art. 1496 del código procesal francés; es el más usado. Restringido: con factores objetivos (Reglamento de Milán).', fuente: 'Apunte oficial, párrs. 846-850', seccion: 'ar2-conflicto', sub: 'ar2-envio', alias: ['via directa', 'envio directo puro', 'envio directo restringido'] },
      { termino: 'Elección negativa de ley', definicion: 'En un contrato cuidadosamente negociado sin cláusula de ley, el silencio se entendería como rechazo de todo derecho nacional, y el árbitro aplicaría la lex mercatoria o los principios generales. Se critica por insuficiencia teórica.', fuente: 'Apunte oficial, párr. 854', seccion: 'ar2-conflicto', sub: 'ar2-metodos', alias: ['negative choice of law'] },
      { termino: 'Petición de nulidad (art. 34 LACI)', definicion: 'Único medio para impugnar un laudo dictado en Chile. Se presenta ante la Corte de Apelaciones dentro de tres meses desde que se recibió el laudo. Es de derecho estricto, por causales taxativas, y no es instancia.', fuente: 'Art. 34 LACI; apunte oficial, párrs. 861-862', seccion: 'ar2-nulidad', sub: 'ar2-nul-caracteres', alias: ['recurso de nulidad', 'accion de nulidad', 'articulo 34'] },
      { termino: 'Orden público internacional (arbitraje)', definicion: 'Causal de nulidad y de oposición que el tribunal revisa de oficio. Exige una violación severa de los principios fundamentales chilenos: en lo adjetivo, debido proceso, igualdad de armas, contradicción, imparcialidad, fraude y corrupción; en lo sustantivo, por ejemplo, los daños punitivos.', fuente: 'Apunte oficial, párr. 870', seccion: 'ar2-nulidad', sub: 'ar2-nul-oficio', alias: ['orden publico de chile'] },
      { termino: 'Art. 36 LACI', definicion: 'Motivos taxativos para denegar el reconocimiento o la ejecución de un laudo, dictado en cualquier país: los mismos de la nulidad más que el laudo no sea aún obligatorio o haya sido anulado o suspendido en su país de origen.', fuente: 'Art. 36 LACI; apunte oficial, párr. 877', seccion: 'ar2-ejecucion', sub: 'ar2-ej-oposicion', alias: ['articulo 36', 'oposicion a la ejecucion', 'articulo v cny'] }
    ],

    secciones: [
      {
        id: 'ar2-gateway', grupo: 'Cap. 6. Arbitraje comercial internacional', titulo: 'IX.A. Competencia del tribunal arbitral: el gateway problem (párrs. 790-815)',
        html: `
<div class="cita">«El tribunal al que se someta un litigio sobre un asunto que es objeto de un acuerdo de arbitraje, remitirá a las partes al arbitraje si lo solicita cualquiera de ellas, a más tardar, en el momento de presentar el primer escrito sobre el fondo del litigio, a menos que se compruebe que dicho acuerdo es nulo, ineficaz o de ejecución imposible.»<span class="fuente">Art. 8 N°1 LACI</span></div>
<p>Art. 8 N°2: mientras tanto, se puede iniciar o seguir el arbitraje y dictar el laudo.</p>
<h3 data-sub="ar2-gw-factores">El problema y sus factores (párrs. 790-802)</h3>
<p>El acuerdo arbitral da competencia <b>exclusiva</b> al tribunal arbitral; los jueces solo asisten y supervisan (arts. 5 y 6 LACI). En teoría no habría procesos paralelos. En la práctica sí los hay: entre un juez y un árbitro, y entre dos tribunales arbitrales.</p>
<p>¿Por qué Kompetenz-Kompetenz no se aplica igual en todas partes?</p>
<ul>
  <li><b>Distintas leyes</b> para la validez formal (art. II N°1 CNY como mínimo; el art. VII permite exigir menos: «gold-plating») y material (lex contractus, lex arbitri, lex fori).</li>
  <li>La <b>capacidad</b>: regla semi-uniforme del art. V N°1 a) CNY.</li>
  <li><b>Cómo y cuándo</b> se alega: excepción o defensa; antes, durante o después del arbitraje.</li>
  <li>La <b>lex fori</b>: suspender o terminar el proceso, examen prima facie o completo, carga de la prueba, forum non conveniens.</li>
</ul>
<h3 data-sub="ar2-gw-estatal">Proceso estatal y proceso arbitral en paralelo (párrs. 803-813)</h3>
<p>Aunque haya acuerdo, el juez al menos admite la demanda a tramitación. Si el demandado no alega la excepción, el juez sigue conociendo: riesgo de decisiones contradictorias. Tres vías posibles:</p>
<table class="tabla">
  <tr><th>Vía</th><th>Idea</th><th>Problema</th></tr>
  <tr><td>1. Prioridad del juez</td><td>La justicia estatal prevalece.</td><td>No se concilia con la práctica ni con la ley.</td></tr>
  <tr><td>2. Equivalencia (Kompetenz-Kompetenz positivo)</td><td>Juez y árbitro pueden revisar la validez del acuerdo; el juez no remite si es nulo, ineficaz, de ejecución imposible o si la materia es inarbitrable.</td><td>Permite paralelismos y cosa juzgada contradictoria; el árbitro puede suspender (art. 19 LACI).</td></tr>
  <tr><td>3. Preferencia del árbitro (Kompetenz-Kompetenz negativo)</td><td>El juez remite siempre la pregunta al árbitro, sin examen previo (así Panamá y Francia, nota 327).</td><td>Quien tiene una objeción legítima debe esperar el laudo para pedir su nulidad u oponerse a su ejecución.</td></tr>
</table>
<p class="small">La prioridad del árbitro es cronológica, no jerárquica: su decisión puede revisarse después, en la nulidad o la ejecución (nota 326).</p>
<h3 data-sub="ar2-gw-arbitral">Dos tribunales arbitrales en paralelo (párrs. 814-815)</h3>
<p>Ocurre si una parte acude a otro panel (por ejemplo, porque no le gusta el tribunal), si se pide a un segundo tribunal decidir una controversia conectada, o si hay varios acuerdos que se superponen. Los costos son muy altos y, sin un juez que decida, se reconocería el primer laudo que pida ejecutarse: gana el más rápido.</p>`
      },
      {
        id: 'ar2-excepcion', grupo: 'Cap. 6. Arbitraje comercial internacional', titulo: 'IX.B–C. Excepción de incompetencia y litispendencia (párrs. 816-828)',
        html: `
<h3 data-sub="ar2-exc-oportunidad">Ante el tribunal arbitral (párrs. 816-820)</h3>
<table class="tabla">
  <tr><th>Momento</th><th>Regla (art. 16 N°2 LACI)</th></tr>
  <tr><td>Regla general</td><td>A más tardar al contestar. Haber designado un árbitro no impide oponerla.</td></tr>
  <tr><td>Exceso de mandato</td><td>Apenas surge en el arbitraje la materia que lo excede.</td></tr>
  <tr><td>Después</td><td>Solo si el tribunal estima justificada la demora.</td></tr>
</table>
<p>Si no se alega a tiempo, no se puede alegar después por la vía de la nulidad: la incompetencia exige «preparación» (actos propios, nota 328).</p>
<ul>
  <li>El árbitro decide como <b>cuestión previa</b> (regla funcional) o en el <b>laudo sobre el fondo</b>, si la objeción está entrelazada con el fondo.</li>
  <li>La LACI no dice cómo examina la procedencia del arbitraje: se infiere que aplica la ley elegida para el acuerdo o, en su defecto, la de la sede.</li>
</ul>
<h3 data-sub="ar2-exc-estatal">Ante el tribunal estatal (párrs. 821-824)</h3>
<div class="cita">«Si, como cuestión previa, el tribunal arbitral se declara competente, cualquiera de las partes, dentro de los treinta días siguientes al recibo de la notificación de esa decisión, podrá solicitar del Presidente de la respectiva Corte de Apelaciones que resuelva la cuestión, y la resolución de este tribunal será inapelable; mientras esté pendiente dicha solicitud, el tribunal arbitral podrá proseguir sus actuaciones y dictar un laudo.»<span class="fuente">Art. 16 N°3 LACI</span></div>
<p>Se funda en la economía procesal: saber antes si el árbitro es competente.</p>
<div class="grid dos">
  <div class="card r"><b>En Chile (sede)</b><p>Si el Presidente niega la competencia, el laudo será anulado (art. 34 N°2 a) i), iii) y iv)) y perderá ejecutabilidad en Chile.</p></div>
  <div class="card g"><b>En el extranjero</b><p>Esa decisión vale solo inter partes. El juez extranjero conserva autonomía (art. V CNY, art. 36 Ley Modelo) y podría ejecutar el laudo si la negativa fue localista o chovinista.</p></div>
</div>
<h3 data-sub="ar2-exc-causales">Causales de incompetencia (párr. 825)</h3>
<p>La LACI no las enumera; la práctica las ha estandarizado:</p>
<ol type="a">
  <li><b>Acuerdo nulo, ineficaz o de ejecución imposible</b> (art. 8). Nulidad: faltan requisitos de existencia o validez. Ineficacia: el acuerdo, válido, perdió operatividad (laudo, renuncia, revocación, caducidad, plazo, novación, prescripción). Ejecución imposible: cláusulas patológicas.</li>
  <li><b>Alcance insuficiente</b>: la disputa excede el acuerdo (p. ej., extracontractual si la cláusula es contractual; contratos accesorios).</li>
  <li><b>Falta de vinculación personal</b>: el demandado no consintió (grupos, cesionarios, sucesores).</li>
  <li><b>Materia inarbitrable</b> según la ley de la sede (art. 1 N°5 LACI).</li>
  <li><b>Defectos en la constitución del tribunal</b>: designación, número de árbitros, imparcialidad.</li>
  <li><b>Normas imperativas de la sede</b>: forma, consumidores, trabajadores.</li>
  <li><b>Abuso procesal</b>: re-litigar o multiplicar procesos.</li>
</ol>
<p class="small">Si no se declara la incompetencia, varias causales permiten luego pedir la nulidad u oponerse a la ejecución (arts. 34 y 36 LACI).</p>
<h3 data-sub="ar2-litis">Litispendencia (párrs. 826-828)</h3>
<p>No es el único mecanismo: casos iguales se resuelven distinto según la cultura jurídica de árbitros y partes y la institución elegida. En arbitrajes influidos por el derecho continental es el mecanismo más usado. Se aplica lo visto en la unidad de competencia judicial internacional.</p>`
      },
      {
        id: 'ar2-fondo', grupo: 'Cap. 6. Arbitraje comercial internacional', titulo: 'X.A–B. Derecho aplicable al fondo: elección y equidad (párrs. 829-833)',
        html: `
<div class="cita">«El tribunal arbitral decidirá el litigio de conformidad con las normas de derecho elegidas por las partes como aplicables al fondo del litigio. Se entenderá que toda indicación del derecho u ordenamiento jurídico de un Estado determinado se refiere, a menos que se exprese lo contrario, al derecho sustantivo de ese Estado y no a sus normas de conflicto de leyes.»<span class="fuente">Art. 28 N°1 LACI</span></div>
<h3 data-sub="ar2-eleccion">Cláusula de elección de ley (párrs. 829-831)</h3>
<ul>
  <li><b>Sin reenvío</b>: si las partes eligen un derecho, se aplican sus normas <b>materiales</b>, no sus normas de conflicto. Es el argumento para rechazar el reenvío en la contratación internacional en Chile.</li>
  <li><b>«Normas de derecho»</b> no equivale a «ley»: permite elegir leyes estatales, INCOTERMS, lex mercatoria, principios generales, Principios UNIDROIT, la CISG o el Second Restatement of Contracts (nota explicativa de la Ley Modelo).</li>
</ul>
<p class="small">Derecho transnacional y anacional no son lo mismo: el transnacional reúne todas las reglas del comercio, de cualquier fuente; el anacional se forma sin depender de los Estados, y su mejor candidata es la lex mercatoria (nota 331).</p>
<h3 data-sub="ar2-equidad">Equidad y prudencia (párrs. 832-833)</h3>
<p>Las partes pueden autorizar al árbitro a fallar <b>ex aequo et bono</b> o como <b>amigable componedor</b> (art. 28 N°3), como el árbitro arbitrador del derecho interno. La facultad debe ser <b>expresa</b>: el árbitro queda libre de no aplicar la ley y decidir por equidad y fair play.</p>
<p>En todos los casos decide según el contrato y considera los <b>usos mercantiles</b> (art. 28 N°4).</p>`
      },
      {
        id: 'ar2-conflicto', grupo: 'Cap. 6. Arbitraje comercial internacional', titulo: 'X.C–E. Sin elección de ley: métodos e imperativas (párrs. 834-860)',
        html: `
<p>Elegir la ley es una opción, no una obligación. En la CCI, cerca del 16,76% de los casos entre 1990 y 2015 enfrentaron problemas de conflicto de leyes. Y ningún contrato, por detallado que sea, se autogobierna: hay vacíos que llena algún derecho.</p>
<h3 data-sub="ar2-envio">Envío indirecto y directo (párrs. 836-850)</h3>
<table class="tabla">
  <tr><th>Método</th><th>Qué hace el árbitro</th><th>Ejemplo</th></tr>
  <tr><td>Indirecto puro</td><td>Aplica la norma de conflicto que estime aplicable.</td><td>Art. 28 N°2 LACI</td></tr>
  <tr><td>Indirecto restringido</td><td>Aplica una norma de conflicto específica para el arbitraje.</td><td>Art. 187 N°1 ley suiza de DIPr (vínculo más estrecho)</td></tr>
  <tr><td>Directo puro</td><td>Elige directamente las reglas que considere apropiadas. Es el más usado.</td><td>Art. 1496 código procesal francés; art. 21 N°1 Reglamento CCI</td></tr>
  <tr><td>Directo restringido</td><td>Elige directamente, pero según factores objetivos.</td><td>Art. 3 Reglamento de Milán</td></tr>
</table>
<p><b>Crítica al art. 28 N°2 LACI</b>: es artificial; se le considera un error de la CNUDMI, no corregido en 2006. Permite que el árbitro escoja la norma de conflicto que lleva al derecho que ya quería. Ejemplo: arbitraje en Santiago entre partes chilenas, suizas y argentinas; ninguna norma de conflicto vinculada lleva al derecho suizo, y usar la alemana, sin relación con el caso, sería manipular los factores de conexión, cerca del fraude a la ley.</p>
<h3 data-sub="ar2-metodos">Cómo razonar sin elección (párrs. 851-854)</h3>
<p>Aun con envío directo, el árbitro debe «pensar en clave conflictual» y <b>dar razones</b>: si no, falla de hecho ex aequo et bono sin autorización y arriesga la anulación (el CIADI ha anulado laudos por eso, nota 337).</p>
<ul>
  <li><b>Territorialista</b>: normas de conflicto de la sede. Es la más antigua.</li>
  <li><b>Reglamento elegido</b>: puede verse como elección indirecta.</li>
  <li><b>Tronco común</b>: comparar los DIPr de los países vinculados y buscar una solución intermedia.</li>
  <li><b>Vínculo más estrecho</b> (art. 187 ley suiza).</li>
  <li><b>Lex mercatoria</b>: por la pertenencia de las partes a una comunidad de comerciantes (criterio objetivo) o por <b>elección negativa de ley</b> (criterio subjetivo), criticada por insuficiente.</li>
</ul>
<h3 data-sub="ar2-imperativas">Aplicación del derecho y normas imperativas (párrs. 855-860)</h3>
<ul>
  <li><i>Iura novit curia</i> no se extiende fácilmente al árbitro: el derecho aplicable puede serle desconocido (naturaleza, calificación, prueba).</li>
  <li>Conviene considerar el <b>orden público</b> de los Estados donde se pedirá la ejecución, sin confundirlo con las normas de aplicación inmediata.</li>
  <li>Las <b>normas internacionalmente imperativas</b> limitan la elección. Hoy se acepta que se aplican si el caso entra en su ámbito geográfico, no por la sola sede. Pueden ser leyes de policía o normas que protegen a ciertos grupos.</li>
</ul>`
      },
      {
        id: 'ar2-nulidad', grupo: 'Cap. 6. Arbitraje comercial internacional', titulo: 'XI. Impugnación del laudo arbitral (párrs. 861-870)',
        html: `
<h3 data-sub="ar2-nul-caracteres">La petición de nulidad (párrs. 861-865)</h3>
<div class="cita">«Contra un laudo arbitral sólo podrá recurrirse ante un tribunal mediante una petición de nulidad conforme a los numerales 2) y 3) de este artículo.»<span class="fuente">Art. 34 N°1 LACI</span></div>
<ul>
  <li><b>Plazo</b>: tres meses desde que se recibió el laudo o desde que se resolvió la solicitud del art. 33 (art. 34 N°3).</li>
  <li>La Corte puede <b>suspender</b> para que el árbitro corrija los motivos (N°4); la ve <b>de inmediato y con preferencia</b> (N°5).</li>
  <li>Más que recurso, es una <b>acción</b>; extraordinaria, ante la <b>Corte de Apelaciones</b>, de derecho estricto (causales taxativas) y <b>no es instancia</b>: no se revisa el fondo.</li>
  <li><b>No proceden</b> la queja ni la casación (intervención mínima, sistema dualista; CA de Santiago, Rol 613-2019). Sí la queja disciplinaria.</li>
  <li>Art. 33: <b>corrección</b> (aclaración, rectificación) e <b>interpretación</b> del laudo. Las partes pueden pactar reposición o una segunda instancia arbitral.</li>
</ul>
<h3 data-sub="ar2-nul-parte">Causales que debe probar la parte (párrs. 866-868)</h3>
<table class="tabla">
  <tr><th>Art. 34 N°2 a)</th><th>Ejemplos del apunte</th></tr>
  <tr><td>i) Incapacidad o acuerdo inválido</td><td>Un Estado que firma sin las autorizaciones del D.L. 2.349: acuerdo ineficaz.</td></tr>
  <tr><td>ii) Falta de notificación o de defensa</td><td>No se notificó la designación del árbitro; no se dejó impugnar un documento; se admitió un documento en un idioma no autorizado.</td></tr>
  <tr><td>iii) Controversia no prevista o exceso (ultra petita)</td><td>Solo se anula la parte que excede, si es separable. Los tribunales chilenos son deferentes con el árbitro.</td></tr>
  <tr><td>iv) Composición o procedimiento</td><td>Un árbitro en vez de tres; arbitraje pactado en inglés tramitado en español.</td></tr>
</table>
<p>El <b>debido proceso</b> es la causal más invocada. Se han <b>rechazado</b> alegaciones por dificultades económicas, imposibilidad de defenderse en el extranjero, barreras de idioma, falta de conformidad con los estándares constitucionales chilenos, rebeldía, y notificación defectuosa seguida de participación activa (art. 4 LACI). También se rechaza si contradice la conducta previa del recurrente.</p>
<h3 data-sub="ar2-nul-oficio">Causales que revisa el tribunal (párrs. 869-870)</h3>
<div class="grid dos">
  <div class="card"><b>b) i) Inarbitrabilidad</b><p>Según la ley chilena: policía local, materias criminales.</p></div>
  <div class="card"><b>b) ii) Orden público de Chile</b><p>Orden público <b>internacional</b>, no nacional: violación severa de principios fundamentales. Adjetivo: debido proceso, igualdad de armas, contradicción, imparcialidad, fraude, corrupción. Sustantivo: daños punitivos, provecho del propio dolo.</p></div>
</div>
<p class="small">La Corte Suprema rechazó ejecutar un laudo porque la controversia ya estaba ante tribunales chilenos (Transpacific Steamship con Euroamérica, 1999).</p>`
      },
      {
        id: 'ar2-ejecucion', grupo: 'Cap. 6. Arbitraje comercial internacional', titulo: 'XII. Reconocimiento y ejecución del laudo extranjero (párrs. 871-878)',
        html: `
<h3 data-sub="ar2-ej-tramite">Tramitación (párrs. 871-875)</h3>
<p>Criterio <b>automático</b>: basta presentar el laudo como documento, apostillado si corresponde. Pero hay una tendencia que aplica el CPC: exige <b>exequátur</b> y hasta <b>doble exequátur</b>. La gran diferencia práctica es la rapidez.</p>
<div class="cita">«…Para el reconocimiento o la ejecución de las sentencias arbitrales a que se aplica la presente Convención, no se impondrán condiciones apreciablemente más rigurosas, ni honorarios o costas más elevados, que los aplicables al reconocimiento o a la ejecución de las sentencias arbitrales nacionales.»<span class="fuente">Art. III CNY</span></div>
<div class="grid dos">
  <div class="card"><b>Postura de la Corte Suprema (a veces)</b><p>El tratado rige el reconocimiento (art. 242 CPC), pero la ejecución sigue la ley chilena: hay que tramitar el exequátur.</p></div>
  <div class="card"><b>Crítica</b><p>Exigir exequátur impone condiciones más rigurosas que para los laudos nacionales, contra el art. III CNY. La LACI prima sobre el art. 246 CPC por especialidad.</p></div>
</div>
<p><b>Doble exequátur</b> (art. 246 CPC: visto bueno de un tribunal superior del país del laudo): obsoleto. Duplica la verificación y contradice la idea de que los laudos son obligatorios desde que se dictan (Picand). Se discute si se llega a eso por la LACI directamente o por la CNY como primer escalón del sistema en cascada.</p>
<p><b>Requisitos (art. 35 LACI)</b>: el laudo es vinculante, cualquiera sea el país en que se dictó. Se presenta el original autenticado o copia certificada del laudo y del acuerdo arbitral, con traducción certificada si no están en un idioma oficial de Chile.</p>
<h3 data-sub="ar2-ej-oposicion">Oposición (párrs. 876-878)</h3>
<p>La CNY permite resistir laudos que afecten los valores fundamentales del foro: los de su Constitución y, se ha dicho, el ius cogens, la costumbre, los principios generales y hasta un orden público de la comunidad comercial (p. ej., la lucha contra la corrupción).</p>
<p>Los motivos del <b>art. 36 LACI</b> son casi los mismos de la nulidad, más uno: el laudo <b>no es aún obligatorio</b> o fue <b>anulado o suspendido</b> en su país de origen. Es el más polémico: hay laudos anulados en un Estado que se ejecutaron en otro, por el lenguaje permisivo de la CNY («podrá») y por su art. VII (nota 354).</p>
<p><b>Tendencia</b>: la Corte Suprema ha concedido uniformemente la ejecución de laudos extranjeros (pro arbitri y pro ejecución). Rechaza revisar el fondo y las oposiciones contrarias a la conducta previa, y respeta la taxatividad de las causales.</p>`
      }
    ],

    interactivos: [
      {
        id: 'kk', titulo: '¿Qué pasa con la competencia arbitral?', seccion: 'ar2-excepcion',
        descripcion: 'Elige qué ocurre en cada situación, según los arts. 8 y 16 LACI y el apunte (párrs. 803-821).',
        montar: function (el) {
          var casos = [
            ['Hay acuerdo arbitral válido. Una parte demanda ante un juez chileno y la otra pide la remisión en su primer escrito sobre el fondo.', 'r', 'Art. 8 N°1 LACI: el juez remite a las partes al arbitraje.'],
            ['Hay acuerdo arbitral, pero el demandado ante el juez chileno contesta sin alegarlo.', 'j', 'Si no se alega la excepción, el juez sigue conociendo: hay sumisión tácita a la justicia ordinaria (párrs. 759 a. i. y 804).'],
            ['El tribunal arbitral rechaza como cuestión previa la excepción de incompetencia.', 'p', 'Art. 16 N°3 LACI: dentro de 30 días se puede pedir al Presidente de la Corte de Apelaciones que resuelva; es inapelable y el arbitraje puede seguir.'],
            ['Una parte alega la incompetencia del árbitro recién en sus observaciones a la prueba, sin explicar la demora.', 'e', 'Art. 16 N°2 LACI: debía oponerla a más tardar al contestar; el tribunal solo la admite si la demora está justificada.'],
            ['Mientras el juez estatal decide la remisión, el demandante quiere iniciar el arbitraje.', 'a', 'Art. 8 N°2 LACI: se puede iniciar o seguir el arbitraje y dictar el laudo mientras el juez decide.']
          ];
          var et = { r: 'Se remite al arbitraje', j: 'El juez sigue conociendo', p: 'Va al Presidente de la CA', e: 'Excepción extemporánea', a: 'El arbitraje puede avanzar' };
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
        id: 'envio', titulo: 'Sin elección de ley: ¿qué método es?', seccion: 'ar2-conflicto',
        descripcion: 'Clasifica cada norma según el método para determinar el derecho de fondo (párrs. 836-850).',
        montar: function (el) {
          var casos = [
            ['«Si las partes no indican la ley aplicable, el tribunal arbitral aplicará la ley que determinen las normas de conflicto de leyes que estime aplicables» (art. 28 N°2 LACI).', 'ip', 'Envío indirecto puro: una norma de conflicto, sin decir cuál (párr. 839).'],
            ['El tribunal debe decidir según las reglas de derecho con la relación más estrecha al caso (art. 187 N°1 ley suiza de DIPr).', 'ir', 'Envío indirecto restringido: una norma de conflicto específica para el arbitraje (párr. 845).'],
            ['El árbitro resuelve según las reglas de derecho que considere apropiadas (art. 21 N°1 Reglamento CCI).', 'dp', 'Envío directo puro: el más usado en la práctica (párrs. 848-849).'],
            ['El tribunal aplica las reglas que considere apropiadas, considerando la naturaleza de la relación y las cualidades de las partes (Reglamento de Milán).', 'dr', 'Envío directo restringido: factores objetivos (párr. 850).']
          ];
          var et = { ip: 'Indirecto puro', ir: 'Indirecto restringido', dp: 'Directo puro', dr: 'Directo restringido' };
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
        id: 'nulidad', titulo: 'Petición de nulidad: ¿qué causal del art. 34?', seccion: 'ar2-nulidad',
        descripcion: 'Elige la causal de nulidad del laudo, o si el apunte indica que la alegación se ha rechazado (párrs. 866-870).',
        montar: function (el) {
          var casos = [
            ['Se pactó el inglés como idioma del arbitraje, pero se tramitó en español.', 'iv', 'Art. 34 N°2 a) iv): el procedimiento no se ajustó al acuerdo (párr. 866 e.).'],
            ['El laudo resuelve una controversia que la cláusula arbitral no incluía.', 'iii', 'Art. 34 N°2 a) iii): solo se anula la parte que excede, si es separable.'],
            ['A una parte nunca se le notificó la designación del árbitro.', 'ii', 'Art. 34 N°2 a) ii): falta de debida notificación.'],
            ['El laudo condena a pagar daños punitivos.', 'op', 'Art. 34 N°2 b) ii): orden público internacional sustantivo (párr. 870 b.).'],
            ['El demandado alega que no pudo defenderse por dificultades económicas.', 'x', 'Motivo rechazado por la jurisprudencia (párr. 868).'],
            ['Se pactaron tres árbitros, pero falló uno solo.', 'iv', 'Art. 34 N°2 a) iv): defecto en la composición del tribunal (párr. 866 d.).']
          ];
          var et = { ii: 'a) ii) Notificación o defensa', iii: 'a) iii) Exceso del acuerdo', iv: 'a) iv) Composición o procedimiento', op: 'b) ii) Orden público', x: 'Se rechaza' };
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
      { tipo: 'alternativas', seccion: 'ar2-gateway', sub: 'ar2-gw-factores', enunciado: '¿Qué efecto principal tiene celebrar un acuerdo arbitral?', opciones: ['Sustraer la controversia de los tribunales nacionales y darla en exclusiva al tribunal arbitral', 'Suspender todos los plazos de prescripción', 'Elegir la ley aplicable al fondo', 'Obligar a ir primero a mediación'], correcta: 0, explicacion: 'Párr. 791 (arts. 5 y 6 LACI).' },
      { tipo: 'vf', seccion: 'ar2-gateway', sub: 'ar2-gw-factores', enunciado: 'Según el apunte, la experiencia muestra que nunca hay procesos paralelos cuando existe un acuerdo arbitral.', respuesta: false, explicacion: 'Párr. 793: los hay entre juez y árbitro y entre dos tribunales arbitrales.' },
      { tipo: 'alternativas', seccion: 'ar2-gateway', sub: 'ar2-gw-factores', enunciado: '¿Qué permite el art. VII CNY respecto de la forma del acuerdo arbitral (regla «gold-plating»)?', opciones: ['Que los derechos nacionales exijan condiciones menos exigentes que el art. II', 'Que se exija escritura pública', 'Que el árbitro ignore la forma', 'Que solo valgan acuerdos firmados ante notario'], correcta: 0, explicacion: 'Párr. 794 a.' },
      { tipo: 'alternativas', seccion: 'ar2-gateway', sub: 'ar2-gw-estatal', enunciado: '¿A quién se dirige el efecto negativo de Kompetenz-Kompetenz?', opciones: ['Al juez estatal, que no debe decidir sobre la competencia del árbitro', 'Al tribunal arbitral', 'A las partes', 'A la institución arbitral'], correcta: 0, explicacion: 'Párr. 807.' },
      { tipo: 'alternativas', seccion: 'ar2-gateway', sub: 'ar2-gw-estatal', enunciado: '¿Cuál es la desventaja de dar preferencia total al árbitro (Kompetenz-Kompetenz negativo)?', opciones: ['Quien tiene una objeción legítima debe esperar el laudo para pedir su nulidad u oponerse a su ejecución', 'Genera procesos paralelos', 'Permite al juez revisar el fondo', 'Elimina la nulidad del laudo'], correcta: 0, explicacion: 'Párr. 813.' },
      { tipo: 'vf', seccion: 'ar2-gateway', sub: 'ar2-gw-estatal', enunciado: 'Según el art. 8 N°2 LACI, mientras el juez decide sobre la remisión, el arbitraje puede iniciarse o seguir y dictarse el laudo.', respuesta: true, explicacion: 'Párr. 811.' },
      { tipo: 'alternativas', seccion: 'ar2-gateway', sub: 'ar2-gw-arbitral', enunciado: 'Si dos tribunales arbitrales se creen competentes y ningún juez decide, ¿qué laudo terminaría reconocido, según el apunte?', opciones: ['El primero cuya ejecución se pida', 'El del tribunal con más árbitros', 'El de la institución más antigua', 'Ninguno'], correcta: 0, explicacion: 'Párr. 815: la decisión depende de la velocidad, con grave riesgo para la seguridad jurídica.' },
      { tipo: 'alternativas', seccion: 'ar2-excepcion', sub: 'ar2-exc-oportunidad', enunciado: '¿Hasta cuándo puede oponerse, por regla general, la excepción de incompetencia ante el tribunal arbitral?', opciones: ['A más tardar al presentar la contestación', 'Hasta la dictación del laudo', 'Dentro de tres meses', 'En cualquier momento'], correcta: 0, explicacion: 'Art. 16 N°2 LACI.' },
      { tipo: 'vf', seccion: 'ar2-excepcion', sub: 'ar2-exc-oportunidad', enunciado: 'Quien participó en la designación de un árbitro ya no puede oponer la excepción de incompetencia.', respuesta: false, explicacion: 'Art. 16 N°2 LACI; párr. 816.' },
      { tipo: 'alternativas', seccion: 'ar2-excepcion', sub: 'ar2-exc-oportunidad', enunciado: '¿Cuándo conviene que el árbitro reserve la excepción de incompetencia para el laudo sobre el fondo?', opciones: ['Cuando la objeción está entrelazada con el fondo', 'Siempre', 'Nunca: debe resolverla de inmediato', 'Solo si las partes son Estados'], correcta: 0, explicacion: 'Párrs. 818-819.' },
      { tipo: 'alternativas', seccion: 'ar2-excepcion', sub: 'ar2-exc-estatal', enunciado: 'Si el tribunal arbitral se declara competente como cuestión previa, ¿qué puede hacer la parte disconforme?', opciones: ['Pedir al Presidente de la Corte de Apelaciones, dentro de 30 días, que resuelva', 'Apelar ante la Corte Suprema', 'Interponer casación', 'Nada hasta el laudo'], correcta: 0, explicacion: 'Art. 16 N°3 LACI.' },
      { tipo: 'vf', seccion: 'ar2-excepcion', sub: 'ar2-exc-estatal', enunciado: 'Si el Presidente de la Corte de Apelaciones niega la competencia del árbitro, el laudo queda automáticamente impedido de ejecutarse en cualquier país.', respuesta: false, explicacion: 'Párrs. 822-824: en Chile perdería ejecutabilidad, pero el juez extranjero conserva autonomía (art. V CNY).' },
      { tipo: 'relacionar', seccion: 'ar2-excepcion', sub: 'ar2-exc-causales', enunciado: 'Relaciona cada hipótesis con su categoría del art. 8 LACI.', pares: [['Falta un requisito de validez del acuerdo', 'Nulidad'], ['Las partes renunciaron al acuerdo', 'Ineficacia'], ['Cláusula patológica', 'Ejecución imposible']], explicacion: 'Párr. 825 a.' },
      { tipo: 'alternativas', seccion: 'ar2-excepcion', sub: 'ar2-exc-causales', enunciado: 'La cláusula cubre solo controversias contractuales y se demanda responsabilidad extracontractual. ¿Qué causal de incompetencia es?', opciones: ['Alcance insuficiente de la cláusula', 'Nulidad del acuerdo', 'Inarbitrabilidad', 'Abuso procesal'], correcta: 0, explicacion: 'Párr. 825 b.: no se ataca la validez, sino la extensión.' },
      { tipo: 'alternativas', seccion: 'ar2-excepcion', sub: 'ar2-litis', enunciado: '¿En qué arbitrajes es la litispendencia el mecanismo más usado frente a procesos paralelos?', opciones: ['En los influidos por la tradición continental', 'En los del common law', 'En los de inversión', 'En ninguno'], correcta: 0, explicacion: 'Párr. 827.' },
      { tipo: 'alternativas', seccion: 'ar2-fondo', sub: 'ar2-eleccion', enunciado: 'Las partes eligen «el derecho francés». Según el art. 28 N°1 LACI, ¿qué se aplica?', opciones: ['El derecho sustantivo francés, no sus normas de conflicto', 'Las normas de conflicto francesas', 'El derecho de la sede', 'La lex mercatoria'], correcta: 0, explicacion: 'Párrs. 829-830: se rechaza el reenvío.' },
      { tipo: 'vf', seccion: 'ar2-fondo', sub: 'ar2-eleccion', enunciado: 'La expresión «normas de derecho» del art. 28 LACI permite elegir instrumentos no estatales, como los Principios UNIDROIT.', respuesta: true, explicacion: 'Párr. 831.' },
      { tipo: 'alternativas', seccion: 'ar2-fondo', sub: 'ar2-equidad', enunciado: '¿Cuándo puede el árbitro internacional fallar ex aequo et bono?', opciones: ['Solo si las partes lo autorizan expresamente', 'Siempre que la ley aplicable sea oscura', 'Cuando la sede está en Chile', 'Si el laudo es de poca cuantía'], correcta: 0, explicacion: 'Art. 28 N°3 LACI; párr. 832.' },
      { tipo: 'alternativas', seccion: 'ar2-conflicto', sub: 'ar2-envio', enunciado: '¿Qué método sigue el art. 28 N°2 LACI cuando las partes no eligen ley?', opciones: ['Envío indirecto puro', 'Envío directo puro', 'Envío directo restringido', 'Aplicación de la lex fori'], correcta: 0, explicacion: 'Párrs. 838-839.' },
      { tipo: 'alternativas', seccion: 'ar2-conflicto', sub: 'ar2-envio', enunciado: 'Según el apunte, ¿cuál es el método más usado en la práctica del arbitraje comercial internacional?', opciones: ['El envío directo puro', 'El envío indirecto puro', 'La aproximación territorialista', 'La elección negativa de ley'], correcta: 0, explicacion: 'Párr. 849.' },
      { tipo: 'vf', seccion: 'ar2-conflicto', sub: 'ar2-envio', enunciado: 'El apunte critica el art. 28 N°2 LACI porque permitiría al árbitro escoger la norma de conflicto que lleva al derecho que ya quería aplicar.', respuesta: true, explicacion: 'Párrs. 840-844: sería cercano al fraude a la ley.' },
      { tipo: 'alternativas', seccion: 'ar2-conflicto', sub: 'ar2-metodos', enunciado: '¿Qué riesgo corre el árbitro que no explica por qué aplica un derecho?', opciones: ['Que se entienda que falló ex aequo et bono sin autorización y se anule el laudo', 'Ninguno', 'Que se le aplique una multa', 'Que deba repetir el arbitraje en otra sede'], correcta: 0, explicacion: 'Párrs. 851-852.' },
      { tipo: 'relacionar', seccion: 'ar2-conflicto', sub: 'ar2-metodos', enunciado: 'Relaciona cada método con su idea.', pares: [['Territorialista', 'Normas de conflicto de la sede'], ['Tronco común', 'Comparar los DIPr de los países vinculados'], ['Elección negativa de ley', 'El silencio descarta todo derecho nacional']], explicacion: 'Párrs. 853-854.' },
      { tipo: 'alternativas', seccion: 'ar2-conflicto', sub: 'ar2-imperativas', enunciado: 'Según la opinión hoy mayoritaria, ¿cuándo aplica un árbitro una norma internacionalmente imperativa?', opciones: ['Cuando el litigio entra en su ámbito geográfico de aplicación', 'Siempre que sea de la sede', 'Solo si las partes la eligen', 'Nunca'], correcta: 0, explicacion: 'Párr. 858.' },
      { tipo: 'alternativas', seccion: 'ar2-nulidad', sub: 'ar2-nul-caracteres', enunciado: '¿Cuál es el plazo para pedir la nulidad de un laudo según el art. 34 LACI?', opciones: ['Tres meses desde la recepción del laudo', 'Treinta días', 'Seis meses', 'Un año'], correcta: 0, explicacion: 'Art. 34 N°3 LACI.' },
      { tipo: 'vf', seccion: 'ar2-nulidad', sub: 'ar2-nul-caracteres', enunciado: 'Contra un laudo de arbitraje comercial internacional procede el recurso de casación en el fondo.', respuesta: false, explicacion: 'Párr. 862: no proceden ni casación ni queja.' },
      { tipo: 'alternativas', seccion: 'ar2-nulidad', sub: 'ar2-nul-caracteres', enunciado: '¿Ante qué tribunal se presenta la petición de nulidad de un laudo dictado en Chile?', opciones: ['La Corte de Apelaciones respectiva', 'La Corte Suprema', 'El Presidente de la Corte de Apelaciones', 'El juez de letras'], correcta: 0, explicacion: 'Art. 34 N°2 LACI.' },
      { tipo: 'vf', seccion: 'ar2-nulidad', sub: 'ar2-nul-parte', enunciado: 'La jurisprudencia ha aceptado la nulidad cuando una parte alega barreras de idioma para defenderse.', respuesta: false, explicacion: 'Párr. 868: es uno de los motivos rechazados.' },
      { tipo: 'alternativas', seccion: 'ar2-nulidad', sub: 'ar2-nul-parte', enunciado: 'Un Estado firmó un acuerdo arbitral sin las autorizaciones que exige el D.L. 2.349. ¿Qué causal de nulidad se relaciona?', opciones: ['Incapacidad o invalidez del acuerdo (art. 34 N°2 a) i))', 'Orden público', 'Exceso del acuerdo', 'Inarbitrabilidad'], correcta: 0, explicacion: 'Párr. 866 a. ii.: el acuerdo es ineficaz.' },
      { tipo: 'alternativas', seccion: 'ar2-nulidad', sub: 'ar2-nul-oficio', enunciado: '¿Qué orden público protege la causal del art. 34 N°2 b) ii) LACI?', opciones: ['El orden público internacional: violaciones severas de principios fundamentales', 'Todo el orden público nacional', 'Solo las normas procesales chilenas', 'El de la ley elegida'], correcta: 0, explicacion: 'Párr. 870.' },
      { tipo: 'alternativas', seccion: 'ar2-ejecucion', sub: 'ar2-ej-tramite', enunciado: '¿Por qué se critica exigir exequátur para ejecutar en Chile un laudo extranjero?', opciones: ['Porque impone condiciones más rigurosas que para los laudos nacionales, contra el art. III CNY', 'Porque la Corte Suprema no tiene competencia', 'Porque el CPC lo prohíbe', 'Porque los laudos no son documentos'], correcta: 0, explicacion: 'Párrs. 873-874.' },
      { tipo: 'vf', seccion: 'ar2-ejecucion', sub: 'ar2-ej-tramite', enunciado: 'Según el apunte, el doble exequátur del art. 246 CPC es obsoleto para los laudos arbitrales extranjeros.', respuesta: true, explicacion: 'Párr. 875 (Picand).' },
      { tipo: 'alternativas', seccion: 'ar2-ejecucion', sub: 'ar2-ej-tramite', enunciado: '¿Qué debe presentar quien pide ejecutar un laudo según el art. 35 LACI?', opciones: ['El laudo y el acuerdo arbitral, originales autenticados o copias certificadas, con traducción si corresponde', 'Solo el laudo, sin formalidades', 'El expediente completo del arbitraje', 'Un informe del árbitro'], correcta: 0, explicacion: 'Art. 35 N°2 LACI.' },
      { tipo: 'alternativas', seccion: 'ar2-ejecucion', sub: 'ar2-ej-oposicion', enunciado: '¿Qué motivo de oposición tiene el art. 36 LACI que no está entre las causales de nulidad?', opciones: ['Que el laudo no sea obligatorio o haya sido anulado o suspendido en su país de origen', 'El orden público', 'La inarbitrabilidad', 'La falta de notificación'], correcta: 0, explicacion: 'Párr. 877.' },
      { tipo: 'vf', seccion: 'ar2-ejecucion', sub: 'ar2-ej-oposicion', enunciado: 'Según el apunte, la Corte Suprema ha concedido uniformemente la ejecución de laudos extranjeros.', respuesta: true, explicacion: 'Párr. 878: aproximación pro arbitri y pro ejecución.' },
      { tipo: 'oral', seccion: 'ar2-gateway', sub: 'ar2-gw-estatal', enunciado: 'Explique el gateway problem y las soluciones frente a procesos paralelos entre un juez y un tribunal arbitral.', puntos: ['Competencia exclusiva del árbitro y la realidad de los paralelismos.', 'Factores que rompen la uniformidad.', 'Tres vías: prioridad del juez, equivalencia y preferencia del árbitro.', 'Arts. 8 y 16 LACI; art. II N°3 CNY.', 'Paralelismos entre tribunales arbitrales.'], norma: 'Arts. 8 y 16 LACI' },
      { tipo: 'oral', seccion: 'ar2-excepcion', sub: 'ar2-exc-causales', enunciado: 'Explique la excepción de incompetencia en el arbitraje comercial internacional.', puntos: ['Oportunidad (art. 16 N°2) y efecto de no alegarla.', 'Decisión previa o en el laudo.', 'Revisión del Presidente de la CA (art. 16 N°3) y su efecto dentro y fuera de Chile.', 'Causales: nulidad, ineficacia, ejecución imposible, alcance, vinculación, inarbitrabilidad, constitución, imperativas, abuso.'], norma: 'Arts. 8 y 16 LACI' },
      { tipo: 'oral', seccion: 'ar2-conflicto', sub: 'ar2-envio', enunciado: '¿Qué derecho aplica el árbitro al fondo? Explique el art. 28 LACI y los métodos cuando las partes no eligen ley.', puntos: ['Elección de «normas de derecho»; sin reenvío.', 'Ex aequo et bono con autorización expresa.', 'Envío indirecto y directo, puro y restringido; crítica al art. 28 N°2.', 'Deber de dar razones; métodos (territorialista, tronco común, vínculo más estrecho, lex mercatoria).', 'Normas internacionalmente imperativas.'], norma: 'Art. 28 LACI' },
      { tipo: 'oral', seccion: 'ar2-nulidad', sub: 'ar2-nul-parte', enunciado: 'Explique la petición de nulidad del laudo arbitral y sus causales.', puntos: ['Único medio de impugnación; plazo y tribunal.', 'Características: acción, derecho estricto, no instancia; sin queja ni casación.', 'Causales a petición de parte, con ejemplos.', 'Motivos rechazados.', 'Causales de oficio: inarbitrabilidad y orden público internacional.'], norma: 'Arts. 33-34 LACI' },
      { tipo: 'oral', seccion: 'ar2-ejecucion', sub: 'ar2-ej-oposicion', enunciado: '¿Cómo se reconoce y ejecuta en Chile un laudo arbitral extranjero?', puntos: ['Criterio automático vs. exequátur y doble exequátur; art. III CNY.', 'Requisitos del art. 35 LACI.', 'Motivos del art. 36 LACI y art. V CNY; laudos anulados en origen.', 'Tendencia pro ejecución de la Corte Suprema.'], norma: 'Arts. 35-36 LACI; arts. III y V CNY; art. 246 CPC' }
    ]
  });
})();
