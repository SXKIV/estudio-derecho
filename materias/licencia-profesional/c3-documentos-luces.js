/* Unidad 3 — Documentos del vehículo, luces y elementos obligatorios (bloque Común).
   Fuente: Libro del Nuevo Conductor Profesional (CONASET, ed. agosto de 2022), cap. 2, apartado «Vehículo»:
   Documentación (pp. 40-43) y Luces y señales (pp. 45-48). «Pesos y dimensiones máximos» (pp. 43-45) está marcado
   en el índice para las Clases A3, A4 y A5: va en la unidad cam1 (bloque A4). Síntesis propia. */
(function () {
  Estudio.registrarUnidad({
    id: 'c3', numero: 3, bloque: 'Común',
    titulo: 'Documentos del vehículo, luces y elementos obligatorios',
    resumen: 'Los documentos que todo vehículo motorizado debe tener (placa patente única, permiso de circulación, revisión técnica y de gases, SOAP), el Registro de Vehículos Motorizados, los plazos de pago del permiso y la periodicidad de la revisión técnica; los focos obligatorios, sus colores y su uso (luz alta y baja, encandilamiento, adelantamientos de noche, curvas), las señales sonoras y los elementos obligatorios.',
    lecturas: 'Libro del Nuevo Conductor Profesional (CONASET), cap. 2, apartado «Vehículo»: «Documentación», pp. 40-43, y «Luces y señales», pp. 45-48. Pesos y dimensiones (pp. 43-45) se estudian en el bloque A4.',

    glosario: [
      { termino: 'Placa patente única', definicion: 'Placa única y definitiva que se obtiene en el Servicio de Registro Civil e Identificación al inscribir el vehículo en el Registro de Vehículos Motorizados.', fuente: 'Libro CONASET, cap. 2, p. 40', seccion: 'doc-obligatorios', sub: 'doc-placa', alias: ['patente', 'placa patente'] },
      { termino: 'Registro de Vehículos Motorizados', definicion: 'Registro a cargo del Servicio de Registro Civil e Identificación donde se inscriben los vehículos. Su certificado de inscripción no es necesario portarlo en el vehículo.', fuente: 'Libro CONASET, cap. 2, p. 40', seccion: 'doc-obligatorios', sub: 'doc-rvm', alias: ['rvm', 'certificado de inscripcion'] },
      { termino: 'Revisión técnica', definicion: 'Revisión reglamentaria que hacen establecimientos habilitados para comprobar que el vehículo mantiene las condiciones de seguridad. Si se aprueba, se entrega un certificado y un distintivo para el parabrisas.', fuente: 'Libro CONASET, cap. 2, pp. 41-42', seccion: 'doc-revision', sub: 'rt-periodicidad', alias: ['certificado de revision tecnica'] },
      { termino: 'SOAP', definicion: 'Seguro Obligatorio de Accidentes Personales. Lo deben tener todos los vehículos motorizados y sus remolques; cubre muerte, lesiones y gastos médicos (hasta cierto límite) del conductor, los pasajeros y cualquier otro afectado. Se renueva cada año y su certificado vigente se lleva siempre en el vehículo.', fuente: 'Libro CONASET, cap. 2, p. 43', seccion: 'doc-soap', sub: 'soap', alias: ['seguro obligatorio', 'seguro obligatorio de accidentes personales'] },
      { termino: 'Encandilamiento', definicion: 'Deslumbramiento que las luces de un vehículo causan a otros usuarios, sobre todo de noche. Se evita cambiando a luz baja a tiempo, regulando los focos y distribuyendo bien la carga.', fuente: 'Libro CONASET, cap. 2, p. 47', seccion: 'luces-uso', sub: 'luz-encandilar', alias: ['encandilar', 'deslumbramiento'] },
      { termino: 'Luz de retroceso', definicion: 'Luz trasera que se enciende al ir marcha atrás. Los vehículos de 4 o más ruedas llevan 2 y deben ser de color blanco, aunque el resto de las luces traseras sea rojo.', fuente: 'Libro CONASET, cap. 2, pp. 45-46', seccion: 'luces-focos', sub: 'luz-colores', alias: ['luces de retroceso'] },
      { termino: 'Tercera luz de freno', definicion: 'Luz de freno en la parte central trasera, en posición elevada. La exige el libro a automóviles, station wagons, camionetas, furgones, taxis y vehículos de transporte escolar.', fuente: 'Libro CONASET, cap. 2, p. 45', seccion: 'luces-focos', sub: 'luz-focos' },
      { termino: 'Permiso de circulación (impuesto)', definicion: 'Impuesto anual que pagan los dueños de vehículos motorizados, en cualquier municipalidad. Para renovarlo se necesitan la revisión técnica y de gases aprobada, el seguro obligatorio vigente y el permiso anterior.', fuente: 'Libro CONASET, cap. 2, p. 41', seccion: 'doc-permiso', sub: 'perm-plazos', alias: ['pago del permiso'] },
      { termino: 'Señales sonoras', definicion: 'Uso de la bocina u otro aparato sonoro. Está prohibido, salvo para vehículos de emergencia en servicio urgente y para los demás cuando sea estrictamente necesario para prevenir un siniestro. Nunca dentro de un túnel ni al entrar o salir de él.', fuente: 'Libro CONASET, cap. 2, p. 48', seccion: 'luces-sonoras', sub: 'sonoras', alias: ['bocina'] },
      { termino: 'Cuñas de seguridad', definicion: 'Elementos que, junto con el botiquín, deben llevar los vehículos de carga, de locomoción colectiva y de transporte escolar: dos cuñas.', fuente: 'Libro CONASET, cap. 2, p. 48', seccion: 'luces-sonoras', sub: 'elementos', alias: ['cunas'] }
    ],

    secciones: [
      {
        id: 'doc-obligatorios', grupo: 'Vehículo: documentación', titulo: 'Documentos obligatorios, placa patente y RVM (pp. 40-41)',
        html: `
<h3 data-sub="doc-lista">Lo que todo vehículo motorizado debe tener para circular</h3>
<div class="grid dos">
  <div class="card"><b>Placa patente única</b></div>
  <div class="card"><b>Permiso de circulación</b><p>comprobante de pago al día</p></div>
  <div class="card"><b>Revisión técnica u homologación</b><p>y certificado de emisión de contaminantes, vigentes</p></div>
  <div class="card"><b>Seguro obligatorio</b><p>de accidentes causados por vehículos motorizados</p></div>
</div>
<h3 data-sub="doc-remolques">Remolques y semirremolques</h3>
<p>Los de peso bruto vehicular <b>igual o superior a 3.860 kg</b> llevan placa patente y se inscriben en el <b>Registro Especial de Remolques y Semirremolques</b> del Registro Civil.</p>
<h3 data-sub="doc-placa">Placa patente única</h3>
<p>Única y definitiva. Se obtiene en el <b>Registro Civil</b> al inscribir el vehículo en el RVM. No la usan:</p>
<ul>
  <li>vehículos nuevos en traslado o exhibición, con permiso provisorio de la municipalidad;</li>
  <li>vehículos extranjeros en tránsito temporal;</li>
  <li>vehículos nuevos que tramitan patente y permiso, por un máximo de <b>cinco días</b>;</li>
  <li>vehículos de las Fuerzas Armadas y de Carabineros.</li>
</ul>
<h3 data-sub="doc-rvm">Certificado de inscripción en el RVM</h3>
<p>Contiene: número de registro; nombre, apellidos y domicilio del dueño; marca, año, modelo y números de fábrica; fecha de emisión; fecha de inscripción y de cambio de dueño. <b>No es necesario portarlo</b> en el vehículo.</p>
<p>En camiones y tractocamiones de <b>3.860 kg o más</b>, agrega: peso bruto vehicular, número y disposición de ejes, potencia del motor y tipo de tracción, tipo de carrocería y placa patente única.</p>`
      },
      {
        id: 'doc-permiso', grupo: 'Vehículo: documentación', titulo: 'Permiso de circulación (p. 41)',
        html: `
<h3 data-sub="perm-plazos">Un impuesto anual: plazos de pago</h3>
<p>Lo pagan todos los dueños de vehículos motorizados, <b>desde el 1 de febrero</b>. El plazo final depende del vehículo:</p>
<table class="tabla">
  <tr><th>Vehículo</th><th>Hasta</th></tr>
  <tr><td>Automóviles</td><td>31 de marzo</td></tr>
  <tr><td>Taxis y <b>buses</b></td><td><b>31 de mayo</b></td></tr>
  <tr><td>Vehículos de <b>carga</b>, motos y motonetas</td><td><b>30 de septiembre</b></td></tr>
</table>
<p>Se puede pagar en <b>cualquier municipalidad</b>, y cambiarse a otra con una petición de traslado.</p>
<h3 data-sub="perm-exentos">Exentos del pago</h3>
<ul>
  <li>Fuerzas Armadas, cuando son de uso exclusivamente militar.</li>
  <li>Cuerpo de Bomberos.</li>
  <li>Misiones diplomáticas y consulares extranjeras acreditadas (propios o en leasing con opción de compra).</li>
</ul>
<h3 data-sub="perm-renovar">Qué se necesita para renovarlo</h3>
<div class="grid dos">
  <div class="card"><b>Vehículo antiguo</b><p>Revisión técnica y de gases aprobada, seguro obligatorio vigente y permiso anterior.</p></div>
  <div class="card"><b>Vehículo nuevo</b><p>Copia de la factura, revisión técnica u homologación, análisis de gases, seguro obligatorio e inscripción en el Registro Civil.</p></div>
</div>`
      },
      {
        id: 'doc-revision', grupo: 'Vehículo: documentación', titulo: 'Revisión técnica (pp. 41-42)',
        html: `
<h3 data-sub="rt-periodicidad">Cada cuánto</h3>
<p>La hacen establecimientos habilitados. El plazo depende del tipo de vehículo. Es <b>cada 6 meses</b> para:</p>
<table class="tabla">
  <tr><th>Vehículo</th><th>Excepción: cada 4 meses</th></tr>
  <tr><td>Transporte de personas con <b>más de 9 asientos</b> incluido el conductor</td><td>Transporte público urbano con <b>20 años o más</b></td></tr>
  <tr><td>Carga con capacidad de <b>más de 1.750 kg</b>, y sus remolques y semirremolques</td><td>—</td></tr>
  <tr><td>Taxis</td><td>Desde <b>13 años</b> de antigüedad</td></tr>
  <tr><td>Vehículos de enseñanza de la conducción</td><td>—</td></tr>
  <tr><td>Transporte escolar</td><td>Peso bruto total bajo 3.860 kg y <b>15 años o más</b></td></tr>
  <tr><td>Vehículos a GLP o GNC</td><td>—</td></tr>
  <tr><td>Región Metropolitana: inscritos en el RVM antes del 1 de septiembre de 1992</td><td>—</td></tr>
  <tr><td>Región Metropolitana: camionetas, jeeps y furgones de personas jurídicas inscritos después del 1 de septiembre de 1992</td><td>—</td></tr>
</table>
<h3 data-sub="rt-que">Qué se revisa</h3>
<p>Dirección, frenos, luces, llantas y neumáticos, suspensión y transmisión, alimentación y escape, emisión de contaminantes, parabrisas y vidrios, carrocería, puertas, asientos y ventilación, espejos, bocina, limpiaparabrisas, elementos de seguridad, velocímetro e instrumentos.</p>
<h3 data-sub="rt-certificado">Resultado</h3>
<ul>
  <li><b>Rechazado:</b> debe volver a revisión para comprobar que se arreglaron los desperfectos.</li>
  <li><b>Aprobado:</b> certificado, normalmente en <b>dos ejemplares</b> (uno se porta en el vehículo; otro sirve para renovar el permiso), y un <b>distintivo</b> en el parabrisas donde no estorbe la visión.</li>
</ul>`
      },
      {
        id: 'doc-soap', grupo: 'Vehículo: documentación', titulo: 'Seguro obligatorio (SOAP) (p. 43)',
        html: `
<h3 data-sub="soap">Seguro Obligatorio de Accidentes Personales</h3>
<ul>
  <li>Lo deben tener <b>todos los vehículos motorizados y sus remolques</b>.</li>
  <li>Se lleva <b>siempre</b> en el vehículo el certificado vigente.</li>
  <li>Cubre <b>muerte, lesiones corporales y gastos médicos</b> (hasta cierto límite) del conductor, de los pasajeros y de cualquier otro afectado en un siniestro en que participe el vehículo.</li>
</ul>
<div class="callout"><p>El SOAP se renueva <b>anualmente</b>.</p></div>`
      },
      {
        id: 'luces-focos', grupo: 'Vehículo: luces y señales', titulo: 'Focos obligatorios y sus colores (pp. 45-46)',
        html: `
<h3 data-sub="luz-focos">Vehículos de 4 o más ruedas</h3>
<div class="grid dos">
  <div class="card"><b>Adelante</b><p>2 focos de luz baja y alta, 2 luces de estacionamiento y 2 luces destellantes de viraje.</p></div>
  <div class="card"><b>Atrás</b><p>2 de estacionamiento, 2 de viraje, 2 de freno, 2 de retroceso, 2 rojas fijas y una que ilumine la placa patente.</p></div>
</div>
<p>Automóviles, station wagons, camionetas, furgones, taxis y transporte escolar llevan además una <b>tercera luz de freno</b>, central y elevada.</p>
<p>Remolques y semirremolques llevan atrás las mismas luces que un vehículo de 4 ruedas, <b>salvo la tercera luz de freno</b>.</p>
<h3 data-sub="luz-ancho">Vehículos anchos y remolques pesados</h3>
<ul>
  <li><b>2 metros o más de ancho:</b> 2 luces <b>amarillas adelante</b> y 2 <b>rojas atrás</b>, en los extremos superiores de la carrocería, para mostrar ancho y alto.</li>
  <li>Remolques y semirremolques <b>modelo 2001 o posterior</b> de <b>7 toneladas o más</b>: además, <b>3 luces amarillo ámbar en cada lateral</b>.</li>
</ul>
<h3 data-sub="luz-colores">Colores</h3>
<table class="tabla">
  <tr><th>Dónde</th><th>Color</th></tr>
  <tr><td>Adelante</td><td>Blanco o amarillo</td></tr>
  <tr><td>Atrás</td><td>Rojo</td></tr>
  <tr><td>Retroceso</td><td>Blanco</td></tr>
  <tr><td>Viraje trasero</td><td>Rojo o amarillo</td></tr>
</table>`
      },
      {
        id: 'luces-uso', grupo: 'Vehículo: luces y señales', titulo: 'Uso de las luces y encandilamiento (pp. 46-47)',
        html: `
<h3 data-sub="luz-cuando">Cuándo encenderlas</h3>
<ul>
  <li>Desde <b>media hora después de la puesta del sol</b> hasta <b>media hora antes de su salida</b>.</li>
  <li>Cuando el tiempo lo aconseje (niebla, lluvia, nieve).</li>
  <li>Al circular por <b>vías interurbanas</b>.</li>
  <li>Por seguridad, también al amanecer, antes de que oscurezca y cuando otros puedan vernos mal (por ejemplo, si tienen el sol de frente o salen de un túnel).</li>
</ul>
<div class="grid dos">
  <div class="card"><b>Vías urbanas</b><p>Luz <b>baja</b>.</p></div>
  <div class="card"><b>Caminos y vías rurales</b><p>Luz <b>alta</b>.</p></div>
</div>
<p>Con luz alta, al cruzarse con otro vehículo se cambia a baja a una distancia prudente, <b>no menor de 200 metros</b>. También al acercarse por detrás a otro, para no encandilarlo por los espejos.</p>
<p>Prohibido usar focos o luces que puedan inducir a error. Solo los vehículos de emergencia usan luces fijas o giratorias especiales.</p>
<h3 data-sub="luz-encandilar">Evitar el encandilamiento</h3>
<ul>
  <li>Cambiar a luz baja apenas se pueda encandilar a alguien.</li>
  <li>Mantener los focos bien regulados y revisarlos con frecuencia.</li>
  <li>Distribuir bien la carga: si se carga atrás, el haz de la luz baja se eleva.</li>
</ul>
<h3 data-sub="luz-adelantar">Adelantar de noche</h3>
<div class="flow"><div class="node">1. Antes<small>quien va a adelantar pasa a luz baja apenas pueda encandilar</small></div><div class="arrow">→</div><div class="node">2. Durante<small>quien adelanta enciende la alta apenas no encandile por el retrovisor; el adelantado sigue con alta</small></div><div class="arrow">→</div><div class="node y">3. Al final<small>el adelantado pasa a baja cuando puede encandilar a quien lo adelantó</small></div></div>
<p>Así ambos cambios coinciden y hay más luz y más seguridad.</p>
<h3 data-sub="luz-curva">En una curva cerrada</h3>
<ul>
  <li>Quien toma la curva <b>hacia su derecha</b> baja las luces <b>primero</b>: su haz apunta a los ojos de quien viene.</li>
  <li>Quien la toma <b>hacia su izquierda</b> puede bajarlas después: su haz sale de la calzada.</li>
</ul>`
      },
      {
        id: 'luces-sonoras', grupo: 'Vehículo: luces y señales', titulo: 'Señales sonoras y elementos obligatorios (p. 48)',
        html: `
<h3 data-sub="sonoras">Señales sonoras</h3>
<p>Está prohibido usar cualquier aparato sonoro del vehículo. Solo pueden usarlo:</p>
<ul>
  <li>los vehículos de emergencia en servicio urgente;</li>
  <li>los demás, cuando sea <b>estrictamente necesario para prevenir un siniestro</b>.</li>
</ul>
<div class="callout"><p>Nunca dentro de un <b>túnel</b> ni al entrar o salir de él.</p></div>
<h3 data-sub="elementos">Elementos obligatorios</h3>
<ul>
  <li><b>Vidrios de seguridad</b> con visibilidad perfecta. Prohibidos los oscuros o polarizados no autorizados y cualquier objeto que tape la vista.</li>
  <li>Limpiaparabrisas.</li>
  <li>Espejo interior regulable y espejos laterales externos.</li>
  <li>Velocímetro.</li>
  <li>Parachoques delantero y trasero que no excedan el ancho del vehículo.</li>
  <li>Extintor y dispositivos para emergencias (el libro remite a la p. 94).</li>
  <li>Rueda de repuesto en buen estado y lo necesario para cambiarla.</li>
  <li>En vehículos de <b>carga, locomoción colectiva y transporte escolar</b>: <b>botiquín</b> y <b>dos cuñas</b> de seguridad.</li>
  <li>Cinturones de seguridad adelante y donde corresponda (el libro remite a la p. 91).</li>
</ul>`
      }
    ],

    interactivos: [
      {
        id: 'papeles', titulo: 'Los papeles de mi vehículo', seccion: 'doc-revision',
        descripcion: 'Elige el vehículo y mira hasta cuándo se paga el permiso de circulación y cada cuánto va a revisión técnica según el libro (pp. 41-42).',
        montar: function (el) {
          var V = {
            busu: ['Bus urbano de transporte público', '31 de mayo', 'Cada 6 meses (más de 9 asientos). Si tiene 20 años o más, cada 4 meses.'],
            busi: ['Bus interurbano', '31 de mayo', 'Cada 6 meses (más de 9 asientos).'],
            cam: ['Camión con capacidad de más de 1.750 kg', '30 de septiembre', 'Cada 6 meses, igual que sus remolques y semirremolques.'],
            esc: ['Transporte escolar de menos de 3.860 kg y 15 años o más', 'El libro no da un plazo propio', 'Cada 4 meses.'],
            taxi: ['Taxi de 13 años o más', '31 de mayo', 'Cada 4 meses.'],
            auto: ['Automóvil particular', '31 de marzo', 'El libro no da el plazo para este caso.']
          };
          el.innerHTML = '<div class="campo"><label>Vehículo</label><select id="v">' + Object.keys(V).map(function (k) { return '<option value="' + k + '">' + V[k][0] + '</option>'; }).join('') + '</select></div><div id="out"></div>';
          function calc() {
            var v = V[el.querySelector('#v').value];
            el.querySelector('#out').innerHTML = '<div class="grid dos"><div class="card"><b>Permiso de circulación</b><p>Desde el 1 de febrero hasta: <b>' + v[1] + '</b>.</p></div><div class="card"><b>Revisión técnica</b><p>' + v[2] + '</p></div></div>';
          }
          el.querySelector('#v').onchange = calc; calc();
        }
      },
      {
        id: 'altabaja', titulo: '¿Luz alta o luz baja?', seccion: 'luces-uso',
        descripcion: 'Decide qué luz corresponde en cada situación (pp. 46-47).',
        montar: function (el) {
          var casos = [
            ['Noche, avenida iluminada de la ciudad.', 'baja', 'En vías urbanas se circula con luz baja (p. 46).'],
            ['Noche, camino rural sin nadie a la vista.', 'alta', 'En caminos y vías rurales se circula con luz alta (p. 46).'],
            ['Camino rural: un camión viene de frente a unos 250 m y se acerca.', 'baja', 'Se baja la luz a una distancia prudente, no menor de 200 m (p. 46).'],
            ['Te acercas por detrás a un bus en un camino rural.', 'baja', 'Se baja para no encandilarlo por los espejos (p. 46).'],
            ['Terminas de adelantar y ya no encandilas al adelantado por su retrovisor.', 'alta', 'Quien adelanta restablece la luz alta en cuanto no encandile (p. 47).'],
            ['Te están adelantando y el otro aún no te pasa: tu luz no lo encandila.', 'alta', 'El adelantado sigue con luz alta mientras no pueda encandilar al que adelanta (p. 47).']
          ];
          var et = { alta: 'Luz alta', baja: 'Luz baja' };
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
      { tipo: 'alternativas', seccion: 'doc-obligatorios', sub: 'doc-lista', enunciado: '¿Cuál de estos documentos NO está en la lista de lo que todo vehículo motorizado debe tener para circular?', opciones: ['El certificado de inscripción en el RVM', 'El comprobante de pago del permiso de circulación', 'El certificado del seguro obligatorio', 'El certificado de revisión técnica u homologación'], correcta: 0, explicacion: 'El certificado de inscripción en el RVM no es necesario portarlo (Libro CONASET, cap. 2, p. 40).' },
      { tipo: 'alternativas', seccion: 'doc-obligatorios', sub: 'doc-remolques', enunciado: '¿Desde qué peso bruto vehicular los remolques y semirremolques deben llevar placa patente e inscribirse en su registro especial?', opciones: ['3.860 kg o más', '1.750 kg o más', '7 toneladas o más', 'Todos, cualquiera sea su peso'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 40.' },
      { tipo: 'alternativas', seccion: 'doc-obligatorios', sub: 'doc-placa', enunciado: '¿Dónde se obtiene la placa patente única?', opciones: ['En el Servicio de Registro Civil e Identificación', 'En la municipalidad', 'En la planta de revisión técnica', 'En Carabineros'], correcta: 0, explicacion: 'Se obtiene al solicitar la inscripción en el Registro de Vehículos Motorizados (p. 40).' },
      { tipo: 'alternativas', seccion: 'doc-obligatorios', sub: 'doc-placa', enunciado: '¿Por cuánto tiempo máximo puede circular sin placa un vehículo nuevo que tramita su patente y permiso?', opciones: ['Cinco días', 'Treinta días', 'Diez días', 'Un día'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 40.' },
      { tipo: 'vf', seccion: 'doc-obligatorios', sub: 'doc-rvm', enunciado: 'El certificado de inscripción en el RVM debe llevarse siempre en el vehículo.', respuesta: false, explicacion: 'No es necesario portarlo (p. 40).' },
      { tipo: 'alternativas', seccion: 'doc-obligatorios', sub: 'doc-rvm', enunciado: 'En camiones de 3.860 kg o más, ¿qué dato agrega el certificado del RVM?', opciones: ['El número y la disposición de los ejes', 'El nombre del conductor habitual', 'La fecha de la última revisión técnica', 'El kilometraje'], correcta: 0, explicacion: 'Agrega peso bruto vehicular, ejes, potencia y tracción, tipo de carrocería y placa (p. 41).' },
      { tipo: 'alternativas', seccion: 'doc-permiso', sub: 'perm-plazos', enunciado: '¿Hasta qué fecha se paga el permiso de circulación de un bus?', opciones: ['31 de mayo', '31 de marzo', '30 de septiembre', '1 de febrero'], correcta: 0, explicacion: 'Para taxis y buses, hasta el 31 de mayo (p. 41).' },
      { tipo: 'alternativas', seccion: 'doc-permiso', sub: 'perm-plazos', enunciado: '¿Hasta qué fecha se paga el permiso de circulación de un vehículo de carga?', opciones: ['30 de septiembre', '31 de mayo', '31 de marzo', '31 de diciembre'], correcta: 0, explicacion: 'Vehículos de carga, motos y motonetas: hasta el 30 de septiembre (p. 41).' },
      { tipo: 'vf', seccion: 'doc-permiso', sub: 'perm-plazos', enunciado: 'El permiso de circulación solo se puede pagar en la municipalidad donde se pagó el año anterior.', respuesta: false, explicacion: 'Se puede pagar en cualquier municipalidad, con una petición de traslado (p. 41).' },
      { tipo: 'vf', seccion: 'doc-permiso', sub: 'perm-exentos', enunciado: 'Los vehículos del Cuerpo de Bomberos están exentos del pago del permiso de circulación.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 41.' },
      { tipo: 'alternativas', seccion: 'doc-permiso', sub: 'perm-renovar', enunciado: 'Para renovar el permiso de un vehículo antiguo se necesita:', opciones: ['Revisión técnica y de gases aprobada, seguro obligatorio vigente y el permiso anterior', 'Solo el permiso anterior', 'La factura de compra', 'El certificado de inscripción en el RVM'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 41.' },
      { tipo: 'alternativas', seccion: 'doc-revision', sub: 'rt-periodicidad', enunciado: '¿Cada cuánto deben hacer la revisión técnica los vehículos de transporte de personas con más de 9 asientos?', opciones: ['Cada 6 meses', 'Cada año', 'Cada 4 meses', 'Cada 2 años'], correcta: 0, explicacion: 'Cada 6 meses; los de transporte público urbano con 20 años o más, cada 4 meses (p. 42).' },
      { tipo: 'alternativas', seccion: 'doc-revision', sub: 'rt-periodicidad', enunciado: 'Un bus de transporte público urbano de 20 años de antigüedad hace la revisión técnica:', opciones: ['Cada 4 meses', 'Cada 6 meses', 'Cada año', 'Cada 3 meses'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 42.' },
      { tipo: 'vf', seccion: 'doc-revision', sub: 'rt-periodicidad', enunciado: 'Un camión con capacidad para transportar más de 1.750 kg hace la revisión técnica cada 6 meses, igual que sus remolques y semirremolques.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 42.' },
      { tipo: 'vf', seccion: 'doc-revision', sub: 'rt-que', enunciado: 'En la revisión técnica se comprueban, entre otros, la dirección, los frenos, las luces y los neumáticos.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 42.' },
      { tipo: 'alternativas', seccion: 'doc-revision', sub: 'rt-certificado', enunciado: 'Al aprobar la revisión técnica, ¿qué se entrega normalmente?', opciones: ['Un certificado en dos ejemplares y un distintivo para el parabrisas', 'Solo un sello en el permiso de circulación', 'Una nueva placa patente', 'El SOAP'], correcta: 0, explicacion: 'Un ejemplar se porta en el vehículo y otro sirve para renovar el permiso (p. 42).' },
      { tipo: 'alternativas', seccion: 'doc-soap', sub: 'soap', enunciado: '¿A quiénes cubre el SOAP?', opciones: ['Al conductor, a los pasajeros y a cualquier otro afectado en el siniestro', 'Solo al dueño del vehículo', 'Solo a los peatones', 'Solo los daños materiales del vehículo'], correcta: 0, explicacion: 'Cubre muerte, lesiones corporales y gastos médicos (hasta un límite) (p. 43).' },
      { tipo: 'vf', seccion: 'doc-soap', sub: 'soap', enunciado: 'Los remolques también deben contar con SOAP.', respuesta: true, explicacion: 'Todos los vehículos motorizados y sus remolques (p. 43).' },
      { tipo: 'alternativas', seccion: 'luces-focos', sub: 'luz-ancho', enunciado: 'Un vehículo de 2 metros o más de ancho debe llevar, en los extremos superiores de la carrocería:', opciones: ['2 luces amarillas adelante y 2 rojas atrás', '2 luces blancas adelante y 2 amarillas atrás', '3 luces ámbar en cada lateral', 'Una luz giratoria'], correcta: 0, explicacion: 'Indican claramente el ancho y la altura del vehículo (p. 45).' },
      { tipo: 'alternativas', seccion: 'luces-focos', sub: 'luz-ancho', enunciado: '¿Qué remolques deben llevar 3 luces amarillo ámbar en cada lateral?', opciones: ['Los modelo 2001 o posterior de 7 toneladas o más de peso bruto vehicular', 'Todos los remolques', 'Los de más de 2 metros de ancho', 'Los de transporte de automóviles'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 46.' },
      { tipo: 'vf', seccion: 'luces-focos', sub: 'luz-focos', enunciado: 'Los remolques y semirremolques deben llevar la tercera luz de freno.', respuesta: false, explicacion: 'Llevan atrás las mismas luces que un vehículo de 4 ruedas, excepto la tercera luz de freno (p. 45).' },
      { tipo: 'relacionar', seccion: 'luces-focos', sub: 'luz-colores', enunciado: 'Relaciona cada luz con su color.', pares: [['Luces delanteras', 'Blanco o amarillo'], ['Luces traseras', 'Rojo'], ['Luz de retroceso', 'Blanco'], ['Viraje trasero', 'Rojo o amarillo']], explicacion: 'Libro CONASET, cap. 2, p. 46.' },
      { tipo: 'alternativas', seccion: 'luces-uso', sub: 'luz-cuando', enunciado: '¿Desde cuándo se deben usar las luces reglamentarias?', opciones: ['Desde media hora después de la puesta del sol hasta media hora antes de su salida', 'Solo cuando está completamente oscuro', 'Desde las 20:00 horas', 'Solo en zona rural'], correcta: 0, explicacion: 'También con mal tiempo y en vías interurbanas (p. 46).' },
      { tipo: 'alternativas', seccion: 'luces-uso', sub: 'luz-cuando', enunciado: 'Si dos vehículos con luz alta se acercan en sentido contrario, ¿a qué distancia mínima deben bajar las luces?', opciones: ['No menor de 200 metros', '50 metros', '100 metros', '150 metros'], correcta: 0, explicacion: 'A una distancia prudente, no menor de doscientos metros (p. 46).' },
      { tipo: 'vf', seccion: 'luces-uso', sub: 'luz-cuando', enunciado: 'En caminos y vías rurales se circula con luz alta y en vías urbanas con luz baja.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 46.' },
      { tipo: 'vf', seccion: 'luces-uso', sub: 'luz-encandilar', enunciado: 'Si la carga se concentra en la parte trasera, el haz de la luz baja puede elevarse y encandilar.', respuesta: true, explicacion: 'Por eso hay que distribuir bien la carga (p. 47).' },
      { tipo: 'alternativas', seccion: 'luces-uso', sub: 'luz-adelantar', enunciado: 'De noche, ¿cuándo restablece la luz alta el conductor que adelanta?', opciones: ['En cuanto no encandile al adelantado por el retrovisor', 'Antes de iniciar el adelantamiento', 'Nunca durante la maniobra', 'Cuando el adelantado le hace señas'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 47.' },
      { tipo: 'alternativas', seccion: 'luces-uso', sub: 'luz-curva', enunciado: 'Dos vehículos se cruzan de noche en una curva cerrada. ¿Quién debe bajar primero las luces?', opciones: ['El que toma la curva hacia su derecha', 'El que toma la curva hacia su izquierda', 'El que va más rápido', 'Ambos al mismo tiempo'], correcta: 0, explicacion: 'Su haz incide en la vista de quien viene; el que gira a su izquierda proyecta la luz fuera de la calzada (p. 47).' },
      { tipo: 'vf', seccion: 'luces-sonoras', sub: 'sonoras', enunciado: 'Se puede tocar la bocina al entrar a un túnel para avisar que uno viene.', respuesta: false, explicacion: 'No puede usarse el aparato sonoro en el interior de un túnel ni al entrar o salir de él (p. 48).' },
      { tipo: 'alternativas', seccion: 'luces-sonoras', sub: 'sonoras', enunciado: '¿Cuándo puede un conductor común usar la bocina?', opciones: ['Cuando sea estrictamente necesario para prevenir un siniestro', 'Para saludar', 'Para apurar al de adelante', 'Siempre que no sea de noche'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 48.' },
      { tipo: 'alternativas', seccion: 'luces-sonoras', sub: 'elementos', enunciado: '¿Qué deben llevar los vehículos de carga, de locomoción colectiva y de transporte escolar, además de los elementos comunes?', opciones: ['Un botiquín y dos cuñas de seguridad', 'Un tacógrafo y una baliza', 'Una segunda rueda de repuesto', 'Un extintor adicional'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 48.' },
      { tipo: 'vf', seccion: 'luces-sonoras', sub: 'elementos', enunciado: 'Los vidrios polarizados están permitidos en cualquier vehículo.', respuesta: false, explicacion: 'Están prohibidos los vidrios oscuros o polarizados, salvo los expresamente autorizados (p. 48).' }
    ]
  });
})();
