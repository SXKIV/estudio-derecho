/* Unidad 2 — La vía (bloque Común).
   Fuente: Libro del Nuevo Conductor Profesional (CONASET, ed. agosto de 2022), cap. 2, «Elementos constitutivos del
   tránsito: Vía», pp. 29-39. «Vehículos hechizos» (p. 39) está marcado en el índice para las Clases A2, A3, A4 y A5:
   queda en esta unidad común. Síntesis propia; el libro no numera sus títulos. */
(function () {
  Estudio.registrarUnidad({
    id: 'c2', numero: 2, bloque: 'Común',
    titulo: 'La vía: velocidad, maniobras, preferencia y peatones',
    resumen: 'Cómo se usa la vía (mitad derecha, pistas, rotondas, prohibiciones), los límites de velocidad urbanos y rurales para buses y camiones, la distancia entre vehículos, la señalización de maniobras, el adelantamiento y el sobrepaso, los virajes, la detención y el estacionamiento, la marcha atrás, el derecho preferente de paso, los vehículos de emergencia, las pistas de emergencia, las restricciones, los vehículos hechizos y las normas de los peatones.',
    lecturas: 'Libro del Nuevo Conductor Profesional (CONASET), cap. 2 «Generalidades de seguridad vial», apartado «Vía», pp. 29-39.',

    glosario: [
      { termino: 'Velocidad razonable y prudente', definicion: 'La que se adapta a las condiciones del momento (límites, clima, estado del conductor, la vía y el tránsito) y permite controlar el vehículo ante cualquier imprevisto. No se puede conducir más rápido que ella.', fuente: 'Libro CONASET, cap. 2, p. 30', seccion: 'via-velocidad', sub: 'vel-razonable' },
      { termino: 'Adelantamiento', definicion: 'Maniobra en que un vehículo se pone delante de otro que iba delante, ocupando el lado izquierdo del eje de la calzada.', fuente: 'Libro CONASET, cap. 2, p. 32', seccion: 'via-adelantar', sub: 'adel-concepto', alias: ['adelantar'] },
      { termino: 'Sobrepasar', definicion: 'Ponerse delante de otro vehículo sin traspasar el eje de la calzada.', fuente: 'Libro CONASET, cap. 2, p. 32', seccion: 'via-adelantar', sub: 'adel-concepto', alias: ['sobrepaso'] },
      { termino: 'Detención', definicion: 'Paralización del vehículo obligada por las señales o por los funcionarios del tránsito; también la paralización breve para subir o bajar pasajeros, solo mientras dura esa maniobra.', fuente: 'Libro CONASET, cap. 2, p. 35', seccion: 'via-estacionar', sub: 'est-conceptos', alias: ['detenerse'] },
      { termino: 'Estacionamiento', definicion: 'Paralización del vehículo, con o sin conductor, por más tiempo del necesario para dejar o recibir pasajeros.', fuente: 'Libro CONASET, cap. 2, p. 35', seccion: 'via-estacionar', sub: 'est-conceptos', alias: ['estacionar'] },
      { termino: 'Derecho preferente de paso', definicion: 'Prioridad para pasar primero. En un cruce sin señalizar la tiene el vehículo que viene por la derecha, salvo en cruces regulados, con PARE o CEDA EL PASO, en zona rural (camino pavimentado sobre vía sin pavimentar) y en rotondas (quien circula en ella).', fuente: 'Libro CONASET, cap. 2, p. 37', seccion: 'via-preferencia', sub: 'pref-cruces', alias: ['preferencia', 'derecho preferente'] },
      { termino: 'Pista de emergencia', definicion: 'Pista paralela a la calzada, en vías con grandes pendientes de bajada, con grava suelta que frena progresivamente al vehículo que se queda sin frenos. Señalizada; no se usa sin causa justificada.', fuente: 'Libro CONASET, cap. 2, p. 38', seccion: 'via-preferencia', sub: 'via-pista-emergencia', alias: ['pista de frenado'] },
      { termino: 'Vehículo hechizo', definicion: 'Vehículo armado en el país con partes y piezas usadas. Tiene prohibido circular por carreteras de cierta intensidad de tránsito, como la Ruta 5, la Ruta 68 y la Ruta 148.', fuente: 'Libro CONASET, cap. 2, p. 39', seccion: 'via-preferencia', sub: 'via-hechizos', alias: ['hechizo', 'hechizos'] },
      { termino: 'Señalización con el brazo', definicion: 'Forma de indicar maniobras por el lado izquierdo: brazo horizontal para virar a la izquierda, en ángulo recto hacia arriba para virar a la derecha y extendido hacia abajo para frenar o detenerse.', fuente: 'Libro CONASET, cap. 2, p. 32', seccion: 'via-maniobras', sub: 'man-senales', alias: ['senales con el brazo'] },
      { termino: 'Distancia entre vehículos', definicion: 'Distancia razonable y prudente con el vehículo de adelante que permite detenerse ante cualquier emergencia, según velocidad, adherencia y frenado. Si hay obligación de circular por la derecha, debe permitir que otro adelante sin peligro.', fuente: 'Libro CONASET, cap. 2, p. 32', seccion: 'via-maniobras', sub: 'man-distancia', alias: ['distancia de seguridad'] }
    ],

    secciones: [
      {
        id: 'via-uso', grupo: 'Vía', titulo: 'Utilización de la vía (pp. 29-30)',
        html: `
<p class="small">Quienes fiscalizan la Ley de Tránsito, sus reglamentos y las normas del Ministerio de Transportes o de las municipalidades son <b>Carabineros de Chile</b> y los <b>Inspectores Fiscales y Municipales</b> (p. 29).</p>
<h3 data-sub="uso-derecha">Por la mitad derecha</h3>
<p>En las vías públicas se circula por la <b>mitad derecha de la calzada</b>. Excepciones:</p>
<ul>
  <li>al adelantar o sobrepasar a otro vehículo que va en el mismo sentido;</li>
  <li>cuando un obstáculo impide ir por la mitad derecha;</li>
  <li>en vía urbana, cuando la calzada es de <b>un solo sentido</b>.</li>
</ul>
<p>En vías de doble sentido, al cruzarse con otro vehículo, no se pasa sobre el eje (demarcado o no) y se deja la mayor distancia posible.</p>
<h3 data-sub="uso-pistas">Calzadas con pistas demarcadas</h3>
<ul>
  <li>Por cada pista, <b>una sola fila</b> de vehículos, aunque quepan dos en paralelo.</li>
  <li>El vehículo va <b>completamente dentro</b> de su pista; solo sale para cambiarse.</li>
  <li>Doble sentido con <b>tres pistas</b>: se usa la de la derecha, salvo para adelantar, virar a la izquierda o si la pista está señalizada para el propio sentido.</li>
  <li>Quien va por debajo de la velocidad máxima circula por su <b>derecha</b>.</li>
  <li>Dos calzadas separadas por un espacio central: solo la calzada de la derecha, <b>nunca</b> el espacio de separación.</li>
  <li>Se respetan las pistas señalizadas por dirección o por velocidad (alta o baja).</li>
</ul>
<h3 data-sub="uso-prohibido">Prohibido en las vías públicas</h3>
<ul>
  <li>Usar la calzada para algo distinto del tránsito de vehículos.</li>
  <li>Jugar o hacer deporte.</li>
  <li>Comercio ambulante en calzadas y bermas sin permiso, o comercio estacionado.</li>
  <li>Dejar escombros u otros materiales sin permiso.</li>
  <li>Hacer mecánica que no sea de emergencia y lavar vehículos.</li>
</ul>
<h3 data-sub="uso-rotondas">Rotondas</h3>
<p>En plazas, rotondas o monumentos se circula por la <b>derecha, dejando el centro a la izquierda</b>, salvo que la señalización diga otra cosa.</p>`
      },
      {
        id: 'via-velocidad', grupo: 'Vía', titulo: 'Velocidad (pp. 30-31)',
        html: `
<h3 data-sub="vel-razonable">Velocidad razonable y prudente</h3>
<p>No se puede ir a más de la velocidad <b>razonable y prudente</b>. Se adapta al momento: límites, clima, estado del conductor, la vía y el tránsito. A esa velocidad se puede controlar el vehículo ante un imprevisto.</p>
<h3 data-sub="vel-limites">Límites máximos cuando no hay peligro (p. 31)</h3>
<table class="tabla">
  <tr><th>Zona</th><th>Vehículos</th><th>Máxima</th></tr>
  <tr><td rowspan="2">Urbana</td><td>Menos de 3.860 kg de peso bruto vehicular y motocicletas</td><td><b>50 km/h</b></td></tr>
  <tr><td>Más de 17 asientos con el conductor, buses, camiones de 3.860 kg o más y transporte escolar</td><td><b>50 km/h</b></td></tr>
  <tr><td rowspan="4">Rural</td><td>Buses, camiones de 3.860 kg o más y transporte escolar</td><td><b>90 km/h</b></td></tr>
  <tr><td>Buses interurbanos</td><td><b>100 km/h</b></td></tr>
  <tr><td>Livianos, camino con una pista por sentido</td><td><b>100 km/h</b></td></tr>
  <tr><td>Livianos, camino con dos o más pistas en el mismo sentido</td><td><b>120 km/h</b></td></tr>
</table>
<div class="callout"><p>Para el examen profesional: en zona urbana, <b>50 km/h</b> para todos. En zona rural, <b>90 km/h</b> para buses y camiones de 3.860 kg o más, salvo el <b>bus interurbano: 100 km/h</b>.</p></div>
<h3 data-sub="vel-especiales">Zonas de escuela, transporte escolar y mínimos</h3>
<ul>
  <li><b>Zonas de escuela</b>, en horario de entrada y salida: no más de <b>30 km/h</b>.</li>
  <li>Transporte escolar detenido en lugar autorizado con <b>intermitentes</b>: los que se acercan reducen la velocidad, hasta detenerse si es necesario.</li>
  <li>Tampoco se puede ir tan lento que se entorpezca la circulación, ni bajo la <b>mínima</b> fijada para la vía.</li>
  <li>Las señales pueden fijar otros máximos y mínimos. En una <b>zona de tránsito calmado</b>, se baja a lo que indiquen las señales.</li>
</ul>`
      },
      {
        id: 'via-maniobras', grupo: 'Vía', titulo: 'Distancia entre vehículos, señalización y cambio de pista (p. 32)',
        html: `
<h3 data-sub="man-distancia">Distancia entre vehículos</h3>
<p>Con el vehículo de adelante se mantiene una distancia <b>razonable y prudente</b> que permita detenerse ante cualquier emergencia. Depende de la velocidad, la adherencia y el frenado.</p>
<p>Si ambos deben ir por la derecha, se deja además espacio suficiente para que <b>otro pueda adelantar</b> sin peligro.</p>
<h3 data-sub="man-senales">Señalizar las maniobras</h3>
<p>Con los <b>intermitentes</b> o con el <b>brazo, por el lado izquierdo</b>:</p>
<table class="tabla">
  <tr><th>Maniobra</th><th>Brazo</th></tr>
  <tr><td>Viraje a la izquierda</td><td>Extendido horizontalmente</td></tr>
  <tr><td>Viraje a la derecha</td><td>En ángulo recto hacia arriba</td></tr>
  <tr><td>Reducir velocidad o detenerse</td><td>Extendido hacia abajo</td></tr>
</table>
<h3 data-sub="man-pista">Cambio de pista</h3>
<p>Se señaliza con luces o con el brazo, con <b>suficiente anticipación</b>. Solo se hace si no se obstaculiza la circulación de la pista a la que se entra.</p>`
      },
      {
        id: 'via-adelantar', grupo: 'Vía', titulo: 'Adelantamiento y sobrepaso (pp. 32-33)',
        html: `
<h3 data-sub="adel-concepto">Adelantar no es lo mismo que sobrepasar</h3>
<div class="grid dos">
  <div class="card"><b>Adelantar</b><p>Ponerse delante de otro ocupando el <b>lado izquierdo del eje</b> de la calzada.</p></div>
  <div class="card"><b>Sobrepasar</b><p>Ponerse delante de otro <b>sin traspasar el eje</b>.</p></div>
</div>
<p>En calzada de doble sentido, no se cruza al lado izquierdo para adelantar si el sentido contrario no se ve con claridad o si no hay espacio suficiente para hacerlo con seguridad.</p>
<h3 data-sub="adel-prohibido">Prohibido adelantar</h3>
<ul>
  <li>Donde la señalización o demarcación lo prohíba.</li>
  <li>En <b>puentes, viaductos, túneles o cruces de ferrocarril</b>, y al acercarse a ellos desde <b>200 metros</b>.</li>
  <li>Al acercarse a la <b>cima de una cuesta</b> o a una <b>curva</b>.</li>
  <li>En pasos peatonales y cruces, salvo que estén regulados.</li>
</ul>
<h3 data-sub="adel-obligaciones">Obligaciones de quien adelanta y de quien es adelantado</h3>
<ul>
  <li>Quien adelanta o sobrepasa lo hace <b>por la izquierda</b> y a distancia suficiente para que sea seguro.</li>
  <li>Se puede <b>sobrepasar por la derecha</b>, con seguridad y sin salir de la calzada: si el otro va a virar o está virando a la izquierda, o en vías urbanas con <b>tres o más pistas</b> en el mismo sentido.</li>
  <li>A un <b>ciclo</b> se le puede adelantar por la derecha cuando, por haber vía exclusiva de micros, va por la izquierda de la calzada, guardando <b>1,5 metros</b>.</li>
  <li>Quien es adelantado <b>cede el paso</b> y <b>no acelera</b> hasta que termine la maniobra.</li>
</ul>
<h3 data-sub="adel-motos">Ciclos, motos y motonetas</h3>
<p>Pueden sobrepasar por la misma pista, por cualquier costado, a vehículos <b>detenidos</b>, para llegar a la línea de detención (o a la adelantada), a velocidad moderada y con precaución.</p>`
      },
      {
        id: 'via-viraje', grupo: 'Vía', titulo: 'Virajes (pp. 33-35)',
        html: `
<h3 data-sub="vir-general">Regla general</h3>
<p>Quien vira <b>no tiene preferencia</b>: respeta a los vehículos con derecho preferente y a los peatones en sus pasos, demarcados o no.</p>
<div class="callout"><p>Todo viraje se advierte con una anticipación mínima de <b>30 metros</b>.</p></div>
<h3 data-sub="vir-derecha">Viraje a la derecha</h3>
<p>Se inicia desde la derecha, lo más cerca posible del borde de la calzada o de la cuneta. Si hay ciclovía, lo más cerca del elemento que la separa.</p>
<p>Un vehículo de carga con <b>remolque o semirremolque</b> necesita más espacio: normalmente <b>abre hacia la izquierda</b> para no subir las ruedas a la acera y luego gira a la derecha. Los demás esperan que termine. Al abrirse, hay que cuidarse de quien intente sobrepasar por la derecha.</p>
<h3 data-sub="vir-izquierda">Viraje a la izquierda</h3>
<table class="tabla">
  <tr><th>Desde → hacia</th><th>Cómo</th></tr>
  <tr><td>Doble sentido → doble sentido</td><td>Acercarse por el lado derecho del eje; entrar a la otra vía por el lado derecho de su eje.</td></tr>
  <tr><td>Doble sentido → un sentido</td><td>Acercarse por el lado derecho del eje; entrar por la pista más próxima al viraje.</td></tr>
  <tr><td>Un sentido → doble sentido</td><td>Pasada la intersección, entrar por el costado derecho del eje.</td></tr>
</table>
<p>En todos los casos: verificar que no crucen peatones ni ciclistas.</p>
<h3 data-sub="vir-u">Viraje en U: prohibido</h3>
<ul>
  <li>Donde la señalización lo prohíba.</li>
  <li>En las intersecciones de calles y caminos.</li>
  <li>A menos de <b>200 metros</b> de curvas, cimas o gradientes, cruces ferroviarios, puentes, viaductos y túneles.</li>
</ul>`
      },
      {
        id: 'via-estacionar', grupo: 'Vía', titulo: 'Detención, estacionamiento y marcha atrás (pp. 35-37)',
        html: `
<h3 data-sub="est-conceptos">Detención y estacionamiento</h3>
<div class="grid dos">
  <div class="card"><b>Detención</b><p>Paralización obligada por señales o por funcionarios del tránsito, o breve para recibir o dejar pasajeros, solo mientras dura.</p></div>
  <div class="card"><b>Estacionamiento</b><p>Paralización, con o sin conductor, por <b>más tiempo</b> del necesario para dejar o recibir pasajeros.</p></div>
</div>
<h3 data-sub="est-como">Cómo estacionar</h3>
<ul>
  <li>En el <b>lado derecho</b> según el sentido del tránsito; a la izquierda, solo si una señal lo autoriza.</li>
  <li>En caminos rurales, <b>totalmente sobre la berma</b> si existe; si no, a la derecha y lo más cerca de la cuneta.</li>
  <li>En paralelo a la vía, con las ruedas a <b>menos de 30 cm</b> de la cuneta derecha. En vehículos de carga o de locomoción colectiva, se mide desde el <b>costado de la carrocería</b>.</li>
  <li><b>60 cm</b> entre vehículos estacionados, en línea, transversal o en ángulo.</li>
  <li>Motor detenido y vehículo frenado.</li>
</ul>
<table class="tabla">
  <tr><th>En pendiente</th><th>Ruedas delanteras</th><th>Marcha (manual)</th></tr>
  <tr><td>Bajada</td><td>Hacia la <b>cuneta</b></td><td>Marcha atrás</td></tr>
  <tr><td>Subida</td><td>Hacia la <b>calzada</b></td><td>Primera</td></tr>
</table>
<p class="small">Con caja automática, posición P en ambos casos. Si no está autorizado estacionar, solo se puede detener el tiempo indispensable para tomar o dejar pasajeros.</p>
<h3 data-sub="est-prohibido-ambos">Prohibido detenerse y estacionar</h3>
<ul>
  <li>Donde lo prohíba la señalización; en aceras, pasos de peatones o lugares solo para peatones.</li>
  <li>En <b>doble fila</b>.</li>
  <li>A los lados, sobre o entre refugios peatonales, platabandas o bandejones; junto o frente a obstrucciones, excavaciones o trabajos en la calzada.</li>
  <li>En <b>puentes, túneles</b>, estructuras elevadas, pasos bajo o sobre nivel, <b>cuestas y curvas</b>.</li>
  <li>Dentro de cruces o intersecciones.</li>
  <li>En calzadas o bermas de caminos de <b>dos o más pistas</b> en el mismo sentido.</li>
  <li>En ciclovías.</li>
</ul>
<h3 data-sub="est-distancias">Prohibido estacionar a menos de…</h3>
<table class="tabla">
  <tr><th>Distancia</th><th>De</th></tr>
  <tr><td>3 m</td><td>Puertas de iglesias, colegios, hoteles y salas de espectáculos, en horas de público</td></tr>
  <tr><td>5 m</td><td>Grifos para incendio</td></tr>
  <tr><td>10 m</td><td>Entrada de cuarteles de bomberos, postas y hospitales; una esquina; una señal PARE, CEDA EL PASO o de peligro (ESCUELA, PUENTE ANGOSTO)</td></tr>
  <tr><td>15 m</td><td>Puerta principal de recintos militares, policiales o de Gendarmería</td></tr>
  <tr><td>20 m</td><td>Cruce ferroviario a nivel; señal de parada de locomoción colectiva</td></tr>
</table>
<p class="small">Además, delante de garajes de casas y estacionamientos comerciales. Las distancias se miden por el costado de la acera.</p>
<h3 data-sub="marcha-atras">Marcha atrás</h3>
<p>Prohibida, salvo que sea indispensable para mantener la libre circulación, incorporarse al tránsito o estacionar. En los <b>cruces</b>, solo por indicación expresa de un Carabinero.</p>`
      },
      {
        id: 'via-preferencia', grupo: 'Vía', titulo: 'Preferencia de paso, emergencias y restricciones (pp. 37-39)',
        html: `
<h3 data-sub="pref-cruces">En intersecciones</h3>
<p>Al acercarse a un cruce, velocidad razonable y prudente, deteniéndose si hace falta. En un cruce <b>sin señalizar</b>, tiene preferencia el vehículo que viene <b>por la derecha</b>. Quien no la tiene entra solo si no hay peligro.</p>
<p>Esa regla <b>no rige</b>:</p>
<ul>
  <li>en un cruce regulado;</li>
  <li>donde hay PARE o CEDA EL PASO;</li>
  <li>en zona rural: tiene preferencia quien va por camino <b>pavimentado</b> sobre la vía secundaria sin pavimentar;</li>
  <li>en rotondas: tiene preferencia quien <b>ya circula</b> en ella sobre quien quiere entrar.</li>
</ul>
<h3 data-sub="pref-pare">PARE, CEDA EL PASO e incorporaciones</h3>
<div class="grid dos">
  <div class="card"><b>PARE</b><p><b>Detenerse siempre</b> y ceder el paso; partir solo con seguridad.</p></div>
  <div class="card"><b>CEDA EL PASO</b><p>Reducir la velocidad, hasta <b>detenerse si es necesario</b>, para dejar pasar a quienes vienen tan cerca que hay riesgo.</p></div>
</div>
<p>Quien entra a la circulación desde una vía particular, un inmueble, un estacionamiento o una detención cede el paso a vehículos y peatones que ya circulan. Lo mismo quien sale de la circulación hacia esos lugares.</p>
<h3 data-sub="pref-emergencia">Vehículos de emergencia</h3>
<p>Usan sus señales audibles y visuales solo en urgencia o alarma, y conducen sin poner en peligro a otros. Pueden <b>estacionar o detenerse en lugares prohibidos</b>. En un cruce donde no tienen prioridad, frenan hasta detenerse si es necesario y cruzan cuando los demás les han cedido el paso.</p>
<p>Cuando se acerca uno con señales encendidas:</p>
<ul>
  <li>los que van en el <b>mismo sentido</b> se apartan al lado desocupado de la calzada, deteniéndose si es necesario;</li>
  <li>los que se acercan a un cruce al que llega el vehículo de emergencia <b>se detienen y ceden el paso</b>.</li>
</ul>
<h3 data-sub="via-pista-emergencia">Pistas de emergencia</h3>
<p>En bajadas largas puede haber una pista paralela con <b>grava suelta</b> para frenar si fallan los frenos. Está señalizada. <b>No se usa sin causa justificada.</b></p>
<h3 data-sub="via-restricciones">Restricciones</h3>
<p>Carabineros puede alterar el tránsito o el estacionamiento por circunstancias especiales (congestión, eventos). También hay restricciones por trabajos en la vía o para ciertos vehículos, por ejemplo por su <b>peso o dimensiones</b>.</p>
<h3 data-sub="via-hechizos">Vehículos hechizos</h3>
<p>Armados en el país con <b>partes y piezas usadas</b>. No pueden circular por carreteras de cierta intensidad de tránsito, como la <b>Ruta 5</b> (Longitudinal Norte y Sur), la <b>Ruta 68</b> (Santiago-Valparaíso) y la <b>Ruta 148</b> (Concepción-Bulnes), entre otras.</p>`
      },
      {
        id: 'via-peatones', grupo: 'Vía', titulo: 'Peatones (p. 39)',
        html: `
<h3 data-sub="pea-circular">Cómo deben circular</h3>
<ul>
  <li>Por las <b>aceras</b>. Si no hay, por la berma o franja lateral, por el costado <b>izquierdo</b>, para ver de frente a los vehículos que vienen.</li>
  <li>No tan cerca de la solera que puedan ser embestidos.</li>
  <li>No permanecer en la calzada, ni saltar vallas, ni pasar entre o sobre rejas de calzadas con tránsito opuesto.</li>
  <li>No subir ni bajar de vehículos en movimiento ni por el lado de la calzada.</li>
</ul>
<h3 data-sub="pea-cruce">Cruces y preferencia</h3>
<ul>
  <li>Cruzan por los pasos para peatones o pasos a desnivel; <b>nunca en diagonal</b> ni por el área de la intersección.</li>
  <li>En los pasos peatonales tienen <b>preferencia sobre los vehículos que viran</b>.</li>
  <li>En pasos <b>no regulados</b> tienen preferencia, pero no pueden bajar de repente a la calzada ni cruzar corriendo.</li>
  <li>Con Carabineros o semáforos, esperan su señal. Si iniciaron el cruce correctamente, pueden <b>terminarlo aunque cambie la señal</b>, y los conductores deben respetarlo.</li>
  <li>Respetan la preferencia de los vehículos de emergencia con señales encendidas.</li>
</ul>`
      }
    ],

    interactivos: [
      {
        id: 'limite', titulo: '¿Cuál es el límite?', seccion: 'via-velocidad',
        descripcion: 'Elige la zona y el vehículo y mira la velocidad máxima que da el libro cuando no hay peligro (p. 31).',
        montar: function (el) {
          el.innerHTML = '<div class="fila"><div class="campo"><label>Zona</label><select id="z"><option value="u">Urbana</option><option value="r">Rural</option></select></div>' +
            '<div class="campo"><label>Vehículo</label><select id="v"><option value="bus">Bus (no interurbano)</option><option value="busi">Bus interurbano</option><option value="cam">Camión de 3.860 kg o más</option><option value="esc">Transporte escolar</option><option value="liv1">Liviano, camino con una pista por sentido</option><option value="liv2">Liviano, camino con dos o más pistas por sentido</option></select></div></div><div id="out"></div>';
          var R = { u: { bus: 50, busi: 50, cam: 50, esc: 50, liv1: 50, liv2: 50 }, r: { bus: 90, busi: 100, cam: 90, esc: 90, liv1: 100, liv2: 120 } };
          function calc() {
            var z = el.querySelector('#z').value, v = el.querySelector('#v').value;
            el.querySelector('#out').innerHTML = '<div class="resultado"><b>' + R[z][v] + ' km/h.</b> ' + (z === 'u' ? 'En zona urbana el libro da 50 km/h para todos (p. 31).' : 'Zona rural (p. 31). Siempre por debajo de la velocidad razonable y prudente y de lo que fijen las señales.') + '</div>';
          }
          el.querySelectorAll('select').forEach(function (s) { s.onchange = calc; }); calc();
        }
      },
      {
        id: 'estacionar', titulo: '¿A cuántos metros?', seccion: 'via-estacionar',
        descripcion: 'Distancias mínimas para estacionar (p. 36). Elige la distancia correcta para cada lugar.',
        montar: function (el) {
          var casos = [
            ['Un grifo para incendio.', '5', 'A menos de 5 metros de los grifos está prohibido estacionar.'],
            ['Una esquina.', '10', 'A menos de 10 metros de una esquina.'],
            ['Un cruce ferroviario a nivel.', '20', 'A menos de 20 metros de un cruce ferroviario a nivel.'],
            ['La puerta de un colegio, en horario de clases.', '3', 'A menos de 3 metros de iglesias, colegios, hoteles y salas de espectáculos, en horas de público.'],
            ['La puerta principal de un recinto de Gendarmería.', '15', 'A menos de 15 metros de recintos militares, policiales o de Gendarmería.'],
            ['Una señal de PARE.', '10', 'A menos de 10 metros de una señal PARE, CEDA EL PASO o de peligro.'],
            ['La señal de un paradero de buses.', '20', 'A menos de 20 metros de la señal de parada de locomoción colectiva.'],
            ['La entrada de un hospital.', '10', 'A menos de 10 metros de cuarteles de bomberos, postas y hospitales.']
          ];
          var et = { '3': '3 m', '5': '5 m', '10': '10 m', '15': '15 m', '20': '20 m' };
          var i = 0, ok = 0;
          function pintar() {
            if (i >= casos.length) { el.innerHTML = '<div class="resultado ok"><b>Resultado: ' + ok + ' de ' + casos.length + '.</b> <button class="btn sec" id="re">Repetir</button></div>'; el.querySelector('#re').onclick = function () { i = 0; ok = 0; pintar(); }; return; }
            var c = casos[i];
            el.innerHTML = '<p class="small">Caso ' + (i + 1) + ' de ' + casos.length + ' · Prohibido estacionar a menos de…</p><p style="font-size:18px;font-weight:700">' + c[0] + '</p><div class="opciones-chip">' + Object.keys(et).map(function (k) { return '<button data-v="' + k + '">' + et[k] + '</button>'; }).join('') + '</div><div id="fb"></div>';
            el.querySelectorAll('[data-v]').forEach(function (b) {
              b.onclick = function () {
                var bien = b.dataset.v === c[1]; if (bien) ok++;
                el.querySelectorAll('[data-v]').forEach(function (x) { x.disabled = true; if (x.dataset.v === c[1]) x.classList.add('activo'); });
                el.querySelector('#fb').innerHTML = '<div class="resultado ' + (bien ? 'ok' : 'mal') + '"><b>' + (bien ? '✓ Correcto.' : '✗ Era: ' + et[c[1]] + '.') + '</b> ' + c[2] + ' (p. 36)<div style="margin-top:10px"><button class="btn" id="sig">Siguiente</button></div></div>';
                el.querySelector('#sig').onclick = function () { i++; pintar(); };
              };
            });
          }
          pintar();
        }
      },
      {
        id: 'preferencia', titulo: '¿Quién pasa primero?', seccion: 'via-preferencia',
        descripcion: 'Situaciones de preferencia de paso según el libro (pp. 37-39).',
        montar: function (el) {
          var casos = [
            ['Cruce sin señales. Tú vienes por la izquierda del otro vehículo.', 'otro', 'En un cruce sin señalizar tiene preferencia el que viene por la derecha (p. 37).'],
            ['Quieres entrar a una rotonda y un auto ya circula dentro.', 'otro', 'Tienen preferencia los que circulan por la rotonda sobre los que quieren entrar (p. 37).'],
            ['Zona rural: vas por un camino pavimentado y otro llega por una vía secundaria de tierra a tu derecha.', 'yo', 'En zona rural tiene preferencia el que va por camino pavimentado sobre la vía sin pavimentar (p. 37).'],
            ['Sales de un estacionamiento hacia la calle y se acerca un vehículo.', 'otro', 'Quien se incorpora desde un estacionamiento cede el paso a los que ya circulan (p. 37).'],
            ['Viras a la derecha y un peatón cruza por el paso peatonal de la calle a la que entras.', 'otro', 'Quien vira no tiene preferencia; el peatón la tiene en su paso (pp. 33 y 39).'],
            ['Un peatón inició el cruce con luz verde y la luz cambió a mitad de camino.', 'otro', 'Si inició el cruce reglamentariamente puede terminarlo aunque cambie la señal (p. 39).']
          ];
          var et = { yo: 'Paso yo', otro: 'Pasa el otro' };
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
      { tipo: 'alternativas', seccion: 'via-velocidad', sub: 'vel-limites', enunciado: '¿Cuál es la velocidad máxima de un bus interurbano en zona rural, cuando no hay peligro?', opciones: ['100 km/h', '90 km/h', '120 km/h', '80 km/h'], correcta: 0, explicacion: 'Buses interurbanos: 100 km/h en zona rural (Libro CONASET, cap. 2, p. 31).' },
      { tipo: 'alternativas', seccion: 'via-velocidad', sub: 'vel-limites', enunciado: '¿Cuál es la velocidad máxima de un camión de 3.860 kg o más de peso bruto vehicular en zona rural?', opciones: ['90 km/h', '100 km/h', '120 km/h', '50 km/h'], correcta: 0, explicacion: 'Buses, camiones de 3.860 kg o más y transporte escolar: 90 km/h en zona rural (p. 31).' },
      { tipo: 'alternativas', seccion: 'via-velocidad', sub: 'vel-limites', enunciado: '¿Cuál es la velocidad máxima de un bus en zona urbana?', opciones: ['50 km/h', '60 km/h', '40 km/h', '70 km/h'], correcta: 0, explicacion: 'En zonas urbanas el límite es 50 km/h, también para buses y camiones de 3.860 kg o más (p. 31).' },
      { tipo: 'vf', seccion: 'via-velocidad', sub: 'vel-limites', enunciado: 'En zona rural, un vehículo liviano puede ir a 120 km/h en un camino con dos o más pistas en el mismo sentido.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 31.' },
      { tipo: 'alternativas', seccion: 'via-velocidad', sub: 'vel-especiales', enunciado: 'En una zona de escuela, en el horario de entrada y salida de alumnos, la velocidad máxima es:', opciones: ['30 km/h', '20 km/h', '40 km/h', '50 km/h'], correcta: 0, explicacion: 'No se puede circular a más de 30 km/h (p. 31).' },
      { tipo: 'vf', seccion: 'via-velocidad', sub: 'vel-especiales', enunciado: 'Está permitido circular por debajo de la velocidad mínima fijada para la vía si se va con precaución.', respuesta: false, explicacion: 'No se puede circular a una velocidad menor que la mínima fijada para la vía (p. 31).' },
      { tipo: 'vf', seccion: 'via-velocidad', sub: 'vel-razonable', enunciado: 'Respetar el límite máximo basta: no hay que considerar el clima ni el estado del conductor.', respuesta: false, explicacion: 'La velocidad debe ser razonable y prudente y adaptarse a las condiciones del momento (p. 30).' },
      { tipo: 'alternativas', seccion: 'via-uso', sub: 'uso-pistas', enunciado: 'En una calzada de doble sentido con tres pistas demarcadas, ¿por dónde se circula normalmente?', opciones: ['Por la pista de la derecha', 'Por la pista central', 'Por cualquiera', 'Por la de la izquierda si se va rápido'], correcta: 0, explicacion: 'Por la pista de la derecha, salvo para adelantar, virar a la izquierda o si la pista está señalizada para ese sentido (p. 30).' },
      { tipo: 'vf', seccion: 'via-uso', sub: 'uso-pistas', enunciado: 'Si dos vehículos caben en paralelo dentro de una pista demarcada, pueden circular así.', respuesta: false, explicacion: 'En cada pista solo puede circular una fila de vehículos, aunque por su tamaño fuera posible ir en paralelo (p. 29).' },
      { tipo: 'alternativas', seccion: 'via-uso', sub: 'uso-derecha', enunciado: '¿En cuál de estos casos se permite no circular por la mitad derecha de la calzada?', opciones: ['En vía urbana de un solo sentido', 'Cuando hay poco tránsito', 'De noche', 'En vías rurales de doble sentido'], correcta: 0, explicacion: 'Excepciones: adelantar o sobrepasar, obstáculo en la mitad derecha y vía urbana de un solo sentido (p. 29).' },
      { tipo: 'vf', seccion: 'via-uso', sub: 'uso-rotondas', enunciado: 'En una rotonda se circula por la parte derecha, dejando el centro a la izquierda, salvo señal en contrario.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 30.' },
      { tipo: 'vf', seccion: 'via-uso', sub: 'uso-prohibido', enunciado: 'En la vía pública se pueden hacer trabajos de mecánica que no sean de emergencia si no se obstruye el tránsito.', respuesta: false, explicacion: 'Está prohibido efectuar trabajos de mecánica que no sean de emergencia y lavar vehículos (p. 30).' },
      { tipo: 'alternativas', seccion: 'via-adelantar', sub: 'adel-concepto', enunciado: '¿Qué diferencia al adelantamiento del sobrepaso?', opciones: ['En el adelantamiento se ocupa el lado izquierdo del eje; en el sobrepaso no se traspasa el eje', 'El adelantamiento es por la derecha y el sobrepaso por la izquierda', 'El sobrepaso solo lo hacen las motos', 'No hay diferencia'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 32.' },
      { tipo: 'alternativas', seccion: 'via-adelantar', sub: 'adel-prohibido', enunciado: '¿Desde qué distancia está prohibido adelantar al acercarse a un puente, túnel o cruce de ferrocarril?', opciones: ['200 metros', '100 metros', '50 metros', '300 metros'], correcta: 0, explicacion: 'Prohibido adelantar al atravesarlos o al acercarse desde una distancia mínima de 200 m (p. 33).' },
      { tipo: 'vf', seccion: 'via-adelantar', sub: 'adel-prohibido', enunciado: 'Se puede adelantar al acercarse a la cima de una cuesta si no viene nadie a la vista.', respuesta: false, explicacion: 'Está prohibido adelantar al aproximarse a la cima de una cuesta o a una curva (p. 33).' },
      { tipo: 'alternativas', seccion: 'via-adelantar', sub: 'adel-obligaciones', enunciado: '¿Cuándo se puede sobrepasar por la derecha?', opciones: ['Cuando el otro va a virar o vira a la izquierda, o en vía urbana con tres o más pistas en el mismo sentido', 'Siempre que haya berma', 'Cuando el otro va lento', 'Nunca'], correcta: 0, explicacion: 'Con seguridad y sin salir de la calzada, en esos dos casos (p. 33).' },
      { tipo: 'alternativas', seccion: 'via-adelantar', sub: 'adel-obligaciones', enunciado: '¿Qué debe hacer el conductor que es adelantado?', opciones: ['Ceder el paso y no aumentar la velocidad hasta que termine la maniobra', 'Acelerar para facilitar la maniobra', 'Encender las luces altas', 'Detenerse en la berma'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 33.' },
      { tipo: 'alternativas', seccion: 'via-adelantar', sub: 'adel-obligaciones', enunciado: 'Al adelantar a un ciclo por la derecha (cuando va por la izquierda por una vía exclusiva de micros), ¿qué distancia se guarda?', opciones: ['1,5 metros', '1 metro', '60 centímetros', '3 metros'], correcta: 0, explicacion: 'Distancia obligatoria de 1,5 metros (p. 33).' },
      { tipo: 'vf', seccion: 'via-adelantar', sub: 'adel-motos', enunciado: 'Ciclos y motos pueden sobrepasar por la misma pista a vehículos detenidos para llegar a la línea de detención, a velocidad moderada.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 33.' },
      { tipo: 'alternativas', seccion: 'via-viraje', sub: 'vir-general', enunciado: '¿Con qué anticipación mínima se debe advertir un viraje?', opciones: ['30 metros', '10 metros', '50 metros', '100 metros'], correcta: 0, explicacion: 'Toda maniobra de viraje debe advertirse con una anticipación mínima de 30 m (p. 33).' },
      { tipo: 'vf', seccion: 'via-viraje', sub: 'vir-general', enunciado: 'El vehículo que vira tiene preferencia sobre los peatones que cruzan por un paso no demarcado.', respuesta: false, explicacion: 'Quien vira carece de preferencia y respeta a los peatones en sus pasos, estén o no demarcados (p. 33).' },
      { tipo: 'alternativas', seccion: 'via-viraje', sub: 'vir-derecha', enunciado: 'Un camión con semirremolque va a virar a la derecha. Según el libro, normalmente debe:', opciones: ['Abrirse hacia la izquierda para no invadir la acera y luego girar a la derecha', 'Pegarse al borde derecho como cualquier vehículo', 'Retroceder antes de girar', 'Esperar a que no haya tránsito en la otra calle'], correcta: 0, explicacion: 'Necesita más espacio; los demás deben esperar que termine la maniobra (p. 34).' },
      { tipo: 'alternativas', seccion: 'via-viraje', sub: 'vir-u', enunciado: '¿Dónde está prohibido el viraje en U?', opciones: ['En las intersecciones y a menos de 200 m de curvas, cimas, cruces ferroviarios, puentes y túneles', 'Solo donde hay señal', 'Solo en zona rural', 'Solo de noche'], correcta: 0, explicacion: 'Además donde la señalización lo prohíba (p. 35).' },
      { tipo: 'relacionar', seccion: 'via-maniobras', sub: 'man-senales', enunciado: 'Relaciona la señal con el brazo izquierdo con su significado.', pares: [['Brazo extendido horizontal', 'Viraje a la izquierda'], ['Brazo en ángulo recto hacia arriba', 'Viraje a la derecha'], ['Brazo extendido hacia abajo', 'Reducir velocidad o detenerse']], explicacion: 'Libro CONASET, cap. 2, p. 32.' },
      { tipo: 'vf', seccion: 'via-maniobras', sub: 'man-pista', enunciado: 'Un cambio de pista se puede hacer aunque obligue a frenar a quien circula por la otra pista, si se señalizó a tiempo.', respuesta: false, explicacion: 'Solo se puede efectuar si no obstaculiza la circulación en la pista a la que se entra (p. 32).' },
      { tipo: 'vf', seccion: 'via-maniobras', sub: 'man-distancia', enunciado: 'La distancia con el vehículo de adelante debe permitir detenerse ante cualquier emergencia.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 32.' },
      { tipo: 'alternativas', seccion: 'via-estacionar', sub: 'est-conceptos', enunciado: 'Un bus se detiene un momento para que bajen pasajeros y sigue. Según el libro, eso es:', opciones: ['Una detención', 'Un estacionamiento', 'Una infracción', 'Una parada de emergencia'], correcta: 0, explicacion: 'Detención: también la paralización breve para recibir o dejar pasajeros, solo mientras dura la maniobra (p. 35).' },
      { tipo: 'alternativas', seccion: 'via-estacionar', sub: 'est-como', enunciado: 'Al estacionar en paralelo, ¿a qué distancia de la cuneta derecha deben quedar las ruedas?', opciones: ['A menos de 30 cm', 'A menos de 60 cm', 'A 1 metro', 'A menos de 10 cm'], correcta: 0, explicacion: 'Menos de 30 cm; en vehículos de carga o locomoción colectiva se mide desde el costado de la carrocería (p. 35).' },
      { tipo: 'alternativas', seccion: 'via-estacionar', sub: 'est-como', enunciado: '¿Qué distancia se deja entre vehículos estacionados?', opciones: ['60 cm', '30 cm', '1 metro', '1,5 metros'], correcta: 0, explicacion: '60 cm, en línea, transversal o en ángulo (p. 35).' },
      { tipo: 'alternativas', seccion: 'via-estacionar', sub: 'est-como', enunciado: 'Al estacionar en bajada con caja manual, ¿cómo se dejan las ruedas delanteras y qué marcha?', opciones: ['Hacia la cuneta y en marcha atrás', 'Hacia la calzada y en primera', 'Rectas y en neutro', 'Hacia la cuneta y en primera'], correcta: 0, explicacion: 'Bajada: ruedas hacia la cuneta y marcha atrás. Subida: hacia la calzada y primera (p. 36).' },
      { tipo: 'alternativas', seccion: 'via-estacionar', sub: 'est-distancias', enunciado: '¿A menos de cuántos metros de una esquina está prohibido estacionar?', opciones: ['10 metros', '5 metros', '15 metros', '20 metros'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 36.' },
      { tipo: 'alternativas', seccion: 'via-estacionar', sub: 'est-distancias', enunciado: '¿A menos de cuántos metros de un grifo para incendio está prohibido estacionar?', opciones: ['5 metros', '3 metros', '10 metros', '20 metros'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 36.' },
      { tipo: 'vf', seccion: 'via-estacionar', sub: 'est-prohibido-ambos', enunciado: 'En un camino con dos o más pistas en el mismo sentido está prohibido detenerse y estacionar en la calzada o en la berma.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 36.' },
      { tipo: 'vf', seccion: 'via-estacionar', sub: 'marcha-atras', enunciado: 'En un cruce se puede hacer marcha atrás si no viene nadie.', respuesta: false, explicacion: 'En los cruces solo por indicación expresa de un Carabinero (p. 37).' },
      { tipo: 'alternativas', seccion: 'via-preferencia', sub: 'pref-cruces', enunciado: 'En un cruce sin señalizar coinciden dos vehículos. ¿Quién tiene preferencia?', opciones: ['El que se acerca por la derecha', 'El que va más rápido', 'El vehículo más grande', 'El que llegó por la izquierda'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 37.' },
      { tipo: 'alternativas', seccion: 'via-preferencia', sub: 'pref-cruces', enunciado: 'En una rotonda, ¿quién tiene preferencia?', opciones: ['Los que circulan por la rotonda, sobre los que quieren entrar', 'Los que quieren entrar', 'El que viene por la derecha', 'Los buses'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 37.' },
      { tipo: 'alternativas', seccion: 'via-preferencia', sub: 'pref-pare', enunciado: '¿Qué exige la señal PARE que no exige CEDA EL PASO?', opciones: ['Detenerse siempre', 'Ceder el paso', 'Reducir la velocidad', 'Mirar a ambos lados'], correcta: 0, explicacion: 'Con PARE se detiene el vehículo y se cede el paso; con CEDA EL PASO se reduce la velocidad hasta detenerse si fuera necesario (p. 37).' },
      { tipo: 'alternativas', seccion: 'via-preferencia', sub: 'pref-emergencia', enunciado: 'Un vehículo de emergencia con sus señales encendidas se acerca por detrás en tu mismo sentido. Debes:', opciones: ['Apartarte hacia el lado desocupado de la calzada, deteniéndote si es necesario', 'Acelerar para no estorbarlo', 'Detenerte en medio de la pista', 'Seguir igual'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 38.' },
      { tipo: 'vf', seccion: 'via-preferencia', sub: 'via-pista-emergencia', enunciado: 'Las pistas de emergencia con grava suelta se pueden usar para descansar si no hay otro lugar.', respuesta: false, explicacion: 'Son para frenar en caso de avería de frenos; no se usan sin causa justificada (p. 38).' },
      { tipo: 'alternativas', seccion: 'via-preferencia', sub: 'via-hechizos', enunciado: '¿Qué es un vehículo «hechizo» según el libro?', opciones: ['Uno armado en el país con partes y piezas usadas', 'Uno importado sin homologar', 'Uno con la revisión técnica vencida', 'Uno con carrocería modificada para pasajeros'], correcta: 0, explicacion: 'Tienen prohibida la circulación por carreteras como la Ruta 5, la 68 y la 148, entre otras (p. 39).' },
      { tipo: 'vf', seccion: 'via-preferencia', sub: 'via-restricciones', enunciado: 'Carabineros puede alterar el tránsito o el estacionamiento cuando hay congestión o eventos especiales.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 38.' },
      { tipo: 'alternativas', seccion: 'via-peatones', sub: 'pea-circular', enunciado: 'Si no hay acera, ¿por dónde deben circular los peatones?', opciones: ['Por la berma o franja lateral, por el costado izquierdo', 'Por el centro de la calzada', 'Por el costado derecho', 'Por cualquier lado'], correcta: 0, explicacion: 'Por el costado izquierdo, para tener de frente a los vehículos que vienen en sentido opuesto (p. 39).' },
      { tipo: 'vf', seccion: 'via-peatones', sub: 'pea-cruce', enunciado: 'Si un peatón inició el cruce correctamente y cambia la señal, tiene derecho a terminarlo.', respuesta: true, explicacion: 'Los conductores deben respetar ese derecho (p. 39).' },
      { tipo: 'vf', seccion: 'via-peatones', sub: 'pea-cruce', enunciado: 'Un peatón puede cruzar en diagonal por el área de la intersección si no vienen vehículos.', respuesta: false, explicacion: 'En ningún caso pueden cruzar en diagonal o por el área de intersección (p. 39).' },
      { tipo: 'alternativas', seccion: 'via-viraje', sub: 'vir-izquierda', enunciado: 'Vas por una vía de doble sentido y viras a la izquierda hacia una vía de un solo sentido. ¿Por dónde entras?', opciones: ['Por la pista más próxima al viraje', 'Por la pista de la derecha', 'Por el centro de la calzada', 'Por cualquier pista libre'], correcta: 0, explicacion: 'Te acercas por el lado derecho del eje y entras a la otra vía por la pista más próxima al viraje (p. 34).' }
    ]
  });
})();
