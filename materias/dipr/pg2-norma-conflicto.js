/* Unidad 2 — La norma de conflicto y los factores de conexión (Parte General).
   Programa: puntos 2.1, 2.2, 2.3 y la introducción al método conflictual (2.4).
   Fuentes: clase 2 del curso (2026); Carlos y Gabriel Villarroel, Derecho Internacional Privado (2ª ed., 2015),
   cap. III (pp. 34-38) y cap. IV (pp. 44-59); apuntes de Lukas y Tomás (11/08, 13/08 y 18/08).
   Las normas chilenas se enlazan a la Parte Especial, donde se citan según el apunte oficial.
   La clase 3 no está en el material recibido. */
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
    id: 'pg2', numero: 2, bloque: 'Parte General',
    titulo: 'La norma de conflicto y los factores de conexión',
    resumen: 'Las tres actitudes frente a un caso internacional: norma de policía, norma material y norma de conflicto. Estructura, características y clasificación de la norma de conflicto. Tratados y lex mercatoria. Factores de conexión: clases, criterios para elegirlos y los que usa la ley chilena. Críticas al método conflictual: Milliken v. Pratt, Currie, Babcock v. Jackson y la respuesta de Roma I.',
    lecturas: 'Clase 2 del curso. Villarroel y Villarroel, Derecho Internacional Privado (2ª ed., 2015), cap. III (pp. 34-38) y cap. IV (pp. 44-59). Apuntes de clases de Lukas y Tomás (11/08, 13/08 y 18/08). El orden y la numeración siguen el programa del curso (2.1 a 2.4, introducción). Falta la clase 3, que no está en el material recibido.',

    glosario: [
      { termino: 'Norma material (DIPr)', definicion: 'Norma que reconoce el elemento internacional del caso y le da una solución de fondo propia, atendidas las particularidades del tráfico externo. Ejemplo: el art. 1028 CC, sobre el testamento otorgado en el extranjero ante un cónsul chileno.', fuente: 'Villarroel, pp. 44-45; clase 2', seccion: 'nc-actitudes', sub: 'nc-tres', alias: ['norma material', 'normas materiales', 'norma sustantiva', 'normas sustantivas'] },
      { termino: 'Norma de policía', definicion: 'Norma que trata un caso con elementos internacionales relevantes como si fuera puramente interno, y le aplica el derecho del foro. También se llama norma de aplicación necesaria.', fuente: 'Villarroel, p. 44; clase 2; Lukas y Tomás, 11/08', seccion: 'nc-actitudes', sub: 'nc-tres', alias: ['normas de policia', 'norma de aplicacion necesaria', 'normas de aplicacion necesaria', 'aplicacion inmediata'] },
      { termino: 'Justicia conflictual', definicion: 'Para Kegel, la justicia propia del DIPr: ubicar la situación en el derecho más apropiado. La justicia material, en cambio, la da el derecho designado.', fuente: 'Villarroel, p. 46', seccion: 'nc-estructura', sub: 'nc-justicia', alias: ['justicia del derecho internacional privado', 'justicia material', 'kegel'] },
      { termino: 'Norma exclusivamente unilateral', definicion: 'Para Rigaux, norma unilateral que no puede bilateralizarse, porque deroga de forma limitada una regla bilateral o porque acumula dos puntos de conexión, uno en defecto del otro.', fuente: 'Villarroel, p. 53', seccion: 'nc-clases', sub: 'nc-unilateralismo', alias: ['rigaux', 'normas exclusivamente unilaterales'] },
      { termino: 'Conexiones múltiples', definicion: 'Las de una norma de conflicto que usa más de un factor. Son copulativas si deben cumplirse todas (hacen más difícil la validez del acto) o disyuntivas si basta una (la favorecen).', fuente: 'Villarroel, p. 54', seccion: 'fc-clases', sub: 'fc-unicas', alias: ['conexion copulativa', 'conexion disyuntiva', 'copulativas', 'disyuntivas'] },
      { termino: 'Conexión subsidiaria', definicion: 'La que opera solo si falla la conexión principal. Evita que la norma de conflicto quede sin aplicación.', fuente: 'Villarroel, p. 55', seccion: 'fc-clases', sub: 'fc-otras', alias: ['conexiones subsidiarias', 'conexion principal'] },
      { termino: 'Conexión flexible', definicion: 'La que exige que el juez la concrete en cada caso. Ejemplo: la proper law of the contract. Se opone a la conexión rígida.', fuente: 'Villarroel, p. 55; clase 2', seccion: 'fc-clases', sub: 'fc-otras', alias: ['conexiones flexibles', 'conexion rigida', 'conexiones rigidas'] },
      { termino: 'Proper law of the contract', definicion: 'Doctrina anglosajona según la cual existe una ley con la que el contrato tiene su más íntima conexión.', fuente: 'Villarroel, p. 58', seccion: 'fc-eleccion', sub: 'fc-estatutos', alias: ['proper law', 'proper law of the tort', 'vinculo mas estrecho'] },
      { termino: 'Territorialismo', definicion: 'Preferencia por factores de conexión que apuntan a la ley local. No equivale a aplicar la lex fori: si el hecho o el bien está en el extranjero, lleva a aplicar derecho extranjero.', fuente: 'Villarroel, pp. 55-56; clase 2', seccion: 'fc-eleccion', sub: 'fc-territorial', alias: ['territorialidad', 'personalidad de las leyes'] },
      { termino: 'Armonía internacional de las soluciones', definicion: 'Ideal de que un caso reciba la misma solución cualquiera sea el tribunal que lo conozca. Es uno de los tres principios para elegir el factor de conexión.', fuente: 'Villarroel, p. 59; clase 2', seccion: 'fc-eleccion', sub: 'fc-principios', alias: ['armonia internacional', 'armonia de las soluciones'] },
      { termino: 'Milliken v. Pratt', definicion: 'Fallo de la Corte Suprema Judicial de Massachusetts (1878). Aplicó la ley de Maine, como lugar de celebración, y validó la fianza de una mujer casada que era incapaz según la ley de su domicilio, Massachusetts.', fuente: 'Clase 2; Lukas y Tomás, 13/08 y 18/08', seccion: 'mc-milliken', sub: 'mc-hechos', alias: ['milliken', 'milikin', 'pratt'] },
      { termino: 'Análisis de los intereses estatales', definicion: 'Doctrina de Brainerd Currie (governmental interest analysis): hay que indagar las políticas de cada norma material y ver qué Estado tiene interés en que su ley se aplique al caso.', fuente: 'Clase 2; Villarroel, p. 50', seccion: 'mc-americana', sub: 'mc-currie', alias: ['currie', 'governmental interest analysis', 'intereses estatales'] },
      { termino: 'Falso conflicto', definicion: 'Para Currie, caso en que solo un Estado tiene interés en aplicar su ley: se aplica esa ley. Si ambos lo tienen, el conflicto es verdadero y se aplica la lex fori.', fuente: 'Clase 2; Lukas y Tomás, 18/08', seccion: 'mc-americana', sub: 'mc-currie', alias: ['conflicto falso', 'conflicto verdadero'] },
      { termino: 'Babcock v. Jackson', definicion: 'Fallo de Nueva York (1963) sobre un accidente de tránsito en Ontario. Aplicó la ley de Nueva York y no la del lugar del accidente, porque Ontario era un contacto accidental.', fuente: 'Clase 2; Villarroel, p. 49; Lukas y Tomás, 13/08', seccion: 'mc-americana', sub: 'mc-babcock', alias: ['babcock', 'caso ontario'] },
      { termino: 'Cláusula de escape', definicion: 'Regla que permite apartarse de la conexión fijada si el caso presenta vínculos manifiestamente más estrechos con otro país, como en el art. 4.3 del Reglamento Roma I.', fuente: 'Clase 2; Lukas y Tomás, 13/08', seccion: 'mc-respuesta', sub: 'mc-roma', alias: ['clausulas de escape', 'roma i'] }
    ],

    secciones: [
      {
        id: 'nc-actitudes', grupo: '2.1. Normas de conflicto atributivas y sustantivas', titulo: 'Tres actitudes frente al caso internacional',
        html: `
<p><b>Caso de la clase 2.</b> Una empresa chilena y una sociedad alemana contratan en España, para ejecutar en Perú. Se demanda en Chile. Si el tribunal chileno es competente, <b>¿qué derecho aplica al fondo?</b></p>
<h3 data-sub="nc-tres">Qué puede hacer el ordenamiento</h3>
<table class="tabla"><thead><tr><th>Actitud</th><th>Norma</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td><b>Desconocer</b> el elemento internacional y tratar el caso como interno</td><td><b>Norma de policía</b></td><td>Normas laborales, de consumo y de protección de menores</td></tr>
<tr><td><b>Reconocerlo y resolver</b> el fondo con una regla propia</td><td><b>Norma material</b></td><td>Arts. 135 inc. 2 y 1028 CC</td></tr>
<tr><td><b>Reconocerlo y remitir</b> la solución al derecho más vinculado</td><td><b>Norma de conflicto</b></td><td>Arts. 955 y 1027 CC</td></tr>
</tbody></table>
<p>Las tres son normas de DIPr. El curso se concentra en la tercera: el <b>método conflictual</b>.</p>
<h3 data-sub="nc-atributivas">«Atributivas» y «sustantivas»</h3>
<div class="grid dos">
  <div class="card"><b>Atributiva o indirecta</b><p><b>Atribuye</b> el caso a un derecho. No dice quién gana: dice qué ley lo decide. Es la norma de conflicto.</p></div>
  <div class="card"><b>Sustantiva o directa</b><p>Contiene <b>la solución</b> de fondo. Es la norma material.</p></div>
</div>
<p><b>El mejor ejemplo son dos artículos vecinos</b>, los dos sobre el testamento otorgado en el extranjero:</p>
<ul>
  <li><b>Art. 1027 CC:</b> vale si respeta las solemnidades <b>del país en que se otorgó</b>. Remite: es norma de conflicto.</li>
  <li><b>Art. 1028 CC:</b> regula <b>directamente</b> el testamento ante un cónsul chileno. Es norma material.</li>
</ul>
<p class="small">El programa usa los términos «atributivas y sustantivas» (2.1), pero ninguna fuente recibida los define. Esta lectura se apoya en Lukas y Tomás (11/08 y 13/08), que hablan de «atribución indirecta» y «solución sustantiva». Detalle de ambos artículos: <a href="#/u/pe4/contenido/su-testada">Sucesión testada</a>.</p>`
      },
      {
        id: 'nc-estructura', grupo: '2.1. Normas de conflicto atributivas y sustantivas', titulo: 'Estructura y características',
        html: `
<h3 data-sub="nc-partes">Estructura</h3>
<p>Como toda norma, tiene un <b>tipo legal</b> y una <b>consecuencia jurídica</b>. La diferencia está en la segunda.</p>
<div class="flow"><div class="node">Tipo legal<small>la sucesión de una persona</small></div><div class="arrow">→</div><div class="node y">Factor de conexión<small>su último domicilio</small></div><div class="arrow">→</div><div class="node">Lex causae<small>la ley de ese domicilio resuelve</small></div></div>
<table class="tabla"><thead><tr><th></th><th>Norma común (art. 2329 CC)</th><th>Norma de conflicto (art. 955 CC)</th></tr></thead><tbody>
<tr><td><b>Tipo legal</b></td><td>Causar un daño</td><td>La sucesión</td></tr>
<tr><td><b>Consecuencia</b></td><td>Indemnizar: <b>resuelve</b></td><td>Ley del último domicilio: <b>designa</b></td></tr>
</tbody></table>
<h3 data-sub="nc-justicia">¿Por qué «de conflicto»?</h3>
<p>Porque se <b>suponen</b> en conflicto todos los derechos aptos para regir el caso. En realidad no pelean: hay varios ordenamientos vinculados y la duda es cuál aplicar.</p>
<p>Por eso <b>Kegel</b> distingue dos justicias. La <b>del DIPr</b>: ubicar el caso en el derecho más apropiado. La <b>material</b>: la que da ese derecho.</p>
<h3 data-sub="nc-metodo">Método: analítico y analógico</h3>
<ul>
  <li><b>Analítico:</b> divide el caso (forma, capacidad, fondo, efectos) y cada parte puede ir a una ley distinta. Es el <a href="#/u/pg6/contenido/depecage">dépeçage</a>.</li>
  <li><b>Analógico:</b> para dividir usa, por analogía, las categorías del derecho civil.</li>
</ul>
<h3 data-sub="nc-caracteres">Características de la norma clásica</h3>
<ul>
  <li><b>Abstracta:</b> se elige sin mirar el contenido del derecho designado.</li>
  <li><b>Neutra:</b> se elige sin mirar a quién favorece el resultado.</li>
  <li><b>Bilateral:</b> le da lo mismo aplicar la ley propia o la extranjera.</li>
</ul>
<p class="small">Fuente: clase 2; Villarroel, pp. 45-47.</p>`
      },
      {
        id: 'nc-clases', grupo: '2.1. Normas de conflicto atributivas y sustantivas', titulo: 'Clasificación y unilateralismo',
        html: `
<h3 data-sub="nc-clasificacion">Tres clasificaciones</h3>
<table class="tabla"><thead><tr><th>Criterio</th><th>Clases</th></tr></thead><tbody>
<tr><td><b>Fuente</b></td><td><b>Internas</b> (la ley) o <b>internacionales</b> (el tratado)</td></tr>
<tr><td><b>Autor</b></td><td><b>Estatales</b> o <b>convencionales</b> (nacen de los contratos)</td></tr>
<tr><td><b>Redacción</b></td><td><b>Unilaterales:</b> solo dicen cuándo se aplica la ley propia (art. 15 CC).<br><b>Bilaterales:</b> designan la ley aplicable, propia o extranjera (art. 955 CC).</td></tr>
</tbody></table>
<h3 data-sub="nc-unilateralismo">El unilateralismo y sus problemas</h3>
<p>Para autores como Niboyet y Quadri, el DIPr solo debe delimitar el <b>derecho propio</b>: el foro no podría decir cuándo se aplica una ley extranjera. <b>Respuesta:</b> al aplicar una ley extranjera no se le da competencia a otro Estado. Solo se usa su derecho para resolver el caso.</p>
<ol>
  <li><b>Deja casos sin respuesta.</b> Si la ley del foro no se aplica, puede que ningún derecho quiera regir el caso, o que quieran varios. No hay criterio para elegir.</li>
  <li><b>Fomenta el forum shopping</b>, porque extiende la lex fori.</li>
</ol>
<h3 data-sub="nc-bilateralizar">Bilateralizar</h3>
<p>Consiste en extraer el principio general de una norma unilateral y aplicarlo en los dos sentidos.</p>
<ul>
  <li><b>Francia:</b> el art. 3 del Código Civil sujeta a los franceses a la ley francesa en estado y capacidad. La jurisprudencia leyó: el estado y la capacidad se rigen por la <b>ley nacional</b> de cada persona.</li>
  <li><b>Chile:</b> el art. 16 CC habla de los bienes situados en Chile. Se deduce que los bienes se rigen por la <b>ley del lugar donde están</b> (<a href="#/u/pe2/contenido/er-art16/er-bilateral">ver Estatuto real</a>).</li>
</ul>
<p>Para <b>Rigaux</b>, algunas normas no pueden bilateralizarse: son «exclusivamente unilaterales». Solo ellas son un método opuesto al conflictual.</p>
<p class="small">Fuente: clase 2; Villarroel, pp. 51-53; Lukas y Tomás, 11/08.</p>`
      },
      {
        id: 'tl-tratados', grupo: '2.2. Tratados internacionales y lex mercatoria', titulo: 'Los tratados internacionales',
        html: `
<h3 data-sub="tl-clases">Bilaterales y colectivos</h3>
<table class="tabla"><thead><tr><th></th><th>A favor</th><th>En contra</th></tr></thead><tbody>
<tr><td><b>Bilaterales</b></td><td>Fáciles de concluir: basta el acuerdo de dos Estados</td><td>Hay que averiguar en cada caso si rige el tratado. Situaciones iguales reciben reglas distintas según quién litiga</td></tr>
<tr><td><b>Colectivos</b></td><td>Evitan esos problemas</td><td>Cuesta concluirlos y ratificarlos, y las <b>reservas</b> los debilitan</td></tr>
</tbody></table>
<p>El ejemplo es el <b>Código de Bustamante</b>: para Villarroel, tal vez el instrumento multilateral más importante vigente en Chile, pero esterilizado por las reservas. <a href="#/u/pg1/contenido/fuentes/fu-convencional">Ver la reserva chilena</a>.</p>
<h3 data-sub="tl-unificar">Dos formas de unificar</h3>
<div class="grid dos">
  <div class="card"><b>Unificar normas de conflicto</b><p>Todos usan el <b>mismo factor de conexión</b>. Ejemplo: la nacionalidad para el estatuto personal.</p><p>No asegura la misma solución final.</p></div>
  <div class="card"><b>Unificar normas materiales</b><p>Todos adoptan la <b>misma solución de fondo</b>. Ejemplo: mayoría de edad a los 18 años.</p></div>
</div>
<h3 data-sub="tl-principios">Reglas no escritas</h3>
<p>También hay principios de aplicación universal. El principal es <b>locus regit actum</b>: la ley del lugar rige la forma del acto. En Chile aparece en los arts. 17 y 1027 CC y 80 LMC.</p>
<p class="small">Fuente: Villarroel, pp. 36-38.</p>`
      },
      {
        id: 'tl-mercatoria', grupo: '2.2. Tratados internacionales y lex mercatoria', titulo: 'La convención y la lex mercatoria',
        html: `
<h3 data-sub="tl-convencion">La convención de las partes</h3>
<p>Las partes pueden fijar sus propias reglas. Su autonomía puede ser:</p>
<ul>
  <li><b>Conflictual:</b> eligen el <b>derecho</b> que regirá el contrato.</li>
  <li><b>Material:</b> regulan ellas mismas el <b>fondo</b> en el contrato.</li>
</ul>
<h3 data-sub="tl-lexmercatoria">La lex mercatoria</h3>
<p>Son las normas que han establecido los <b>comerciantes</b> para facilitar el intercambio de bienes y servicios. No vienen de un legislador.</p>
<ul>
  <li><b>Ejemplo del manual:</b> los <b>Incoterms</b> de la Cámara de Comercio Internacional, que reglamentan aspectos de la compraventa internacional.</li>
  <li><b>Importancia:</b> da soluciones de <b>fondo</b>, pensadas para el tráfico internacional. Así evita una crítica a la norma de conflicto: que termina aplicando una ley hecha para casos internos.</li>
</ul>
<p>Su concepto y límites según el apunte oficial: <a href="#/u/pg1/contenido/fuentes/fu-mercatoria">Unidad 1</a>. Si las partes pueden elegirla como ley del contrato: <a href="#/u/pe5/contenido/ci-autonomia/ci-normasderecho">Contratos internacionales</a>.</p>
<p class="small">Fuente: Villarroel, pp. 37-38.</p>`
      },
      {
        id: 'fc-clases', grupo: '2.3. Los factores de conexión', titulo: 'Concepto y clases',
        html: `
<h3 data-sub="fc-concepto">Concepto</h3>
<p>Es el elemento que <b>vincula la lex fori con la lex causae</b>. Forma parte de la <b>consecuencia jurídica</b> de la norma de conflicto.</p>
<h3 data-sub="fc-unicas">Únicos o múltiples</h3>
<table class="tabla"><thead><tr><th>Clase</th><th>Efecto</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Único</b></td><td>Un solo factor</td><td>Art. 955 CC: último domicilio</td></tr>
<tr><td><b>Múltiple copulativo</b></td><td>Deben cumplirse todos: <b>dificulta</b> la validez</td><td>Art. 80 LMC: ley del lugar de celebración y límites de la ley chilena</td></tr>
<tr><td><b>Múltiple disyuntivo</b></td><td>Basta uno: <b>favorece</b> la validez</td><td>Testamento válido según la ley nacional <b>o</b> la del lugar de otorgamiento</td></tr>
</tbody></table>
<p>El derecho moderno prefiere las conexiones múltiples disyuntivas.</p>
<h3 data-sub="fc-mudables">Mudables o inamovibles</h3>
<ul>
  <li><b>Mudables:</b> nacionalidad, domicilio, residencia habitual y situación de los muebles.</li>
  <li><b>Inamovibles:</b> situación de un inmueble (salvo anexión) y lugar de celebración.</li>
</ul>
<p>Importa porque <b>solo las mudables provocan un <a href="#/u/pg6/contenido/movil">conflicto móvil</a></b>.</p>
<h3 data-sub="fc-otras">Otras clasificaciones</h3>
<table class="tabla"><thead><tr><th>Clases</th><th>Cómo distinguirlas</th></tr></thead><tbody>
<tr><td><b>Principales / subsidiarios</b></td><td>El subsidiario opera solo si <b>falla</b> el principal.</td></tr>
<tr><td><b>De hecho / jurídicos</b></td><td>La residencia es un hecho. La nacionalidad exige razonamiento jurídico.</td></tr>
<tr><td><b>Personales / territoriales</b></td><td>Miran a la persona, o al lugar del acto o del bien.</td></tr>
<tr><td><b>Rígidos / flexibles</b></td><td>Los flexibles los concreta el juez: <i>proper law of the contract</i>.</td></tr>
</tbody></table>
<div class="callout yellow"><p>Lukas y Tomás (11/08) juntan los «múltiples disyuntivos» con los factores «en cascada». El manual los separa: en los <b>disyuntivos</b> las alternativas están al mismo nivel; en los <b>subsidiarios</b> hay un orden, y el segundo opera solo si falla el primero.</p></div>
<p class="small">Fuente: clase 2; Villarroel, pp. 54-55.</p>`
      },
      {
        id: 'fc-eleccion', grupo: '2.3. Los factores de conexión', titulo: 'Cómo se eligen',
        html: `
<h3 data-sub="fc-territorial">Territorialidad y personalidad</h3>
<p><b>Todos los sistemas son territoriales en su base.</b> Se llama personal al que lo es menos. La regla es la territorialidad; la excepción, la personalidad: sería absurdo que alguien fuera casado o soltero según cruce una frontera.</p>
<div class="callout red"><p><b>Error típico: territorialismo no es lex fori.</b> Se demanda en Chile un contrato celebrado en Guatemala. La <b>lex fori</b> lleva a la ley chilena (la del tribunal). El <b>territorialismo</b>, a la de Guatemala (la del lugar). El territorialismo puede llevar a aplicar derecho extranjero.</p></div>
<h3 data-sub="fc-intereses">Los intereses en juego</h3>
<ul>
  <li><b>Las partes:</b> quieren el derecho más conectado con su situación.</li>
  <li><b>El Estado:</b> quiere defender su autoridad. Los países de <b>emigración</b> prefieren la nacionalidad; los de <b>inmigración</b>, el domicilio y los criterios territoriales.</li>
  <li><b>La comunidad internacional:</b> quiere distribuir bien las competencias legislativas.</li>
</ul>
<h3 data-sub="fc-principios">Los tres principios</h3>
<ol>
  <li><b>La ley local:</b> la del lugar donde se forma el hecho y donde probablemente producirá sus consecuencias.</li>
  <li><b>La naturaleza intrínseca de la relación</b> (<b>Savigny</b>): los vínculos no tienen la misma intensidad. Hay que hallar la «sede» de la relación, es decir, el derecho más estrechamente conectado.</li>
  <li><b>La armonía internacional de las soluciones:</b> igual solución, cualquiera sea el foro. Da certeza.</li>
</ol>
<h3 data-sub="fc-estatutos">La naturaleza de cada relación</h3>
<table class="tabla"><thead><tr><th>Materia</th><th>Factor razonable</th><th>Cuidado con</th></tr></thead><tbody>
<tr><td><b>Estatuto personal</b></td><td>Nacionalidad, domicilio o residencia habitual</td><td>Se busca <b>estabilidad</b></td></tr>
<tr><td><b>Estatuto real</b></td><td>Lex situs, sobre todo en inmuebles</td><td>Sucesiones y mercaderías en tránsito</td></tr>
<tr><td><b>Contratos</b></td><td>Autonomía de la voluntad</td><td>Si falta elección: <i>proper law of the contract</i> y otros índices</td></tr>
<tr><td><b>Responsabilidad extracontractual</b></td><td>Lex loci delicti</td><td>El lugar puede ser casual: <i>proper law of the tort</i></td></tr>
</tbody></table>
<p class="small">Fuente: clase 2; Villarroel, pp. 55-59; Lukas y Tomás, 13/08.</p>`
      },
      {
        id: 'fc-chile', grupo: '2.3. Los factores de conexión', titulo: 'Los factores en la legislación chilena',
        html: `
<h3 data-sub="fc-fuentes">Una ley insuficiente, dispersa y antigua</h3>
<p>Así la describe Villarroel (pp. 34-35). Hay pocas normas, están repartidas en varios cuerpos legales y las más importantes son del Título Preliminar del Código Civil, de 1855.</p>
<h3 data-sub="fc-mapa">Mapa de factores</h3>
<table class="tabla"><thead><tr><th>Materia</th><th>Norma</th><th>Factor de conexión</th></tr></thead><tbody>
<tr><td><b>Habitantes</b></td><td>Art. 14 CC</td><td>Habitar en el territorio de la República</td></tr>
<tr><td><b>Estado, capacidad y familia</b></td><td><a href="#/u/pe1/contenido/ep-tesis">Art. 15 CC</a></td><td><b>Nacionalidad</b> chilena</td></tr>
<tr><td><b>Bienes</b></td><td><a href="#/u/pe2/contenido/er-art16">Art. 16 CC</a></td><td><b>Situación</b> del bien</td></tr>
<tr><td><b>Forma de los instrumentos públicos</b></td><td><a href="#/u/pe5/contenido/fa-chile">Art. 17 CC</a></td><td>Lugar de <b>otorgamiento</b></td></tr>
<tr><td><b>Solemnidades del testamento extranjero</b></td><td><a href="#/u/pe4/contenido/su-testada">Art. 1027 CC</a></td><td>Lugar de <b>otorgamiento</b></td></tr>
<tr><td><b>Sucesión</b></td><td><a href="#/u/pe4/contenido/su-955">Art. 955 CC</a></td><td><b>Último domicilio</b> del causante</td></tr>
<tr><td><b>Forma y fondo del matrimonio</b></td><td><a href="#/u/pe3/contenido/mt-requisitos">Art. 80 LMC</a></td><td>Lugar de <b>celebración</b>, con límites de la ley chilena</td></tr>
<tr><td><b>Efectos del matrimonio</b></td><td><a href="#/u/pe3/contenido/mt-efectos">Art. 81 LMC</a></td><td><b>Celebración</b> en Chile</td></tr>
<tr><td><b>Ejecución de contratos</b></td><td><a href="#/u/pe5/contenido/ci-chile">Art. 113 CCom</a></td><td><b>Cumplimiento</b> en Chile, salvo acuerdo distinto</td></tr>
</tbody></table>
<h3 data-sub="fc-observaciones">Tres observaciones</h3>
<ul>
  <li><b>Chile es territorialista</b> (art. 14). La personalidad del art. 15 es la excepción.</li>
  <li><b>Varias normas son unilaterales</b> (arts. 15 y 16 CC, 81 LMC): solo dicen cuándo rige la ley chilena. La gran norma <b>bilateral</b> es el art. 955.</li>
  <li><b>No todo es norma de conflicto:</b> los arts. 135 inc. 2 y 1028 CC son <b>materiales</b>. No llevan a otra ley: resuelven.</li>
</ul>
<p>Cómo se lee el sistema de los arts. 14 y 15 es discutido. Las tesis están en <a href="#/u/pe1/contenido/ep-tesis">Estatuto personal</a>.</p>
<p class="small">Fuente: clase 2; Villarroel, pp. 34-35 y 51-54; Lukas y Tomás, 11/08 y 13/08; normas según el apunte oficial.</p>`
      },
      {
        id: 'mc-criticas', grupo: '2.4. El método conflictual: críticas', titulo: 'Las objeciones clásicas',
        html: `
<h3 data-sub="mc-tres">Tres objeciones y su remedio</h3>
<table class="tabla"><thead><tr><th>Objeción</th><th>Explicación</th><th>Remedio que sugiere</th></tr></thead><tbody>
<tr><td><b>Nacionaliza</b> la solución</td><td>La lex causae da la misma respuesta que daría a un caso interno.</td><td>Más <b>normas materiales</b></td></tr>
<tr><td><b>Desconoce el rol del Estado</b></td><td>Pone en un mismo plano la lex fori y la ley extranjera, pese al creciente intervencionismo estatal.</td><td>Más <b>normas de policía</b></td></tr>
<tr><td>Da <b>soluciones complejas</b></td><td>Su tecnicismo hace incierto qué derecho se aplicará.</td><td><b>Métodos alternativos</b></td></tr>
</tbody></table>
<p>Los problemas técnicos que generan esa complejidad son los de las unidades que siguen: <a href="#/u/pg3">reenvío y calificación</a>, <a href="#/u/pg6">cuestión previa y conflicto móvil</a>.</p>
<h3 data-sub="mc-correctores">Los correctores</h3>
<p>Lukas y Tomás (13/08) mencionan cuatro mecanismos para corregir el método: el <b>orden público</b>, las <b>normas de policía</b>, la <b>calificación</b> y el <b>fraude a la ley</b>.</p>
<div class="callout"><p><b>Pregunta de cierre de la clase 2.</b> Si el juez chileno usa esos cuatro mecanismos cuando no le gusta el resultado, ¿no son los mismos <b>escapes</b> que denunciaba Currie?</p></div>
<p class="small">Fuente: clase 2; Villarroel, pp. 47-48.</p>`
      },
      {
        id: 'mc-milliken', grupo: '2.4. El método conflictual: críticas', titulo: 'El caso Milliken v. Pratt (1878)',
        html: `
<h3 data-sub="mc-hechos">Los hechos</h3>
<div class="grid dos">
  <div class="card"><b>Massachusetts</b><ul><li>Domicilio de Sarah Pratt, mujer casada.</li><li>Ahí firma la fianza por las deudas de su marido (1870).</li><li>Su ley <b>le prohibía</b> afianzar.</li></ul></div>
  <div class="card"><b>Maine</b><ul><li>Sede de los acreedores, Deering, Milliken &amp; Co. (Portland).</li><li>Ahí reciben la garantía.</li><li>Su ley la consideraba <b>capaz</b>.</li></ul></div>
</div>
<p>La deuda queda impaga. Los acreedores demandan en <b>Massachusetts</b> y ella alega su incapacidad. En <b>1874</b>, después del contrato y antes de la demanda, Massachusetts cambió su ley y le permitió afianzar.</p>
<h3 data-sub="mc-fallo">El razonamiento de la Corte</h3>
<ol>
  <li><b>Regla:</b> la validez del contrato, incluida la capacidad, se rige por la ley del <b>lugar de celebración</b>.</li>
  <li><b>Localización:</b> se perfecciona al recibirse la garantía en Portland. Se celebró en <b>Maine</b>.</li>
  <li><b>Domicilio:</b> no rige la capacidad.</li>
  <li><b>Justificación:</b> previsibilidad y costos del comercio entre estados.</li>
  <li><b>Orden público:</b> Massachusetts ya abandonó su política protectora. Nada impide la acción.</li>
</ol>
<p><b>Ganan los acreedores.</b></p>
<h3 data-sub="mc-discrecion">Dónde hubo discreción</h3>
<ul>
  <li><b>Calificación:</b> ¿era un problema de validez del contrato o de capacidad de la persona?</li>
  <li><b>Localización:</b> se firmó en Massachusetts, pero se situó en Maine.</li>
  <li><b>Orden público:</b> la Corte miró el contenido de la ley antes de decidir.</li>
</ul>
<p><b>Comparación con Chile:</b> el <b>art. 15 N.° 1 CC</b> toma la posición inversa. La ley chilena sigue al nacional en estado y capacidad, para actos que hayan de tener efecto en Chile.</p>
<div class="callout yellow"><p><b>No mezcles el fallo con su relectura.</b> En Lukas y Tomás (18/08) el «conflicto falso» aparece como el fundamento sustantivo de la decisión. Según la clase 2, la Corte aplicó la <b>ley del lugar de celebración</b> y usó la reforma de 1874 solo para descartar el <b>orden público</b>. El falso conflicto es de <b>Currie</b>, del siglo XX. Ellos hablan de una compañía «maderera»; la clase, de una casa de géneros.</p></div>`
      },
      {
        id: 'mc-americana', grupo: '2.4. El método conflictual: críticas', titulo: 'La revolución norteamericana',
        html: `
<h3 data-sub="mc-objecion">La objeción</h3>
<p>Ocurre entre los años treinta y sesenta. Ataca las reglas rígidas de <b>Beale</b> y del <b>Restatement First</b> (1934): eligen una <b>jurisdicción</b>, no una <b>norma</b>, sin mirar el resultado. Para los críticos, la neutralidad es una <b>ficción</b>.</p>
<h3 data-sub="mc-currie">Currie y los intereses estatales (1958)</h3>
<p>Hay que preguntar qué <b>política</b> persigue cada norma y qué Estado tiene <b>interés</b> en aplicarla:</p>
<div class="grid dos">
  <div class="card"><b>Falso conflicto</b><p>Solo un Estado tiene interés. Se aplica <b>su ley</b>.</p></div>
  <div class="card"><b>Conflicto verdadero</b><p>Ambos tienen interés. Se aplica la <b>lex fori</b>: ponderar políticas ajenas es tarea del legislador.</p></div>
</div>
<p><b>Milliken releído:</b> desde 1874 Massachusetts ya no tenía interés en proteger a la mujer casada. Solo Maine lo tenía, en proteger a sus acreedores. Falso conflicto: ley de Maine.</p>
<h3 data-sub="mc-babcock">Babcock v. Jackson (1963)</h3>
<p>Residentes de <b>Nueva York</b> chocan en <b>Ontario</b>, en un auto patentado en Nueva York. La ley de Ontario limitaba la indemnización a los pasajeros; la de Nueva York, no. La corte aplicó la <b>ley de Nueva York</b>: Ontario era solo el lugar del accidente.</p>
<p class="small">Según Villarroel (p. 49), Ontario limitaba la indemnización a los casos de culpa grave; según Lukas y Tomás (13/08), eximía al conductor frente a pasajeros gratuitos.</p>
<h3 data-sub="mc-corrientes">Las otras corrientes</h3>
<table class="tabla"><thead><tr><th>Enfoque</th><th>Autor</th><th>Idea</th></tr></thead><tbody>
<tr><td><b>Proper law approach</b></td><td>Reese; Second Restatement</td><td>La relación más significativa reemplaza los factores rígidos</td></tr>
<tr><td><b>Lex fori</b></td><td>Ehrenzweig</td><td>Se aplica la ley del tribunal, salvo una norma superior indiscutible</td></tr>
<tr><td><b>Better law</b></td><td>Leflar</td><td>Se aplica la mejor ley</td></tr>
</tbody></table>
<h3 data-sub="mc-contracritica">Las críticas europeas</h3>
<ul>
  <li>Poco original: usa ideas antiguas, como la lex fori y el unilateralismo.</li>
  <li>Difícil de aplicar: ¿cuál es el interés estatal? Se termina en la <b>lex fori</b>.</li>
  <li>Alcance limitado: sirve sobre todo en responsabilidad extracontractual.</li>
  <li>No calza con jueces de facultades limitadas.</li>
</ul>
<p>Además, está pensada para conflictos entre estados de una <b>misma federación</b>, con leyes parecidas.</p>
<div class="callout green"><p><b>Saldo (clase 2):</b> triunfó el <b>diagnóstico</b>, no el remedio radical. Quedaron fórmulas intermedias, como el vínculo más significativo. La deriva hacia la lex fori alimentó el <b>forum shopping</b>.</p></div>`
      },
      {
        id: 'mc-respuesta', grupo: '2.4. El método conflictual: críticas', titulo: 'La norma de conflicto moderna y Roma I',
        html: `
<h3 data-sub="mc-moderna">La norma moderna</h3>
<p>Europa no abandonó el método: lo corrigió. La norma de conflicto actual es (Villarroel, p. 51):</p>
<ul>
  <li><b>Más especializada:</b> no «el divorcio», sino conexiones para cada tipo de divorcio.</li>
  <li><b>Más flexible:</b> «el derecho más vinculado» permite al juez dejar la primera opción.</li>
  <li><b>Más orientada al resultado:</b> si una ley no concede alimentos, se aplica otra.</li>
</ul>
<h3 data-sub="mc-roma">El Reglamento Roma I</h3>
<p>Reglamento (CE) N.° 593/2008, sobre obligaciones contractuales en la Unión Europea. Sirve para practicar las clasificaciones:</p>
<table class="tabla"><thead><tr><th>Regla</th><th>Qué dice</th><th>Clase de conexión</th></tr></thead><tbody>
<tr><td><b>Art. 3</b></td><td>Ley <b>elegida</b> por las partes, para todo el contrato o una parte</td><td>Principal</td></tr>
<tr><td><b>Art. 4.1 y 4.2</b></td><td>Sin elección, según el contrato: residencia habitual del vendedor, del prestador del servicio o de quien realiza la <b>prestación característica</b></td><td>Subsidiaria y rígida</td></tr>
<tr><td><b>Art. 4.3</b></td><td><b>Cláusula de escape:</b> vínculos manifiestamente más estrechos con otro país</td><td>Flexible</td></tr>
<tr><td><b>Art. 4.4</b></td><td>En último término, el país con vínculos más estrechos</td><td>Subsidiaria y flexible</td></tr>
</tbody></table>
<p>Además protege a consumidores (art. 6) y trabajadores (art. 8), y reserva un espacio a las normas imperativas (art. 9).</p>
<p class="small">La columna «clase de conexión» es una propuesta para el ejercicio de la clase 2 (lámina 10), que no trae solución.</p>
<h3 data-sub="mc-coordinar">La lex fori coordina los métodos</h3>
<p>Cada país decide cómo se reparten el campo las normas de <b>policía</b>, <b>materiales</b> y de <b>conflicto</b>. No se excluyen: se complementan.</p>`
      }
    ],

    interactivos: [
      {
        id: 'que-norma', titulo: '¿Policía, material o de conflicto?', seccion: 'nc-actitudes',
        descripcion: 'Clasifica cada norma según su actitud frente al elemento internacional.',
        montar: function (el) {
          clasificar(el, { p: 'De policía', m: 'Material', c: 'De conflicto' }, [
            ['La sucesión se rige por la ley del último domicilio del causante (art. 955 CC).', 'c', 'No dice quién hereda: remite a una ley.'],
            ['Los casados en país extranjero se miran en Chile como separados de bienes, salvo que se inscriban y pacten otro régimen (art. 135 inc. 2 CC).', 'm', 'Da una solución de fondo propia para el caso internacional.'],
            ['Una norma laboral del foro se aplica a todos los que trabajan en el país, sin mirar si el caso es internacional.', 'p', 'Trata el caso como si fuera interno.'],
            ['El testamento escrito otorgado afuera vale si cumple las solemnidades del país en que se otorgó (art. 1027 CC).', 'c', 'Usa como factor el lugar de otorgamiento.'],
            ['Reglas para testar en el extranjero ante un cónsul chileno (art. 1028 CC).', 'm', 'Regula directamente la forma del testamento.']
          ]);
        }
      },
      {
        id: 'factor-chileno', titulo: '¿Qué factor usa la ley chilena?', seccion: 'fc-chile',
        descripcion: 'Elige el factor de conexión que corresponde a cada situación.',
        montar: function (el) {
          clasificar(el, { n: 'Nacionalidad', d: 'Último domicilio', s: 'Situación del bien', o: 'Otorgamiento o celebración', e: 'Lugar de cumplimiento' }, [
            ['Un chileno que vive en España quiere saber qué ley rige su capacidad para un acto con efecto en Chile.', 'n', 'Art. 15 N.° 1 CC.'],
            ['Un uruguayo es dueño de un departamento en Viña del Mar.', 's', 'Art. 16 CC: los bienes situados en Chile están sujetos a la ley chilena.'],
            ['Una persona muere domiciliada en Lima y sus hijos reclaman la herencia.', 'd', 'Art. 955 CC.'],
            ['Se discute la forma de una escritura pública otorgada en París.', 'o', 'Art. 17 CC.'],
            ['Se discuten los requisitos de un matrimonio celebrado en Argentina.', 'o', 'Art. 80 LMC, con los límites de la ley chilena.'],
            ['Un contrato mercantil celebrado afuera debe pagarse en Santiago y las partes nada pactaron sobre la ley.', 'e', 'Art. 113 CCom.']
          ]);
        }
      },
      {
        id: 'intereses', titulo: 'El test de Currie', seccion: 'mc-americana',
        descripcion: 'Marca qué Estado tiene interés en aplicar su ley y mira qué ley corresponde según Currie.',
        montar: function (el) {
          var f = true, x = false;
          function pintar() {
            var t, k;
            if (f && x) { t = '<b>Conflicto verdadero: se aplica la lex fori.</b> El juez no pondera políticas ajenas.'; k = 'mal'; }
            else if (f) { t = '<b>Falso conflicto: se aplica la ley del foro.</b> Es el único Estado con interés. Así se explica Babcock.'; k = 'ok'; }
            else if (x) { t = '<b>Falso conflicto: se aplica la ley del otro Estado.</b> Así se relee Milliken: solo Maine conservaba interés.'; k = 'ok'; }
            else { t = '<b>Ninguno tiene interés.</b> El esquema visto en clases no da respuesta para este caso.'; k = 'mal'; }
            el.innerHTML = '<div class="opciones-chip"><button data-f' + (f ? ' class="activo"' : '') + '>' + (f ? '✓ ' : '') + 'El foro tiene interés</button><button data-x' + (x ? ' class="activo"' : '') + '>' + (x ? '✓ ' : '') + 'El otro Estado tiene interés</button></div><div class="resultado ' + k + '">' + t + '</div>';
            el.querySelector('[data-f]').onclick = function () { f = !f; pintar(); };
            el.querySelector('[data-x]').onclick = function () { x = !x; pintar(); };
          }
          pintar();
        }
      }
    ],

    preguntas: [
      { tipo: 'relacionar', seccion: 'nc-actitudes', sub: 'nc-tres', enunciado: 'Relaciona cada norma con su actitud frente al elemento internacional.', pares: [['Norma de policía', 'Lo desconoce y trata el caso como interno'], ['Norma material', 'Lo reconoce y da una solución de fondo'], ['Norma de conflicto', 'Lo reconoce y remite a otro derecho']], explicacion: 'Clase 2, lámina 3; Villarroel, pp. 44-45.' },
      { tipo: 'vf', seccion: 'nc-actitudes', sub: 'nc-tres', enunciado: 'Como la norma de policía desconoce el elemento internacional, no pertenece al DIPr.', respuesta: false, explicacion: 'Aborda casos que naturalmente son de DIPr, aunque los trate como internos (Villarroel, p. 44).' },
      { tipo: 'alternativas', seccion: 'nc-actitudes', sub: 'nc-atributivas', enunciado: '¿Por qué el art. 1027 CC es norma de conflicto y el art. 1028 CC es norma material?', opciones: ['El 1027 remite a la ley del país de otorgamiento; el 1028 regula directamente la forma', 'El 1027 se aplica a chilenos y el 1028 a extranjeros', 'El 1027 viene de un tratado y el 1028 de la ley', 'El 1027 es bilateral y el 1028 es unilateral'], correcta: 0, explicacion: 'Los dos tratan el testamento otorgado en el extranjero, con métodos distintos (Villarroel, p. 46).' },
      { tipo: 'alternativas', seccion: 'nc-estructura', sub: 'nc-partes', enunciado: '¿En qué parte de la norma de conflicto está el factor de conexión?', opciones: ['En la consecuencia jurídica', 'En el tipo legal', 'En la sanción', 'En la reserva del tratado'], correcta: 0, explicacion: 'La consecuencia no resuelve: designa un derecho por medio del factor (clase 2, lámina 4).' },
      { tipo: 'alternativas', seccion: 'nc-estructura', sub: 'nc-justicia', enunciado: 'Para Kegel, ¿en qué consiste la justicia propia del DIPr?', opciones: ['En ubicar la situación en el derecho más apropiado', 'En dar la mejor solución de fondo', 'En proteger a la parte más débil', 'En aplicar siempre la ley del foro'], correcta: 0, explicacion: 'La justicia material la da el derecho designado (Villarroel, p. 46).' },
      { tipo: 'alternativas', seccion: 'nc-estructura', sub: 'nc-metodo', enunciado: '¿Por qué el método conflictual es «analógico»?', opciones: ['Porque divide el caso usando las categorías del derecho civil', 'Porque aplica la ley extranjera por analogía', 'Porque compara los resultados de cada ley', 'Porque el juez imita al juez extranjero'], correcta: 0, explicacion: 'Es analítico porque divide, y analógico por las categorías que usa (Villarroel, p. 47).' },
      { tipo: 'relacionar', seccion: 'nc-estructura', sub: 'nc-caracteres', enunciado: 'Relaciona cada característica de la norma de conflicto clásica.', pares: [['Abstracta', 'Se elige sin mirar el contenido del derecho designado'], ['Neutra', 'Se elige sin mirar a quién favorece el resultado'], ['Bilateral', 'No privilegia la aplicación de la lex fori']], explicacion: 'Villarroel, p. 47.' },
      { tipo: 'alternativas', seccion: 'nc-clases', sub: 'nc-clasificacion', enunciado: '¿Qué norma chilena se da en clases como ejemplo de norma de conflicto bilateral?', opciones: ['El art. 955 CC', 'El art. 15 CC', 'El art. 1028 CC', 'El art. 135 inc. 2 CC'], correcta: 0, explicacion: 'Designa la ley del último domicilio, sea chilena o extranjera. El art. 15 es unilateral (clase 2, lámina 5).' },
      { tipo: 'alternativas', seccion: 'nc-clases', sub: 'nc-clasificacion', enunciado: 'Una cláusula de un contrato internacional elige la ley aplicable. Según su autor, ¿qué clase de norma de conflicto es?', opciones: ['Convencional', 'Estatal', 'Unilateral', 'Material'], correcta: 0, explicacion: 'Proviene de los particulares y no del Estado.' },
      { tipo: 'alternativas', seccion: 'nc-clases', sub: 'nc-unilateralismo', enunciado: '¿Cuál es un problema del unilateralismo?', opciones: ['Deja sin respuesta los casos en que la ley del foro no se aplica', 'Obliga a aplicar siempre derecho extranjero', 'Impide aplicar la lex fori', 'Exige un tratado para cada caso'], correcta: 0, explicacion: 'Puede que ningún derecho quiera regir el caso, o que quieran varios (Villarroel, pp. 52-53).' },
      { tipo: 'alternativas', seccion: 'nc-clases', sub: 'nc-bilateralizar', enunciado: 'El art. 16 CC sujeta a la ley chilena los bienes situados en Chile. ¿Qué se obtiene al bilateralizarlo?', opciones: ['Que los bienes se rigen por la ley del lugar donde están situados', 'Que todos los bienes se rigen por la ley chilena', 'Que los bienes se rigen por la nacionalidad del dueño', 'Que los bienes se rigen por la ley que elijan las partes'], correcta: 0, explicacion: 'Se extrae el principio general: la lex rei sitae (Lukas y Tomás, 11/08).' },
      { tipo: 'alternativas', seccion: 'tl-tratados', sub: 'tl-clases', enunciado: '¿Qué inconveniente tienen los tratados bilaterales?', opciones: ['Hacen que casos iguales reciban reglas distintas según quiénes litigan', 'Son más difíciles de concluir que los colectivos', 'No pueden contener normas de conflicto', 'Solo rigen en materia penal'], correcta: 0, explicacion: 'Además obligan a averiguar en cada caso si el tratado se aplica (Villarroel, pp. 36-37).' },
      { tipo: 'vf', seccion: 'tl-tratados', sub: 'tl-unificar', enunciado: 'Si dos países adoptan el mismo factor de conexión, queda asegurado que el caso tendrá la misma solución de fondo.', respuesta: false, explicacion: 'El mismo factor puede localizar el caso en derechos distintos. Solo la unificación material fija la misma solución (Villarroel, p. 38).' },
      { tipo: 'alternativas', seccion: 'tl-tratados', sub: 'tl-principios', enunciado: '¿En qué normas chilenas se manifiesta el principio locus regit actum, según Villarroel?', opciones: ['Arts. 17 y 1027 CC y art. 80 LMC', 'Arts. 14 y 15 CC', 'Arts. 955 y 998 CC', 'Art. 135 inc. 2 CC'], correcta: 0, explicacion: 'La ley del lugar rige la forma del acto (p. 36).' },
      { tipo: 'alternativas', seccion: 'tl-mercatoria', sub: 'tl-convencion', enunciado: 'Las partes redactan en el contrato todas las consecuencias del incumplimiento, sin elegir una ley. ¿Qué autonomía ejercen?', opciones: ['Material', 'Conflictual', 'Unilateral', 'Subsidiaria'], correcta: 0, explicacion: 'Es conflictual cuando eligen el derecho aplicable (Villarroel, p. 37).' },
      { tipo: 'alternativas', seccion: 'tl-mercatoria', sub: 'tl-lexmercatoria', enunciado: '¿Qué ejemplo de lex mercatoria da el manual?', opciones: ['Los Incoterms de la Cámara de Comercio Internacional', 'El Código de Bustamante', 'El Reglamento Roma I', 'El art. 113 del Código de Comercio'], correcta: 0, explicacion: 'Son normas establecidas por los comerciantes (Villarroel, p. 38).' },
      { tipo: 'alternativas', seccion: 'fc-clases', sub: 'fc-concepto', enunciado: '¿Cuál es la función del factor de conexión?', opciones: ['Vincular la lex fori con la lex causae', 'Determinar el tribunal competente', 'Controlar el contenido de la ley extranjera', 'Probar el derecho extranjero'], correcta: 0, explicacion: 'Clase 2, lámina 6.' },
      { tipo: 'alternativas', seccion: 'fc-clases', sub: 'fc-unicas', enunciado: 'El legislador quiere favorecer la validez de los testamentos. ¿Qué conexiones le convienen?', opciones: ['Múltiples disyuntivas', 'Múltiples copulativas', 'Una conexión única e inamovible', 'Solo conexiones personales'], correcta: 0, explicacion: 'Basta cumplir con una de las leyes. Las copulativas hacen más difícil la validez (Villarroel, p. 54).' },
      { tipo: 'vf', seccion: 'fc-clases', sub: 'fc-unicas', enunciado: 'Para Villarroel, el art. 80 de la Ley de Matrimonio Civil es un ejemplo de conexión múltiple copulativa.', respuesta: true, explicacion: 'Se exige la ley del lugar de celebración y, además, respetar ciertos límites de la ley chilena (p. 54).' },
      { tipo: 'alternativas', seccion: 'fc-clases', sub: 'fc-mudables', enunciado: '¿Para qué sirve distinguir factores mudables e inamovibles?', opciones: ['Porque solo los mudables pueden provocar un conflicto móvil', 'Porque solo los inamovibles admiten reenvío', 'Porque los mudables son siempre flexibles', 'Porque los inamovibles no son factores de conexión'], correcta: 0, explicacion: 'Villarroel, p. 55.' },
      { tipo: 'relacionar', seccion: 'fc-clases', sub: 'fc-otras', enunciado: 'Relaciona cada factor con una clasificación que le corresponde.', pares: [['Residencia', 'De hecho'], ['Nacionalidad', 'Jurídico'], ['Proper law of the contract', 'Flexible'], ['Situación del bien', 'Territorial']], explicacion: 'Clase 2, lámina 6.' },
      { tipo: 'alternativas', seccion: 'fc-eleccion', sub: 'fc-territorial', enunciado: 'Un tribunal chileno aplica la ley argentina a un inmueble situado en Mendoza. ¿Qué criterio usó?', opciones: ['Territorialismo', 'Lex fori', 'Personalidad de las leyes', 'Norma de policía'], correcta: 0, explicacion: 'El territorialismo mira el lugar del bien y puede llevar a una ley extranjera (Villarroel, p. 56).' },
      { tipo: 'alternativas', seccion: 'fc-eleccion', sub: 'fc-intereses', enunciado: '¿Por qué los países de inmigración suelen preferir el domicilio a la nacionalidad?', opciones: ['Porque así someten a la ley local a más habitantes', 'Porque el domicilio nunca cambia', 'Porque así aplican la ley de origen de cada inmigrante', 'Porque lo exige el Código de Bustamante'], correcta: 0, explicacion: 'Lukas y Tomás, 13/08 y 18/08.' },
      { tipo: 'alternativas', seccion: 'fc-eleccion', sub: 'fc-principios', enunciado: '¿De quién viene el principio de la naturaleza intrínseca de la relación, que busca su «sede»?', opciones: ['Savigny', 'Currie', 'Niboyet', 'Beale'], correcta: 0, explicacion: 'Se prefiere el derecho más estrechamente conectado (Villarroel, p. 57).' },
      { tipo: 'relacionar', seccion: 'fc-eleccion', sub: 'fc-estatutos', enunciado: 'Relaciona la materia con el factor que parece más razonable.', pares: [['Estatuto personal', 'Nacionalidad o domicilio'], ['Inmuebles', 'Lex situs'], ['Contratos', 'Autonomía de la voluntad'], ['Responsabilidad extracontractual', 'Lex loci delicti']], explicacion: 'Clase 2, lámina 9.' },
      { tipo: 'alternativas', seccion: 'fc-chile', sub: 'fc-fuentes', enunciado: '¿Cómo describe Villarroel la legislación chilena de DIPr?', opciones: ['Insuficiente, dispersa y antigua', 'Completa, pero poco aplicada', 'Reciente y codificada', 'Limitada a los tratados'], correcta: 0, explicacion: 'Las normas principales son del Código Civil de 1855 (pp. 34-35).' },
      { tipo: 'relacionar', seccion: 'fc-chile', sub: 'fc-mapa', enunciado: 'Relaciona la norma chilena con su factor de conexión.', pares: [['Art. 15 CC', 'Nacionalidad'], ['Art. 16 CC', 'Situación del bien'], ['Art. 17 CC', 'Lugar de otorgamiento'], ['Art. 955 CC', 'Último domicilio']], explicacion: 'Son los factores clásicos del sistema chileno (clase 2, lámina 15).' },
      { tipo: 'alternativas', seccion: 'fc-chile', sub: 'fc-observaciones', enunciado: '¿Cuál de estas normas NO usa un factor para remitir a otra ley?', opciones: ['El art. 135 inc. 2 CC', 'El art. 955 CC', 'El art. 1027 CC', 'El art. 17 CC'], correcta: 0, explicacion: 'Es una norma material: los casados en el extranjero se miran en Chile como separados de bienes, salvo inscripción y pacto.' },
      { tipo: 'relacionar', seccion: 'mc-criticas', sub: 'mc-tres', enunciado: 'Relaciona cada crítica al método conflictual con el remedio que sugiere.', pares: [['Nacionaliza la solución', 'Más normas materiales'], ['Desconoce el rol del Estado', 'Más normas de policía']], explicacion: 'Villarroel, p. 48.' },
      { tipo: 'alternativas', seccion: 'mc-criticas', sub: 'mc-correctores', enunciado: '¿Cuál de estos mecanismos corrige el método conflictual reprochando la conducta de las partes?', opciones: ['El fraude a la ley', 'El orden público', 'La calificación', 'Las normas de policía'], correcta: 0, explicacion: 'Sanciona la alteración maliciosa del factor de conexión para eludir normas imperativas.' },
      { tipo: 'alternativas', seccion: 'mc-milliken', sub: 'mc-hechos', enunciado: 'En Milliken v. Pratt, ¿qué decía la ley de Massachusetts al momento del contrato?', opciones: ['Que la mujer casada no podía afianzar', 'Que la mujer casada era plenamente capaz', 'Que la fianza exigía escritura pública', 'Que la capacidad se regía por la ley de Maine'], correcta: 0, explicacion: 'La ley de Maine, en cambio, la consideraba capaz (clase 2, lámina 12).' },
      { tipo: 'alternativas', seccion: 'mc-milliken', sub: 'mc-fallo', enunciado: '¿Qué ley aplicó la Corte a la capacidad de Sarah Pratt?', opciones: ['La del lugar de celebración, Maine', 'La de su domicilio, Massachusetts', 'La de su nacionalidad', 'La que eligieron las partes'], correcta: 0, explicacion: 'Entendió que el contrato se perfeccionó al recibirse la garantía en Portland.' },
      { tipo: 'alternativas', seccion: 'mc-milliken', sub: 'mc-fallo', enunciado: '¿Para qué sirvió en el fallo la reforma de 1874 de Massachusetts?', opciones: ['Para descartar que el orden público impidiera la acción', 'Para aplicarla con efecto retroactivo al contrato', 'Para declarar incompetente al tribunal', 'Para fijar el lugar de celebración'], correcta: 0, explicacion: 'Massachusetts ya había abandonado su política protectora (clase 2, lámina 13).' },
      { tipo: 'alternativas', seccion: 'mc-milliken', sub: 'mc-discrecion', enunciado: 'Que la Corte situara en Maine un contrato firmado en Massachusetts muestra discreción en:', opciones: ['La localización', 'La prueba del derecho extranjero', 'El reenvío', 'La cuestión previa'], correcta: 0, explicacion: 'También hubo discreción en la calificación y en el orden público.' },
      { tipo: 'alternativas', seccion: 'mc-americana', sub: 'mc-objecion', enunciado: '¿Qué se objeta al Restatement First (1934)?', opciones: ['Que sus reglas rígidas eligen una jurisdicción sin mirar el resultado material', 'Que da demasiada libertad al juez', 'Que aplica siempre la mejor ley', 'Que copia el Reglamento Roma I'], correcta: 0, explicacion: 'Clase 2, lámina 14.' },
      { tipo: 'alternativas', seccion: 'mc-americana', sub: 'mc-currie', enunciado: 'Según Currie, si ambos Estados tienen interés en aplicar su ley, ¿cuál se aplica?', opciones: ['La lex fori', 'La del lugar de celebración', 'La más favorable a la víctima', 'La que elija el demandante'], correcta: 0, explicacion: 'Es un conflicto verdadero: ponderar políticas ajenas es tarea legislativa.' },
      { tipo: 'alternativas', seccion: 'mc-americana', sub: 'mc-babcock', enunciado: 'En Babcock v. Jackson, ¿por qué no se aplicó la ley de Ontario?', opciones: ['Porque Ontario era solo el lugar del accidente', 'Porque no se pudo probar su contenido', 'Porque las partes eligieron la ley de Nueva York', 'Porque Ontario remitía a Nueva York'], correcta: 0, explicacion: 'Las personas y el auto estaban vinculados a Nueva York.' },
      { tipo: 'relacionar', seccion: 'mc-americana', sub: 'mc-corrientes', enunciado: 'Relaciona autor y enfoque.', pares: [['Currie', 'Intereses estatales'], ['Reese', 'Relación más significativa'], ['Ehrenzweig', 'Lex fori'], ['Leflar', 'Mejor ley']], explicacion: 'Villarroel, p. 50.' },
      { tipo: 'alternativas', seccion: 'mc-americana', sub: 'mc-contracritica', enunciado: '¿Qué critica la doctrina europea a los métodos norteamericanos?', opciones: ['Que el interés estatal es difícil de identificar y se termina aplicando la lex fori', 'Que son demasiado rígidos', 'Que impiden indemnizar a las víctimas', 'Que prohíben la autonomía de la voluntad'], correcta: 0, explicacion: 'También que no calzan con jueces de facultades limitadas (Villarroel, p. 50).' },
      { tipo: 'alternativas', seccion: 'mc-respuesta', sub: 'mc-moderna', enunciado: 'Si una ley no concede alimentos, la norma de conflicto ordena aplicar otra. ¿Qué rasgo moderno muestra?', opciones: ['Está orientada a un resultado material', 'Es neutra', 'Es unilateral', 'Es rígida'], correcta: 0, explicacion: 'Villarroel, p. 51.' },
      { tipo: 'alternativas', seccion: 'mc-respuesta', sub: 'mc-roma', enunciado: 'En Roma I, ¿cuál es el criterio primario para determinar la ley del contrato?', opciones: ['La elección de las partes', 'La residencia habitual del vendedor', 'El lugar de celebración', 'La nacionalidad común'], correcta: 0, explicacion: 'Art. 3. Las conexiones del art. 4 operan a falta de elección.' },
      { tipo: 'vf', seccion: 'mc-respuesta', sub: 'mc-coordinar', enunciado: 'Es la lex fori la que decide cómo se distribuyen las normas de policía, materiales y de conflicto.', respuesta: true, explicacion: 'Cada país organiza y coordina los tres métodos (Villarroel, p. 51).' },
      { tipo: 'oral', seccion: 'nc-actitudes', sub: 'nc-tres', enunciado: '¿Qué actitudes puede tomar un ordenamiento frente a un caso con elementos internacionales? Dé ejemplos chilenos.', puntos: ['Desconocerlo: norma de policía (laboral, consumo).', 'Resolver el fondo: norma material (arts. 135 inc. 2 y 1028 CC).', 'Remitir: norma de conflicto (arts. 955 y 1027 CC).', 'Comparar los arts. 1027 y 1028.', 'La lex fori coordina los tres métodos.'], norma: 'Clase 2; Villarroel, pp. 44-46' },
      { tipo: 'oral', seccion: 'nc-estructura', sub: 'nc-partes', enunciado: 'Explique la estructura, las características y las clases de la norma de conflicto.', puntos: ['Tipo legal y consecuencia jurídica con factor de conexión.', 'Norma indirecta: designa, no resuelve.', 'Abstracta, neutra y bilateral; método analítico y analógico.', 'Internas e internacionales; estatales y convencionales.', 'Unilaterales (art. 15 CC) y bilaterales (art. 955 CC); bilateralización.'], norma: 'Clase 2; Villarroel, pp. 45-53; arts. 15, 16 y 955 CC' },
      { tipo: 'oral', seccion: 'fc-clases', sub: 'fc-concepto', enunciado: '¿Qué es un factor de conexión y cómo se clasifica?', puntos: ['Vincula la lex fori con la lex causae.', 'Únicos y múltiples (copulativos y disyuntivos).', 'Mudables e inamovibles; relación con el conflicto móvil.', 'Principales y subsidiarios; de hecho y jurídicos.', 'Personales y territoriales; rígidos y flexibles.'], norma: 'Clase 2; Villarroel, pp. 54-55' },
      { tipo: 'oral', seccion: 'fc-chile', sub: 'fc-mapa', enunciado: '¿Qué factores de conexión usa la legislación chilena?', puntos: ['Territorialidad como base: art. 14 CC.', 'Nacionalidad: art. 15 CC.', 'Situación del bien: art. 16 CC.', 'Lugar de otorgamiento o celebración: arts. 17 y 1027 CC; art. 80 LMC.', 'Último domicilio: art. 955 CC.', 'Cumplimiento: art. 113 CCom.', 'Normas unilaterales y su bilateralización.'], norma: 'Arts. 14-17, 955 y 1027 CC; arts. 80 y 81 LMC; art. 113 CCom' },
      { tipo: 'oral', seccion: 'mc-milliken', sub: 'mc-fallo', enunciado: 'Explique Milliken v. Pratt y por qué sirve para criticar el método conflictual.', puntos: ['Fianza de una mujer casada: incapaz en Massachusetts, capaz en Maine.', 'Ley del lugar de celebración; contrato perfeccionado en Maine.', 'Orden público y reforma de 1874.', 'Discreción en calificación, localización y orden público: la neutralidad es una ficción.', 'Relectura de Currie: falso conflicto.', 'Contraste con el art. 15 N.° 1 CC.'], norma: 'Milliken v. Pratt, 125 Mass. 374 (1878); clase 2' },
      { tipo: 'oral', seccion: 'mc-americana', sub: 'mc-currie', enunciado: 'Explique las críticas al método conflictual y la revolución norteamericana.', puntos: ['Críticas clásicas: nacionaliza, desconoce al Estado, es complejo.', 'Objeción a las reglas rígidas de Beale y el Restatement First.', 'Currie: falso conflicto y conflicto verdadero.', 'Babcock v. Jackson; relación más significativa; mejor ley.', 'Críticas europeas: deriva a la lex fori e incertidumbre.', 'Respuesta europea: norma más flexible y Roma I.'], norma: 'Clase 2; Villarroel, pp. 47-51' }
    ]
  });
})();
