/* Unidad 6 — El método material y las normas de aplicación necesaria (Parte General).
   Programa: puntos 3 y 4.
   Fuentes: clase 12 del curso (2026); Carlos y Gabriel Villarroel, Derecho Internacional Privado (2ª ed., 2015),
   cap. XIII (pp. 156-161) y cap. XIV (pp. 162-180); apuntes de Lukas y Tomás (11/08).
   El ejercicio final viene de la clase 12; su pauta no está en el material recibido: la solución es propia, con
   base en la clase y el manual. */
(function () {
  /* Ejercicio de clasificar: una pregunta por vez, con botones y explicación. */
  function clasificar(el, et, casos) {
    var i = 0, ok = 0;
    function pintar() {
      if (i >= casos.length) {
        el.innerHTML = '<div class="resultado ok"><b>Resultado: ' + ok + ' de ' + casos.length + '.</b> <button class="btn sec" data-re>Repetir</button></div>';
        el.querySelector('[data-re]').onclick = function () { i = 0; ok = 0; pintar(); };
        return;
      }
      var c = casos[i];
      el.innerHTML = '<p class="small">Pregunta ' + (i + 1) + ' de ' + casos.length + '</p><p style="font-size:18px;font-weight:700">' + c[0] + '</p><div class="opciones-chip">' +
        Object.keys(et).map(function (k) { return '<button data-v="' + k + '">' + et[k] + '</button>'; }).join('') + '</div><div data-fb></div>';
      el.querySelectorAll('[data-v]').forEach(function (b) {
        b.onclick = function () {
          var bien = b.dataset.v === c[1]; if (bien) ok++;
          el.querySelectorAll('[data-v]').forEach(function (x) { x.disabled = true; if (x.dataset.v === c[1]) x.classList.add('activo'); });
          el.querySelector('[data-fb]').innerHTML = '<div class="resultado ' + (bien ? 'ok' : 'mal') + '"><b>' + (bien ? '✓ Correcto.' : '✗ Era: ' + et[c[1]] + '.') + '</b> ' + c[2] + '<div style="margin-top:10px"><button class="btn" data-sig>Siguiente</button></div></div>';
          el.querySelector('[data-sig]').onclick = function () { i++; pintar(); };
        };
      });
    }
    pintar();
  }

  Estudio.registrarUnidad({
    id: 'pg5', numero: 6, bloque: 'Parte General',
    titulo: 'Método material y normas de aplicación necesaria',
    resumen: 'Los dos métodos que no remiten a nadie. El método material: concepto, ventajas, la controversia entre Goldschmidt y Boggiano, sus cinco fuentes y sus límites. Las normas de policía: Francescakis, el caso Boll, los criterios para reconocerlas, la clasificación de Mayer, las figuras con que se confunden y la aplicación de normas de policía extranjeras. Cierra con siete normas chilenas para clasificar.',
    lecturas: 'Clase 12 del curso. Villarroel y Villarroel, Derecho Internacional Privado (2ª ed., 2015), cap. XIII (pp. 156-161) y cap. XIV (pp. 162-180). Apuntes de clases de Lukas y Tomás (11/08). El orden sigue el programa del curso (puntos 3 y 4) y la clase 12. La pauta del ejercicio de la clase 12 no está en el material recibido.',

    glosario: [
      { termino: 'Método material', definicion: 'Método que resuelve el caso creando un derecho, nacional o internacional, especialmente aplicable a los casos multinacionales. Regula directamente el fondo: no remite a ningún derecho.', fuente: 'Clase 12; Villarroel, cap. XIII', seccion: 'mm-concepto', sub: 'mm-definicion', alias: ['metodo sustantivo', 'regulacion directa'] },
      { termino: 'Territorialismo mitigado', definicion: 'Para Goldschmidt, lo que expresan las normas materiales de fuente interna: tratan los casos extranjeros con cierto respeto, pero indiscriminado, porque solo atienden a que el caso es extranjero y no a su origen.', fuente: 'Clase 12; Villarroel, pp. 158-159', seccion: 'mm-controversia', sub: 'mm-goldschmidt', alias: ['territorialismo moderado', 'moderadamente injusto'] },
      { termino: 'Derecho espontáneo', definicion: 'Normas materiales que crean las propias partes del comercio internacional: derecho corporativo de organizaciones profesionales, contratos tipo y arbitraje. Es la lex mercatoria vista como fuente del método material.', fuente: 'Clase 12; Villarroel, p. 161', seccion: 'mm-fuentes', sub: 'mm-cinco', alias: ['contratos tipo', 'clausulas tipo'] },
      { termino: 'Inversión del razonamiento (Francescakis)', definicion: 'Forma de operar de las normas de policía: se examina primero la ley, para ver su campo de aplicación, y luego la situación, para ver si la ley la alcanza. El método conflictual hace lo contrario: parte del caso y busca la ley.', fuente: 'Clase 12; Villarroel, p. 162', seccion: 'np-concepto', sub: 'np-francescakis', alias: ['francescakis', 'inversion del razonamiento', 'leyes de aplicacion inmediata'] },
      { termino: 'Caso Boll', definicion: 'Sentencia de la Corte Internacional de Justicia de 28 de noviembre de 1958 (Países Bajos c. Suecia). La ley sueca de protección de la infancia se aplica a todo menor en Suecia, aunque su tutela se rija por la ley holandesa, porque no es una ley sobre la tutela.', fuente: 'Clase 12; Villarroel, pp. 164-167', seccion: 'np-boll', sub: 'np-sentencia', alias: ['boll', 'educacion protectora'] },
      { termino: 'Criterio formalista', definicion: 'Reconoce una norma de policía cuando el propio legislador fija su campo de aplicación en el espacio con una regla unilateral, a menudo con varios factores de conexión. Es exacto, pero insuficiente.', fuente: 'Clase 12; Villarroel, pp. 167-168', seccion: 'np-criterios', sub: 'np-formalista', alias: ['formalista'] },
      { termino: 'Criterio finalista', definicion: 'Reconoce una norma de policía por su fin: está fuertemente vinculada a la organización estatal y se aplica para salvarla, al abrigo de cualquier otra norma. Viene de Francescakis y es el más útil.', fuente: 'Clase 12; Villarroel, pp. 169-170', seccion: 'np-criterios', sub: 'np-finalista', alias: ['finalista'] },
      { termino: 'Normas de aplicación necesaria por narcisismo', definicion: 'Para Mayer, las que el legislador considera tan excelentes que les da un campo más amplio que el de la norma de conflicto. Ejemplos: el art. 311-15 del Código Civil francés y el art. 81 LMC.', fuente: 'Clase 12; Villarroel, p. 171', seccion: 'np-mayer', sub: 'np-clases', alias: ['narcisismo', 'por narcisismo'] },
      { termino: 'Norma coactiva de derecho interno', definicion: 'Norma de derecho privado que las partes no pueden derogar, pero que se refiere a casos puramente internos. No es de policía. Ejemplo: el art. 1796 CC, que prohíbe la compraventa entre cónyuges.', fuente: 'Clase 12; Villarroel, cap. XIV', seccion: 'np-distinciones', sub: 'np-coactivas', alias: ['norma coactiva', 'normas coactivas', 'compraventa entre conyuges'] },
      { termino: 'Norma de policía extranjera', definicion: 'Norma de policía de un Estado distinto del foro. Parte de la doctrina admite aplicarla si el foro no tiene una propia sobre la materia y no se vulnera su orden público.', fuente: 'Clase 12; Villarroel, pp. 176-179', seccion: 'np-extranjeras', sub: 'np-condiciones', alias: ['normas de policia extranjeras', 'lois de police etrangeres', 'wengler'] }
    ],

    secciones: [
      {
        id: 'mm-metodos', grupo: '3. El método material', titulo: 'Los tres métodos, comparados',
        html: `
<p>El método conflictual <b>remite</b>: elige uno de los derechos vinculados. Hay otros dos que <b>no remiten a nadie</b>.</p>
<h3 data-sub="mm-mapa">El mapa</h3>
<table class="tabla"><thead><tr><th></th><th>Conflicto</th><th>Material</th><th>Policía</th></tr></thead><tbody>
<tr><td><b>Parte de…</b></td><td>el caso y su categoría</td><td>el caso internacional como tal</td><td>una ley del foro</td></tr>
<tr><td><b>Qué hace</b></td><td>elige un derecho con un factor de conexión</td><td>crea una solución de fondo propia</td><td>fija unilateralmente su campo de aplicación</td></tr>
<tr><td><b>Cómo termina</b></td><td>aplica la solución interna del derecho elegido</td><td>aplica esa solución, sin remitir</td><td>se aplica a priori, sin consultar la norma de conflicto</td></tr>
<tr><td><b>Método de…</b></td><td>remisión</td><td>regulación directa</td><td>aplicación inmediata</td></tr>
<tr><td><b>Efecto</b></td><td><b>nacionaliza</b> el caso</td><td><b>internacionaliza</b> la solución</td><td><b>sustrae</b> el caso al tráfico externo</td></tr>
</tbody></table>
<h3 data-sub="mm-regla">Regla general y excepciones</h3>
<p>El método conflictual es la <b>regla general</b>. Los otros dos son excepcionales, pero crecen.</p>
<div class="callout">La presentación de las tres actitudes está en la <a href="#/u/pg2/contenido/nc-actitudes/nc-tres">unidad 2</a>. Aquí se desarrollan la segunda y la tercera.</div>
<p class="small">Fuente: clase 12.</p>`
      },
      {
        id: 'mm-concepto', grupo: '3. El método material', titulo: 'Concepto y ventajas',
        html: `
<h3 data-sub="mm-definicion">Concepto</h3>
<p>El caso se resuelve <b>creando un derecho</b>, nacional o internacional, especialmente aplicable a los casos multinacionales.</p>
<h3 data-sub="mm-ventajas">Cuatro ventajas</h3>
<ol>
  <li><b>El caso no se nacionaliza.</b> La norma de conflicto termina localizando la solución en un derecho interno. La material mira los elementos internacionales: puede ser más justa para las partes (Boggiano).</li>
  <li><b>Especialidad.</b> Da soluciones más precisas, que pueden diferir de la interna aunque vengan del mismo legislador.</li>
  <li><b>Simplicidad y previsibilidad.</b> Funciona como cualquier norma jurídica. El método conflictual, en cambio, se ha vuelto patrimonio de especialistas.</li>
  <li><b>Unificación verdadera.</b> Se explica abajo.</li>
</ol>
<div class="grid dos">
  <div class="card"><b>Art. 135 inc. 1 CC</b><p>Matrimonio celebrado en <b>Chile</b>: sociedad conyugal.</p></div>
  <div class="card"><b>Art. 135 inc. 2 CC</b><p>Matrimonio celebrado en el <b>extranjero</b>: separación de bienes, salvo pacto al inscribirlo.</p></div>
</div>
<p class="small">El mismo legislador da dos soluciones: una interna y otra para el caso internacional. El régimen de bienes se ve en la <a href="#/u/pe3/contenido/mt-efectos/mt-regimen">unidad de matrimonio</a>.</p>
<h3 data-sub="mm-unificacion">Unificar normas de conflicto no es unificar soluciones</h3>
<table class="tabla"><thead><tr><th>Se unifican las normas…</th><th>Resultado</th></tr></thead><tbody>
<tr><td><b>de conflicto</b></td><td>Los sistemas se coordinan, pero la solución final depende del derecho que rija el caso.</td></tr>
<tr><td><b>materiales</b></td><td>La <b>misma solución final</b> ante cualquier tribunal.</td></tr>
</tbody></table>
<p>Por eso la segunda es <b>más exigente</b>, y abunda más en derecho comercial que en derecho civil.</p>
<p class="small">Fuente: clase 12; Villarroel, cap. XIII.</p>`
      },
      {
        id: 'mm-controversia', grupo: '3. El método material', titulo: 'Goldschmidt contra Boggiano',
        html: `
<p>La pregunta: <b>¿la norma material es territorialismo disfrazado o justicia para el caso internacional?</b></p>
<h3 data-sub="mm-goldschmidt">Goldschmidt: es territorialismo mitigado</h3>
<ul>
  <li>La justicia rechaza las soluciones territorialistas y legitima las <b>extraterritoriales</b>, que son las del método conflictual.</li>
  <li>La norma material de fuente interna trata los casos extranjeros con respeto, pero <b>indiscriminado</b>: solo ve que el caso es extranjero, no si es francés, inglés o italiano.</li>
</ul>
<div class="cita">«El territorialismo moderado es moderadamente injusto».<span class="fuente">Goldschmidt, citado por Villarroel, p. 159</span></div>
<h3 data-sub="mm-boggiano">Boggiano: la norma de conflicto es la que no respeta el caso</h3>
<ul>
  <li>Si se acepta aplicar un derecho nacional <b>extranjero</b>, no se ve qué disvalor tendría aplicar un derecho <b>uniforme</b>, respetuoso de los principios comunes.</li>
  <li>Son las normas de conflicto las que dan <b>soluciones internas a casos internacionales</b>.</li>
  <li>Por eso no ayudan a descubrir soluciones materialmente más justas.</li>
</ul>
<div class="callout green"><b>Para el oral.</b> El manual de los Villarroel le da la razón a Boggiano. Lo prudente es exponer las dos posturas y cerrar con el <a href="#/u/pg5/contenido/mm-fuentes/mm-lugar">lugar del método material</a>: es especial, y no reemplaza al conflictual.</div>
<p class="small">Fuente: clase 12; Villarroel, pp. 158-159.</p>`
      },
      {
        id: 'mm-fuentes', grupo: '3. El método material', titulo: 'Las cinco fuentes y el lugar del método',
        html: `
<h3 data-sub="mm-cinco">De dónde salen las normas materiales</h3>
<table class="tabla"><thead><tr><th>Fuente</th><th>Cómo opera</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>1. Tratados</b></td><td>Acuerdan una misma solución para casos iguales. Frecuentes en lo comercial, escasos en lo demás.</td><td>Convenio de Montreal sobre aviación comercial</td></tr>
<tr><td><b>2. La ley</b></td><td>Da una solución directa al caso internacional.</td><td>Arts. 135 inc. 2 y 1028 CC</td></tr>
<tr><td><b>3. Jurisprudencia interna</b></td><td>El juez acoge el orden público y aplica el derecho extranjero <b>despojado</b> de lo que choca con el foro: construye una norma para el caso.</td><td>Efecto positivo por adaptación (<a href="#/u/pg4/contenido/op-efectos/op-negpos">unidad 5</a>)</td></tr>
<tr><td><b>4. Arbitrajes internacionales</b></td><td>Sobre todo los laudos que no se apoyan en un sistema jurídico particular. Problema: no hay un procedimiento para conocerlos.</td><td>Contrato no sujeto a derecho alguno</td></tr>
<tr><td><b>5. Las partes</b></td><td>El «derecho espontáneo» o lex mercatoria.</td><td>Cláusulas tipo e Incoterms</td></tr>
</tbody></table>
<h3 data-sub="mm-espontaneo">El derecho espontáneo, en cuatro rasgos</h3>
<p>Según Carrillo Salcedo: (1) se apoya en <b>organizaciones profesionales</b> que elaboran un derecho corporativo; (2) usa <b>contratos tipo</b>; (3) prefiere el <b>arbitraje</b>; (4) lo anima la convicción de que el comercio internacional <b>exige normas específicas</b>.</p>
<h3 data-sub="mm-vecinos">Los arts. 1027 y 1028 CC: dos métodos, un mismo legislador</h3>
<div class="grid dos">
  <div class="card"><b>Art. 1027: conflictual</b><p>El testamento otorgado en el extranjero vale si se ajusta <b>a la ley del lugar</b>.</p></div>
  <div class="card"><b>Art. 1028: material</b><p>Fija <b>requisitos propios</b> para testar en el extranjero conforme a la ley chilena.</p></div>
</div>
<p>Ya en el siglo XIX el legislador manejaba ambos métodos. El detalle está en la <a href="#/u/pe4/contenido/su-testada/su-1027">unidad de sucesión</a>.</p>
<h3 data-sub="mm-lugar">El lugar del método material</h3>
<div class="callout"><b>Regla.</b> Las normas materiales son especiales; las de conflicto, la regla general. Salvo el caso del reenvío, <b>solo si no hay norma material</b> se aplica la norma de conflicto.</div>
<p>Pese a sus ventajas, <b>no puede desplazar</b> al método conflictual: sus fuentes lo requieren o son insuficientes para reemplazarlo.</p>
<p class="small">Fuente: clase 12; Villarroel, pp. 159-161.</p>`
      },
      {
        id: 'np-concepto', grupo: '4. Las normas de policía', titulo: 'Francescakis y las características',
        html: `
<h3 data-sub="np-francescakis">La inversión del razonamiento</h3>
<p>Francescakis observó que los tribunales franceses no siempre seguían el método conflictual. A veces actuaban como si ciertas leyes del foro se aplicaran <b>de inmediato</b>.</p>
<div class="grid dos">
  <div class="card"><b>Método conflictual</b><div class="flow" style="flex-direction:column"><div class="node">Caso</div><div class="arrow">↓</div><div class="node">Norma de conflicto</div><div class="arrow">↓</div><div class="node">Ley aplicable</div></div></div>
  <div class="card"><b>Normas de policía</b><div class="flow" style="flex-direction:column"><div class="node y">Ley del foro</div><div class="arrow">↓</div><div class="node y">Su campo de aplicación</div><div class="arrow">↓</div><div class="node y">¿Alcanza el caso?</div></div></div>
</div>
<p class="small">El manual anota que Arthur Nussbaum, en 1943, fue uno de los primeros en describir cómo operan (p. 162, nota).</p>
<h3 data-sub="np-caracteristicas">Características</h3>
<ul>
  <li><b>No dan relevancia a los elementos extranjeros.</b> Es su rasgo fundamental.</li>
  <li><b>Son excluyentes.</b> Determinada su aplicación, no hay que buscar la norma de conflicto ni la voluntad de las partes.</li>
  <li><b>Sustraen la materia al tráfico externo</b> (Batiffol, Lagarde y Francescakis). El conflicto de leyes solo opera una vez fijado el ámbito de la norma de policía.</li>
  <li>Son <b>normas internas</b> que se aplican a casos con elementos internacionales (Audit).</li>
</ul>
<h3 data-sub="np-causa">Causa y objeto</h3>
<ul>
  <li><b>Causa:</b> criterios estatales invadieron el derecho privado (contrato de trabajo, higiene y seguridad, protección de incapaces). La norma de conflicto ya no bastaba para sujetar la solución al foro (Loussouarn y Bourel).</li>
  <li><b>Objeto:</b> salvaguardar la <b>organización política, económica y social</b> del foro. La cooperación internacional empieza después (Francescakis).</li>
</ul>
<h3 data-sub="np-ambito">Ámbito: depende del fin</h3>
<p>Cada norma se examina caso a caso. El vínculo más usual es <b>territorial</b> (Audit):</p>
<table class="tabla"><thead><tr><th>Materia</th><th>Vínculo</th></tr></thead><tbody>
<tr><td>Menor en peligro</td><td>Su residencia habitual</td></tr>
<tr><td>Libre competencia</td><td>Lugar del atentado</td></tr>
<tr><td>Contrato de consumo</td><td>Lugar de celebración</td></tr>
<tr><td>Contrato de trabajo</td><td>Lugar de ejecución</td></tr>
</tbody></table>
<p class="small">Fuente: clase 12; Villarroel, pp. 162-164.</p>`
      },
      {
        id: 'np-boll', grupo: '4. Las normas de policía', titulo: 'El caso Boll (CIJ, 1958)',
        html: `
<p>Países Bajos contra Suecia. Está en juego el <b>Convenio de La Haya de 1902</b>, según el cual la tutela de un menor se rige por su <b>ley nacional</b>.</p>
<h3 data-sub="np-hechos">Hechos</h3>
<ol>
  <li>Marie Elisabeth Boll es <b>holandesa</b>, pero nació y vive en <b>Suecia</b>. Muerta su madre, el padre es su tutor.</li>
  <li>El Servicio de Menores de Norrköping la somete a <b>«educación protectora»</b>, según la ley sueca de 6 de junio de 1924, sobre menores de 16 años en peligro.</li>
  <li>Un juez <b>holandés</b> releva al padre (5 de agosto de 1954), nombra tutora a Catharina Postema y ordena entregarle a la niña.</li>
  <li>El Tribunal Supremo administrativo <b>sueco</b> mantiene la medida (21 de febrero de 1956).</li>
</ol>
<h3 data-sub="np-posiciones">Las dos posiciones</h3>
<div class="grid dos">
  <div class="card"><b>Países Bajos</b><p>La tutela se rige por la ley nacional. Las autoridades suecas <b>no tenían competencia</b> para tomar la medida.</p></div>
  <div class="card"><b>Suecia</b><p>No es una tutela rival. Es una medida de una ley aplicable a <b>todo menor que esté en Suecia</b>, sin que su estatuto personal sea obstáculo.</p></div>
</div>
<h3 data-sub="np-sentencia">La sentencia (28 de noviembre de 1958)</h3>
<p><b>Se rechaza la demanda holandesa.</b></p>
<ul>
  <li>El Convenio excluye la ley local <b>en materia de tutela</b>, pero no las disposiciones locales sobre otras cuestiones.</li>
  <li>Las leyes sobre instrucción obligatoria, vigilancia sanitaria o trabajo de menores se aplican a los extranjeros. La guarda según la ley nacional no puede impedirlo.</li>
  <li>La ley de 1924 <b>no es una ley sobre la tutela</b>: se aplica tanto al menor bajo patria potestad como al sujeto a tutela. Se sobrepone a una y otra y <b>paraliza sus efectos</b> en lo que sea contrario a sus exigencias.</li>
</ul>
<div class="callout green"><b>Por qué importa.</b> Muestra la norma de policía en acción: la norma de conflicto del Convenio sigue vigente, pero la ley de protección de la infancia se aplica <b>antes</b> y por su propio fin.</div>
<p class="small">Fuente: clase 12; Villarroel, pp. 164-167 (según el resumen de Carrillo Salcedo).</p>`
      },
      {
        id: 'np-criterios', grupo: '4. Las normas de policía', titulo: 'Cómo reconocerlas: tres criterios',
        html: `
<h3 data-sub="np-formalista">A. Formalista: exacto, pero insuficiente</h3>
<p>Hay norma de policía cuando <b>el legislador fija él mismo su campo</b> con una regla unilateral, a menudo con <b>varios factores de conexión</b> a la vez.</p>
<ul>
  <li><b>Francia:</b> ley de transportes marítimos, aplicable a todo transporte con puerto de embarque <b>o</b> de llegada en Francia.</li>
  <li><b>Chile:</b> art. 998 CC.</li>
</ul>
<p><b>Problema:</b> reconoce muy pocas. Las normas laborales, de menores o de libre competencia no tienen esa forma.</p>
<h3 data-sub="np-tecnicos">B. Técnicos: rechazados</h3>
<p>La jurisprudencia francesa intentó asimilarlas a dos figuras:</p>
<ul>
  <li><b>A las normas territoriales.</b> No sirve: la lex situs, por ejemplo, permite aplicar derecho extranjero. Además, hay normas de policía con conexión personal.</li>
  <li><b>Al orden público.</b> Tampoco: se hipertrofia la norma de policía y se vuelve impreciso el orden público.</li>
</ul>
<h3 data-sub="np-finalista">C. Finalista: el más útil</h3>
<p>Son de policía las leyes <b>fuertemente vinculadas a la organización estatal</b>, que se aplican para salvarla al abrigo de cualquier otra norma (Francescakis). Ejemplos: leyes laborales, de menores, de inversión extranjera, de control de cambios, de libre competencia y de consumo.</p>
<div class="callout yellow"><b>Las fuentes no coinciden en el autor.</b> Hay una fórmula más precisa, pero estrecha: existe norma de policía cuando para aplicarla <b>interviene un servicio público o una autoridad del foro</b>. La clase 12 la atribuye a Loussouarn y Bourel; el manual (p. 169), a Lerebours-Pigeonnière.</div>
<h3 data-sub="np-problemas">Cuatro problemas del criterio finalista</h3>
<ol>
  <li>No hay diferencia de <b>naturaleza</b> con las demás leyes, solo de <b>grado</b>.</li>
  <li>Es casi imposible fijar un <b>bloque</b> de normas de policía.</li>
  <li>Hay riesgo de <b>arbitrariedad judicial</b>, mayor que en el orden público, porque operan a priori.</li>
  <li>Algunas protegen <b>intereses individuales</b>, como las de consumo. El manual considera discutible esta crítica.</li>
</ol>
<h3 data-sub="np-manejo">Cómo combinarlos</h3>
<table class="tabla"><thead><tr><th>Para distinguirla de…</th><th>Sirve el criterio…</th><th>Porque…</th></tr></thead><tbody>
<tr><td>la norma <b>material</b></td><td><b>finalista</b></td><td>la estructura es igual, pero la material no busca privilegiar lo nacional</td></tr>
<tr><td>la norma <b>de conflicto</b></td><td><b>formalista</b></td><td>se parecen en la forma, pero sus factores apuntan siempre al foro</td></tr>
</tbody></table>
<p class="small">Fuente: clase 12; Villarroel, pp. 167-171.</p>`
      },
      {
        id: 'np-mayer', grupo: '4. Las normas de policía', titulo: 'La clasificación de Mayer y su funcionamiento',
        html: `
<h3 data-sub="np-clases">Tres clases, según por qué se aplican</h3>
<table class="tabla"><thead><tr><th>Clase</th><th>Razón</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td><b>a. Por «narcisismo»</b></td><td>El legislador cree que su norma es tan excelente que merece un campo más amplio.</td><td>Art. 311-15 CC francés (posesión de estado del hijo que reside en Francia); <b>art. 81 LMC</b></td></tr>
<tr><td><b>b. Sujeción de los nacionales</b></td><td>Se les imponen obligaciones o se les protege. La nacionalidad ya no es una simple conexión: es un <b>vínculo de sujeción</b> con el Estado.</td><td><b>Arts. 15 y 998 CC</b></td></tr>
<tr><td><b>c. Insuficiencia de la conexión ordinaria</b></td><td>El factor de la regla de conflicto no basta, por el contenido o el fin de la norma.</td><td>Ver abajo</td></tr>
</tbody></table>
<p class="small">La clase 12 cita el art. 15 CC completo; el manual (p. 171), solo su N° 2, sobre relaciones de familia.</p>
<h3 data-sub="np-subclases">La clase c, por dentro</h3>
<ol>
  <li>Protegen a la <b>parte débil</b> del contrato: normas laborales y de consumo.</li>
  <li>Sujetan a <b>todas las personas en el territorio</b> a principios estables: capacidad por la ley territorial. También cabría el <b>art. 81 LMC</b>.</li>
  <li>Miran a una <b>comunidad más amplia</b>: protección de menores, nominalismo o reajustabilidad de las obligaciones.</li>
</ol>
<div class="callout"><b>Para Mayer, solo la clase c es auténticamente de policía</b>: solo ahí el vínculo entre la conexión especial y el contenido de la regla es racional. Descarta limitarla al tercer grupo, porque el interés colectivo suele estar también detrás de la protección individual.</div>
<div class="callout yellow"><b>Ojo con las partes débiles.</b> La clase 12 y el manual tratan las normas laborales y de consumo como de policía. El apunte oficial de la Parte Especial (<a href="#/u/pe5/contenido/ci-op/ci-extranjeras">párrs. 418-420</a>) matiza: no lo son automáticamente; pueden serlo si protegen un interés público esencial.</div>
<h3 data-sub="np-funcionamiento">Cómo funcionan</h3>
<ul>
  <li><b>Excluyen</b> las normas de conflicto, las normas materiales de DIPr y la voluntad de las partes.</li>
  <li>El legislador debe determinarlas con <b>precisión técnica</b>, porque perturban el régimen general.</li>
  <li>Su interpretación es <b>restrictiva</b>, por ser excepcionales. El juez no puede crearlas <b>por analogía</b>.</li>
</ul>
<p class="small">Fuente: clase 12; Villarroel, pp. 171-174. Mayer, «Les lois de police étrangères» (Journal du droit international, 1981).</p>`
      },
      {
        id: 'np-distinciones', grupo: '4. Las normas de policía', titulo: 'Con qué no deben confundirse',
        html: `
<h3 data-sub="np-coactivas">Normas coactivas de derecho privado</h3>
<p>Las partes no pueden derogarlas, pero se refieren a <b>casos puramente internos</b>.</p>
<p><b>Ejemplo: art. 1796 CC</b>, que prohíbe la compraventa entre cónyuges. En un caso internacional podría aceptarse esa compraventa, si el derecho chileno no es el aplicable. Solo podría frenarla el <b>orden público</b>, no el 1796 como norma de policía.</p>
<div class="callout red"><b>Error típico.</b> «Es imperativa, luego es de policía». No: confundirlas amplía en exceso el campo de las normas de policía.</div>
<h3 data-sub="np-materiales">Normas materiales de DIPr</h3>
<p>También pueden ser inderogables. Pero la material crea una <b>solución para el caso multinacional</b> y no busca privilegiar al foro. La de policía lleva el caso al <b>derecho interno común</b> (Boggiano).</p>
<h3 data-sub="np-conflicto">Normas de conflicto</h3>
<p>Según Mayer, son abstractas, neutras, bilaterales y no nacionalistas. Pueden ser en parte unilaterales sin volverse de policía. La de policía <b>privilegia la lex fori</b>, aunque no sea la más conectada.</p>
<p>Carrillo Salcedo cree que las normas de policía pueden explicarse como <b>normas de conflicto unilaterales</b>: delimitan su propio ámbito de aplicación.</p>
<h3 data-sub="np-publico">Normas de derecho público</h3>
<p>Misma finalidad, distinto método. La de policía se sitúa en el <b>conflicto con otras legislaciones</b>. La competencia de la norma de derecho público viene del derecho internacional público, como en la nacionalidad. Las de policía, más que organizar el Estado, <b>organizan la sociedad</b> (Mayer).</p>
<h3 data-sub="np-orden">Orden público</h3>
<table class="tabla"><thead><tr><th></th><th>Orden público</th><th>Norma de policía</th></tr></thead><tbody>
<tr><td><b>Cuándo</b></td><td>A posteriori: después de conocer la ley extranjera</td><td>A priori: antes de todo conflicto</td></tr>
<tr><td><b>Base</b></td><td>Bilateral</td><td>Unilateral</td></tr>
<tr><td><b>Derecho extranjero</b></td><td>El foro aceptó, en principio, aplicarlo</td><td>El foro ni siquiera aceptó considerarlo</td></tr>
<tr><td><b>En común</b></td><td colspan="2">Protegen los intereses del foro</td></tr>
</tbody></table>
<div class="callout green"><b>Tesis central de la clase 12.</b> El orden público <b>descarta</b> la ley extranjera después de conocerla. La norma de policía <b>se aplica</b> antes de todo conflicto.</div>
<p class="small">Fuente: clase 12; Villarroel, pp. 168-169 y 174-176. El orden público se estudia en la <a href="#/u/pg4/contenido/orden-publico/op-concepto">unidad 5</a>.</p>`
      },
      {
        id: 'np-extranjeras', grupo: '4. Las normas de policía', titulo: 'Normas de policía extranjeras y balance',
        html: `
<p><b>¿Puede el juez chileno aplicar una norma de policía de otro Estado?</b> El manual estima que sí.</p>
<h3 data-sub="np-porque">Por qué sí</h3>
<ul>
  <li>Se respetan los <b>intereses</b> de los Estados extranjeros.</li>
  <li>La solución es la <b>misma</b> dondequiera que se plantee el caso.</li>
  <li>Es más probable la <b>reciprocidad</b>: que otros apliquen las normas de policía del foro.</li>
</ul>
<p>Lo admiten Suiza y Bélgica (el manual agrega Quebec). Lo ignoran Francia, España e Italia (Calvo y Carrascosa).</p>
<h3 data-sub="np-condiciones">Con qué condiciones</h3>
<ol>
  <li>Que el foro <b>no tenga una norma de policía propia</b> sobre la materia: desplazaría a toda otra.</li>
  <li>Que la extranjera <b>no vulnere el orden público</b> del foro. Aquí el examen es previo a la aplicación y no solo moral: incluye factores económicos y políticos (Mayer).</li>
  <li>En un sistema con casación en el fondo, como el chileno, que corresponda aplicar el <b>derecho elegido por una norma de conflicto</b> del foro.</li>
</ol>
<p class="small">El manual (p. 177) enumera solo las dos primeras como condiciones; la clase 12 pone la tercera en la misma lista.</p>
<h3 data-sub="np-metodos">Con qué método</h3>
<table class="tabla"><thead><tr><th>Solución</th><th>Qué propone</th><th>Reparo</th></tr></thead><tbody>
<tr><td><b>Francescakis</b></td><td>Aplicar el derecho designado por la norma de conflicto, con sus normas de policía incluidas.</td><td>Simple, pero las aplica como derecho ordinario.</td></tr>
<tr><td><b>Bilateralizar</b> la del foro</td><td>Si aquí es de policía, allá también.</td><td>Una norma puede ser de policía en un país y no en otro.</td></tr>
<tr><td><b>En cuanto tal</b> (Wengler, Mayer)</td><td>Aplicarla según su propia extensión, cuando sea necesaria para sus fines.</td><td>Solo si la extensión no es abusiva, el interés es legítimo y la protección no es excesiva.</td></tr>
</tbody></table>
<p><b>Mayer acepta la primera y la tercera</b>: no se excluyen.</p>
<h3 data-sub="np-criticas">Críticas</h3>
<ul>
  <li>Es un método <b>complejísimo</b>, más que el conflictual: sus soluciones no están decantadas.</li>
  <li><b>Loussouarn y Bourel</b> dudan de que sea un método distinto: usa las conexiones clásicas, criterios más de hecho (residencia antes que domicilio) y muchas conexiones a la vez.</li>
  <li><b>Calvo y Carrascosa:</b> son normas creadas para situaciones internas y no se les puede «inventar» un campo internacional. Además, lesionan la armonía internacional de las soluciones y fomentan el forum shopping.</li>
</ul>
<h3 data-sub="np-balance">Qué revelan</h3>
<div class="callout"><b>La idea que ordena todo.</b> Si al método conflictual se le critica <b>falta</b> de internacionalismo, se lo reemplaza por normas <b>materiales</b>. Si se le critica <b>exceso</b>, por normas <b>de policía</b>.</div>
<ul>
  <li>Hay que tener en cuenta los <b>intereses del foro</b>.</li>
  <li><b>No es cierta</b> la pretendida igualdad entre lex fori y derecho extranjero.</li>
  <li>El DIPr <b>no se reduce</b> a las normas de conflicto.</li>
</ul>
<p class="small">Fuente: clase 12; Villarroel, pp. 176-180 (conclusiones de Carrillo Salcedo).</p>`
      },
      {
        id: 'np-ejercicio', grupo: '4. Las normas de policía', titulo: 'Ejercicio: siete normas chilenas',
        html: `
<p>La clase 12 cierra con este ejercicio. Intenta resolverlo en el ejemplo interactivo <b>antes</b> de mirar la tabla.</p>
<div class="callout yellow"><b>Solución propuesta.</b> La pauta del profesor va en las notas de la lámina, que no están en el material recibido. Esta respuesta se armó con la clase 12 y el manual.</div>
<h3 data-sub="np-siete">Clasificación</h3>
<table class="tabla"><thead><tr><th>Norma</th><th>Clase</th><th>Fundamento</th></tr></thead><tbody>
<tr><td><b>Art. 15 CC</b></td><td>Policía</td><td>Mayer, clase b: sujeta a los chilenos. Es unilateral.</td></tr>
<tr><td><b>Art. 135 inc. 2 CC</b></td><td>Material</td><td>Da la solución (separación de bienes) al casado en el extranjero.</td></tr>
<tr><td><b>Art. 998 CC</b></td><td>Policía</td><td>Criterio formalista y Mayer, clase b.</td></tr>
<tr><td><b>Art. 1027 CC</b></td><td>Conflicto</td><td>Remite a la ley del lugar de otorgamiento.</td></tr>
<tr><td><b>Art. 1028 CC</b></td><td>Material</td><td>Fija requisitos propios para el testamento otorgado fuera.</td></tr>
<tr><td><b>Art. 1796 CC</b></td><td>Coactiva interna</td><td>Es inderogable, pero está pensada para casos internos.</td></tr>
<tr><td><b>Art. 81 LMC</b></td><td>Policía</td><td>Mayer, clase a; también cabría en la c.</td></tr>
</tbody></table>
<h3 data-sub="np-discutibles">Dos que se discuten: arts. 15 CC y 81 LMC</h3>
<p>En la <a href="#/u/pg2/contenido/fc-chile/fc-mapa">unidad 2</a> y en la Parte Especial aparecen como <b>normas de conflicto unilaterales</b>. No hay que elegir a ciegas: para Carrillo Salcedo, la norma de policía <b>puede explicarse</b> como una norma de conflicto unilateral. Y Mayer, siendo estricto, solo reconoce como de policía a la clase c.</p>
<h3 data-sub="np-cierre">Las tres preguntas de cierre</h3>
<ol>
  <li><b>¿Qué opera primero, la norma de policía o la material?</b> La de policía: excluye también a las normas materiales.</li>
  <li><b>Variante B del <a href="#/u/pg4/contenido/fraude-efectos/fr-caso">caso de la clase 11</a>: ¿en qué orden?</b> Primero el <b>art. 998</b>, porque opera a priori. Si no resuelve, se aplica la norma de conflicto y se revisa el <b>fraude a la ley</b>, que mira la conexión alterada. Al final, el <b>orden público</b>, que mira el contenido de la ley designada.</li>
  <li><b>¿Puede una norma caer en dos clases de Mayer?</b> Sí: el <b>art. 81 LMC</b> es ejemplo de la clase a y también cabe en la c, porque sujeta a todos a principios estables.</li>
</ol>
<p class="small">Fuente: ejercicio de la clase 12; solución propia con base en la clase 12 y Villarroel, pp. 160-176.</p>`
      }
    ],

    interactivos: [
      {
        id: 'siete-normas', titulo: 'Siete normas chilenas: ¿qué clase de norma es?', seccion: 'np-ejercicio',
        descripcion: 'El ejercicio de autoevaluación de la clase 12. Solución propuesta con base en la clase y el manual.',
        montar: function (el) {
          clasificar(el, { conf: 'Conflicto', mat: 'Material', pol: 'Policía', coa: 'Coactiva interna' }, [
            ['Art. 15 CC: los chilenos siguen sujetos a las leyes patrias, aunque residan en el extranjero, en su estado y capacidad y en ciertas relaciones de familia.', 'pol', 'Mayer, clase b: la nacionalidad es un vínculo de sujeción. También se la presenta como norma de conflicto unilateral.'],
            ['Art. 135 inc. 2 CC: los casados en el extranjero se miran en Chile como separados de bienes, salvo pacto al inscribir el matrimonio.', 'mat', 'Reconoce el elemento internacional y le da una solución de fondo propia, distinta de la interna.'],
            ['Art. 998 CC: derechos de los chilenos en la sucesión abintestato de un extranjero sobre los bienes situados en Chile.', 'pol', 'Es el ejemplo chileno del criterio formalista y, a la vez, de la clase b de Mayer.'],
            ['Art. 1027 CC: vale el testamento otorgado en el extranjero conforme a la ley de ese país.', 'conf', 'Remite a la ley del lugar de otorgamiento.'],
            ['Art. 1028 CC: vale el testamento otorgado en el extranjero con arreglo a la ley chilena, cumplidos sus requisitos.', 'mat', 'No remite: fija requisitos propios para testar en el extranjero.'],
            ['Art. 1796 CC: es nula la compraventa entre cónyuges no separados judicialmente.', 'coa', 'Es inderogable, pero se refiere a casos puramente internos.'],
            ['Art. 81 LMC: los efectos de los matrimonios celebrados en Chile se rigen por la ley chilena, aunque los contrayentes sean extranjeros y no residan en Chile.', 'pol', 'Mayer, clase a («narcisismo»); también cabría en la clase c.']
          ]);
        }
      },
      {
        id: 'que-metodo', titulo: '¿Qué método usa?', seccion: 'mm-metodos',
        descripcion: 'Lee el rasgo y decide a cuál de los tres métodos corresponde.',
        montar: function (el) {
          clasificar(el, { conf: 'Conflictual', mat: 'Material', pol: 'De policía' }, [
            ['Termina aplicando la solución interna de uno de los derechos vinculados.', 'conf', 'Es un método de remisión: nacionaliza el caso.'],
            ['Parte de una ley del foro y pregunta después si alcanza el caso.', 'pol', 'Es la inversión del razonamiento que describió Francescakis.'],
            ['Asegura la misma solución final ante cualquier tribunal, si se logra por tratado.', 'mat', 'Es la unificación verdadera: se unifica la solución, no la remisión.'],
            ['Sustrae el caso al tráfico externo.', 'pol', 'Los elementos extranjeros no cuentan.'],
            ['Internacionaliza la solución.', 'mat', 'Crea un derecho especial para el caso multinacional.'],
            ['Es la regla general.', 'conf', 'Los otros dos son excepcionales, pero crecen.']
          ]);
        }
      },
      {
        id: 'policia-u-orden', titulo: '¿Norma de policía u orden público?', seccion: 'np-distinciones',
        descripcion: 'Las dos protegen al foro. Distínguelas por el momento y la base en que operan.',
        montar: function (el) {
          clasificar(el, { pol: 'Norma de policía', op: 'Orden público' }, [
            ['Opera antes de consultar la norma de conflicto.', 'pol', 'Es a priori: excluye el método conflictual.'],
            ['Exige conocer primero el contenido de la ley extranjera.', 'op', 'Es a posteriori: descarta una ley ya designada.'],
            ['El foro había aceptado, en principio, aplicar derecho extranjero en esa materia.', 'op', 'Por eso funciona sobre base bilateral.'],
            ['La ley sueca de protección de la infancia en el caso Boll.', 'pol', 'Se aplica a todo menor en Suecia, por su propio fin. Suecia la defendió como «ley de orden público», pero no operó como excepción contra una ley ya designada.'],
            ['El juez descarta la ley del último domicilio porque excluye a la hija por su sexo.', 'op', 'El reproche es al contenido de la ley extranjera designada (caso de la clase 11, variante A).']
          ]);
        }
      }
    ],

    preguntas: [
      { tipo: 'relacionar', seccion: 'mm-metodos', sub: 'mm-mapa', enunciado: 'Relaciona cada método con lo que hace con el caso.', pares: [['Conflictual', 'Lo nacionaliza: aplica la solución interna de un derecho elegido'], ['Material', 'Internacionaliza la solución: crea una regla propia'], ['De policía', 'Lo sustrae al tráfico externo']], explicacion: 'Clase 12: remisión, regulación directa y aplicación inmediata.' },
      { tipo: 'vf', seccion: 'mm-metodos', sub: 'mm-regla', enunciado: 'Según la clase 12, los métodos material y de policía ya son la regla general en el DIPr.', respuesta: false, explicacion: 'La regla general sigue siendo el método conflictual. Los otros son excepcionales, aunque crecen.' },
      { tipo: 'alternativas', seccion: 'mm-concepto', sub: 'mm-definicion', enunciado: '¿Qué caracteriza al método material?', opciones: ['Crea un derecho especial para los casos multinacionales', 'Elige el derecho más vinculado mediante un factor de conexión', 'Impone la ley interna del foro sin mirar los elementos extranjeros', 'Descarta la ley extranjera ya designada'], correcta: 0, explicacion: 'La solución es directa y puede ser de fuente nacional o internacional. Las otras opciones describen la norma de conflicto, la de policía y el orden público.' },
      { tipo: 'alternativas', seccion: 'mm-concepto', sub: 'mm-ventajas', enunciado: '¿Por qué el art. 135 CC ilustra la especialidad del método material?', opciones: ['El mismo legislador da un régimen al matrimonio celebrado en Chile y otro al celebrado en el extranjero', 'Remite el régimen de bienes a la ley del lugar de celebración', 'Obliga a todos los matrimonios a regirse por la sociedad conyugal', 'Deja el régimen de bienes a lo que decida el juez'], correcta: 0, explicacion: 'Inciso 1: sociedad conyugal. Inciso 2: separación de bienes, salvo pacto al inscribir.' },
      { tipo: 'alternativas', seccion: 'mm-concepto', sub: 'mm-unificacion', enunciado: 'Dos Estados adoptan por tratado el mismo factor de conexión. ¿Qué logran?', opciones: ['Coordinar sus sistemas, aunque la solución final depende del derecho que resulte aplicable', 'La misma solución de fondo en todos los casos', 'Eliminar las normas materiales de cada país', 'Que el caso deje de ser internacional'], correcta: 0, explicacion: 'Solo unificar las normas materiales asegura la misma solución final. Por eso es más exigente.' },
      { tipo: 'alternativas', seccion: 'mm-controversia', sub: 'mm-goldschmidt', enunciado: '¿Qué reprocha Goldschmidt a las normas materiales de fuente interna?', opciones: ['Que respetan los casos extranjeros de forma indiscriminada, sin atender a su origen', 'Que aplican siempre la ley de la nacionalidad', 'Que impiden usar contratos tipo', 'Que son demasiado difíciles de aplicar para el juez'], correcta: 0, explicacion: 'Por eso habla de un territorialismo mitigado, «moderadamente injusto» (Villarroel, pp. 158-159).' },
      { tipo: 'vf', seccion: 'mm-controversia', sub: 'mm-boggiano', enunciado: 'Para Boggiano, son las normas de conflicto las que no respetan el carácter internacional del caso.', respuesta: true, explicacion: 'Dan soluciones internas a situaciones con elementos internacionales.' },
      { tipo: 'relacionar', seccion: 'mm-fuentes', sub: 'mm-cinco', enunciado: 'Relaciona cada fuente de normas materiales con su ejemplo.', pares: [['Tratados', 'Convenio de Montreal sobre aviación comercial'], ['Ley', 'Art. 1028 CC'], ['Jurisprudencia interna', 'Adaptación del derecho extranjero por orden público'], ['Las partes', 'Incoterms y cláusulas tipo']], explicacion: 'La quinta fuente son los arbitrajes internacionales.' },
      { tipo: 'alternativas', seccion: 'mm-fuentes', sub: 'mm-espontaneo', enunciado: '¿Cuál de estos NO es un rasgo del «derecho espontáneo» del comercio internacional?', opciones: ['Nace de leyes dictadas por el Estado del vendedor', 'Se apoya en organizaciones profesionales', 'Usa contratos tipo', 'Prefiere el arbitraje'], correcta: 0, explicacion: 'Lo crean los propios operadores. Su cuarto rasgo es la convicción de que el comercio internacional exige normas específicas.' },
      { tipo: 'alternativas', seccion: 'mm-fuentes', sub: 'mm-vecinos', enunciado: '¿Qué muestra la comparación de los arts. 1027 y 1028 CC?', opciones: ['Que el legislador del siglo XIX ya usaba los métodos conflictual y material', 'Que el testamento extranjero nunca vale en Chile', 'Que ambos son normas de policía', 'Que el 1028 derogó al 1027'], correcta: 0, explicacion: 'El 1027 remite a la ley del lugar; el 1028 fija requisitos propios.' },
      { tipo: 'vf', seccion: 'mm-fuentes', sub: 'mm-lugar', enunciado: 'Salvo el caso del reenvío, solo si falta una norma material se aplica la norma de conflicto.', respuesta: true, explicacion: 'La norma material es especial frente a la de conflicto, que es la general (Villarroel, p. 159).' },
      { tipo: 'alternativas', seccion: 'np-concepto', sub: 'np-francescakis', enunciado: '¿En qué consiste la inversión del razonamiento que describió Francescakis?', opciones: ['Se parte de la ley del foro y su campo, y luego se ve si alcanza el caso', 'Se parte del caso y se busca la ley más vinculada', 'Se parte de la ley extranjera y se controla su contenido', 'Se parte de lo que pactaron las partes'], correcta: 0, explicacion: 'El método conflictual parte del caso; la norma de policía, de la ley.' },
      { tipo: 'alternativas', seccion: 'np-concepto', sub: 'np-caracteristicas', enunciado: '¿Cuál es la característica fundamental de las normas de policía?', opciones: ['No dan relevancia a los elementos extranjeros del caso', 'Siempre usan la nacionalidad como conexión', 'Pueden ser derogadas por las partes', 'Requieren un tratado que las autorice'], correcta: 0, explicacion: 'Por eso son excluyentes: no hay que buscar la norma de conflicto ni la voluntad de las partes.' },
      { tipo: 'vf', seccion: 'np-concepto', sub: 'np-causa', enunciado: 'Para Francescakis, la cooperación internacional empieza una vez que el Estado ha salvaguardado su organización política, económica y social.', respuesta: true, explicacion: 'Ese es el objeto de las normas de policía. Su causa es la invasión del derecho privado por criterios estatales.' },
      { tipo: 'relacionar', seccion: 'np-concepto', sub: 'np-ambito', enunciado: 'Según Audit, relaciona cada norma de policía con su vínculo territorial.', pares: [['Protección del menor en peligro', 'Residencia habitual'], ['Libre competencia', 'Lugar del atentado'], ['Contrato de consumo', 'Lugar de celebración'], ['Contrato de trabajo', 'Lugar de ejecución']], explicacion: 'El ámbito depende del fin de cada norma; el vínculo más usual es territorial.' },
      { tipo: 'alternativas', seccion: 'np-boll', sub: 'np-hechos', enunciado: 'En el caso Boll, ¿qué medida tomó la autoridad sueca?', opciones: ['Sometió a la niña a «educación protectora»', 'Le dio la nacionalidad sueca', 'La puso en adopción', 'Nombró tutora a Catharina Postema'], correcta: 0, explicacion: 'Se basó en la ley sueca de 1924 sobre menores en peligro. A Postema la nombró el juez holandés.' },
      { tipo: 'alternativas', seccion: 'np-boll', sub: 'np-posiciones', enunciado: '¿Cuál fue el argumento de los Países Bajos?', opciones: ['El Convenio de 1902 somete la tutela a la ley nacional del menor, así que Suecia no era competente', 'La niña no vivía en Suecia', 'La ley sueca de 1924 estaba derogada', 'El padre era sueco'], correcta: 0, explicacion: 'Suecia respondió que no había una tutela rival, sino una medida aplicable a todo menor en su territorio.' },
      { tipo: 'alternativas', seccion: 'np-boll', sub: 'np-sentencia', enunciado: '¿Por qué la CIJ rechazó la demanda holandesa?', opciones: ['Porque la ley sueca de 1924 no es una ley sobre la tutela, y el Convenio solo excluye la ley local en esa materia', 'Porque el Convenio de 1902 no obligaba a Suecia', 'Porque la tutela holandesa era nula', 'Porque la ley sueca era más favorable a la menor'], correcta: 0, explicacion: 'La ley de protección se sobrepone a la patria potestad y a la tutela, y paraliza sus efectos en lo que las contradiga.' },
      { tipo: 'alternativas', seccion: 'np-criterios', sub: 'np-formalista', enunciado: '¿Por qué el criterio formalista es insuficiente?', opciones: ['Porque deja fuera normas laborales, de menores o de libre competencia, que no tienen esa estructura', 'Porque considera de policía a todas las leyes', 'Porque solo sirve para tratados', 'Porque confunde la policía con el orden público'], correcta: 0, explicacion: 'Es exacto, pero reconoce muy pocas normas. Su ejemplo chileno es el art. 998 CC.' },
      { tipo: 'vf', seccion: 'np-criterios', sub: 'np-tecnicos', enunciado: 'Las normas de policía pueden asimilarse a las normas territoriales, como la lex situs.', respuesta: false, explicacion: 'La lex situs permite aplicar derecho extranjero, y hay normas de policía con conexión personal.' },
      { tipo: 'alternativas', seccion: 'np-criterios', sub: 'np-finalista', enunciado: 'Según el criterio finalista, ¿cuándo una ley es de policía?', opciones: ['Cuando está fuertemente vinculada a la organización estatal y se aplica para salvarla', 'Cuando el legislador usa varios factores de conexión', 'Cuando las partes no pueden derogarla', 'Cuando la dicta la administración'], correcta: 0, explicacion: 'Viene de Francescakis y es el más útil. El de los varios factores es el formalista.' },
      { tipo: 'alternativas', seccion: 'np-criterios', sub: 'np-problemas', enunciado: '¿Por qué la arbitrariedad judicial preocupa más en las normas de policía que en el orden público?', opciones: ['Porque operan a priori, antes de considerar cualquier ley extranjera', 'Porque las aplica un órgano administrativo', 'Porque no admiten recursos', 'Porque solo existen en la jurisprudencia'], correcta: 0, explicacion: 'Son difíciles de determinar y excluyen el método conflictual desde el inicio (Villarroel, p. 170).' },
      { tipo: 'vf', seccion: 'np-criterios', sub: 'np-manejo', enunciado: 'Para distinguir una norma de policía de una norma material conviene el criterio finalista.', respuesta: true, explicacion: 'La estructura es igual y cambia el fin. El formalista sirve para distinguirla de la norma de conflicto.' },
      { tipo: 'relacionar', seccion: 'np-mayer', sub: 'np-clases', enunciado: 'Relaciona cada clase de Mayer con su ejemplo.', pares: [['Por «narcisismo»', 'Art. 81 LMC'], ['Sujeción de los nacionales', 'Art. 998 CC'], ['Insuficiencia de la conexión ordinaria', 'Normas laborales y de consumo']], explicacion: 'El art. 15 CC también está en la segunda clase.' },
      { tipo: 'alternativas', seccion: 'np-mayer', sub: 'np-subclases', enunciado: 'Para Mayer, ¿qué normas son auténticamente de policía?', opciones: ['Las que se explican por la insuficiencia de la conexión ordinaria', 'Las dictadas por «narcisismo»', 'Las que sujetan a los nacionales', 'Las tres clases por igual'], correcta: 0, explicacion: 'Solo ahí es racional el vínculo entre la conexión especial y el contenido de la regla (Villarroel, p. 173).' },
      { tipo: 'vf', seccion: 'np-mayer', sub: 'np-funcionamiento', enunciado: 'El juez puede crear normas de policía por analogía.', respuesta: false, explicacion: 'Son excepcionales: su interpretación es restrictiva y se excluye la creación judicial por analogía (Villarroel, p. 174).' },
      { tipo: 'alternativas', seccion: 'np-distinciones', sub: 'np-coactivas', enunciado: 'Dos cónyuges celebran entre sí una compraventa regida por un derecho extranjero que la permite. ¿Qué papel tiene el art. 1796 CC?', opciones: ['No se impone como norma de policía; a lo más, podría discutirse el orden público', 'Se aplica siempre, por ser norma de policía', 'Se aplica por ser norma material de DIPr', 'Remite a la ley del domicilio conyugal'], correcta: 0, explicacion: 'Es una norma coactiva referida a casos puramente internos.' },
      { tipo: 'vf', seccion: 'np-distinciones', sub: 'np-materiales', enunciado: 'Si las partes no pueden derogar una norma material de DIPr, esa norma pasa a ser de policía.', respuesta: false, explicacion: 'La material busca una solución para el caso multinacional, no privilegiar al foro.' },
      { tipo: 'alternativas', seccion: 'np-distinciones', sub: 'np-conflicto', enunciado: '¿Cómo explica Carrillo Salcedo las normas de policía?', opciones: ['Como normas de conflicto unilaterales, que delimitan su propio ámbito', 'Como normas de derecho público', 'Como una forma del orden público', 'Como normas materiales de fuente convencional'], correcta: 0, explicacion: 'Villarroel, p. 176. Además, rechaza asimilarlas al derecho público.' },
      { tipo: 'vf', seccion: 'np-distinciones', sub: 'np-publico', enunciado: 'Para Mayer, las normas de policía son más organizadoras de la sociedad que del Estado.', respuesta: true, explicacion: 'Comparten fin con el derecho público, pero se sitúan en el conflicto con otras legislaciones.' },
      { tipo: 'alternativas', seccion: 'np-distinciones', sub: 'np-orden', enunciado: '¿Qué distingue al orden público de la norma de policía?', opciones: ['El orden público opera a posteriori y sobre base bilateral; la policía, a priori y sobre base unilateral', 'El orden público opera a priori; la policía, a posteriori', 'Solo el orden público protege intereses del foro', 'Solo la norma de policía mira el contenido de la ley extranjera'], correcta: 0, explicacion: 'Es la tesis central de la clase 12.' },
      { tipo: 'alternativas', seccion: 'np-extranjeras', sub: 'np-porque', enunciado: '¿Cuál es una razón para aplicar normas de policía extranjeras?', opciones: ['Aumenta la probabilidad de que otros Estados apliquen las del foro', 'Evita que el juez use normas de conflicto', 'Permite a las partes elegir la ley', 'Reemplaza el orden público'], correcta: 0, explicacion: 'Las otras razones: respetar los intereses extranjeros y llegar a la misma solución en todas partes.' },
      { tipo: 'alternativas', seccion: 'np-extranjeras', sub: 'np-condiciones', enunciado: '¿Qué impide, desde el inicio, aplicar una norma de policía extranjera?', opciones: ['Que el foro tenga su propia norma de policía sobre la materia', 'Que la norma extranjera sea reciente', 'Que una de las partes sea chilena', 'Que no exista un tratado con ese Estado'], correcta: 0, explicacion: 'La del foro desplaza toda otra regulación. Tampoco puede vulnerarse el orden público del foro.' },
      { tipo: 'relacionar', seccion: 'np-extranjeras', sub: 'np-metodos', enunciado: 'Relaciona cada método para aplicar normas de policía extranjeras con su reparo o límite.', pares: [['Francescakis: con el derecho designado', 'Las aplica como derecho ordinario'], ['Bilateralizar la del foro', 'Puede no ser de policía en el otro país'], ['Wengler y Mayer: en cuanto tal', 'Exige extensión no abusiva, interés legítimo y protección no excesiva']], explicacion: 'Mayer acepta la primera y la tercera.' },
      { tipo: 'alternativas', seccion: 'np-extranjeras', sub: 'np-criticas', enunciado: '¿Qué critican Calvo y Carrascosa?', opciones: ['Que se invente un campo internacional a normas creadas para situaciones internas', 'Que las normas de policía sean demasiado pocas', 'Que las normas de policía usen solo la nacionalidad', 'Que se parezcan a la lex mercatoria'], correcta: 0, explicacion: 'Agregan que lesiona la armonía internacional y fomenta el forum shopping.' },
      { tipo: 'alternativas', seccion: 'np-extranjeras', sub: 'np-balance', enunciado: 'Si al método conflictual se le critica exceso de internacionalismo, ¿con qué se lo reemplaza?', opciones: ['Con normas de policía', 'Con normas materiales', 'Con el reenvío', 'Con la lex mercatoria'], correcta: 0, explicacion: 'Si la crítica es por falta de internacionalismo, se recurre a normas materiales (Villarroel, p. 180).' },
      { tipo: 'relacionar', seccion: 'np-ejercicio', sub: 'np-siete', enunciado: 'Clasifica estas normas chilenas, según la solución propuesta.', pares: [['Art. 1027 CC', 'Norma de conflicto'], ['Art. 1028 CC', 'Norma material'], ['Art. 998 CC', 'Norma de policía'], ['Art. 1796 CC', 'Norma coactiva de derecho interno']], explicacion: 'Ejercicio de la clase 12. El 1027 remite; el 1028 resuelve; el 998 fija su propio campo; el 1796 mira casos internos.' },
      { tipo: 'vf', seccion: 'np-ejercicio', sub: 'np-discutibles', enunciado: 'Decir que el art. 15 CC es norma de policía es incompatible con toda explicación que lo trate como norma de conflicto unilateral.', respuesta: false, explicacion: 'Para Carrillo Salcedo, las normas de policía pueden explicarse como normas de conflicto unilaterales.' },
      { tipo: 'alternativas', seccion: 'np-ejercicio', sub: 'np-cierre', enunciado: 'Concurren una norma de policía y una norma material del foro sobre la misma materia. ¿Cuál opera primero?', opciones: ['La de policía, porque excluye también a las normas materiales', 'La material, por ser especial', 'La que elijan las partes', 'Ninguna: se aplica la norma de conflicto'], correcta: 0, explicacion: 'Villarroel, p. 173: excluyen las normas de conflicto, las materiales y la regulación querida por las partes.' },

      { tipo: 'oral', seccion: 'mm-concepto', sub: 'mm-ventajas', enunciado: 'Explique el método material: concepto, ventajas, fuentes y su lugar frente al método conflictual.', puntos: ['Crea un derecho especial, nacional o internacional, para casos multinacionales.', 'Ventajas: no nacionaliza, especialidad (art. 135 CC), simplicidad y unificación verdadera.', 'Controversia: Goldschmidt (territorialismo mitigado) y Boggiano.', 'Fuentes: tratados, ley, jurisprudencia interna, arbitrajes y partes.', 'Es especial, pero no puede desplazar al método conflictual.'], norma: 'Arts. 135 inc. 2 y 1028 CC; Villarroel, cap. XIII' },
      { tipo: 'oral', seccion: 'np-concepto', sub: 'np-francescakis', enunciado: '¿Qué son las normas de policía y cómo se reconocen?', puntos: ['Leyes del foro de aplicación inmediata, que no dan relevancia a los elementos extranjeros.', 'Inversión del razonamiento: primero la ley, luego el caso (Francescakis).', 'Objeto: salvaguardar la organización política, económica y social.', 'Criterio formalista (art. 998 CC), técnicos (rechazados) y finalista (el más útil), con sus problemas.', 'Interpretación restrictiva y sin creación por analogía.'], norma: 'Art. 998 CC; Villarroel, pp. 162-174' },
      { tipo: 'oral', seccion: 'np-boll', sub: 'np-sentencia', enunciado: 'Explique el caso Boll y su importancia.', puntos: ['Menor holandesa residente en Suecia; educación protectora según la ley sueca de 1924.', 'Tutora nombrada en Holanda; Convenio de La Haya de 1902: la tutela se rige por la ley nacional.', 'CIJ, 28 de noviembre de 1958: rechaza la demanda holandesa.', 'La ley sueca no es ley sobre la tutela; se aplica a todo menor en Suecia y paraliza los efectos que la contradigan.', 'Ejemplo de norma de policía que se sobrepone a una norma de conflicto convencional.'], norma: 'CIJ, Países Bajos c. Suecia (1958); Convenio de La Haya de 1902' },
      { tipo: 'oral', seccion: 'np-distinciones', sub: 'np-orden', enunciado: 'Distinga la norma de policía del orden público, de la norma material y de la norma coactiva de derecho interno.', puntos: ['Orden público: a posteriori, base bilateral. Policía: a priori, base unilateral.', 'Norma material: solución propia para el caso internacional; la de policía lleva al derecho interno común.', 'Norma coactiva: inderogable, pero para casos internos (art. 1796 CC).', 'Criterio finalista frente a la material; formalista frente a la de conflicto.'], norma: 'Art. 1796 CC; Villarroel, pp. 168-176' },
      { tipo: 'oral', seccion: 'np-extranjeras', sub: 'np-condiciones', enunciado: '¿Puede un juez chileno aplicar normas de policía extranjeras?', puntos: ['El manual estima que sí: intereses extranjeros, misma solución y reciprocidad.', 'Condiciones: sin norma de policía del foro, sin vulnerar su orden público y, por la casación, que sea el derecho designado.', 'Métodos: Francescakis, bilateralizar, o aplicarla en cuanto tal (Wengler, Mayer).', 'Críticas: complejidad, dudas de Loussouarn y Bourel, objeciones de Calvo y Carrascosa.'], norma: 'Villarroel, pp. 176-180' }
    ]
  });
})();
