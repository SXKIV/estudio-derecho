/* Unidad 1 — Definiciones (bloque Común).
   Fuente: Libro del Nuevo Conductor Profesional (CONASET, ed. agosto de 2022), cap. 1, pp. 13-26.
   El libro no numera sus títulos: cada sección indica sus páginas. Síntesis propia. */
(function () {
  Estudio.registrarUnidad({
    id: 'c1', numero: 1, bloque: 'Común',
    titulo: 'Definiciones',
    resumen: 'Las definiciones que el libro entrega para entender la Ley de Tránsito: generales (conductor, licencia), de la vía (calzada, berma, eje, pistas, cruces, líneas de detención, zonas urbana, rural y de tránsito calmado) y del vehículo (bus, minibús, vehículos de carga, tractocamión, semirremolque, vehículos de emergencia, luces, pesos y tacógrafo).',
    lecturas: 'Libro del Nuevo Conductor Profesional (CONASET), cap. 1 «Definiciones», pp. 13-26. El libro no está numerado: cada sección indica sus páginas.',

    glosario: [
      { termino: 'Conductor', definicion: 'Toda persona que conduce o tiene el control físico de un vehículo motorizado en la vía pública, que maneja un vehículo remolcado por otro, o que dirige cualquier otro vehículo, un animal de silla o de tiro, o el arreo de animales.', fuente: 'Libro CONASET, cap. 1, p. 15', seccion: 'def-generales', sub: 'def-gen' },
      { termino: 'Licencia de conductor', definicion: 'Documento que otorga la autoridad competente para que una persona pueda conducir un vehículo.', fuente: 'Libro CONASET, cap. 1, p. 15', seccion: 'def-generales', sub: 'def-gen', alias: ['licencia de conducir', 'licencia'] },
      { termino: 'Acera', definicion: 'Parte de una vía destinada al uso de peatones.', fuente: 'Libro CONASET, cap. 1, p. 15', seccion: 'def-via', sub: 'def-via-tipos', alias: ['vereda'] },
      { termino: 'Autopista', definicion: 'Vía para desplazamientos de larga distancia entre ciudades o a través de ellas, con calzadas distintas para cada sentido, separada del entorno y con accesos controlados y limitados.', fuente: 'Libro CONASET, cap. 1, p. 16', seccion: 'def-via', sub: 'def-via-tipos' },
      { termino: 'Autovía', definicion: 'Vía parecida a la autopista, pero adaptada a las zonas urbanas.', fuente: 'Libro CONASET, cap. 1, p. 16', seccion: 'def-via', sub: 'def-via-tipos' },
      { termino: 'Berma', definicion: 'Faja lateral junto a la calzada de un camino. Puede estar pavimentada o no.', fuente: 'Libro CONASET, cap. 1, p. 16', seccion: 'def-via', sub: 'def-via-tipos' },
      { termino: 'Calzada', definicion: 'Parte de una vía destinada al uso de vehículos y animales.', fuente: 'Libro CONASET, cap. 1, p. 16', seccion: 'def-via', sub: 'def-via-tipos' },
      { termino: 'Camino', definicion: 'Vía rural destinada al uso de peatones, vehículos y animales. En zona urbana, la vía equivalente es la avenida o calle.', fuente: 'Libro CONASET, cap. 1, p. 16', seccion: 'def-via', sub: 'def-via-tipos' },
      { termino: 'Cruce regulado', definicion: 'Cruce con un semáforo que funciona normalmente (sin contar la intermitencia) o con un Carabinero que dirige el tránsito.', fuente: 'Libro CONASET, cap. 1, p. 17', seccion: 'def-via', sub: 'def-cruces' },
      { termino: 'Cuneta', definicion: 'En las calles, el ángulo que forman la calzada y la acera. En los caminos, el foso lateral de poca profundidad.', fuente: 'Libro CONASET, cap. 1, p. 17', seccion: 'def-via', sub: 'def-marcas' },
      { termino: 'Demarcación', definicion: 'Símbolo, palabra o marca longitudinal o transversal pintada en la calzada para guiar el tránsito de vehículos y peatones.', fuente: 'Libro CONASET, cap. 1, p. 17', seccion: 'def-via', sub: 'def-marcas' },
      { termino: 'Eje de calzada', definicion: 'Línea longitudinal, demarcada o imaginaria, que separa los sentidos opuestos de circulación. Si no está demarcada, divide la calzada en dos partes iguales.', fuente: 'Libro CONASET, cap. 1, p. 18', seccion: 'def-via', sub: 'def-marcas', alias: ['eje de la calzada', 'linea central'] },
      { termino: 'Intersección', definicion: 'Área común de calzadas que se cruzan o convergen.', fuente: 'Libro CONASET, cap. 1, p. 18', seccion: 'def-via', sub: 'def-cruces', alias: ['cruce'] },
      { termino: 'Línea de detención', definicion: 'Línea transversal, demarcada o imaginaria, antes de una intersección o paso peatonal, que no deben sobrepasar los vehículos que deben detenerse. Si no está demarcada: a no menos de un metro antes en cruces regulados y pasos peatonales, y justo antes de la intersección en los demás cruces.', fuente: 'Libro CONASET, cap. 1, pp. 18-19', seccion: 'def-via', sub: 'def-cruces', alias: ['linea de detencion de vehiculos'] },
      { termino: 'Paso para peatones', definicion: 'Senda de seguridad en la calzada, señalizada según el reglamento. En cruces regulados sin demarcar, es la franja que forma la prolongación imaginaria de las aceras.', fuente: 'Libro CONASET, cap. 1, p. 19', seccion: 'def-via', sub: 'def-cruces', alias: ['paso peatonal', 'cruce peatonal'] },
      { termino: 'Pista de circulación', definicion: 'Faja demarcada o imaginaria destinada al tránsito de una fila de vehículos.', fuente: 'Libro CONASET, cap. 1, p. 19', seccion: 'def-via', sub: 'def-marcas', alias: ['pista'] },
      { termino: 'Rotonda', definicion: 'Área común de calzadas que convergen y cuyo tránsito interno es circular.', fuente: 'Libro CONASET, cap. 1, p. 20', seccion: 'def-via', sub: 'def-cruces' },
      { termino: 'Zona de tránsito calmado', definicion: 'Vía o conjunto de vías urbanas de un área definida donde, por condiciones físicas u operacionales, rigen velocidades máximas menores a las de la ley: 40, 30 o 20 km/h.', fuente: 'Libro CONASET, cap. 1, p. 21', seccion: 'def-via', sub: 'def-zonas', alias: ['transito calmado'] },
      { termino: 'Zona urbana', definicion: 'Área cuyos límites, para la Ley de Tránsito, determina y señaliza la autoridad competente. La zona rural es la que excluye las zonas urbanas.', fuente: 'Libro CONASET, cap. 1, p. 21', seccion: 'def-via', sub: 'def-zonas', alias: ['zona rural'] },
      { termino: 'Bus', definicion: 'Vehículo a motor diseñado y equipado para transportar pasajeros y equipaje, con 18 o más asientos incluido el del conductor.', fuente: 'Libro CONASET, cap. 1, p. 21', seccion: 'def-pasajeros', sub: 'def-buses', alias: ['autobus'] },
      { termino: 'Minibús', definicion: 'Bus de un piso con 12 a 17 asientos, incluido el del conductor.', fuente: 'Libro CONASET, cap. 1, p. 22', seccion: 'def-pasajeros', sub: 'def-buses' },
      { termino: 'Bus articulado', definicion: 'Bus de dos secciones rígidas unidas por una articulación; los espacios de pasajeros están comunicados y se puede pasar de una parte a otra por la unión.', fuente: 'Libro CONASET, cap. 1, p. 22', seccion: 'def-pasajeros', sub: 'def-buses' },
      { termino: 'Vehículo de locomoción colectiva', definicion: 'Vehículo motorizado de uso público para el transporte remunerado de personas, salvo los taxis que no hacen servicio colectivo.', fuente: 'Libro CONASET, cap. 1, p. 26', seccion: 'def-pasajeros', sub: 'def-colectiva', alias: ['locomocion colectiva'] },
      { termino: 'Vehículo de carga', definicion: 'Vehículo a motor que por su diseño y equipo está destinado al transporte de carga. Puede arrastrar un remolque o un semirremolque.', fuente: 'Libro CONASET, cap. 1, p. 25', seccion: 'def-carga', sub: 'def-carga-tipos' },
      { termino: 'Camión', definicion: 'Vehículo de carga que transporta la carga exclusivamente sobre una plataforma fijada a su chasis.', fuente: 'Libro CONASET, cap. 1, p. 26', seccion: 'def-carga', sub: 'def-carga-tipos' },
      { termino: 'Tractocamión', definicion: 'Vehículo a motor diseñado y equipado para arrastrar un semirremolque.', fuente: 'Libro CONASET, cap. 1, p. 26', seccion: 'def-carga', sub: 'def-carga-tipos' },
      { termino: 'Semirremolque', definicion: 'Remolque diseñado para acoplarse a un tractocamión, al que traspasa una parte importante de su peso total.', fuente: 'Libro CONASET, cap. 1, p. 24', seccion: 'def-carga', sub: 'def-carga-tipos' },
      { termino: 'Vehículo de emergencia', definicion: 'El de Carabineros, de Investigaciones, del Cuerpo de Bomberos y las ambulancias de instituciones fiscales o de establecimientos particulares con permiso de la autoridad.', fuente: 'Libro CONASET, cap. 1, p. 26', seccion: 'def-carga', sub: 'def-emergencia' },
      { termino: 'Masa por eje', definicion: 'Masa que transmiten al suelo todas las ruedas acopladas a un eje.', fuente: 'Libro CONASET, cap. 1, p. 24', seccion: 'def-pesos', sub: 'def-masas' },
      { termino: 'Peso bruto total', definicion: 'Suma de la tara más el peso máximo de la carga o de los pasajeros. También se llama peso bruto vehicular.', fuente: 'Libro CONASET, cap. 1, p. 24', seccion: 'def-pesos', sub: 'def-masas', alias: ['peso bruto vehicular', 'pbt', 'pbv'] },
      { termino: 'Tara', definicion: 'Peso del vehículo sin pasajeros ni carga, incluidos el agua, el combustible, el lubricante, los repuestos y las herramientas obligatorias. También se llama masa en orden de marcha.', fuente: 'Libro CONASET, cap. 1, p. 25', seccion: 'def-pesos', sub: 'def-masas', alias: ['masa en orden de marcha'] },
      { termino: 'Tacógrafo', definicion: 'Dispositivo que registra datos de la marcha del vehículo, como la velocidad, las distancias recorridas y los tiempos de conducción y descanso del conductor.', fuente: 'Libro CONASET, cap. 1, p. 25', seccion: 'def-pesos', sub: 'def-equipo' },
      { termino: 'Luz baja', definicion: 'Luz de los focos delanteros cuyo borde superior es paralelo a la calzada y que permite ver obstáculos a no menos de 50 metros.', fuente: 'Libro CONASET, cap. 1, p. 23', seccion: 'def-pesos', sub: 'def-luces' },
      { termino: 'Luz alta', definicion: 'Luz de los focos delanteros proyectada en forma paralela a la calzada, que permite ver obstáculos a no menos de 150 metros.', fuente: 'Libro CONASET, cap. 1, p. 23', seccion: 'def-pesos', sub: 'def-luces' },
      { termino: 'Permiso de circulación', definicion: 'Documento que otorga la autoridad para individualizar al vehículo y a su dueño, de modo que pueda circular por las vías públicas. También se llama padrón.', fuente: 'Libro CONASET, cap. 1, p. 24', seccion: 'def-pesos', sub: 'def-docs', alias: ['padron'] },
      { termino: 'Chasis', definicion: 'Armazón del vehículo: bastidor, ruedas y transmisión, con o sin motor, sin la carrocería ni los accesorios para el conductor, los pasajeros o la carga.', fuente: 'Libro CONASET, cap. 1, p. 23', seccion: 'def-pesos', sub: 'def-equipo' },
      { termino: 'Ciclo', definicion: 'Vehículo no motorizado de una o más ruedas propulsado solo por personas (bicicletas, triciclos). También lo es el que tiene un motor eléctrico auxiliar de hasta 0,25 kW que se corta a los 25 km/h o al dejar de pedalear.', fuente: 'Libro CONASET, cap. 1, p. 23', seccion: 'def-carga', sub: 'def-otros', alias: ['bicicleta'] }
    ],

    secciones: [
      {
        id: 'def-generales', grupo: 'Capítulo 1. Definiciones', titulo: 'Para qué sirven las definiciones; definiciones generales (p. 15)',
        html: `
<p>El libro parte con las definiciones más importantes para entender la <b>Ley de Tránsito</b> y sus normas. Las agrupa en tres: generales, de la vía y del vehículo.</p>
<div class="grid dos">
  <div class="card"><b>Generales</b><p>Conductor y licencia de conductor.</p></div>
  <div class="card"><b>De la vía</b><p>Calzada, berma, pistas, cruces, líneas de detención y zonas.</p></div>
  <div class="card"><b>Del vehículo</b><p>Tipos de buses y de vehículos de carga, luces, pesos y documentos.</p></div>
</div>
<h3 data-sub="def-gen">Generales</h3>
<p><b>Conductor</b> no es solo quien maneja un vehículo motorizado. También lo es:</p>
<ul>
  <li>quien tiene el <b>control físico</b> de un vehículo motorizado en la vía pública;</li>
  <li>quien maneja un vehículo <b>remolcado</b> por otro;</li>
  <li>quien dirige cualquier otro vehículo, un <b>animal de silla o de tiro</b>, o el <b>arreo de animales</b>.</li>
</ul>
<p>La <b>licencia de conductor</b> es el documento que da la autoridad competente para conducir un vehículo.</p>
<div class="callout"><p>Las preguntas del examen suelen usar estas palabras con su sentido legal: conviene distinguir <b>calzada</b> de <b>berma</b>, <b>adelantar</b> de <b>sobrepasar</b> (unidad 2) y <b>detención</b> de <b>estacionamiento</b> (unidad 2).</p></div>`
      },
      {
        id: 'def-via', grupo: 'Capítulo 1. Definiciones', titulo: 'Relacionadas con la vía (pp. 15-21)',
        html: `
<h3 data-sub="def-via-tipos">Tipos de vía y sus partes</h3>
<table class="tabla">
  <tr><th>Término</th><th>Qué es</th></tr>
  <tr><td>Vía</td><td>Calle, camino u otro lugar destinado al tránsito.</td></tr>
  <tr><td>Avenida o calle</td><td>Vía <b>urbana</b> para peatones, vehículos y animales.</td></tr>
  <tr><td>Camino</td><td>Vía <b>rural</b> para peatones, vehículos y animales.</td></tr>
  <tr><td>Autopista</td><td>Larga distancia entre ciudades o a través de ellas; calzadas distintas por sentido; separada del entorno; accesos controlados.</td></tr>
  <tr><td>Autovía</td><td>Como la autopista, pero adaptada a zonas urbanas.</td></tr>
  <tr><td>Calzada</td><td>Parte de la vía para <b>vehículos y animales</b>.</td></tr>
  <tr><td>Acera</td><td>Parte de la vía para <b>peatones</b>.</td></tr>
  <tr><td>Berma</td><td>Faja lateral junto a la calzada de un <b>camino</b>; pavimentada o no.</td></tr>
  <tr><td>Ciclovía</td><td>Espacio exclusivo de bicicletas y triciclos.</td></tr>
  <tr><td>Vía exclusiva</td><td><b>Calzada</b> señalizada solo para ciertos vehículos que fija la autoridad.</td></tr>
  <tr><td>Pista de uso exclusivo</td><td><b>Espacio de la calzada</b> señalizado solo para ciertos vehículos que fija la autoridad.</td></tr>
</table>
<h3 data-sub="def-marcas">Pistas, eje y marcas</h3>
<ul>
  <li><b>Pista de circulación:</b> faja demarcada o imaginaria para <b>una fila</b> de vehículos.</li>
  <li><b>Eje de calzada:</b> línea longitudinal, demarcada o imaginaria, que separa los sentidos opuestos. Sin demarcación, divide la calzada en <b>dos partes iguales</b>.</li>
  <li><b>Demarcación:</b> símbolo, palabra o marca pintada en la calzada para guiar a vehículos y peatones.</li>
  <li><b>Cuneta:</b> en las calles, el ángulo entre calzada y acera; en los caminos, el foso lateral poco profundo.</li>
  <li><b>Estacionamiento o aparcamiento:</b> lugar permitido por la autoridad para estacionar.</li>
  <li><b>Esquina:</b> vértice del ángulo que forman las líneas de edificación o de deslinde.</li>
</ul>
<h3 data-sub="def-cruces">Cruces, pasos y líneas de detención</h3>
<ul>
  <li><b>Intersección:</b> área común de calzadas que se cruzan o convergen. <b>Rotonda:</b> la misma idea, con tránsito interno circular.</li>
  <li><b>Cruce regulado:</b> con semáforo funcionando normalmente (la <b>intermitencia no cuenta</b>) o con un <b>Carabinero</b> dirigiendo el tránsito.</li>
  <li><b>Cruce de ferrocarriles:</b> intersección de una calle o camino con una vía férrea con tráfico regular de trenes.</li>
  <li><b>Paso para peatones:</b> senda señalizada; en cruces regulados sin demarcar, la prolongación imaginaria de las aceras. También pueden usarlo ciclistas si la situación lo permite.</li>
  <li><b>Peatón:</b> persona que se desplaza a pie por una vía pública.</li>
</ul>
<div class="grid dos">
  <div class="card"><b>Línea de detención</b><p>No la sobrepasa el vehículo que debe detenerse. Si no está pintada:</p><p>• cruces regulados y pasos peatonales: <b>a no menos de 1 metro antes</b>;<br>• otros cruces: <b>justo antes</b> de la intersección.</p></div>
  <div class="card"><b>Línea de detención adelantada y zona de espera especial</b><p>Antes de un cruce con semáforo: zona señalizada donde ciclos y motocicletas se detienen y parten <b>delante</b> de los demás vehículos motorizados.</p></div>
</div>
<h3 data-sub="def-zonas">Zonas</h3>
<ul>
  <li><b>Zona urbana:</b> sus límites los fija y señaliza la autoridad competente.</li>
  <li><b>Zona rural:</b> todo lo que no es zona urbana.</li>
  <li><b>Zona de tránsito calmado:</b> vías urbanas de un área definida con máximas <b>menores a las de la ley</b>: <b>40, 30 o 20 km/h</b>.</li>
</ul>`
      },
      {
        id: 'def-pasajeros', grupo: 'Capítulo 1. Definiciones', titulo: 'Vehículos de pasajeros (pp. 21-26)',
        html: `
<h3 data-sub="def-buses">Automóvil, bus y minibús</h3>
<p>La diferencia entre bus y minibús está en el <b>número de asientos, contando el del conductor</b>:</p>
<div class="flow"><div class="node">Minibús<small>un piso, 12 a 17 asientos</small></div><div class="arrow">→</div><div class="node y">Bus o autobús<small>18 o más asientos</small></div></div>
<table class="tabla">
  <tr><th>Tipo</th><th>Rasgo que lo define</th></tr>
  <tr><td>Automóvil</td><td>Vehículo a motor sobre todo para pasajeros y su equipaje; puede arrastrar un remolque.</td></tr>
  <tr><td>Bus urbano</td><td>Para servicio urbano: asientos y <b>espacio para pasajeros de pie</b>.</td></tr>
  <tr><td>Bus interurbano</td><td>Para transporte interurbano: <b>sin</b> espacio especial para pasajeros de pie.</td></tr>
  <tr><td>Bus articulado</td><td>Dos secciones rígidas unidas por una articulación; los pasajeros pueden pasar de una a otra.</td></tr>
  <tr><td>Trolley-bus</td><td>Bus accionado eléctricamente por una línea aérea.</td></tr>
</table>
<h3 data-sub="def-colectiva">Locomoción colectiva, taxi y transporte escolar</h3>
<ul>
  <li><b>Locomoción colectiva:</b> servicio <b>remunerado</b> de transporte de personas en vehículos de uso público.</li>
  <li><b>Vehículo de locomoción colectiva:</b> vehículo motorizado de uso público para transporte remunerado de personas, <b>salvo los taxis</b> que no hacen servicio colectivo.</li>
  <li><b>Taxi:</b> automóvil destinado públicamente al transporte de personas.</li>
  <li><b>Vehículo de transporte escolar:</b> construido para llevar <b>más de 7 pasajeros sentados</b> y destinado a llevar escolares hacia o desde el colegio u otra actividad.</li>
</ul>`
      },
      {
        id: 'def-carga', grupo: 'Capítulo 1. Definiciones', titulo: 'Vehículos de carga, de emergencia y otros (pp. 22-26)',
        html: `
<h3 data-sub="def-carga-tipos">Vehículos de carga</h3>
<table class="tabla">
  <tr><th>Tipo</th><th>Rasgo que lo define</th></tr>
  <tr><td>Vehículo de carga</td><td>A motor, destinado al transporte de carga; puede arrastrar un <b>remolque o un semirremolque</b>.</td></tr>
  <tr><td>Camión</td><td>Lleva la carga <b>solo sobre una plataforma fijada a su chasis</b>.</td></tr>
  <tr><td>Tractocamión</td><td>Diseñado para <b>arrastrar un semirremolque</b>.</td></tr>
  <tr><td>Semirremolque</td><td>Se acopla a un tractocamión y le traspasa <b>una parte importante de su peso</b>.</td></tr>
  <tr><td>Triciclo motorizado de carga</td><td>Tres ruedas, solo para carga; capacidad máxima de <b>300 kg</b>.</td></tr>
</table>
<figure class="diagrama" style="max-width:440px;margin:16px auto">
  <svg viewBox="0 0 320 150" role="img" aria-label="Esquema de un tractocamión que arrastra un semirremolque apoyado sobre él">
    <rect x="20" y="40" width="190" height="60" rx="4" fill="#eaf4fb" stroke="#1479c9" stroke-width="2"/>
    <text x="115" y="75" font-size="12" text-anchor="middle" fill="#637386">Semirremolque</text>
    <rect x="205" y="55" width="40" height="30" fill="#fff8cc" stroke="#c9a400" stroke-width="2"/>
    <rect x="235" y="45" width="65" height="55" rx="6" fill="#fff" stroke="#1479c9" stroke-width="2"/>
    <text x="267" y="77" font-size="11" text-anchor="middle" fill="#637386">Tracto</text>
    <circle cx="60" cy="108" r="10" fill="#fff" stroke="#637386" stroke-width="3"/>
    <circle cx="85" cy="108" r="10" fill="#fff" stroke="#637386" stroke-width="3"/>
    <circle cx="225" cy="108" r="10" fill="#fff" stroke="#637386" stroke-width="3"/>
    <circle cx="280" cy="108" r="10" fill="#fff" stroke="#637386" stroke-width="3"/>
    <text x="225" y="140" font-size="11" text-anchor="middle" fill="#637386">el semirremolque apoya parte</text>
    <text x="225" y="30" font-size="11" text-anchor="middle" fill="#637386">de su peso aquí ↓</text>
  </svg>
  <figcaption>Tractocamión con semirremolque: el semirremolque no tiene eje delantero y apoya parte de su peso en el tracto (esquema propio, p. 24).</figcaption>
</figure>
<h3 data-sub="def-emergencia">Vehículos de emergencia</h3>
<p>Son los de <b>Carabineros de Chile</b>, de <b>Investigaciones</b>, del <b>Cuerpo de Bomberos</b> y las <b>ambulancias</b> de instituciones fiscales o de establecimientos particulares con permiso de la autoridad.</p>
<p>El <b>carro de bomberos</b> está diseñado para extinguir incendios: estanque de agua, bomba impulsora y equipos para incendios y rescate.</p>
<h3 data-sub="def-otros">Motocicletas y ciclos</h3>
<ul>
  <li><b>Motocicleta:</b> motorizada de dos, tres o cuatro ruedas, con luces delanteras, traseras y de detención. Masa en orden de marcha: hasta <b>680 kg</b> (dos o tres ruedas), hasta <b>400 kg</b> los cuatriciclos (<b>550 kg</b> si son de mercancías) y hasta <b>350 kg</b> el cuatriciclo ligero.</li>
  <li><b>Ciclo:</b> no motorizado, movido solo por personas (bicicletas, triciclos). También es ciclo, y se trata como no motorizado, el que tiene un motor eléctrico auxiliar de hasta <b>0,25 kW</b> que se corta a los <b>25 km/h</b> o antes si se deja de pedalear.</li>
</ul>`
      },
      {
        id: 'def-pesos', grupo: 'Capítulo 1. Definiciones', titulo: 'Pesos, luces, documentos y equipo (pp. 23-25)',
        html: `
<h3 data-sub="def-masas">Masa por eje, tara y peso bruto total</h3>
<div class="flow"><div class="node">Tara<small>vehículo sin pasajeros ni carga</small></div><div class="arrow">+</div><div class="node">Carga o pasajeros<small>peso máximo</small></div><div class="arrow">=</div><div class="node y">Peso bruto total<small>o peso bruto vehicular</small></div></div>
<ul>
  <li>La <b>tara</b> (o masa en orden de marcha) incluye agua, combustible, lubricante, repuestos y herramientas obligatorias.</li>
  <li>La <b>masa por eje</b> es la que transmiten al suelo todas las ruedas de ese eje.</li>
</ul>
<div class="callout"><p>El peso bruto vehicular vuelve en otras unidades: por ejemplo, los camiones de <b>3.860 kg o más</b> tienen límites de velocidad propios (unidad 2, p. 31) y los remolques de ese peso deben llevar placa patente (unidad 3, p. 40).</p></div>
<h3 data-sub="def-luces">Luces</h3>
<div class="grid dos">
  <div class="card"><b>Luz baja</b><p>Borde superior del haz paralelo a la calzada. Ve obstáculos a <b>no menos de 50 m</b>.</p></div>
  <div class="card"><b>Luz alta</b><p>Haz paralelo a la calzada. Ve obstáculos a <b>no menos de 150 m</b>.</p></div>
</div>
<p><b>Luz de estacionamiento:</b> continua o intermitente; permite identificar un vehículo estacionado.</p>
<h3 data-sub="def-docs">Placa patente y permiso de circulación</h3>
<ul>
  <li><b>Placa patente:</b> distintivo que individualiza al vehículo.</li>
  <li><b>Permiso de circulación o padrón:</b> documento de la autoridad que individualiza al vehículo y a su dueño para que pueda circular por las vías públicas.</li>
</ul>
<h3 data-sub="def-equipo">Chasis y tacógrafo</h3>
<ul>
  <li><b>Chasis:</b> bastidor, ruedas y transmisión, con o sin motor; <b>sin</b> carrocería ni accesorios para conductor, pasajeros o carga.</li>
  <li><b>Tacógrafo:</b> registra velocidad, distancias recorridas y tiempos de conducción y descanso del conductor.</li>
</ul>`
      }
    ],

    interactivos: [
      {
        id: 'asientos', titulo: '¿Bus o minibús? Cuenta los asientos', seccion: 'def-pasajeros',
        descripcion: 'Escribe cuántos asientos tiene el vehículo (incluido el del conductor) y mira cómo lo clasifica el libro.',
        montar: function (el) {
          el.innerHTML = '<div class="fila"><div class="campo"><label>Asientos, con el del conductor</label><input id="n" type="number" min="1" max="90" value="15"></div><div class="campo"><label>¿Un piso?</label><select id="piso"><option value="1">Sí, un piso</option><option value="2">No, dos pisos</option></select></div></div><div id="out"></div>';
          function calc() {
            var n = parseInt(el.querySelector('#n').value, 10), uno = el.querySelector('#piso').value === '1', r;
            if (!(n > 0)) r = ['Escribe un número.', ''];
            else if (n >= 18) r = ['Bus o autobús', 'Tiene 18 o más asientos incluido el del conductor (p. 21).'];
            else if (n >= 12 && uno) r = ['Minibús', 'Bus de un piso con 12 a 17 asientos incluido el del conductor (p. 22).'];
            else if (n >= 12) r = ['Ni bus ni minibús según estas definiciones', 'El minibús es de un piso; con menos de 18 asientos no es bus (pp. 21-22).'];
            else r = ['Ni bus ni minibús', 'Con menos de 12 asientos no calza en ninguna de las dos definiciones (pp. 21-22).'];
            el.querySelector('#out').innerHTML = '<div class="resultado"><b>' + r[0] + '.</b> ' + r[1] + '</div>';
          }
          el.querySelectorAll('input,select').forEach(function (x) { x.oninput = calc; x.onchange = calc; }); calc();
        }
      },
      {
        id: 'quees', titulo: '¿De qué hablamos?', seccion: 'def-via',
        descripcion: 'Lee la descripción y elige el término del libro que corresponde.',
        montar: function (el) {
          var casos = [
            ['Faja lateral junto a la calzada de un camino rural, sin pavimentar.', 'berma', 'Berma: faja lateral de un camino; puede estar pavimentada o no (p. 16).'],
            ['Cruce con semáforo en amarillo intermitente toda la noche.', 'nocruce', 'No es cruce regulado: la intermitencia no cuenta (p. 17).'],
            ['Cruce donde un Carabinero dirige el tránsito.', 'regulado', 'Cruce regulado: semáforo funcionando normalmente o Carabinero dirigiendo (p. 17).'],
            ['Faja imaginaria por donde circula una fila de vehículos.', 'pista', 'Pista de circulación: demarcada o imaginaria, para una fila (p. 19).'],
            ['Línea imaginaria que divide en dos partes iguales una calzada sin pintar.', 'eje', 'Eje de calzada: sin demarcación, divide la calzada en dos partes iguales (p. 18).'],
            ['Parte de la vía por donde circulan vehículos y animales.', 'calzada', 'Calzada (p. 16). La acera es para peatones.']
          ];
          var et = { berma: 'Berma', calzada: 'Calzada', pista: 'Pista de circulación', eje: 'Eje de calzada', regulado: 'Cruce regulado', nocruce: 'No es cruce regulado' };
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
        id: 'pbt', titulo: 'Calcula el peso bruto total', seccion: 'def-pesos',
        descripcion: 'Peso bruto total = tara + peso máximo de la carga o pasajeros. Cambia los valores y mira el resultado.',
        montar: function (el) {
          el.innerHTML = '<div class="fila"><div class="campo"><label>Tara (kg)</label><input id="t" type="number" min="0" step="10" value="2500"></div><div class="campo"><label>Carga máxima (kg)</label><input id="c" type="number" min="0" step="10" value="1500"></div></div><div id="out"></div>';
          function calc() {
            var t = parseFloat(el.querySelector('#t').value) || 0, c = parseFloat(el.querySelector('#c').value) || 0, s = t + c;
            el.querySelector('#out').innerHTML = '<div class="resultado"><b>Peso bruto total: ' + s.toLocaleString('es-CL') + ' kg.</b> ' + (s >= 3860 ? 'Llega a 3.860 kg o más: en la unidad 2 verás que un camión así tiene límites de velocidad propios (p. 31).' : 'Queda bajo 3.860 kg (umbral que usa el libro para los límites de velocidad, p. 31).') + '</div>';
          }
          el.querySelectorAll('input').forEach(function (x) { x.oninput = calc; }); calc();
        }
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'def-pasajeros', sub: 'def-buses', enunciado: '¿Cuántos asientos debe tener un bus, incluido el del conductor?', opciones: ['18 o más', '12 o más', 'Más de 17 sin contar el del conductor', '9 o más'], correcta: 0, explicacion: 'Bus o autobús: 18 o más asientos incluido el del conductor (Libro CONASET, cap. 1, p. 21).' },
      { tipo: 'alternativas', seccion: 'def-pasajeros', sub: 'def-buses', enunciado: 'Un vehículo de un piso con 14 asientos incluido el del conductor es:', opciones: ['Un minibús', 'Un bus', 'Un bus interurbano', 'Un vehículo de transporte escolar'], correcta: 0, explicacion: 'Minibús: bus de un piso de 12 a 17 asientos incluido el del conductor (p. 22).' },
      { tipo: 'vf', seccion: 'def-pasajeros', sub: 'def-buses', enunciado: 'El bus interurbano tiene un espacio especial para pasajeros de pie.', respuesta: false, explicacion: 'Es el bus urbano el que tiene espacio para pasajeros de pie; el interurbano no lo tiene (p. 22).' },
      { tipo: 'relacionar', seccion: 'def-pasajeros', sub: 'def-buses', enunciado: 'Relaciona cada tipo de bus con su rasgo.', pares: [['Bus urbano', 'Asientos y espacio para pasajeros de pie'], ['Bus interurbano', 'Sin espacio especial para pasajeros de pie'], ['Bus articulado', 'Dos secciones rígidas comunicadas'], ['Trolley-bus', 'Accionado eléctricamente por línea aérea']], explicacion: 'Libro CONASET, cap. 1, p. 22.' },
      { tipo: 'alternativas', seccion: 'def-pasajeros', sub: 'def-colectiva', enunciado: '¿Qué vehículos quedan fuera de la definición de vehículo de locomoción colectiva?', opciones: ['Los taxis que no efectúan servicio colectivo', 'Los minibuses', 'Los buses interurbanos', 'Los trolley-buses'], correcta: 0, explicacion: 'Vehículo de locomoción colectiva: uso público y transporte remunerado de personas, exceptuados los taxis que no efectúen servicio colectivo (p. 26).' },
      { tipo: 'alternativas', seccion: 'def-pasajeros', sub: 'def-colectiva', enunciado: 'Según el libro, un vehículo de transporte escolar está construido para llevar:', opciones: ['Más de 7 pasajeros sentados', 'Más de 17 pasajeros', 'Exactamente 12 pasajeros', 'Pasajeros sentados y de pie'], correcta: 0, explicacion: 'Vehículo para el transporte escolar: construido para transportar más de 7 pasajeros sentados (p. 26).' },
      { tipo: 'alternativas', seccion: 'def-via', sub: 'def-cruces', enunciado: '¿Cuándo un cruce es «regulado»?', opciones: ['Cuando tiene un semáforo funcionando normalmente o un Carabinero dirigiendo el tránsito', 'Cuando tiene una señal PARE', 'Cuando tiene un semáforo, aunque esté en intermitente', 'Cuando tiene paso para peatones demarcado'], correcta: 0, explicacion: 'Cruce regulado: semáforo funcionando normalmente, excluyendo la intermitencia, o Carabinero dirigiendo el tránsito (p. 17).' },
      { tipo: 'vf', seccion: 'def-via', sub: 'def-cruces', enunciado: 'Un cruce con el semáforo en intermitente se considera cruce regulado.', respuesta: false, explicacion: 'La definición excluye la intermitencia (p. 17).' },
      { tipo: 'alternativas', seccion: 'def-via', sub: 'def-cruces', enunciado: 'En un cruce regulado, si la línea de detención no está demarcada, se entiende que está:', opciones: ['A no menos de un metro antes del cruce o del paso peatonal', 'Justo en el borde de la intersección', 'A 5 metros antes del cruce', 'Donde termina la acera'], correcta: 0, explicacion: 'Sin demarcación: en cruces regulados y pasos peatonales, a no menos de un metro antes; en otros cruces, justo antes de la intersección (p. 19).' },
      { tipo: 'vf', seccion: 'def-via', sub: 'def-cruces', enunciado: 'La zona de espera especial permite a ciclos y motocicletas detenerse y partir delante de los demás vehículos motorizados en un cruce con semáforo.', respuesta: true, explicacion: 'Libro CONASET, cap. 1, pp. 19-20.' },
      { tipo: 'alternativas', seccion: 'def-via', sub: 'def-marcas', enunciado: 'Si el eje de la calzada no está demarcado, ¿cómo se determina?', opciones: ['Divide la calzada en dos partes iguales', 'Lo fija el conductor según el tránsito', 'Coincide con el borde derecho de la calzada', 'No existe eje si no está pintado'], correcta: 0, explicacion: 'Si no existe demarcación, la división es en dos partes iguales (p. 18).' },
      { tipo: 'alternativas', seccion: 'def-via', sub: 'def-via-tipos', enunciado: '¿Cuál es la diferencia entre calzada y acera?', opciones: ['La calzada es para vehículos y animales; la acera, para peatones', 'La calzada es rural; la acera, urbana', 'La calzada es solo para buses; la acera, para autos', 'No hay diferencia'], correcta: 0, explicacion: 'Calzada: uso de vehículos y animales (p. 16). Acera: uso de peatones (p. 15).' },
      { tipo: 'vf', seccion: 'def-via', sub: 'def-via-tipos', enunciado: 'La berma siempre está pavimentada.', respuesta: false, explicacion: 'Berma: faja lateral adyacente a la calzada de un camino; puede estar pavimentada o no (p. 16).' },
      { tipo: 'relacionar', seccion: 'def-via', sub: 'def-via-tipos', enunciado: 'Relaciona cada vía con su definición.', pares: [['Camino', 'Vía rural'], ['Avenida o calle', 'Vía urbana'], ['Autopista', 'Larga distancia, accesos controlados'], ['Autovía', 'Como autopista, adaptada a zona urbana']], explicacion: 'Libro CONASET, cap. 1, p. 16.' },
      { tipo: 'alternativas', seccion: 'def-via', sub: 'def-zonas', enunciado: '¿Qué velocidades máximas menciona el libro para las zonas de tránsito calmado?', opciones: ['40, 30 o 20 km/h', '50, 40 o 30 km/h', 'Solo 30 km/h', '60 o 50 km/h'], correcta: 0, explicacion: 'Zona de tránsito calmado: máximas inferiores a las de la ley, que pueden ser de 40, 30 o 20 km/h (p. 21).' },
      { tipo: 'vf', seccion: 'def-via', sub: 'def-zonas', enunciado: 'La zona rural es el área geográfica que excluye las zonas urbanas.', respuesta: true, explicacion: 'Libro CONASET, cap. 1, p. 21.' },
      { tipo: 'alternativas', seccion: 'def-carga', sub: 'def-carga-tipos', enunciado: '¿Qué vehículo está diseñado para arrastrar un semirremolque?', opciones: ['El tractocamión', 'El camión', 'El minibús', 'El triciclo motorizado de carga'], correcta: 0, explicacion: 'Tractocamión: vehículo a motor diseñado y equipado para arrastrar un semirremolque (p. 26).' },
      { tipo: 'alternativas', seccion: 'def-carga', sub: 'def-carga-tipos', enunciado: '¿Qué distingue al semirremolque?', opciones: ['Se acopla a un tractocamión y le traspasa una parte importante de su peso', 'Tiene motor propio', 'Lleva la carga sobre una plataforma fijada a su chasis', 'Solo puede llevar pasajeros'], correcta: 0, explicacion: 'Semirremolque: remolque diseñado para acoplarse a un tractocamión, al que transfiere una parte importante de su peso total (p. 24).' },
      { tipo: 'vf', seccion: 'def-carga', sub: 'def-carga-tipos', enunciado: 'El camión transporta la carga exclusivamente sobre una plataforma fijada a su chasis.', respuesta: true, explicacion: 'Libro CONASET, cap. 1, p. 26.' },
      { tipo: 'alternativas', seccion: 'def-carga', sub: 'def-carga-tipos', enunciado: '¿Cuál es la capacidad máxima de carga de un triciclo motorizado de carga?', opciones: ['300 kg', '550 kg', '680 kg', '1.000 kg'], correcta: 0, explicacion: 'Su capacidad de carga no puede superar los 300 kilos (p. 25).' },
      { tipo: 'alternativas', seccion: 'def-carga', sub: 'def-emergencia', enunciado: '¿Cuál de estos NO aparece en la definición de vehículo de emergencia?', opciones: ['Un bus de locomoción colectiva', 'Un vehículo de Carabineros', 'Un carro de bomberos', 'Una ambulancia con permiso de la autoridad'], correcta: 0, explicacion: 'Vehículo de emergencia: Carabineros, Investigaciones, Cuerpo de Bomberos y ambulancias fiscales o particulares con permiso (p. 26).' },
      { tipo: 'vf', seccion: 'def-carga', sub: 'def-otros', enunciado: 'Una bicicleta con motor eléctrico auxiliar de 0,25 kW que se corta a los 25 km/h se considera ciclo, es decir, vehículo no motorizado.', respuesta: true, explicacion: 'Libro CONASET, cap. 1, p. 23.' },
      { tipo: 'alternativas', seccion: 'def-pesos', sub: 'def-masas', enunciado: 'El peso bruto total de un vehículo es:', opciones: ['La tara más el peso máximo de la carga o pasajeros', 'El peso de la carga solamente', 'La masa sobre el eje trasero', 'El peso del vehículo sin combustible'], correcta: 0, explicacion: 'Peso bruto total o vehicular: suma de la tara más el peso máximo de la carga o pasajeros (p. 24).' },
      { tipo: 'alternativas', seccion: 'def-pesos', sub: 'def-masas', enunciado: '¿Qué incluye la tara?', opciones: ['El peso del vehículo sin pasajeros ni carga, con agua, combustible, lubricante, repuestos y herramientas obligatorias', 'El peso del vehículo con su carga máxima', 'Solo el peso del chasis', 'El peso de los pasajeros y su equipaje'], correcta: 0, explicacion: 'Tara o masa en orden de marcha (p. 25).' },
      { tipo: 'alternativas', seccion: 'def-pesos', sub: 'def-luces', enunciado: '¿A qué distancia mínima permite ver obstáculos la luz alta?', opciones: ['150 metros', '50 metros', '200 metros', '100 metros'], correcta: 0, explicacion: 'Luz alta: permite ver obstáculos a no menos de 150 m; la baja, a no menos de 50 m (p. 23).' },
      { tipo: 'vf', seccion: 'def-pesos', sub: 'def-luces', enunciado: 'La luz baja debe permitir ver obstáculos a no menos de 50 metros.', respuesta: true, explicacion: 'Libro CONASET, cap. 1, p. 23.' },
      { tipo: 'alternativas', seccion: 'def-pesos', sub: 'def-equipo', enunciado: '¿Qué registra el tacógrafo?', opciones: ['Velocidad, distancias recorridas y tiempos de conducción y descanso', 'Solo el consumo de combustible', 'La presión de los neumáticos', 'El peso de la carga'], correcta: 0, explicacion: 'Tacógrafo (p. 25).' },
      { tipo: 'vf', seccion: 'def-pesos', sub: 'def-equipo', enunciado: 'El chasis incluye la carrocería del vehículo.', respuesta: false, explicacion: 'El chasis comprende bastidor, ruedas y transmisión, con o sin motor, excluida la carrocería y los accesorios (p. 23).' },
      { tipo: 'alternativas', seccion: 'def-pesos', sub: 'def-docs', enunciado: '¿Qué otro nombre da el libro al permiso de circulación?', opciones: ['Padrón', 'Placa patente', 'Certificado de inscripción', 'Licencia'], correcta: 0, explicacion: 'Permiso de circulación o padrón: individualiza al vehículo y a su dueño para que circule (p. 24).' },
      { tipo: 'alternativas', seccion: 'def-generales', sub: 'def-gen', enunciado: 'Según el libro, ¿quién también es «conductor»?', opciones: ['Quien dirige el arreo de animales', 'Solo quien tiene licencia profesional', 'El dueño del vehículo aunque no lo maneje', 'El pasajero del asiento delantero'], correcta: 0, explicacion: 'Conductor incluye a quien dirige cualquier otro vehículo, un animal de silla o de tiro, o el arreo de animales (p. 15).' },
      { tipo: 'vf', seccion: 'def-generales', sub: 'def-gen', enunciado: 'Quien maneja un vehículo remolcado por otro también es conductor.', respuesta: true, explicacion: 'Libro CONASET, cap. 1, p. 15.' }
    ]
  });
})();
