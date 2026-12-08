/* Unidad 6 — El conductor (bloque Común).
   Fuente: Libro del Nuevo Conductor Profesional (CONASET, ed. agosto de 2022), cap. 2, apartado «Conductor»:
   Capacidades del conductor (pp. 99-102), Factores que influyen en las capacidades (pp. 102-118) y Prevención de
   riesgos laborales (pp. 119-132). Síntesis propia; el libro no numera sus títulos. */
(function () {
  Estudio.registrarUnidad({
    id: 'c6', numero: 6, bloque: 'Común',
    titulo: 'El conductor: capacidades, alcohol, fatiga, salud y riesgos laborales',
    resumen: 'Los sentidos y las capacidades del conductor (vista, espejos y puntos ciegos, oído, capacidades motrices); los factores que las alteran: alcohol (efectos y límites legales), drogas y pruebas de detección, fatiga, sueño y apnea, enfermedades y medicamentos, alergias, estrés, depresión, distracciones (celular, navegador, fumar) y alimentación; y la prevención de riesgos laborales: manejo de emociones y agresiones, accidentes de trabajo, equipos de protección, ergonomía del puesto de conducción y manipulación de cargas.',
    lecturas: 'Libro del Nuevo Conductor Profesional (CONASET), cap. 2, apartado «Conductor», pp. 99-132.',

    glosario: [
      { termino: 'Efecto túnel', definicion: 'Estrechamiento del campo visual lateral. Lo produce el aumento de la velocidad y también el alcohol: no se perciben los estímulos de los costados.', fuente: 'Libro CONASET, cap. 2, pp. 100 y 103', seccion: 'cond-capacidades', sub: 'cap-vista' },
      { termino: 'Campo visual', definicion: 'Espacio que capta la vista: unos 140° en horizontal y 110° en vertical (60° sobre la línea visual y 70° bajo ella). La visión central, que capta color, nitidez y movimiento, abarca solo 10°.', fuente: 'Libro CONASET, cap. 2, p. 100', seccion: 'cond-capacidades', sub: 'cap-vista', alias: ['vision central'] },
      { termino: 'Puntos ciegos', definicion: 'Zonas a los lados y detrás del vehículo que no se ven por los espejos. En vehículos grandes pueden ocultar a un vehículo más pequeño; son especialmente peligrosas al partir, estacionar o cambiar de pista.', fuente: 'Libro CONASET, cap. 2, p. 101', seccion: 'cond-capacidades', sub: 'cap-espejos', alias: ['punto ciego', 'angulo muerto'] },
      { termino: 'Alcoholemia', definicion: 'Nivel de alcohol en la sangre. De él dependen los efectos del alcohol, junto con factores personales y la forma de beber.', fuente: 'Libro CONASET, cap. 2, p. 102', seccion: 'cond-alcohol', sub: 'alc-factores', alias: ['dosificacion de alcohol'] },
      { termino: 'Bajo la influencia del alcohol', definicion: 'Situación de quien conduce con una dosificación superior a 0,3 e inferior a 0,8 gramos por mil de alcohol en la sangre.', fuente: 'Libro CONASET, cap. 2, p. 103', seccion: 'cond-alcohol', sub: 'alc-ley', alias: ['bajo la influencia'] },
      { termino: 'Estado de ebriedad', definicion: 'Situación de quien conduce con una dosificación igual o superior a 0,8 gramos por mil de alcohol en la sangre.', fuente: 'Libro CONASET, cap. 2, p. 103', seccion: 'cond-alcohol', sub: 'alc-ley', alias: ['ebriedad', 'ebrio'] },
      { termino: 'Ley Emilia', definicion: 'Modificación de la Ley de Tránsito que considera delito la negativa injustificada a las pruebas de alcohol o drogas si hubo un siniestro con lesiones o muerte, y que aumentó las penas de cárcel por conducir ebrio o drogado.', fuente: 'Libro CONASET, cap. 2, pp. 105 y 139', seccion: 'cond-drogas', sub: 'drog-pruebas', alias: ['emilia'] },
      { termino: 'Fatiga', definicion: 'Descenso de la capacidad del conductor que se manifiesta en cansancio corporal y menor concentración. Sus primeros síntomas pueden pasar inadvertidos y puede producir efectos similares a 0,5 gramos por mil de alcohol.', fuente: 'Libro CONASET, cap. 2, p. 105', seccion: 'cond-fatiga', sub: 'fat-sintomas', alias: ['cansancio'] },
      { termino: 'Microsueños', definicion: 'Períodos cortos en que el conductor queda ligeramente dormido. Suelen pasar inadvertidos y causan muchos siniestros.', fuente: 'Libro CONASET, cap. 2, p. 107', seccion: 'cond-fatiga', sub: 'fat-sueno', alias: ['microsueno'] },
      { termino: 'Apnea del sueño', definicion: 'Interrupciones respiratorias breves y frecuentes durante el sueño, asociadas a ronquidos, que reducen el sueño eficaz y causan exceso de sueño durante el día.', fuente: 'Libro CONASET, cap. 2, p. 108', seccion: 'cond-fatiga', sub: 'fat-apnea', alias: ['apnea'] },
      { termino: 'Estrés', definicion: 'Respuesta interna ante una situación de alarma, amenaza o emergencia, que el cuerpo desarrolla como mecanismo de defensa. Aumenta la agresividad, el riesgo aceptado y las distracciones.', fuente: 'Libro CONASET, cap. 2, pp. 111-112', seccion: 'cond-salud', sub: 'sal-estres' },
      { termino: 'Distracción', definicion: 'Lo que ocurre cuando algo dentro o fuera del vehículo desvía la atención del conductor. Es el factor de riesgo que más ha aumentado.', fuente: 'Libro CONASET, cap. 2, p. 115', seccion: 'cond-distraccion', sub: 'dis-factores', alias: ['distracciones'] },
      { termino: 'Ergonomía', definicion: 'Multidisciplina de la prevención de riesgos laborales que estudia las condiciones de trabajo para adaptar el trabajo a la persona. Sus objetivos: seguridad, efectividad y bienestar.', fuente: 'Libro CONASET, cap. 2, p. 124', seccion: 'cond-ergonomia', sub: 'erg-concepto' },
      { termino: 'Efecto submarino', definicion: 'Deslizamiento del cuerpo por debajo de la banda abdominal del cinturón de seguridad cuando el asiento está demasiado inclinado.', fuente: 'Libro CONASET, cap. 2, p. 126', seccion: 'cond-ergonomia', sub: 'erg-cinturon', alias: ['submarino'] },
      { termino: 'Equipos de Protección Individual', definicion: 'Elementos que protegen al trabajador según la tarea: al conducir, protector solar, gafas de sol y chaleco reflectante; en carga y descarga, fajas, casco, guantes, arnés, calzado de seguridad y equipos según el producto.', fuente: 'Libro CONASET, cap. 2, p. 123', seccion: 'cond-accidentes', sub: 'acc-epi', alias: ['epi', 'epis'] },
      { termino: 'Comunicación asertiva', definicion: 'Forma de comunicarse en que no se agrede ni se somete a la otra persona, sino que se la respeta. El libro la recomienda para controlar el enojo al volante.', fuente: 'Libro CONASET, cap. 2, p. 119', seccion: 'cond-riesgos', sub: 'rie-emociones', alias: ['asertividad'] }
    ],

    secciones: [
      {
        id: 'cond-capacidades', grupo: 'Conductor: capacidades', titulo: 'Capacidades del conductor (pp. 99-102)',
        html: `
<p>Conducir es recoger información sin parar, analizarla y decidir. Para eso se necesitan capacidades <b>psicofísicas</b> adecuadas para percibir, procesar y actuar.</p>
<h3 data-sub="cap-sentidos">Los sentidos</h3>
<table class="tabla">
  <tr><th>Sentido</th><th>Para qué sirve al conducir</th></tr>
  <tr><td>Tacto</td><td>Vibraciones del pavimento y del ambiente, como el viento lateral.</td></tr>
  <tr><td>Olfato</td><td>Avisar de averías en frenos o neumáticos.</td></tr>
  <tr><td>Oído</td><td>Revoluciones del motor, vehículos de emergencia, vehículos rápidos, señales acústicas.</td></tr>
  <tr><td>Vista</td><td>El <b>más importante</b>: más del <b>85 %</b> de la información.</td></tr>
</table>
<p>La capacidad visual se mide en el examen previo a la licencia y se debe mantener. Se deteriora sobre todo con la edad: por eso hay <b>controles periódicos</b> (también de audición, sistema locomotor y estado psicofísico). El plazo depende de la clase de licencia y puede variar por edad, salud u orden judicial.</p>
<h3 data-sub="cap-vista">La vista</h3>
<ul>
  <li>Campo visual de unos <b>140° en horizontal</b> y <b>110° en vertical</b> (60° arriba, 70° abajo).</li>
  <li>La <b>visión central</b> capta color, nitidez y movimiento solo en <b>10°</b>; fuera de ella se percibe sobre todo el movimiento.</li>
  <li>La <b>velocidad</b> estrecha el campo lateral: <b>efecto túnel</b>. También lo limitan el marco del parabrisas y sustancias como medicamentos, alcohol o drogas.</li>
  <li>Una falta de agudeza que se corrige con lentes <b>no impide</b> obtener licencia; conviene llevar lentes de repuesto.</li>
  <li>Afectan la visión: vidrios y espejos sucios, cambios de luz (túneles) y encandilamiento. Contra este: gafas de sol, no mirar los focos de frente, bajar la velocidad al entrar a un túnel, usar el antideslumbrante del espejo interior.</li>
  <li>Si cuesta enfocar, hay que <b>descansar de inmediato</b>.</li>
</ul>
<h3 data-sub="cap-espejos">Saber ver y espejos retrovisores</h3>
<p>No basta ver: hay que <b>seleccionar</b> lo importante. Para eso, observar el entorno, mover los ojos y mirar lejos, y mirar los espejos <b>más seguido cuanto mayor es la velocidad</b>.</p>
<ul>
  <li>Se miran con frecuencia y brevedad: antes de señalizar, de maniobrar y de bajarse.</li>
  <li>El interior suele ser <b>plano</b>; los exteriores, <b>convexos</b>: muestran más, pero los vehículos se ven más pequeños y parecen <b>más lejos</b> de lo que están.</li>
  <li>Hay <b>puntos ciegos</b> a los lados y atrás. En vehículos grandes pueden ocultar a un vehículo más pequeño: cuidado al partir, estacionar o cambiar de pista.</li>
</ul>
<h3 data-sub="cap-oido-motor">Oído, capacidades motrices y estado físico y mental</h3>
<p>El oído distingue tonos, ruidos y de dónde vienen. La música muy alta impide oír el tránsito.</p>
<p>Las capacidades motrices permiten actuar con precisión y rapidez sobre volante, pedales e indicadores. La coordinación entre brazos y piernas define la trayectoria y las variaciones de velocidad.</p>`
      },
      {
        id: 'cond-alcohol', grupo: 'Conductor: factores que influyen', titulo: 'El alcohol (pp. 102-104)',
        html: `
<h3 data-sub="alc-factores">De qué dependen sus efectos</h3>
<div class="grid dos">
  <div class="card"><b>Factores personales</b><p>Cómo se toma; peso (menos peso, más efecto); edad (menores de 18 y mayores de 65, más vulnerables); sexo (con lo mismo, una mujer alcanza más alcoholemia); hora (se elimina más lento durante el sueño); fatiga, estrés o enfermedad.</p></div>
  <div class="card"><b>Forma de beber</b><p>Cantidad; graduación; en ayunas (más efecto) o con comida (se retrasa la absorción); rapidez; tipo de bebida: las <b>fermentadas</b> (cerveza, vino) se absorben más lento que las <b>destiladas</b> (pisco, ron).</p></div>
</div>
<h3 data-sub="alc-efectos">Qué produce en el conductor</h3>
<ul>
  <li>Falsa euforia y exceso de confianza: se desprecia el peligro.</li>
  <li>Más <b>tiempo de reacción</b>.</li>
  <li>Menor campo visual (<b>efecto túnel</b>) y más sensibilidad al encandilamiento.</li>
  <li>Menos concentración y más distracciones.</li>
  <li>Más agresividad.</li>
  <li>Mala apreciación de distancias y velocidades.</li>
  <li>Riesgo de siniestro que crece <b>mucho más</b> que la propia alcoholemia, y peor pronóstico médico si hay heridas.</li>
</ul>
<h3 data-sub="alc-ley">Lo que dice la ley (p. 103)</h3>
<table class="tabla">
  <tr><th>Dosificación en la sangre</th><th>Situación</th></tr>
  <tr><td>Superior a 0,3 e inferior a 0,8 gramos por mil</td><td><b>Bajo la influencia</b> del alcohol</td></tr>
  <tr><td>Igual o superior a 0,8 gramos por mil</td><td><b>Estado de ebriedad</b></td></tr>
</table>
<p>Está prohibido conducir bajo la influencia del alcohol. Carabineros puede medir el alcohol con una prueba.</p>
<h3 data-sub="alc-tiempo">Cuánto dura</h3>
<ul>
  <li>El máximo se alcanza entre <b>30 y 90 minutos</b> después de terminar de beber (si se sigue bebiendo, hay varios máximos intermedios).</li>
  <li>Baja a un ritmo casi constante de <b>0,10 a 0,15 gramos por hora</b>.</li>
  <li><b>No hay truco</b> para engañar la prueba respiratoria: ni chicle, ni café o té, ni ejercicio, ni aceite.</li>
</ul>
<table class="tabla">
  <tr><th>g/l</th><th>Efecto (tabla del libro, p. 104)</th></tr>
  <tr><td>0,5</td><td>Euforia, sobrevaloración, menos reflejos</td></tr>
  <tr><td>1</td><td>Desinhibición, dificultad para hablar y coordinar</td></tr>
  <tr><td>1,5</td><td>Embriaguez, pérdida de control de las facultades superiores</td></tr>
  <tr><td>2</td><td>Descoordinación del habla y la marcha, visión doble</td></tr>
  <tr><td>3</td><td>Apatía y somnolencia</td></tr>
  <tr><td>4</td><td>Coma</td></tr>
  <tr><td>5</td><td>Muerte por parálisis de los centros respiratorios y vasomotores</td></tr>
</table>
<div class="callout green"><p>Aunque no se llegue al límite legal, el alcohol ya afecta. La dosificación más segura para conducir es <b>0,0 g/l</b>.</p></div>`
      },
      {
        id: 'cond-drogas', grupo: 'Conductor: factores que influyen', titulo: 'Las drogas y las pruebas de detección (pp. 104-105)',
        html: `
<h3 data-sub="drog-efectos">Efectos de las drogas</h3>
<ul>
  <li>Conducta impulsiva y agresiva; se sobrevaloran las capacidades y se acepta más riesgo.</li>
  <li>Percepción errónea del tiempo y del espacio; posibles alucinaciones.</li>
  <li>Visión alterada: colores, visión borrosa, más sensibilidad a la luz.</li>
  <li>Menos concentración y más tiempo de reacción.</li>
  <li>Al pasar el efecto, agotamiento físico y mental; somnolencia fuerte o sueño retrasado.</li>
  <li>Todo se agrava si se mezclan sustancias o con alcohol.</li>
</ul>
<h3 data-sub="drog-pruebas">Pruebas de detección y Ley Emilia</h3>
<p>Carabineros puede hacer pruebas respiratorias u otras para detectar alcohol, estupefacientes o sustancias sicotrópicas.</p>
<p>Con la <b>Ley Emilia</b>, negarse sin justificación a esas pruebas es <b>delito</b> si hubo un siniestro con <b>lesiones o muerte</b>. Se arriesgan multas, suspensión de la licencia y cárcel efectiva (<b>al menos un año</b> a quien causó lesiones o la muerte de un tercero).</p>`
      },
      {
        id: 'cond-fatiga', grupo: 'Conductor: factores que influyen', titulo: 'Fatiga, sueño y apnea (pp. 105-108)',
        html: `
<h3 data-sub="fat-sintomas">La fatiga</h3>
<p>Baja la capacidad del conductor: cansancio y menos concentración. Sus primeros síntomas pueden pasar <b>inadvertidos</b>. La mayoría de los siniestros por fatiga ocurren en los <b>últimos kilómetros</b> del viaje y al <b>final de la jornada</b>.</p>
<div class="callout yellow"><p>La fatiga puede producir efectos similares a <b>0,5 gramos por mil</b> de alcohol en la sangre (p. 105).</p></div>
<div class="grid dos">
  <div class="card"><b>Síntomas en el cuerpo</b><p>Presión en la cabeza, brazos dormidos, picazón, no poder mantener la cabeza erguida, sobresaltos, moverse en el asiento, pies fríos, tensión muscular.</p></div>
  <div class="card"><b>Síntomas en la vista</b><p>Parpadeo constante, pesadez y vista turbia, mala fijación, visión alterada, sombras extrañas, picazón en los ojos.</p></div>
</div>
<h3 data-sub="fat-causas">Causas y efectos</h3>
<p><b>Causas:</b> monotonía; mal tiempo o noche; inmovilidad; largos períodos al volante; alcohol y comidas abundantes; mala vía; vibraciones por neumáticos o suspensión en mal estado; edad, experiencia y emociones; tránsito denso; mala ventilación o calor; alta velocidad; poca experiencia.</p>
<p><b>Efectos:</b> irritabilidad; cansancio; movimientos lentos e imprecisos; menos atención y concentración; más tiempo de reacción; <b>pérdida de la sensación de velocidad</b>; dolores y calambres.</p>
<p>Tras un largo período de conducción, conviene hacer estiramientos suaves y caminar.</p>
<h3 data-sub="fat-sueno">El sueño</h3>
<p>Síntomas: pesadez de párpados, picazón o cansancio en los ojos, visión borrosa o doble, cambios de postura, dolor de nuca o espalda, bostezos.</p>
<p>Favorecen la somnolencia: descansar poco o cambiar el horario, comidas abundantes con alcohol, silencio, monotonía (autopista con poco tránsito), muchos kilómetros con el estómago vacío, tranquilizantes o estimulantes, trastornos del sueño y la hora del día:</p>
<div class="callout"><p>Horas críticas: de <b>3 a 5 de la madrugada</b> y de <b>2 a 4 de la tarde</b>. Aunque se haya dormido bien, conviene evitar conducir de noche.</p></div>
<p>Produce: más tiempo de reacción, visión borrosa, peores correcciones de trayectoria, más distracción, peores decisiones y <b>microsueños</b>, que suelen pasar inadvertidos.</p>
<h3 data-sub="fat-remedios">Qué hacer</h3>
<ul>
  <li>Lo mejor es <b>dormir</b>, aunque sea poco, y <b>descansar</b> con regularidad o apenas aparezcan los síntomas, deteniendo el vehículo en un lugar adecuado.</li>
  <li>Descansar más seguido si la conducción se vuelve más exigente (mal tiempo, tránsito denso).</li>
  <li>Ayudan en parte: descansos frecuentes, buena ventilación sin exceso de calefacción, algún café (no otros estimulantes, que tienen efecto rebote) y refrescarse con agua fría.</li>
  <li>Temperatura interior entre <b>20 y 23 °C</b>.</li>
</ul>
<h3 data-sub="fat-apnea">Apnea del sueño</h3>
<p>Interrupciones respiratorias breves y frecuentes al dormir, con ronquidos: menos sueño eficaz y mucho sueño de día. Rasgos comunes:</p>
<ul>
  <li>suele darse en <b>hombres de más de 40 años</b>, con sobrepeso y cuello corto;</li>
  <li>interrupciones de <b>5 a 10 segundos</b>, despertares con ahogo, ronquidos fuertes;</li>
  <li>necesidad de dormir de día o de muchos estimulantes; dolores de cabeza; problemas cardíacos e hipertensión; irritabilidad y tendencia a la depresión;</li>
  <li>menor capacidad de reacción: más siniestros.</li>
</ul>`
      },
      {
        id: 'cond-salud', grupo: 'Conductor: factores que influyen', titulo: 'Enfermedades, medicamentos, estrés y hábitos saludables (pp. 108-115)',
        html: `
<h3 data-sub="sal-enfermedades">Enfermedades</h3>
<p>Algunas afectan poco (resfriado) y otras mucho (infarto, enfermedades neurológicas). Incluso un resfriado produce somnolencia y menos atención. En las crónicas, conocer la enfermedad y reconocer los primeros síntomas de una crisis es clave.</p>
<table class="tabla">
  <tr><th>Enfermedad</th><th>Riesgo para el tránsito</th></tr>
  <tr><td>Rinitis alérgica</td><td>Menos atención, irritación ocular, menor coordinación visual</td></tr>
  <tr><td>Resfriado o gripe</td><td>Menos atención, somnolencia</td></tr>
  <tr><td>Apnea obstructiva del sueño</td><td>Menos atención, somnolencia</td></tr>
  <tr><td>Epilepsia</td><td>Descoordinación, posibles ataques repentinos</td></tr>
  <tr><td>Depresión</td><td>Distracciones, somnolencia, lentitud, conducta errática</td></tr>
  <tr><td>Trastornos de ansiedad</td><td>Impulsividad, agresividad, menos atención</td></tr>
  <tr><td>Hipertensión arterial</td><td>Mareos, pérdida de consciencia</td></tr>
  <tr><td>Infarto</td><td>Se aconseja no conducir hasta <b>3 meses</b> después de una operación</td></tr>
</table>
<p class="small">Selección de las tablas de las pp. 109 y 113.</p>
<h3 data-sub="sal-medicamentos">Medicamentos</h3>
<p>Muchos causan somnolencia, visión borrosa, vértigo o más tiempo de reacción. Ejemplos de la tabla (p. 110): <b>antihistamínicos</b> (resfriado y alergias), <b>antitusivos</b>, <b>relajantes musculares</b>, <b>psicofármacos</b> e <b>hipoglucémicos</b> (desvanecimiento, mareos). El efecto depende de la edad, el hábito y el estado físico.</p>
<ul>
  <li>No automedicarse ni mezclar con alcohol.</li>
  <li>Leer el prospecto o consultar al médico o farmacéutico; respetar dosis y horarios.</li>
  <li>Ojo con los remedios sin receta y las medicinas naturales.</li>
</ul>
<h3 data-sub="sal-alergias">Alergias</h3>
<p>Causan mucosidad, ojos llorosos, visión borrosa, estornudos y fatiga. Durante un <b>estornudo de un segundo</b> a 100 km/h se recorren casi <b>28 metros</b> sin control. Precauciones: ventanas cerradas, conductos limpios, filtro antipolen, consultar al médico, no mezclar con alcohol, aire acondicionado no al máximo.</p>
<h3 data-sub="sal-estres">Estrés y depresión</h3>
<div class="grid dos">
  <div class="card"><b>Estrés</b><p>Más agresividad, más riesgo, más distracciones, fatiga y decisiones lentas. Ayuda: no conducir (sobre todo con medicamentos), ir al médico, organizar tiempos de conducción y descanso, relajarse.</p></div>
  <div class="card"><b>Depresión</b><p>Más distracciones, irritación, decisiones erróneas, sueño y fatiga. Evitar conducir en la fase aguda, seguir al médico y no mezclar remedios con alcohol.</p></div>
</div>
<h3 data-sub="sal-otras">Otras enfermedades del conductor profesional</h3>
<ul>
  <li><b>Diabetes:</b> tipo 1 (requiere insulina diaria) y tipo 2 (la más común, ligada al sobrepeso y la inactividad). Hay que reconocer la hiperglucemia y la hipoglucemia: mareos, desorientación, pérdida de consciencia.</li>
  <li><b>Tabaquismo:</b> distrae (encender, apagar, ceniza, humo en los ojos).</li>
  <li><b>Cardiovasculares:</b> principal causa de muerte en el mundo según la OMS. Síntomas de infarto: dificultad para respirar, dolor en el pecho, náuseas, dolor en mandíbula o espalda.</li>
  <li><b>Sedentarismo y obesidad:</b> quinto factor de riesgo de muerte según la OMS. Prevención: menos grasas y azúcar, más frutas y verduras, actividad física.</li>
  <li><b>VIH:</b> hay que prevenir el contagio y consultar al médico ante cualquier duda.</li>
</ul>
<h3 data-sub="sal-habitos">Hábitos saludables y enfermedades profesionales</h3>
<ol>
  <li>Alimentación sana; no conducir con el estómago vacío; comer menos y más seguido.</li>
  <li>Evitar alcohol, drogas, estimulantes y tabaco.</li>
  <li>Ejercicio habitual.</li>
  <li>Descansar lo suficiente.</li>
  <li>Chequeo médico periódico, al menos <b>una vez al año</b> (vista y oído).</li>
  <li>Reducir el estrés: organizar rutas, cargas y descansos; tener aficiones; estirarse y caminar.</li>
</ol>
<p>Enfermedades profesionales del transporte: osteoarticulares por vibraciones, lesiones de piel por hidrocarburos y aceites, bursitis, sordera por ruido y lesiones musculoesqueléticas.</p>`
      },
      {
        id: 'cond-distraccion', grupo: 'Conductor: factores que influyen', titulo: 'Distracción, celular, navegador y alimentación (pp. 115-118)',
        html: `
<h3 data-sub="dis-factores">La distracción</h3>
<p>Es el factor de riesgo que <b>más ha aumentado</b>. Los siniestros por distracción:</p>
<ul>
  <li>afectan sobre todo a jóvenes (<b>18 a 25 años</b>) y a mayores de <b>70</b>;</li>
  <li>ocurren más en <b>carretera</b> que en zona urbana;</li>
  <li>por la monotonía, son más riesgosos en autopistas y vías con poco tránsito (por ejemplo, en el desierto).</li>
</ul>
<div class="grid dos">
  <div class="card"><b>Del conductor</b><p>Fatiga, sueño, estrés, alcohol; manipular radio, GPS o celular; buscar una dirección; discutir con un pasajero; comer, beber o fumar. Si pasa, lo mejor es detenerse.</p></div>
  <div class="card"><b>Externos</b><p>Monotonía, tránsito complejo, poca luz o estímulos poco visibles, jornadas prolongadas.</p></div>
</div>
<h3 data-sub="dis-fumar">Fumar</h3>
<p>Quienes fuman al conducir participan en el <b>doble</b> de siniestros. Distrae, ocupa una mano, el humo molesta la vista y el monóxido de carbono baja la concentración. <b>No está prohibido</b>, pero no es aconsejable.</p>
<h3 data-sub="dis-celular">Teléfono celular</h3>
<ul>
  <li>Hablar al conducir es de lo que <b>más distrae</b>. Incluso con <b>manos libres</b> aumenta el riesgo: la atención cae mucho cuando la llamada pasa del <b>minuto y medio</b>.</li>
  <li>Dificulta mantener velocidad y trayectoria; el siniestro más frecuente es la <b>pérdida de control</b>.</li>
  <li>Lo mejor: apagado o en silencio; si hay que llamar, salir de la vía respetando las normas de detención.</li>
</ul>
<h3 data-sub="dis-navegador">Navegador</h3>
<ul>
  <li>Soporte adecuado; ubicado sin tapar la visión, sin obligar a apartar la vista y <b>nunca cerca del airbag</b>.</li>
  <li>No manipularlo en marcha.</li>
  <li>El juicio del conductor <b>prevalece</b> sobre sus indicaciones; el velocímetro prevalece sobre su velocidad.</li>
</ul>
<h3 data-sub="dis-alimentacion">Alimentación</h3>
<p>Una mala alimentación favorece fatiga, somnolencia, distracción e irritabilidad. Pautas: horarios fijos, <b>al menos 4 comidas</b> diarias no abundantes, más energía en la mañana, comida variada, comer despacio.</p>
<div class="grid dos">
  <div class="card"><b>Preferir</b><p>Comidas ligeras, verduras y frutas, arroz, pastas, papas o legumbres, carnes y pescado a la plancha, jugos naturales o agua.</p></div>
  <div class="card"><b>Evitar</b><p>Frituras, platos grasos o condimentados, bebidas muy azucaradas o energéticas, exceso de café, leche caliente de noche, alcohol, repostería, comidas abundantes.</p></div>
</div>`
      },
      {
        id: 'cond-riesgos', grupo: 'Conductor: prevención de riesgos laborales', titulo: 'Emociones, agresiones y trato con pasajeros y clientes (pp. 119-121)',
        html: `
<h3 data-sub="rie-emociones">Controlar las emociones al volante</h3>
<p>El estrés de conducir viene del tránsito (atochamientos, horarios, siniestros), de lo personal y del estado físico. En el conductor profesional es mayor: horarios, cabina, pasajeros o clientes, responsabilidad por la carga.</p>
<ul>
  <li>Comprender y perdonar los errores de otros conductores.</li>
  <li>Mantener la calma y dialogar, sobre todo tras un siniestro.</li>
  <li>Comunicación <b>asertiva</b>: sin agredir ni someterse.</li>
  <li>Dejar los problemas fuera; ambiente relajado (música no muy alta, cabina ventilada).</li>
  <li>Relajarse y descansar; actitud positiva y colaboradora. «En la vía somos un gran equipo.»</li>
</ul>
<h3 data-sub="rie-agresion">Agresiones</h3>
<p>Pueden venir de clientes (retrasos, carga dañada; en buses urbanos, expectativas de los pasajeros), de otros usuarios de la vía, de compañeros o de delincuentes.</p>
<div class="grid dos">
  <div class="card"><b>Cómo actuar</b><p>Dialogar con calma; mantener distancia; retirarse si se puede (es inteligencia, no cobardía); pedir ayuda a la central; defenderse solo si peligra la integridad física; constatar lesiones en el centro de salud más cercano; avisar a la empresa.</p></div>
  <div class="card"><b>Cómo prevenir</b><p>No responder con descortesía; asumir errores y disculparse; no aceptar desafíos ni hacer gestos; con conductores muy competitivos, bajar la velocidad o apartarse; tras un siniestro, dejar que resuelvan los seguros; ante amenazas graves, avisar a las autoridades.</p></div>
</div>
<p>Contra el vandalismo: no estacionar en lugares solitarios ni dejar objetos a la vista, seguir a la policía y tener a mano los teléfonos de emergencia. Ante una agresión o problema al conducir, inmovilizar el vehículo con la máxima seguridad.</p>
<h3 data-sub="rie-decalogo">Decálogo para evitar discusiones con pasajeros y clientes</h3>
<ol>
  <li>La única forma de ganar una discusión es evitarla.</li>
  <li>Es inútil imponer una opinión.</li>
  <li>Es mejor informar que discutir: se pierde la buena voluntad del cliente.</li>
  <li>Escuchar sin interrumpir.</li>
  <li>Buscar puntos de acuerdo.</li>
  <li>Enfoque positivo: nunca empezar con un NO.</li>
  <li>Respetar la opinión ajena; no decirle que está equivocado.</li>
  <li>Preguntar lo necesario para resolver su queja.</li>
  <li>Mostrar simpatía por sus deseos.</li>
  <li>El cliente no siempre tiene la razón, pero nadie se la ha quitado discutiendo.</li>
</ol>
<p>Después de una discusión importante, calmarse antes de volver a conducir.</p>`
      },
      {
        id: 'cond-accidentes', grupo: 'Conductor: prevención de riesgos laborales', titulo: 'Accidentes de trabajo y equipos de protección (pp. 122-123)',
        html: `
<h3 data-sub="acc-tipos">Peligros del trabajo además de los siniestros de tránsito</h3>
<table class="tabla">
  <tr><th>Riesgo</th><th>Causa típica</th><th>Medida</th></tr>
  <tr><td>Caída a distinto nivel</td><td>Escaleras malas; saltar desde el puesto o el espacio de carga</td><td>Antideslizantes, calzado de seguridad, evitar conductas de riesgo</td></tr>
  <tr><td>Caída al mismo nivel</td><td>Suelos poco adherentes, productos resbaladizos</td><td>Calzado, bandas adherentes, limpieza</td></tr>
  <tr><td>Golpes con objetos</td><td>Medios inadecuados, mala postura, sin EPI</td><td>Medios y posturas adecuadas, formación, EPI</td></tr>
  <tr><td>Sobreesfuerzos</td><td>Mala técnica con equipajes, grandes pesos</td><td>Formación, medios adecuados, cinturones y guantes</td></tr>
  <tr><td>Sustancias nocivas</td><td>Motores en lugares cerrados; sustancias tóxicas o corrosivas</td><td>Ventilación, seguridad colectiva, formación</td></tr>
  <tr><td>Atropello por maquinaria</td><td>Manejo imprudente, mala inmovilización del vehículo</td><td>Formación; sistemas que impidan el movimiento sin conductor</td></tr>
</table>
<h3 data-sub="acc-epi">Equipos de Protección Individual (EPI)</h3>
<div class="grid dos">
  <div class="card"><b>Al conducir</b><p>Protector solar, gafas de sol (mejor polarizadas) y <b>chaleco reflectante</b> para incidentes en carretera.</p></div>
  <div class="card"><b>Al cargar y descargar</b><p>Fajas (cargas de más de <b>3 kg</b>), casco en obras o minas, guantes, arnés anticaída, calzado de seguridad y equipos según el producto.</p></div>
</div>`
      },
      {
        id: 'cond-ergonomia', grupo: 'Conductor: prevención de riesgos laborales', titulo: 'Ergonomía y puesto de conducción (pp. 124-127)',
        html: `
<h3 data-sub="erg-concepto">Qué es la ergonomía</h3>
<p>Adapta el trabajo a la persona: puestos, equipos y métodos. Objetivos: <b>seguridad, efectividad y bienestar</b>. En el conductor considera posturas, condiciones ambientales (ruido, luz, visibilidad), tiempos de conducción y descanso, y condiciones sociales de la empresa.</p>
<p>En el interior: mandos esenciales a mano; formas suaves sin aristas; no poner adornos rígidos ni modificar el tablero.</p>
<h3 data-sub="erg-asiento">Ajuste del asiento y posturas</h3>
<ul>
  <li>Distancia que permita pisar el embrague a fondo con la pierna <b>levemente flexionada</b>.</li>
  <li>Asiento lo más bajo posible, con los talones en el suelo; pie izquierdo en reposo.</li>
  <li>Banqueta algo reclinada atrás; respaldo <b>casi vertical</b>.</li>
  <li>Muy cerca del volante: dificultad de movimientos y fatiga.</li>
</ul>
<p>Posturas incorrectas frecuentes: cabeza inclinada más de <b>30°</b>; tronco hacia delante; cabeza girada más de <b>20°</b> por largo tiempo; muñecas dobladas más de <b>20°</b> (codo bajo 90°); muslos inclinados hacia abajo.</p>
<h3 data-sub="erg-cinturon">Cinturón de seguridad y espejos</h3>
<ul>
  <li>Ajustado, sin torceduras. La banda baja va por la <b>pelvis</b>, no por el abdomen (importante en embarazadas).</li>
  <li>Con el asiento muy inclinado, el cuerpo puede deslizarse bajo la banda: <b>efecto submarino</b>.</li>
  <li>La cinta diagonal pasa por la clavícula, entre cuello y hombro.</li>
  <li>Primero se ajusta el asiento; después, los espejos, para el máximo campo visual atrás.</li>
</ul>
<h3 data-sub="erg-volante">Posición al volante</h3>
<ul>
  <li>Manos en la posición de las <b>diez para las dos</b> de un reloj.</li>
  <li>El aro, levemente inclinado hacia el conductor. Si tiene mandos, prima tomarlo bien sobre alcanzar los mandos.</li>
  <li>Con airbag, al menos <b>25 cm</b> entre el centro del volante y la cara.</li>
  <li>Brazos levemente flexionados, brazo y antebrazo casi en ángulo recto.</li>
</ul>
<p><b>Es muy peligroso:</b> tomar el volante por dentro o por los radios, girar con las manos juntas, dejar que vuelva solo, girar con la palma, llevar el codo en la ventana o la mano derecha en la palanca.</p>
<h3 data-sub="erg-ambiente">Iluminación, ruido y clima</h3>
<ul>
  <li>No conducir con el habitáculo totalmente oscuro; panel de instrumentos no demasiado brillante.</li>
  <li>Evitar ruidos: objetos sueltos, ventanas abiertas a más de <b>40 km/h</b>, música muy fuerte.</li>
  <li>Temperatura entre <b>20 y 23 °C</b>; sin corrientes directas; aire caliente desde abajo; renovar el aire.</li>
</ul>`
      },
      {
        id: 'cond-cargas', grupo: 'Conductor: prevención de riesgos laborales', titulo: 'Manipulación de cargas, ejercicios y relajación (pp. 128-132)',
        html: `
<h3 data-sub="car-manual">Levantar bultos a mano</h3>
<p>Toda carga de más de <b>3 kg</b> implica riesgo de lesión dorsolumbar, sobre todo en malas condiciones.</p>
<ul>
  <li>Planificar el recorrido y despejar obstáculos.</li>
  <li>Pies firmes, separados unos <b>50 cm</b>, uno algo adelantado.</li>
  <li>Bajar doblando <b>cadera y rodillas</b>, no la espalda; espalda recta, mentón hacia el pecho, cabeza levantada.</li>
  <li>Carga pegada al cuerpo, sin torcer el tronco; no subirla sobre la cintura en un solo movimiento.</li>
  <li>Ancho de la carga no mayor que los hombros (unos <b>60 cm</b>); profundidad no mayor de 50 cm (mejor 35 cm).</li>
</ul>
<table class="tabla">
  <tr><th>Recomendación</th><th>Límite</th></tr>
  <tr><td>Hombres, condiciones ideales</td><td>25 kg</td></tr>
  <tr><td>Mujeres, jóvenes o personas mayores</td><td>15 kg</td></tr>
  <tr><td>Esporádico, personas entrenadas</td><td>Hasta 40 kg con seguridad</td></tr>
  <tr><td>Total por jornada, trasladando menos de 10 m</td><td>10.000 kg</td></tr>
  <tr><td>Total por jornada, trasladando más de 10 m</td><td>6.000 kg</td></tr>
  <tr><td>Sentado</td><td>No más de 5 kg</td></tr>
</table>
<p>Cuanto más lejos del cuerpo va el peso, mayor el riesgo de lesión en la columna.</p>
<h3 data-sub="car-mecanica">Con medios mecánicos</h3>
<p>Reducen las lesiones de espalda, pero traen otros riesgos. No usarlos sin saber y sin autorización; revisarlos antes; no superar su capacidad; carga equilibrada, sujeta y lo más baja posible; subirla en vertical; seguir los itinerarios y <b>nunca pasar la carga sobre personas</b>.</p>
<h3 data-sub="car-ejercicios">Ejercicios y relajación</h3>
<p>El libro propone ejercicios de cuello, brazos y dedos (sentado o de pie) y dos técnicas de relajación: ambiente tranquilo, postura cómoda, concentrarse en la respiración o en una palabra, actitud pasiva, durante <b>10 a 15</b> o <b>10 a 20 minutos</b>, una o dos veces al día.</p>`
      }
    ],

    interactivos: [
      {
        id: 'alcohol', titulo: 'Alcohol: qué dice la ley y cuánto tarda en bajar', seccion: 'cond-alcohol',
        descripcion: 'Mueve la dosificación y mira cómo la califica el libro y cuántas horas tardaría en llegar a cero bajando 0,10 a 0,15 por hora (pp. 103-104). Es un cálculo de ejemplo: no sirve para decidir si alguien puede conducir.',
        montar: function (el) {
          el.innerHTML = '<div class="campo"><label>Dosificación en la sangre (gramos por mil): <b id="val"></b></label><input id="g" type="range" min="0" max="3" step="0.05" value="0.5" style="width:100%"></div><div id="out"></div>';
          var efectos = [[5, 'Muerte por parálisis de los centros respiratorios y vasomotores.'], [4, 'Coma.'], [3, 'Apatía y somnolencia.'], [2, 'Descoordinación del habla y la marcha, visión doble.'], [1.5, 'Embriaguez y pérdida de control de las facultades superiores.'], [1, 'Desinhibición, dificultad para hablar y coordinar.'], [0.5, 'Euforia, sobrevaloración de facultades, menos reflejos.']];
          function calc() {
            var g = parseFloat(el.querySelector('#g').value), txt;
            el.querySelector('#val').textContent = g.toFixed(2).replace('.', ',');
            if (g >= 0.8) txt = '<b>Estado de ebriedad</b> (0,8 o más, p. 103).';
            else if (g > 0.3) txt = '<b>Bajo la influencia del alcohol</b> (más de 0,3 y menos de 0,8, p. 103). Prohibido conducir.';
            else if (g > 0) txt = 'El libro no califica este rango, pero recuerda que aun bajo el límite el alcohol afecta y que lo más seguro es 0,0 (p. 104).';
            else txt = '<b>0,0:</b> la dosificación más segura para conducir (p. 104).';
            var ef = ''; for (var i = 0; i < efectos.length; i++) if (g >= efectos[i][0]) { ef = 'Desde ' + String(efectos[i][0]).replace('.', ',') + ' g/l, la tabla del libro indica: ' + efectos[i][1]; break; }
            var h1 = g / 0.15, h2 = g / 0.10;
            el.querySelector('#out').innerHTML = '<div class="resultado">' + txt + (ef ? '<p>' + ef + '</p>' : '') + (g > 0 ? '<p>Para llegar a 0 bajando a ese ritmo: entre <b>' + h1.toFixed(1).replace('.', ',') + '</b> y <b>' + h2.toFixed(1).replace('.', ',') + ' horas</b>. No hay truco que lo acelere.</p>' : '') + '</div>';
          }
          el.querySelector('#g').oninput = calc; calc();
        }
      },
      {
        id: 'distancia-ciega', titulo: 'Metros a ciegas', seccion: 'cond-salud',
        descripcion: 'Un estornudo de 1 segundo a 100 km/h son casi 28 metros sin controlar lo que pasa (p. 111). Calcula cuántos metros recorres mientras no miras la vía.',
        montar: function (el) {
          el.innerHTML = '<div class="fila"><div class="campo"><label>Velocidad (km/h)</label><input id="v" type="number" min="0" max="150" step="5" value="100"></div><div class="campo"><label>Segundos sin mirar</label><input id="s" type="number" min="0" max="10" step="0.5" value="1"></div></div><div id="out"></div>';
          function calc() {
            var v = parseFloat(el.querySelector('#v').value) || 0, s = parseFloat(el.querySelector('#s').value) || 0, m = v / 3.6 * s;
            el.querySelector('#out').innerHTML = '<div class="resultado"><b>' + m.toFixed(1).replace('.', ',') + ' metros</b> recorridos sin controlar el entorno (velocidad ÷ 3,6 × segundos).</div>';
          }
          el.querySelectorAll('input').forEach(function (x) { x.oninput = calc; }); calc();
        }
      },
      {
        id: 'fatigaosueno', titulo: '¿Qué hacer?', seccion: 'cond-fatiga',
        descripcion: 'Elige la mejor reacción según el libro (pp. 105-108).',
        montar: function (el) {
          var casos = [
            ['Son las 4 de la madrugada y empiezas a bostezar y a cambiar de postura seguido.', 'parar', 'Son horas críticas de somnolencia; lo mejor es detenerse en un lugar adecuado y descansar o dormir (p. 107).'],
            ['Te cuesta enfocar la vista mientras conduces.', 'parar', 'Si cuesta enfocar, conviene tomar un descanso inmediatamente (p. 100).'],
            ['Un compañero propone una bebida energética para aguantar dos horas más.', 'no', 'Otras bebidas estimulantes sirven a corto plazo pero pueden producir efecto rebote; el mejor remedio es el descanso (p. 107).'],
            ['Llevas muchas horas al volante en una ruta sin problemas.', 'estirar', 'Después de un largo período de conducción se recomiendan estiramientos suaves y caminar (p. 106).'],
            ['Quieres bajar rápido la alcoholemia antes de manejar tomando café.', 'no', 'No hay truco para la prueba respiratoria; el alcohol baja solo 0,10 a 0,15 por hora (p. 104).']
          ];
          var et = { parar: 'Detenerme y descansar', estirar: 'Estirarme y caminar en una pausa', no: 'No sirve: no hacerlo' };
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
      { tipo: 'alternativas', seccion: 'cond-capacidades', sub: 'cap-sentidos', enunciado: '¿Qué porcentaje de la información que recibe el conductor llega por la vista?', opciones: ['Más del 85 %', 'Cerca del 50 %', 'Menos del 30 %', 'El 100 %'], correcta: 0, explicacion: 'La vista es el sentido que más participa: más del 85 % (Libro CONASET, cap. 2, p. 99).' },
      { tipo: 'vf', seccion: 'cond-capacidades', sub: 'cap-sentidos', enunciado: 'El olfato puede indicar una avería en el sistema de frenado o en los neumáticos.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 99.' },
      { tipo: 'alternativas', seccion: 'cond-capacidades', sub: 'cap-vista', enunciado: '¿Qué produce el aumento de la velocidad en la visión?', opciones: ['Estrecha el campo visual lateral (efecto túnel)', 'Amplía el campo visual', 'Mejora la percepción de colores', 'No la afecta'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 100.' },
      { tipo: 'alternativas', seccion: 'cond-capacidades', sub: 'cap-vista', enunciado: '¿En qué ángulo capta la visión central el color, la nitidez y el movimiento?', opciones: ['10°', '140°', '60°', '30°'], correcta: 0, explicacion: 'Fuera de esos 10° se percibe principalmente el movimiento (p. 100).' },
      { tipo: 'vf', seccion: 'cond-capacidades', sub: 'cap-vista', enunciado: 'Una falta de agudeza visual que se corrige con lentes impide obtener la licencia.', respuesta: false, explicacion: 'No impide obtenerla; se aconseja llevar lentes de repuesto (p. 100).' },
      { tipo: 'alternativas', seccion: 'cond-capacidades', sub: 'cap-espejos', enunciado: 'En un espejo exterior convexo, los vehículos que vienen atrás:', opciones: ['Parecen más lejos de lo que están', 'Parecen más cerca de lo que están', 'Se ven del mismo tamaño que en uno plano', 'No se ven'], correcta: 0, explicacion: 'Se ven más pequeños que en los planos, por lo que parecen más alejados (p. 101).' },
      { tipo: 'vf', seccion: 'cond-capacidades', sub: 'cap-espejos', enunciado: 'En un vehículo de grandes dimensiones, un auto pequeño puede quedar oculto en un punto ciego.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 101.' },
      { tipo: 'vf', seccion: 'cond-capacidades', sub: 'cap-oido-motor', enunciado: 'Llevar la música muy alta puede impedir escuchar los sonidos del tránsito.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 102.' },
      { tipo: 'alternativas', seccion: 'cond-alcohol', sub: 'alc-ley', enunciado: '¿Desde qué dosificación de alcohol en la sangre se está en estado de ebriedad?', opciones: ['0,8 gramos por mil o más', 'Más de 0,3 gramos por mil', '0,5 gramos por mil', '1,0 gramo por mil'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 103.' },
      { tipo: 'alternativas', seccion: 'cond-alcohol', sub: 'alc-ley', enunciado: 'Un conductor tiene 0,5 gramos por mil de alcohol en la sangre. Según el libro, está:', opciones: ['Bajo la influencia del alcohol', 'En estado de ebriedad', 'Dentro de lo permitido', 'En coma'], correcta: 0, explicacion: 'Bajo la influencia: superior a 0,3 e inferior a 0,8 gramos por mil (p. 103).' },
      { tipo: 'alternativas', seccion: 'cond-alcohol', sub: 'alc-tiempo', enunciado: '¿A qué ritmo aproximado baja el alcohol en la sangre?', opciones: ['0,10 a 0,15 gramos por hora', '0,5 gramos por hora', '1 gramo por hora', 'Depende del café que se tome'], correcta: 0, explicacion: 'Desciende a un ritmo casi constante de 0,10 a 0,15 gramos por hora (p. 104).' },
      { tipo: 'alternativas', seccion: 'cond-alcohol', sub: 'alc-tiempo', enunciado: '¿Cuándo alcanzan su punto máximo los efectos del alcohol tras dejar de beber?', opciones: ['Entre 30 y 90 minutos después', 'De inmediato', 'Después de 6 horas', 'Al día siguiente'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 104.' },
      { tipo: 'vf', seccion: 'cond-alcohol', sub: 'alc-tiempo', enunciado: 'Masticar chicle o tomar café permite bajar el resultado de la prueba respiratoria.', respuesta: false, explicacion: 'No existe ningún truco para engañar la prueba (p. 104).' },
      { tipo: 'alternativas', seccion: 'cond-alcohol', sub: 'alc-factores', enunciado: '¿Qué bebidas se absorben más lentamente?', opciones: ['Las fermentadas, como cerveza y vino', 'Las destiladas, como pisco y ron', 'Todas por igual', 'Las que se toman en ayunas'], correcta: 0, explicacion: 'Las fermentadas se absorben más lentamente que las destiladas (p. 103).' },
      { tipo: 'vf', seccion: 'cond-alcohol', sub: 'alc-factores', enunciado: 'Beber en ayunas produce más efecto que beber con las comidas.', respuesta: true, explicacion: 'Con las comidas se retrasa la absorción (p. 103).' },
      { tipo: 'alternativas', seccion: 'cond-alcohol', sub: 'alc-efectos', enunciado: '¿Cuál de estos es un efecto del alcohol en el conductor?', opciones: ['Aumenta el tiempo de reacción', 'Amplía el campo visual', 'Reduce la sensibilidad al encandilamiento', 'Mejora la apreciación de distancias'], correcta: 0, explicacion: 'También reduce el campo visual y aumenta la sensibilidad al encandilamiento (p. 103).' },
      { tipo: 'vf', seccion: 'cond-drogas', sub: 'drog-pruebas', enunciado: 'Con la Ley Emilia, negarse sin justificación a las pruebas de alcohol o drogas es delito si hubo un siniestro con lesiones o muerte.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 105.' },
      { tipo: 'alternativas', seccion: 'cond-drogas', sub: 'drog-efectos', enunciado: '¿Cuál de estos es un efecto de las drogas según el libro?', opciones: ['Percepción errónea del tiempo y del espacio', 'Más capacidad de concentración', 'Menor tiempo de reacción', 'Mejor visión nocturna'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 104.' },
      { tipo: 'alternativas', seccion: 'cond-fatiga', sub: 'fat-sintomas', enunciado: '¿En qué parte del viaje ocurren la mayoría de los siniestros por fatiga?', opciones: ['En los kilómetros finales y la última parte de la jornada', 'En los primeros kilómetros', 'A mitad de camino', 'Solo de noche'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 105.' },
      { tipo: 'alternativas', seccion: 'cond-fatiga', sub: 'fat-sintomas', enunciado: 'Según el libro, la fatiga puede producir efectos similares a una alcoholemia de:', opciones: ['0,5 gramos por mil', '0,1 gramos por mil', '1,5 gramos por mil', '3 gramos por mil'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 105.' },
      { tipo: 'vf', seccion: 'cond-fatiga', sub: 'fat-causas', enunciado: 'La pérdida de la sensación de velocidad es un efecto de la fatiga.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 106.' },
      { tipo: 'alternativas', seccion: 'cond-fatiga', sub: 'fat-sueno', enunciado: '¿Cuáles son las horas críticas de aparición de la somnolencia?', opciones: ['De 3 a 5 de la madrugada y de 2 a 4 de la tarde', 'De 6 a 8 de la mañana', 'De 10 a 12 de la noche', 'Al mediodía'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 107.' },
      { tipo: 'alternativas', seccion: 'cond-fatiga', sub: 'fat-sueno', enunciado: '¿Qué son los microsueños?', opciones: ['Períodos cortos en que el conductor queda ligeramente dormido', 'Siestas recomendadas de 10 minutos', 'Sueños durante la noche', 'Un trastorno de la vista'], correcta: 0, explicacion: 'Suelen pasar inadvertidos y causan muchos siniestros (p. 107).' },
      { tipo: 'alternativas', seccion: 'cond-fatiga', sub: 'fat-remedios', enunciado: '¿Cuál es el mejor remedio contra la fatiga y el sueño?', opciones: ['El descanso', 'Las bebidas energéticas', 'Subir la calefacción', 'Poner música fuerte'], correcta: 0, explicacion: 'El mejor remedio es descansar; otras bebidas estimulantes pueden producir efecto rebote (p. 107).' },
      { tipo: 'alternativas', seccion: 'cond-fatiga', sub: 'fat-remedios', enunciado: '¿Entre qué temperaturas conviene mantener el interior del vehículo?', opciones: ['20 y 23 °C', '15 y 18 °C', '25 y 28 °C', '10 y 15 °C'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, pp. 107 y 127.' },
      { tipo: 'vf', seccion: 'cond-fatiga', sub: 'fat-apnea', enunciado: 'La apnea del sueño se presenta generalmente en hombres de más de cuarenta años, con sobrepeso y cuello corto.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 108.' },
      { tipo: 'vf', seccion: 'cond-salud', sub: 'sal-enfermedades', enunciado: 'Un simple resfriado puede producir somnolencia y pérdida de atención.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 108.' },
      { tipo: 'alternativas', seccion: 'cond-salud', sub: 'sal-enfermedades', enunciado: 'Tras una operación por infarto, ¿qué aconseja el libro?', opciones: ['No conducir hasta pasados 3 meses', 'No conducir por una semana', 'Conducir solo de día', 'No hay recomendación'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 113.' },
      { tipo: 'vf', seccion: 'cond-salud', sub: 'sal-medicamentos', enunciado: 'Los medicamentos que se venden sin receta y las medicinas naturales no afectan la conducción.', respuesta: false, explicacion: 'También pueden afectar negativamente (p. 111).' },
      { tipo: 'relacionar', seccion: 'cond-salud', sub: 'sal-medicamentos', enunciado: 'Relaciona el medicamento con su uso (tabla del libro).', pares: [['Antihistamínicos', 'Resfriado y alergias'], ['Antitusivos', 'Tos seca'], ['Hipoglucémicos', 'Diabetes'], ['Antihipertensivos', 'Presión alta']], explicacion: 'Libro CONASET, cap. 2, p. 110.' },
      { tipo: 'alternativas', seccion: 'cond-salud', sub: 'sal-alergias', enunciado: 'Durante un estornudo de un segundo a 100 km/h, ¿cuánto recorre el vehículo sin control?', opciones: ['Casi 28 metros', 'Unos 10 metros', 'Unos 50 metros', 'Unos 100 metros'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 111.' },
      { tipo: 'alternativas', seccion: 'cond-salud', sub: 'sal-estres', enunciado: '¿Qué efecto tiene el estrés en la conducción?', opciones: ['Aumenta la agresividad y el riesgo aceptado', 'Mejora los reflejos', 'Reduce las distracciones', 'Hace que la fatiga tarde más en aparecer'], correcta: 0, explicacion: 'También aumentan las distracciones y la fatiga aparece con más facilidad (p. 112).' },
      { tipo: 'alternativas', seccion: 'cond-salud', sub: 'sal-otras', enunciado: 'Según la OMS, citada por el libro, ¿cuál es la principal causa de muerte en el mundo?', opciones: ['Las enfermedades cardiovasculares', 'La diabetes', 'Los siniestros de tránsito', 'El VIH'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 113.' },
      { tipo: 'alternativas', seccion: 'cond-salud', sub: 'sal-habitos', enunciado: '¿Con qué frecuencia mínima recomienda el libro un chequeo médico?', opciones: ['Una vez al año', 'Cada cinco años', 'Solo al renovar la licencia', 'Cada mes'], correcta: 0, explicacion: 'Chequeos periódicos o al menos una vez al año, en especial vista y oído (p. 115).' },
      { tipo: 'vf', seccion: 'cond-salud', sub: 'sal-habitos', enunciado: 'La sordera causada por el ruido es una enfermedad profesional reconocida en el sector transportes.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 115.' },
      { tipo: 'alternativas', seccion: 'cond-distraccion', sub: 'dis-factores', enunciado: '¿A quiénes afectan principalmente los siniestros por distracción?', opciones: ['A jóvenes de 18 a 25 años y a mayores de 70', 'A conductores de 30 a 50 años', 'Solo a conductores profesionales', 'A peatones'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 115.' },
      { tipo: 'vf', seccion: 'cond-distraccion', sub: 'dis-factores', enunciado: 'Los siniestros por distracción ocurren más en zona urbana que en carretera.', respuesta: false, explicacion: 'Suceden más en carretera (p. 115).' },
      { tipo: 'vf', seccion: 'cond-distraccion', sub: 'dis-celular', enunciado: 'Hablar por teléfono con manos libres no aumenta el riesgo de siniestro.', respuesta: false, explicacion: 'También aumenta: la atención disminuye mucho cuando la llamada supera el minuto y medio (p. 116).' },
      { tipo: 'alternativas', seccion: 'cond-distraccion', sub: 'dis-celular', enunciado: '¿Cuál es el siniestro más frecuente cuando se habla por teléfono al conducir?', opciones: ['La pérdida de control del vehículo', 'El atropello', 'El choque por alcance', 'La volcadura'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 117.' },
      { tipo: 'vf', seccion: 'cond-distraccion', sub: 'dis-fumar', enunciado: 'Fumar mientras se conduce está prohibido.', respuesta: false, explicacion: 'No está prohibido, pero no es aconsejable: quienes fuman al conducir participan en el doble de siniestros (p. 116).' },
      { tipo: 'alternativas', seccion: 'cond-distraccion', sub: 'dis-navegador', enunciado: '¿Dónde no se debe colocar el navegador?', opciones: ['Cerca del airbag', 'En un soporte firme', 'Donde no tape la visión', 'A la vista sin apartar la mirada de la vía'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 117.' },
      { tipo: 'alternativas', seccion: 'cond-distraccion', sub: 'dis-alimentacion', enunciado: '¿Cuántas comidas diarias recomienda el libro como mínimo?', opciones: ['4, no abundantes', '2, abundantes', '1 grande al día', '6 abundantes'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 118.' },
      { tipo: 'alternativas', seccion: 'cond-riesgos', sub: 'rie-emociones', enunciado: '¿Qué es la comunicación asertiva?', opciones: ['Comunicarse sin agredir ni someterse, respetando al otro', 'Imponer la propia opinión con firmeza', 'Evitar hablar con los demás', 'Responder con el mismo tono que el otro'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 119.' },
      { tipo: 'alternativas', seccion: 'cond-riesgos', sub: 'rie-agresion', enunciado: 'Ante una agresión verbal de un pasajero, ¿qué recomienda el libro primero?', opciones: ['Intentar controlar la situación dialogando con calma', 'Responder con firmeza', 'Bajar del vehículo para enfrentarlo', 'Ignorarlo y acelerar'], correcta: 0, explicacion: 'Mantener la distancia y retirarse si es posible (p. 120).' },
      { tipo: 'vf', seccion: 'cond-riesgos', sub: 'rie-agresion', enunciado: 'Si hubo lesiones, aunque sean mínimas, hay que ir al centro de salud más cercano para constatarlas.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 120.' },
      { tipo: 'vf', seccion: 'cond-riesgos', sub: 'rie-decalogo', enunciado: 'El decálogo recomienda empezar la conversación con un NO para dejar clara la posición.', respuesta: false, explicacion: 'Recomienda dar un enfoque positivo y no comenzar nunca con un NO (p. 121).' },
      { tipo: 'alternativas', seccion: 'cond-accidentes', sub: 'acc-epi', enunciado: '¿Qué EPI recomienda el libro durante la conducción para un incidente en carretera?', opciones: ['Chaleco reflectante', 'Casco', 'Arnés anticaída', 'Faja lumbar'], correcta: 0, explicacion: 'Al conducir: protector solar, gafas de sol y chaleco reflectante (p. 123).' },
      { tipo: 'vf', seccion: 'cond-accidentes', sub: 'acc-tipos', enunciado: 'Saltar desde el puesto de conducción es una causa de caídas a distinto nivel.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 122.' },
      { tipo: 'alternativas', seccion: 'cond-ergonomia', sub: 'erg-concepto', enunciado: '¿Cuáles son los objetivos principales de la ergonomía?', opciones: ['Seguridad, efectividad y bienestar', 'Velocidad, ahorro y puntualidad', 'Comodidad y estética', 'Disciplina y control'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 124.' },
      { tipo: 'alternativas', seccion: 'cond-ergonomia', sub: 'erg-volante', enunciado: 'Con airbag, ¿qué distancia mínima debe haber entre el centro del volante y la cara del conductor?', opciones: ['25 cm', '10 cm', '50 cm', '1 metro'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 126.' },
      { tipo: 'alternativas', seccion: 'cond-ergonomia', sub: 'erg-volante', enunciado: '¿Cuál de estas formas de tomar el volante es muy peligrosa según el libro?', opciones: ['Sujetarlo por los radios', 'Manos en las diez para las dos', 'Brazos levemente flexionados', 'Ambas manos en el aro'], correcta: 0, explicacion: 'También girar con las manos juntas, dejar que vuelva solo o llevar el codo en la ventana (p. 127).' },
      { tipo: 'alternativas', seccion: 'cond-ergonomia', sub: 'erg-cinturon', enunciado: '¿Qué es el efecto submarino?', opciones: ['El deslizamiento del cuerpo bajo la banda abdominal del cinturón cuando el asiento está muy inclinado', 'El empañamiento de los vidrios', 'La pérdida de adherencia en agua', 'El hundimiento del asiento'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 126.' },
      { tipo: 'vf', seccion: 'cond-ergonomia', sub: 'erg-cinturon', enunciado: 'La banda inferior del cinturón debe pasar por el abdomen.', respuesta: false, explicacion: 'Debe abarcar la zona pélvica, no la abdominal (p. 126).' },
      { tipo: 'vf', seccion: 'cond-ergonomia', sub: 'erg-asiento', enunciado: 'El respaldo debe quedar casi vertical, ligeramente inclinado hacia atrás.', respuesta: true, explicacion: 'Libro CONASET, cap. 2, p. 125.' },
      { tipo: 'alternativas', seccion: 'cond-ergonomia', sub: 'erg-ambiente', enunciado: 'Según el libro, ¿desde qué velocidad las ventanas abiertas producen vibraciones molestas en los tímpanos?', opciones: ['Más de 40 km/h', 'Más de 100 km/h', 'Más de 20 km/h', 'A cualquier velocidad'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 127.' },
      { tipo: 'alternativas', seccion: 'cond-cargas', sub: 'car-manual', enunciado: '¿Desde qué peso la manipulación de una carga implica riesgo de lesión dorsolumbar?', opciones: ['Más de 3 kg', 'Más de 25 kg', 'Más de 15 kg', 'Más de 40 kg'], correcta: 0, explicacion: 'Libro CONASET, cap. 2, p. 128.' },
      { tipo: 'alternativas', seccion: 'cond-cargas', sub: 'car-manual', enunciado: 'En condiciones ideales, ¿cuánto peso recomienda no sobrepasar el libro para un hombre?', opciones: ['25 kg', '15 kg', '40 kg', '50 kg'], correcta: 0, explicacion: '25 kg en hombres y 15 kg en mujeres, jóvenes o personas mayores (p. 129).' },
      { tipo: 'vf', seccion: 'cond-cargas', sub: 'car-manual', enunciado: 'Para levantar un bulto hay que doblar la espalda y no las rodillas.', respuesta: false, explicacion: 'Se baja doblando la cadera y las rodillas, no la espalda (p. 128).' },
      { tipo: 'vf', seccion: 'cond-cargas', sub: 'car-mecanica', enunciado: 'Con medios mecánicos se puede desplazar la carga por encima de personas si la maniobra es rápida.', respuesta: false, explicacion: 'Nunca se desplaza la carga por encima de personas (p. 129).' },
      { tipo: 'alternativas', seccion: 'cond-cargas', sub: 'car-ejercicios', enunciado: '¿Cuánto dura, según el libro, la primera técnica de relajación?', opciones: ['10 a 15 minutos', '1 a 2 minutos', '1 hora', '30 segundos'], correcta: 0, explicacion: 'Mantener la posición de 10 a 15 minutos (p. 132).' }
    ]
  });
})();
