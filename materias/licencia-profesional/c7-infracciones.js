/* Unidad 7 — Infracciones, delitos y sanciones (bloque Común).
   Fuente: Libro del Nuevo Conductor Profesional (CONASET, ed. agosto de 2022), cap. 2, «Infracciones, delitos y
   cuasidelitos relacionados con el tránsito. Sanciones», pp. 133-140. Síntesis propia.
   Contradicciones del libro (callout amarillo, ver CLAUDE.md, Pendientes conocidos): detenerse o estacionar en
   puentes, túneles, cuestas, curvas o cruces aparece como grave (n.° 10) y como menos grave (n.° 23); detenerse en
   doble fila, como grave (n.° 26) y como menos grave (n.° 9). */
(function () {
  Estudio.registrarUnidad({
    id: 'c7', numero: 7, bloque: 'Común',
    titulo: 'Infracciones, delitos y sanciones',
    resumen: 'Los delitos ligados a licencias, placas y certificados falsos; las infracciones gravísimas, graves, menos graves y leves con sus multas en UTM; la reincidencia; otras multas; la suspensión y cancelación de la licencia; la conducción con alcohol o drogas (Ley Tolerancia Cero y Ley Emilia) y quién responde por las infracciones y los daños.',
    lecturas: 'Libro del Nuevo Conductor Profesional (CONASET), cap. 2, «Infracciones, delitos y cuasidelitos relacionados con el tránsito. Sanciones», pp. 133-140. Las listas de infracciones graves y menos graves del libro dicen «entre otras»: aquí se resumen las que trae.',

    glosario: [
      { termino: 'Infracción gravísima', definicion: 'La más seria de las infracciones de tránsito. Ejemplos del libro: no detenerse ante la luz roja o el PARE, conducir sin licencia, exceder en más de 20 km/h el límite o manipular el celular al conducir. Multa de 1,5 a 3 UTM.', fuente: 'Libro CONASET, cap. 2, pp. 133 y 137', seccion: 'inf-gravisimas', sub: 'inf-grav-lista', alias: ['gravisima', 'gravisimas'] },
      { termino: 'Infracción grave', definicion: 'Infracción de tránsito con multa de 1 a 1,5 UTM. Ejemplos: conducir con licencia distinta a la que corresponde, adelantar donde está prohibido, no respetar la preferencia de paso o exceder de 11 a 20 km/h el límite.', fuente: 'Libro CONASET, cap. 2, pp. 134-135 y 137', seccion: 'inf-graves', sub: 'inf-graves-conduccion', alias: ['grave', 'graves'] },
      { termino: 'Infracción menos grave', definicion: 'Infracción de tránsito con multa de 0,5 a 1 UTM. Ejemplos: estacionar en lugares prohibidos, no señalizar antes de virar o exceder hasta en 10 km/h el límite.', fuente: 'Libro CONASET, cap. 2, pp. 136-137', seccion: 'inf-menos', sub: 'inf-menos-lista', alias: ['menos grave', 'menos graves'] },
      { termino: 'Infracción leve', definicion: 'Toda infracción que no está calificada como gravísima, grave o menos grave. Multa de 0,2 a 0,5 UTM.', fuente: 'Libro CONASET, cap. 2, p. 137', seccion: 'inf-menos', sub: 'inf-leves', alias: ['leve', 'leves'] },
      { termino: 'Hoja de Vida del Conductor', definicion: 'Registro del Registro Nacional de Conductores donde quedan anotadas las infracciones gravísimas y graves.', fuente: 'Libro CONASET, cap. 2, p. 135', seccion: 'inf-graves', sub: 'inf-graves-vehiculo', alias: ['hoja de vida', 'registro nacional de conductores'] },
      { termino: 'Tolerancia de velocidad', definicion: 'Rango de 5 km/h en los límites de velocidad máxima que se considera para denunciar las infracciones de velocidad.', fuente: 'Libro CONASET, cap. 2, p. 137', seccion: 'inf-menos', sub: 'inf-leves', alias: ['tolerancia'] },
      { termino: 'Reincidencia', definicion: 'Volver a cometer una infracción gravísima en los últimos 3 años o una grave en los últimos 2: se paga el doble de la multa, y el triple si se repite otra vez.', fuente: 'Libro CONASET, cap. 2, p. 137', seccion: 'inf-multas', sub: 'inf-multa-tabla', alias: ['reincidente', 'reincidentes'] },
      { termino: 'Suspensión de la licencia', definicion: 'Medida que decreta el juez y que impide conducir durante el tiempo de la condena: de 5 a 45 días por una gravísima, de 5 a 30 por acumular graves y de 45 a 90 por acumular gravísimas en 12 meses.', fuente: 'Libro CONASET, cap. 2, p. 138', seccion: 'inf-licencia', sub: 'inf-suspension', alias: ['suspension'] },
      { termino: 'Cancelación de la licencia', definicion: 'Medida que decreta el juez por 3 o más gravísimas en 12 meses, o por haber sido suspendido 3 veces en 12 meses o 4 en 24. Pasados 2 años se puede pedir una nueva licencia.', fuente: 'Libro CONASET, cap. 2, p. 138', seccion: 'inf-licencia', sub: 'inf-cancelacion', alias: ['cancelacion'] },
      { termino: 'Ley Tolerancia Cero', definicion: 'Modificación de la Ley de Tránsito que aumentó las sanciones a quienes conducen con alcohol en el organismo.', fuente: 'Libro CONASET, cap. 2, p. 139', seccion: 'inf-alcohol', sub: 'inf-alc-leyes', alias: ['tolerancia cero'] },
      { termino: 'Responsabilidad solidaria', definicion: 'El conductor, el propietario y el tenedor del vehículo responden juntos de los daños que cause su uso, salvo que los dos últimos prueben que se usó contra su voluntad, sin su conocimiento o sin su autorización.', fuente: 'Libro CONASET, cap. 2, p. 140', seccion: 'inf-alcohol', sub: 'inf-responsables', alias: ['solidaria', 'solidariamente'] },
      { termino: 'UTM', definicion: 'Unidad Tributaria Mensual: unidad en que se expresan las multas de tránsito en el libro.', fuente: 'Libro CONASET, cap. 2, p. 133', seccion: 'inf-multas', sub: 'inf-multa-tabla', alias: ['unidad tributaria mensual', 'unidades tributarias mensuales'] }
    ],

    secciones: [
      {
        id: 'inf-delitos', grupo: 'Infracciones, delitos y sanciones', titulo: 'Delitos: licencias, placas y certificados falsos (p. 133)',
        html: `
<h3 data-sub="inf-delitos-pena">La pena</h3>
<div class="callout red"><p><b>Presidio menor en su grado medio a máximo</b>, suspensión de la licencia o inhabilitación para obtenerla <b>hasta por 5 años</b> y multa de <b>50 a 100 UTM</b>.</p></div>
<h3 data-sub="inf-delitos-conductas">Para quién</h3>
<ul>
  <li>Falsifique una licencia o un documento para obtenerla.</li>
  <li>Conduzca con una licencia <b>falsa o de otra persona</b>.</li>
  <li>Obtenga una licencia sin cumplir los requisitos, o con soborno, influencias, amenazas o certificados falsos.</li>
  <li>Conduzca con placa patente <b>ocultada, alterada, falsa o de otro vehículo</b>.</li>
  <li>Certifique falsamente conocimientos, prácticas o cursos de conducir.</li>
  <li>Otorgue revisiones técnicas sin hacerlas, o falsifique certificados de revisión, de gases, permisos de circulación o seguros.</li>
  <li>Sea responsable de un vehículo con permiso, seguro o revisión técnica falsos, adulterados u obtenidos con una placa falsa.</li>
</ul>`
      },
      {
        id: 'inf-gravisimas', grupo: 'Infracciones, delitos y sanciones', titulo: 'Infracciones gravísimas (p. 133)',
        html: `
<h3 data-sub="inf-grav-lista">Las cinco del libro</h3>
<ol>
  <li>No detenerse ante la <b>luz roja</b> de un semáforo o ante la señal <b>PARE</b>.</li>
  <li>Conducir <b>sin haber obtenido licencia</b>.</li>
  <li>Exceder en <b>más de 20 km/h</b> los límites máximos de velocidad.</li>
  <li>Hacer transporte escolar remunerado sin estar habilitado.</li>
  <li>Conducir <b>manipulando un celular</b> u otro aparato electrónico que no venga de fábrica, salvo con un sistema de manos libres según el reglamento.</li>
</ol>
<div class="callout"><p>Multa: <b>1,5 a 3 UTM</b>. Queda anotada en la Hoja de Vida del Conductor y puede llevar a la <b>suspensión</b> de la licencia (5 a 45 días).</p></div>`
      },
      {
        id: 'inf-graves', grupo: 'Infracciones, delitos y sanciones', titulo: 'Infracciones graves (pp. 134-135)',
        html: `
<p>El libro trae 35, «entre otras». Agrupadas por tema:</p>
<h3 data-sub="inf-graves-conduccion">Al conducir</h3>
<ul>
  <li>Conducir en condiciones físicas o psíquicas deficientes, o con una licencia <b>distinta a la que corresponde</b>.</li>
  <li>Adelantar o sobrepasar en puentes, viaductos, túneles, cruces de ferrocarril o a menos de 200 m; al acercarse a una cima o curva; en un paso peatonal; en un cruce no regulado o <b>por la berma</b>.</li>
  <li>Desobedecer a Carabineros, agentes o inspectores fiscales; no respetar las señales.</li>
  <li>Circular en contra del sentido del tránsito, o por la izquierda del eje en doble sentido (salvo al adelantar).</li>
  <li>No respetar el derecho preferente de paso de un peatón o de otro conductor; infringir las normas sobre virajes.</li>
  <li>Conducir sin luces cuando es obligatorio; no bajar la luz en carretera al encandilar.</li>
  <li>No detenerse antes de cruzar una línea férrea, o cruzarla por un lugar no autorizado.</li>
  <li>Infringir las normas de cinturón de seguridad (también en buses interurbanos).</li>
  <li>Exceder de <b>11 a 20 km/h</b> los límites máximos.</li>
  <li>Usar elementos para evadir la fiscalización; arrojar cigarrillos encendidos.</li>
  <li>Usar indebidamente estacionamientos para personas con discapacidad; circular sin autorización en zonas con restricción por contaminación.</li>
</ul>
<h3 data-sub="inf-graves-vehiculo">El vehículo y el transporte profesional</h3>
<ul>
  <li>Sin <b>placa patente</b>, sin documentación, sin revisión técnica o de gases.</li>
  <li>Dirección o frenos deficientes; neumáticos en mal estado.</li>
  <li>Sin <b>tacógrafo</b> (o en mal estado) cuando es obligatorio.</li>
  <li>Superar los pesos o dimensiones máximos.</li>
  <li>Servicio público de pasajeros sin revisión técnica aprobada; taxi sin taxímetro reglamentario.</li>
  <li>Cargar combustible a un bus de locomoción colectiva <b>con pasajeros</b> adentro.</li>
  <li>Locomoción colectiva con <b>puertas abiertas</b> en movimiento, pasajeros en las pisaderas o sin acercarse a la acera para tomar o dejar pasajeros.</li>
  <li>Locomoción colectiva que toma o deja pasajeros en intersecciones, en segunda fila o en paraderos no autorizados.</li>
  <li>El <b>propietario</b> que mantiene un vehículo de pasajeros o de carga con neumáticos, frenos, dirección, luces o retrorreflectantes en mal estado o sin revisión.</li>
</ul>
<div class="callout green"><p>Si las graves n.° <b>12</b> (dirección o frenos), <b>14</b> (neumáticos), <b>16</b> (sin revisión técnica), <b>18</b> (servicio público sin revisión) o <b>21</b> (tacógrafo) las comete el conductor de un vehículo de <b>pasajeros o de carga que no es su dueño</b>, se le aplica la pena de una infracción <b>leve</b> (p. 135).</p></div>
<p>Las gravísimas y graves quedan anotadas en la <b>Hoja de Vida del Conductor</b> del Registro Nacional de Conductores.</p>
<h3 data-sub="inf-graves-detencion">Detenerse o estacionar</h3>
<p>Graves según el libro: detenerse o estacionar en puentes, túneles, cuestas, curvas, cruces y en calzadas o bermas de caminos de dos o más pistas en el mismo sentido (n.° 10); en doble fila respecto de otro detenido o estacionado junto a la cuneta (n.° 26).</p>
<div class="callout yellow"><p><b>Ojo, el libro se contradice.</b> «Detener o estacionar en puentes, túneles, cuestas, curvas o en cruces» aparece como grave (n.° 10, p. 134) y también como menos grave (n.° 23, p. 137). «Detener en doble fila» aparece como grave (n.° 26, p. 135) y como menos grave (n.° 9, p. 136). Aquí no se elige: confírmalo con el material de la escuela.</p></div>`
      },
      {
        id: 'inf-menos', grupo: 'Infracciones, delitos y sanciones', titulo: 'Infracciones menos graves y leves (pp. 136-137)',
        html: `
<h3 data-sub="inf-menos-lista">Menos graves (selección)</h3>
<ul>
  <li>Estacionar o detenerse en lugares prohibidos (cuando no es grave) o en un espacio para personas con discapacidad sin derecho.</li>
  <li>Infringir las normas de <b>marcha atrás</b>; no respetar las prohibiciones de <b>viraje en U</b>; <b>no señalizar antes de virar</b>.</li>
  <li>Usar mal las luces (fuera del caso grave de ir sin luces).</li>
  <li>No respetar la prioridad de un vehículo de emergencia.</li>
  <li>Sin silenciador o con el escape en malas condiciones; sin vidrios de seguridad, limpiaparabrisas o espejo interior.</li>
  <li>Infringir las normas de transporte de pasajeros en vehículos de carga.</li>
  <li>Que un conductor de locomoción colectiva se niegue a llevar escolares.</li>
  <li>Que el conductor o los pasajeros <b>consuman alcohol</b> dentro del vehículo.</li>
  <li><b>No detenerse, no ayudar y no avisar</b> a la policía si se participó en un siniestro con lesiones.</li>
  <li>Transportar materias peligrosas en un vehículo de alquiler o de transporte colectivo de personas.</li>
  <li>Arrojar basura desde el vehículo; mojar a peatones o ciclistas con agua de la calzada.</li>
  <li>No conducir dentro de la pista o cambiarse de pista sorpresivamente.</li>
  <li>Llevar carga o pasajeros que tapen la visibilidad o impidan controlar dirección y frenos.</li>
  <li>No respetar la vigencia de la licencia o no comunicar el cambio de sus datos.</li>
  <li>Exceder <b>hasta en 10 km/h</b> los límites máximos.</li>
</ul>
<h3 data-sub="inf-leves">Leves y tolerancia de velocidad</h3>
<p><b>Leves:</b> todas las que no están calificadas como gravísimas, graves o menos graves.</p>
<div class="callout"><p>Para <b>denunciar</b> infracciones de velocidad hay una tolerancia de <b>5 km/h</b> sobre los límites máximos (p. 137).</p></div>
<table class="tabla">
  <tr><th>Exceso sobre el límite</th><th>Infracción</th></tr>
  <tr><td>Hasta 10 km/h</td><td>Menos grave</td></tr>
  <tr><td>De 11 a 20 km/h</td><td>Grave</td></tr>
  <tr><td>Más de 20 km/h</td><td>Gravísima</td></tr>
</table>`
      },
      {
        id: 'inf-multas', grupo: 'Infracciones, delitos y sanciones', titulo: 'Multas y otras sanciones (pp. 137-138)',
        html: `
<h3 data-sub="inf-multa-tabla">Multas según el tipo de infracción</h3>
<table class="tabla">
  <tr><th>Infracción</th><th>Multa</th></tr>
  <tr><td>Gravísima</td><td><b>1,5 a 3 UTM</b></td></tr>
  <tr><td>Grave</td><td><b>1 a 1,5 UTM</b></td></tr>
  <tr><td>Menos grave</td><td><b>0,5 a 1 UTM</b></td></tr>
  <tr><td>Leve</td><td><b>0,2 a 0,5 UTM</b></td></tr>
</table>
<p><b>Reincidencia:</b> si se repite una gravísima en los últimos <b>3 años</b> o una grave en los últimos <b>2</b>, la multa se <b>duplica</b>; si se repite otra vez, se <b>triplica</b>. Esto es aparte de las suspensiones o cancelaciones.</p>
<h3 data-sub="inf-otras">Otras multas y concurso de infracciones</h3>
<ul>
  <li>Quien compra un vehículo y no lo inscribe en <b>30 días</b>, o da un domicilio falso: <b>3 a 50 UTM</b>.</li>
  <li>Transportar <b>cargas peligrosas</b> sin cumplir sus normas: <b>5 a 20 UTM</b>.</li>
</ul>
<div class="callout"><p>Si en un mismo hecho se cometen dos o más infracciones, se aplica la multa de <b>mayor grado</b>.</p></div>`
      },
      {
        id: 'inf-licencia', grupo: 'Infracciones, delitos y sanciones', titulo: 'Suspensión y cancelación de la licencia (p. 138)',
        html: `
<h3 data-sub="inf-suspension">Suspensión (la decreta el juez, además de la multa)</h3>
<table class="tabla">
  <tr><th>Causa</th><th>Suspensión</th></tr>
  <tr><td>Una infracción gravísima</td><td>5 a 45 días</td></tr>
  <tr><td>Acumular infracciones graves en los últimos 12 meses</td><td>5 a 30 días</td></tr>
  <tr><td>Acumular infracciones gravísimas en los últimos 12 meses</td><td>45 a 90 días</td></tr>
</table>
<p>Mientras dura, no se puede conducir.</p>
<h3 data-sub="inf-cancelacion">Cancelación</h3>
<ul>
  <li><b>3 o más gravísimas</b> en los últimos 12 meses.</li>
  <li>Suspensión decretada <b>3 veces en 12 meses</b> o <b>4 veces en 24 meses</b>.</li>
</ul>
<p>Pasados <b>2 años</b> desde la cancelación, se puede pedir una nueva licencia siguiendo los trámites.</p>`
      },
      {
        id: 'inf-alcohol', grupo: 'Infracciones, delitos y sanciones', titulo: 'Alcohol y drogas; personas responsables (pp. 139-140)',
        html: `
<h3 data-sub="inf-alc-leyes">Alcohol y drogas</h3>
<p>Conducir bajo la influencia del alcohol arriesga multas, suspensión de la licencia y prisión. Hay <b>cárcel efectiva de al menos un año</b> para quien, ebrio o drogado, cause <b>lesiones gravísimas o la muerte</b> de terceros.</p>
<div class="grid dos">
  <div class="card"><b>Ley Tolerancia Cero</b><p>Aumentó las sanciones a quienes conducen con alcohol en el organismo.</p></div>
  <div class="card"><b>Ley Emilia</b><p>Aumentó las penas de cárcel por conducir ebrio o bajo la influencia de drogas.</p></div>
</div>
<h3 data-sub="inf-alc-agravantes">Grado máximo de la pena</h3>
<ul>
  <li>Conductores reincidentes.</li>
  <li>Conductores que se dedican al <b>transporte de personas o bienes</b>, en el ejercicio de sus funciones.</li>
  <li>Quienes conducen con la licencia cancelada o inhabilitados de por vida.</li>
</ul>
<div class="callout red"><p>Para un conductor profesional en servicio, la pena se aplica en su <b>grado máximo</b> (p. 140).</p></div>
<p>Si en estos casos hay cancelación, el juez puede alzarla después de <b>12 años</b> si hay antecedentes fundados de que el peligro desapareció. La inhabilitación perpetua no se puede alzar.</p>
<h3 data-sub="inf-responsables">Quién responde</h3>
<ul>
  <li>Por las <b>infracciones</b>: el <b>conductor</b>.</li>
  <li>Por los <b>daños</b>: conductor, propietario y tenedor, <b>solidariamente</b>, salvo que los dos últimos prueben que se usó contra su voluntad, sin su conocimiento o sin su autorización expresa o tácita.</li>
  <li>El <b>propietario</b> debe identificar al conductor infractor; responde si no lo hace porque no se le puede notificar (domicilio que no corresponde o no existe).</li>
  <li>Las infracciones por el <b>mal estado del vehículo</b> son responsabilidad del propietario, sin perjuicio de la del conductor.</li>
</ul>`
      }
    ],

    interactivos: [
      {
        id: 'exceso', titulo: '¿Qué infracción es este exceso?', seccion: 'inf-menos',
        descripcion: 'Escribe el límite y la velocidad. Verás cómo califica el exceso el libro y la multa (pp. 133-137). La tolerancia de 5 km/h es para denunciar: el libro no explica cómo se combina con los tramos.',
        montar: function (el) {
          el.innerHTML = '<div class="fila"><div class="campo"><label>Límite (km/h)</label><input id="l" type="number" min="10" max="120" step="5" value="90"></div><div class="campo"><label>Velocidad medida (km/h)</label><input id="v" type="number" min="0" max="200" step="1" value="105"></div></div><div id="out"></div>';
          function calc() {
            var l = parseFloat(el.querySelector('#l').value) || 0, v = parseFloat(el.querySelector('#v').value) || 0, e = v - l, r;
            if (e <= 0) r = '<b>Sin exceso.</b> Igual debe ser una velocidad razonable y prudente.';
            else if (e <= 10) r = '<b>Exceso de ' + e + ' km/h: menos grave</b> (hasta 10 km/h). Multa de 0,5 a 1 UTM.';
            else if (e <= 20) r = '<b>Exceso de ' + e + ' km/h: grave</b> (de 11 a 20 km/h). Multa de 1 a 1,5 UTM; se anota en la Hoja de Vida.';
            else r = '<b>Exceso de ' + e + ' km/h: gravísima</b> (más de 20 km/h). Multa de 1,5 a 3 UTM; el juez suspende la licencia de 5 a 45 días.';
            el.querySelector('#out').innerHTML = '<div class="resultado">' + r + '</div>';
          }
          el.querySelectorAll('input').forEach(function (x) { x.oninput = calc; }); calc();
        }
      },
      {
        id: 'clasifica', titulo: 'Clasifica la infracción', seccion: 'inf-graves',
        descripcion: 'Elige cómo califica el libro cada conducta (pp. 133-137).',
        montar: function (el) {
          var casos = [
            ['Pasar con luz roja.', 'gg', 'Gravísima n.° 1 (p. 133).'],
            ['Conducir un bus con licencia de una clase distinta a la que corresponde.', 'g', 'Grave n.° 2 (p. 134). Conducir sin haber obtenido licencia es gravísima.'],
            ['Escribir un mensaje en el celular mientras se conduce.', 'gg', 'Gravísima n.° 5: manipular un dispositivo móvil (p. 133).'],
            ['Conducir un camión sin tacógrafo cuando es obligatorio.', 'g', 'Grave n.° 21 (p. 135). Si el conductor no es el dueño, se le aplica la pena de una leve.'],
            ['No hacer señales antes de virar.', 'mg', 'Menos grave n.° 5 (p. 136).'],
            ['Cargar combustible a un bus con pasajeros adentro.', 'g', 'Grave n.° 20 (p. 135).'],
            ['Que los pasajeros tomen alcohol dentro del bus.', 'mg', 'Menos grave n.° 13 (p. 136).'],
            ['Superar el peso máximo permitido.', 'g', 'Grave n.° 24 (p. 135).']
          ];
          var et = { gg: 'Gravísima', g: 'Grave', mg: 'Menos grave', l: 'Leve' };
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
      { tipo: 'alternativas', seccion: 'inf-delitos', sub: 'inf-delitos-pena', enunciado: '¿Qué multa arriesga quien conduce con una licencia falsa o de otra persona?', opciones: ['50 a 100 UTM, además de presidio y suspensión o inhabilitación hasta por 5 años', '1,5 a 3 UTM', '3 a 50 UTM', 'Solo una amonestación'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 133.' },
      { tipo: 'vf', seccion: 'inf-delitos', sub: 'inf-delitos-conductas', enunciado: 'Conducir un vehículo con la placa patente ocultada es un delito castigado con presidio.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 133.' },
      { tipo: 'alternativas', seccion: 'inf-gravisimas', sub: 'inf-grav-lista', enunciado: '¿Cuál de estas es una infracción gravísima?', opciones: ['No detenerse ante la señal PARE', 'No hacer señales antes de virar', 'Estacionar en un lugar prohibido', 'Conducir sin la documentación reglamentaria'], correcta: 0, explicacion: 'Gravísima n.° 1 (p. 133). No señalizar y estacionar mal son menos graves; sin documentación, grave.' },
      { tipo: 'alternativas', seccion: 'inf-gravisimas', sub: 'inf-grav-lista', enunciado: '¿Cuándo es gravísimo usar el celular al conducir?', opciones: ['Cuando se lo manipula, salvo que se use un sistema de manos libres según el reglamento', 'Nunca: es solo infracción leve', 'Solo si se produce un siniestro', 'Solo en zona urbana'], correcta: 0, explicacion: 'Gravísima n.° 5 (p. 133).' },
      { tipo: 'vf', seccion: 'inf-gravisimas', sub: 'inf-grav-lista', enunciado: 'Conducir sin haber obtenido la licencia es una infracción gravísima.', respuesta: true, explicacion: 'Gravísima n.° 2 (p. 133).' },
      { tipo: 'alternativas', seccion: 'inf-menos', sub: 'inf-leves', enunciado: 'En una vía con límite de 90 km/h, un camión va a 115 km/h. Según el libro, el exceso es:', opciones: ['Gravísimo (más de 20 km/h)', 'Grave (11 a 20 km/h)', 'Menos grave (hasta 10 km/h)', 'Leve'], correcta: 0, explicacion: 'Exceso de 25 km/h: gravísima (p. 133).' },
      { tipo: 'alternativas', seccion: 'inf-menos', sub: 'inf-leves', enunciado: 'Exceder de 11 a 20 km/h el límite máximo es una infracción:', opciones: ['Grave', 'Gravísima', 'Menos grave', 'Leve'], correcta: 0, explicacion: 'Grave n.° 35 (p. 135).' },
      { tipo: 'alternativas', seccion: 'inf-menos', sub: 'inf-leves', enunciado: '¿Qué tolerancia considera el libro para denunciar infracciones de velocidad?', opciones: ['5 km/h', '10 km/h', '20 km/h', 'Ninguna'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 137.' },
      { tipo: 'vf', seccion: 'inf-menos', sub: 'inf-leves', enunciado: 'Son leves todas las infracciones que no están calificadas como gravísimas, graves o menos graves.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 137.' },
      { tipo: 'alternativas', seccion: 'inf-graves', sub: 'inf-graves-conduccion', enunciado: 'Adelantar por la berma es una infracción:', opciones: ['Grave', 'Gravísima', 'Menos grave', 'Leve'], correcta: 0, explicacion: 'Grave n.° 3 (p. 134).' },
      { tipo: 'vf', seccion: 'inf-graves', sub: 'inf-graves-conduccion', enunciado: 'No bajar las luces en carretera al encandilar a otro conductor es una infracción grave.', respuesta: true, explicacion: 'Grave n.° 15 (p. 134).' },
      { tipo: 'alternativas', seccion: 'inf-graves', sub: 'inf-graves-vehiculo', enunciado: 'Un conductor asalariado maneja un camión con los neumáticos en mal estado. El camión no es suyo. ¿Qué pena se le aplica?', opciones: ['La de una infracción leve', 'La de una grave', 'La de una gravísima', 'Ninguna: responde solo el dueño'], correcta: 0, explicacion: 'Para las graves 12, 14, 16, 18 y 21 cometidas por un conductor de transporte de pasajeros o carga que no es dueño, se aplica la pena de una leve (p. 135).' },
      { tipo: 'alternativas', seccion: 'inf-graves', sub: 'inf-graves-vehiculo', enunciado: '¿Dónde quedan anotadas las infracciones gravísimas y graves?', opciones: ['En la Hoja de Vida del Conductor del Registro Nacional de Conductores', 'En el permiso de circulación', 'En el certificado de revisión técnica', 'En ningún registro'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 135.' },
      { tipo: 'vf', seccion: 'inf-graves', sub: 'inf-graves-vehiculo', enunciado: 'Mantener abiertas las puertas de un bus de locomoción colectiva en movimiento es una infracción grave.', respuesta: true, explicacion: 'Grave n.° 29 (p. 135).' },
      { tipo: 'alternativas', seccion: 'inf-graves', sub: 'inf-graves-vehiculo', enunciado: '¿Qué calificación tiene cargar combustible a un vehículo de locomoción colectiva con pasajeros en su interior?', opciones: ['Grave', 'Leve', 'Gravísima', 'No es infracción'], correcta: 0, explicacion: 'Grave n.° 20 (p. 135).' },
      { tipo: 'alternativas', seccion: 'inf-graves', sub: 'inf-graves-detencion', enunciado: '¿Qué dice esta página sobre la calificación de «detener o estacionar en puentes, túneles, cuestas, curvas o cruces»?', opciones: ['Que el libro la pone como grave (n.° 10) y también como menos grave (n.° 23)', 'Que es gravísima', 'Que es leve', 'Que no es infracción'], correcta: 0, explicacion: 'El libro se contradice entre la p. 134 y la p. 137 (callout amarillo).' },
      { tipo: 'alternativas', seccion: 'inf-menos', sub: 'inf-menos-lista', enunciado: 'No detenerse, no prestar ayuda y no dar cuenta a la policía si se participó en un siniestro con lesiones es, según el libro:', opciones: ['Infracción menos grave', 'Infracción gravísima', 'Infracción leve', 'No es infracción'], correcta: 0, explicacion: 'Menos grave n.° 14 (p. 136).' },
      { tipo: 'vf', seccion: 'inf-menos', sub: 'inf-menos-lista', enunciado: 'Que un conductor de locomoción colectiva se niegue a transportar escolares es una infracción menos grave.', respuesta: true, explicacion: 'Menos grave n.° 12 (p. 136).' },
      { tipo: 'alternativas', seccion: 'inf-menos', sub: 'inf-menos-lista', enunciado: 'Transportar materias peligrosas en un vehículo de transporte colectivo de personas es:', opciones: ['Infracción menos grave', 'Infracción leve', 'Infracción gravísima', 'Permitido con autorización verbal'], correcta: 0, explicacion: 'Menos grave n.° 20 (p. 137).' },
      { tipo: 'alternativas', seccion: 'inf-multas', sub: 'inf-multa-tabla', enunciado: '¿Cuál es la multa por una infracción gravísima?', opciones: ['De 1,5 a 3 UTM', 'De 1 a 1,5 UTM', 'De 0,5 a 1 UTM', 'De 0,2 a 0,5 UTM'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 137.' },
      { tipo: 'relacionar', seccion: 'inf-multas', sub: 'inf-multa-tabla', enunciado: 'Relaciona cada tipo de infracción con su multa.', pares: [['Gravísima', '1,5 a 3 UTM'], ['Grave', '1 a 1,5 UTM'], ['Menos grave', '0,5 a 1 UTM'], ['Leve', '0,2 a 0,5 UTM']], explicacion: 'Libro CONASET, cap. 2, p. 137.' },
      { tipo: 'alternativas', seccion: 'inf-multas', sub: 'inf-multa-tabla', enunciado: 'Un conductor comete una infracción grave y ya había cometido otra grave hace un año. ¿Qué pasa con la multa?', opciones: ['Se duplica', 'Se triplica', 'Queda igual', 'Se reduce a la mitad'], correcta: 0, explicacion: 'Reincidencia en graves dentro de los últimos 2 años: el doble; si vuelve a incurrir, el triple (p. 137).' },
      { tipo: 'vf', seccion: 'inf-multas', sub: 'inf-otras', enunciado: 'Si en un mismo hecho se cometen dos infracciones, se suman ambas multas.', respuesta: false, explicacion: 'Se aplica la multa de mayor grado (p. 138).' },
      { tipo: 'alternativas', seccion: 'inf-multas', sub: 'inf-otras', enunciado: '¿Qué multa arriesga quien transporta cargas peligrosas sin ajustarse a sus normas específicas?', opciones: ['5 a 20 UTM', '3 a 50 UTM', '1 a 1,5 UTM', '50 a 100 UTM'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 138.' },
      { tipo: 'alternativas', seccion: 'inf-multas', sub: 'inf-otras', enunciado: '¿En qué plazo debe inscribir un vehículo quien lo compra?', opciones: ['30 días desde la adquisición', '5 días', '90 días', 'Un año'], correcta: 0, explicacion: 'Si no lo hace o da un domicilio falso: multa de 3 a 50 UTM (p. 138).' },
      { tipo: 'alternativas', seccion: 'inf-licencia', sub: 'inf-suspension', enunciado: '¿Por cuánto tiempo suspende el juez la licencia por una infracción gravísima?', opciones: ['De 5 a 45 días', 'De 45 a 90 días', 'De 5 a 30 días', 'Un año'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 138.' },
      { tipo: 'alternativas', seccion: 'inf-licencia', sub: 'inf-suspension', enunciado: 'Si se acumulan infracciones gravísimas en los últimos 12 meses, la suspensión es de:', opciones: ['45 a 90 días', '5 a 45 días', '5 a 30 días', '2 años'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 138.' },
      { tipo: 'alternativas', seccion: 'inf-licencia', sub: 'inf-cancelacion', enunciado: '¿Cuándo decreta el juez la cancelación de la licencia?', opciones: ['Por 3 o más gravísimas en 12 meses, o por 3 suspensiones en 12 meses o 4 en 24', 'Por una gravísima', 'Por 2 graves en un año', 'Solo por conducir ebrio'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 138.' },
      { tipo: 'vf', seccion: 'inf-licencia', sub: 'inf-cancelacion', enunciado: 'Pasados 2 años desde la cancelación de la licencia se puede solicitar una nueva.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 138.' },
      { tipo: 'alternativas', seccion: 'inf-alcohol', sub: 'inf-alc-agravantes', enunciado: 'Un conductor de bus, en servicio, conduce bajo la influencia del alcohol. Según el libro, ¿cómo se aplica la pena?', opciones: ['En su grado máximo', 'En su grado mínimo', 'Solo con multa', 'Igual que a cualquier conductor'], correcta: 0, explicacion: 'Grado máximo para quienes se dedican al transporte de personas y bienes en el ejercicio de sus funciones (p. 140).' },
      { tipo: 'alternativas', seccion: 'inf-alcohol', sub: 'inf-alc-leyes', enunciado: '¿Qué ley aumentó las sanciones a quienes conducen con alcohol en el organismo?', opciones: ['La Ley Tolerancia Cero', 'La Ley de Tránsito original', 'El reglamento de revisiones técnicas', 'La ley del SOAP'], correcta: 0, explicacion: 'La Ley Emilia, por su parte, aumentó las penas de cárcel por conducir ebrio o drogado (p. 139).' },
      { tipo: 'vf', seccion: 'inf-alcohol', sub: 'inf-alc-leyes', enunciado: 'Quien conduce ebrio y causa la muerte de un tercero arriesga cárcel efectiva de al menos un año.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 139.' },
      { tipo: 'vf', seccion: 'inf-alcohol', sub: 'inf-alc-agravantes', enunciado: 'La inhabilitación perpetua para conducir puede alzarla el juez después de 12 años.', respuesta: false, explicacion: 'Lo que el juez puede alzar después de 12 años es la cancelación; la inhabilitación perpetua es indeclinable (p. 140).' },
      { tipo: 'alternativas', seccion: 'inf-alcohol', sub: 'inf-responsables', enunciado: '¿Quién es responsable de las infracciones a las normas de tránsito?', opciones: ['El conductor', 'Siempre el propietario', 'La empresa de transporte', 'El tenedor del vehículo'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 140.' },
      { tipo: 'alternativas', seccion: 'inf-alcohol', sub: 'inf-responsables', enunciado: '¿Quiénes responden solidariamente de los daños causados con el uso de un vehículo?', opciones: ['El conductor, el propietario y el tenedor', 'Solo el conductor', 'Solo el propietario', 'La compañía del SOAP'], correcta: 0, explicacion: 'Salvo que el propietario o el tenedor prueben que se usó contra su voluntad, sin su conocimiento o sin su autorización (p. 140).' },
      { tipo: 'vf', seccion: 'inf-alcohol', sub: 'inf-responsables', enunciado: 'Las infracciones derivadas del mal estado del vehículo son responsabilidad del propietario, sin perjuicio de la del conductor.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 140.' }
    ]
  });
})();
