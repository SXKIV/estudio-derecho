/* Unidad 8 — Matrimonio transfronterizo (Parte Especial).
   Fuente: apunte oficial «Curso de Derecho Internacional Privado. Parte Especial» (2026), Capítulo Tercero,
   IV (Matrimonio transfronterizo, párrs. 181-258). Complemento: apuntes de Lukas y Tomás.
   Orden y numeración: los del apunte oficial. */
(function () {
  Estudio.registrarUnidad({
    id: 'pe3', numero: 8, bloque: 'Parte Especial',
    titulo: 'Matrimonio transfronterizo',
    resumen: 'Transformación de la familia y DIPr de familia: orden público prohibitivo (TC, caso Vera e Ibars) y permisivo (Suecia y Roma III). La LMC como lex specialis frente a los arts. 15 y 17 CC. Requisitos de forma y fondo (art. 80 LMC) y sus dos correctivos. Efectos del matrimonio (art. 81 LMC) según dónde se celebró y dónde viven los cónyuges. Régimen patrimonial: art. 135 inc. 3° CC y Urizar con Dawidowicz. Alimentos (art. 82 LMC) y sus críticas. Divorcio (arts. 83 y 84 LMC): tres tesis; nulidad; reconocimiento de sentencias extranjeras: resolución judicial, orden público y fraude a la ley (3 o 5 años).',
    lecturas: 'Apunte oficial del curso, Capítulo Tercero, IV (Matrimonio transfronterizo), párrs. 181-258. Complemento: apuntes de clases de Lukas y Tomás. El apunte se apoya en Basedow (El derecho de las sociedades abiertas, 2017), Santos Belandro (2015), Picand Albónico (2006) y Villarroel y Villarroel (2015). Fallos: TC, Rol 7.774-2019 (Vera con Servicio de Registro Civil); CS, 31 de marzo de 2008, Rol 16-2008 (Urizar con Dawidowicz). El orden y la numeración siguen el apunte oficial.',

    glosario: [
      { termino: 'Concepción expresiva del derecho de familia', definicion: 'Aquella en que el derecho ofrece formas jurídicas para organizar distintos proyectos familiares, dentro de límites de protección, igualdad y orden público. Se opone a la concepción directiva, centrada en un modelo institucional previo.', fuente: 'Apunte oficial, párr. 184 (Santos Belandro)', seccion: 'mt-familia', sub: 'mt-transformacion', alias: ['concepcion directiva'] },
      { termino: 'Orden público prohibitivo', definicion: 'Uso del orden público para negar eficacia a vínculos familiares constituidos en el extranjero que no se ajustan al modelo del foro. Ejemplo del apunte: TC, caso Vera e Ibars (2020).', fuente: 'Apunte oficial, párrs. 191-192', seccion: 'mt-familia', sub: 'mt-op', alias: ['orden publico matrimonial'] },
      { termino: 'Orden público permisivo', definicion: 'Uso del orden público por un ordenamiento abierto para impedir que la aplicación de una ley extranjera lleve a una solución más restrictiva que la propia. Ejemplo: la negativa sueca a la propuesta de Roma III.', fuente: 'Apunte oficial, párrs. 191 y 193 (Basedow)', seccion: 'mt-familia', sub: 'mt-op' },
      { termino: 'Lex specialis matrimonial', definicion: 'La LMC contiene normas especiales de DIPr matrimonial que, cuando regulan una materia, desplazan la aplicación general de los arts. 15 y 17 CC por criterio de especialidad.', fuente: 'Apunte oficial, párrs. 197 y 200', seccion: 'mt-requisitos', sub: 'mt-lexspecialis', alias: ['ley especial matrimonial'] },
      { termino: 'Art. 80 LMC', definicion: 'Somete los requisitos de forma y fondo del matrimonio a la ley del lugar de su celebración. Agrega dos correctivos para los matrimonios celebrados en el extranjero: nulidad conforme a la ley chilena por infracción de los arts. 5, 6 y 7 LMC, y falta de consentimiento libre y espontáneo.', fuente: 'Art. 80 LMC; apunte oficial, párrs. 202-204', seccion: 'mt-requisitos', sub: 'mt-art80', alias: ['articulo 80', 'ley del lugar de celebracion'] },
      { termino: 'Art. 81 LMC', definicion: 'Norma de conflicto unilateral: los efectos de los matrimonios celebrados en Chile se rigen por la ley chilena, aunque los contrayentes sean extranjeros y no residan en Chile. Nada dice de los celebrados en el extranjero.', fuente: 'Art. 81 LMC; apunte oficial, párr. 210', seccion: 'mt-efectos', sub: 'mt-art81', alias: ['articulo 81', 'efectos del matrimonio'] },
      { termino: 'Art. 135 inc. 3° CC', definicion: 'Norma material de DIPr: los casados en país extranjero se miran en Chile como separados de bienes, salvo que inscriban el matrimonio en la Primera Sección de la comuna de Santiago y pacten sociedad conyugal o participación en los gananciales (los matrimonios del mismo sexo, solo participación).', fuente: 'Art. 135 inc. 3° CC; apunte oficial, párr. 218', seccion: 'mt-efectos', sub: 'mt-regimen', alias: ['articulo 135', 'separados de bienes'] },
      { termino: 'Urizar con Dawidowicz', definicion: 'CS, 31 de marzo de 2008, Rol 16-2008. Dos chilenos casados en Alemania: el régimen patrimonial no se rige por el art. 135 CC, sino por el art. 15 N°2 CC; se aplica el régimen supletorio chileno de sociedad conyugal.', fuente: 'Apunte oficial, párrs. 220-221', seccion: 'mt-efectos', sub: 'mt-urizar', alias: ['urizar', 'dawidowicz'] },
      { termino: 'Art. 82 LMC', definicion: 'El cónyuge domiciliado en Chile puede exigir alimentos del otro ante los tribunales chilenos y conforme a la ley chilena; el residente en el extranjero puede reclamarlos del cónyuge domiciliado en Chile.', fuente: 'Art. 82 LMC; apunte oficial, párrs. 222-229', seccion: 'mt-alimentos', sub: 'mt-art82', alias: ['articulo 82', 'alimentos entre conyuges'] },
      { termino: 'Art. 83 inc. 1° LMC', definicion: '«El divorcio estará sujeto a la ley aplicable a la relación matrimonial al momento de interponerse la acción». El apunte la califica de extremadamente defectuosa: no identifica un factor de conexión.', fuente: 'Art. 83 LMC; apunte oficial, párrs. 234-237', seccion: 'mt-divorcio', sub: 'mt-art83', alias: ['ley aplicable a la relacion matrimonial', 'articulo 83'] },
      { termino: 'Tesis del lugar de celebración (divorcio)', definicion: 'Interpretación de Carlos y Gabriel Villarroel: la ley aplicable al divorcio es la del lugar de celebración del matrimonio; «al momento de interponerse la acción» se refiere al contenido vigente de esa ley. Es la que adopta el apunte.', fuente: 'Apunte oficial, párrs. 237 c. y 239', seccion: 'mt-divorcio', sub: 'mt-tesis', alias: ['tesis de villarroel'] },
      { termino: 'Art. 84 LMC', definicion: 'La ley que rija el divorcio y la nulidad del matrimonio se aplica también a sus efectos.', fuente: 'Art. 84 LMC; apunte oficial, párrs. 236 y 249', seccion: 'mt-divorcio', sub: 'mt-art83', alias: ['articulo 84'] },
      { termino: 'Fraude a la ley (art. 83 LMC)', definicion: 'Hipótesis legal: divorcio declarado por una jurisdicción distinta de la chilena pese a que los cónyuges tuvieron domicilio en Chile en cualquiera de los 3 años anteriores a la sentencia (si están de acuerdo en el cese de la convivencia) o de los 5 años (si discrepan). El apunte lo ve más bien como un fraude a la jurisdicción chilena.', fuente: 'Art. 83 inc. 4° LMC; apunte oficial, párr. 258 c.', seccion: 'mt-sentencias', sub: 'mt-fraude', alias: ['fraude a la jurisdiccion', 'tres y cinco años'] }
    ],

    secciones: [
      {
        id: 'mt-familia', grupo: 'IV. Matrimonio transfronterizo', titulo: 'IV.A. La familia, el derecho de familia y el DIPr (párrs. 181-193)',
        html: `
<h3 data-sub="mt-transformacion">A.1. Transformación de la familia (párrs. 181-185)</h3>
<p>Las raíces de la familia son biológicas, pero su forma social cambia. Por eso el derecho de familia <b>envejece rápido</b>: regula relaciones íntimas y afectivas, más inestables que las patrimoniales.</p>
<div class="grid dos">
  <div class="card"><b>Modelo tradicional (s. XIX y XX)</b><p>Unidad de producción y ayuda mutua; pacto intergeneracional; el matrimonio distinguía la descendencia legítima y ordenaba la sucesión. El amor romántico era secundario.</p></div>
  <div class="card"><b>Modernidad y contemporaneidad</b><p>Familia nuclear y luego diversa (monoparental, reconstituida, homoparental, convivencias). La filiación se independiza del matrimonio. El vínculo se justifica por un proyecto común: si este desaparece, la ruptura se vuelve admisible.</p></div>
</div>
<div class="flow"><div class="node">Concepción directiva<small>un modelo institucional previo</small></div><div class="arrow">→</div><div class="node y">Concepción expresiva<small>formas jurídicas para distintos proyectos familiares, con límites</small></div></div>
<p>Esa tensión atraviesa el DIPr de familia: el matrimonio transfronterizo es, ante todo, un problema de <b>pluralismo y tolerancia jurídica</b>, no solo de ley aplicable.</p>
<h3 data-sub="mt-dipr">A.2. Derecho de familia y DIPr (párrs. 186-190)</h3>
<ul>
  <li>La familia necesita autonomía frente a Estado y religión, pero ambos intentan moldearla (Basedow).</li>
  <li>Algunos Estados tienen sistemas paralelos por religión, etnia o región (India, varios Estados africanos, países islámicos): primero se aplica el DIPr estatal y luego las reglas interpersonales o interreligiosas.</li>
  <li>La familia se divide en <b>relaciones bilaterales</b> (formación y disolución del vínculo, sus efectos, parentesco y tutela). Entre adultos, eso favorece un enfoque contractual y la autonomía de la voluntad.</li>
  <li>Pero la autonomía está muy restringida en regímenes matrimoniales, divorcio y alimentos, por la religión y el orden público.</li>
  <li>El modelo occidental fue monogámico, heterosexual y exogámico; incorporó el consentimiento libre; entre 1960 y 1980 flexibilizó el divorcio; y en las últimas décadas muchos admitieron el matrimonio entre personas del mismo sexo.</li>
</ul>
<h3 data-sub="mt-op">Orden público prohibitivo y permisivo (párrs. 191-193)</h3>
<div class="grid dos">
  <div class="card"><b>Prohibitivo: TC, caso Vera e Ibars</b><p>Antes de la Ley 21.400, el TC rechazó la inaplicabilidad del art. 12 inc. final de la LAUC y de la frase «siempre que se trate de la unión entre un hombre y una mujer» del art. 80 LMC. El Registro Civil se había negado a inscribir como matrimonio el celebrado en España por Cecilia Vera y Cristina Ibars; solo podía inscribirse como AUC. La mayoría: redefinir el matrimonio es tarea del legislador y el AUC protege suficientemente. Los disidentes: igualdad e interés superior del niño exigían reconocerlo.</p></div>
  <div class="card"><b>Permisivo: Suecia y Roma III</b><p>Suecia permite el divorcio de mutuo acuerdo sin espera y el unilateral tras 6 meses, y aplica su lex fori a casos internos y transfronterizos. Rechazó la propuesta de Roma III: el derecho extranjero no puede llevar a una solución más restrictiva que la sueca.</p></div>
</div>
<div class="cita">«Acoger lo sustentado por las requirentes, conduciría a la afectación del orden público matrimonial, cuyas reglas son esenciales y obligatorias para todos los habitantes de la República».<span class="fuente">TC, Rol 7.774-2019, considerando 23°</span></div>
<div class="callout yellow"><p><b>Fecha de la sentencia del TC.</b> El texto del apunte oficial la fecha el <b>4 de junio de 2020</b>; su nota 64 dice <b>25 de junio de 2020</b> (Rol 7.774-2019, «Vera con Servicio de Registro Civil»). No se eligió una: revisar en la sentencia.</p></div>`
      },
      {
        id: 'mt-requisitos', grupo: 'IV. Matrimonio transfronterizo', titulo: 'IV.B-C. Lex specialis y requisitos de forma y fondo (párrs. 194-208)',
        html: `
<h3 data-sub="mt-lexspecialis">B. Lex specialis matrimonial (párrs. 194-200)</h3>
<p>El matrimonio toca dos estatutos a la vez:</p>
<div class="grid dos">
  <div class="card"><b>Estatuto personal (art. 15 CC)</b><p>Da el estado civil de casado y origina relaciones de familia.</p></div>
  <div class="card"><b>Estatuto de los actos (art. 17 CC)</b><p>Es un acto solemne: <i>lex locus regit actum</i> para sus formalidades.</p></div>
</div>
<p>Pero la <b>LMC es ley especial</b>: cuando regula una materia, desplaza a los arts. 15 y 17 CC. Por eso un matrimonio celebrado afuera, aun entre chilenos, se rige en su forma por la ley del lugar de celebración y no por el art. 15. Razones: (i) la LMC es especial; (ii) sería impracticable exigir formas chilenas en el extranjero; (iii) en la forma, el estatuto personal cede ante el de los actos.</p>
<p>El art. 15 conserva importancia para los <b>efectos familiares</b> que no tengan norma especial.</p>
<h3 data-sub="mt-art80">C. El art. 80 LMC (párrs. 201-204)</h3>
<div class="cita">«Los requisitos de forma y fondo del matrimonio serán los que establezca la ley del lugar de su celebración. Así, el matrimonio celebrado en país extranjero, en conformidad con las leyes del mismo país, producirá en Chile los mismos efectos que si se hubiere celebrado en territorio chileno. Sin embargo, podrá ser declarado nulo de conformidad a la ley chilena, el matrimonio celebrado en país extranjero que se haya contraído en contravención a lo dispuesto en los artículos 5º, 6º y 7º de esta ley. Tampoco valdrá en Chile el matrimonio que se haya contraído en el extranjero sin el consentimiento libre y espontáneo de los contrayentes».<span class="fuente">Art. 80 LMC</span></div>
<table class="tabla">
  <tr><th>Requisitos de forma</th><th>Requisitos de fondo</th></tr>
  <tr><td>Solemnidades: autoridad competente, testigos, manifestación, información, acta, inscripción.</td><td>Capacidad de los contrayentes y consentimiento libre y espontáneo.</td></tr>
</table>
<p class="small">Con la Ley 21.400, la diferencia de sexo dejó de ser requisito de fondo (nota 68).</p>
<p>El art. 80 extiende la <i>lex locus regit actum</i> también al fondo. Su factor de conexión es el <b>lugar de celebración</b>, no la nacionalidad ni el domicilio. Para valer en Chile, un matrimonio celebrado afuera cumple una <b>doble exigencia</b>:</p>
<div class="flow"><div class="node">Ley del lugar de celebración<small>forma y fondo</small></div><div class="arrow">+</div><div class="node r">Mínimos chilenos<small>sin impedimentos dirimentes (arts. 5, 6 y 7 LMC) y con consentimiento libre y espontáneo</small></div></div>
<h3 data-sub="mt-casos-req">C.1 y C.2. Los casos (párrs. 205-208)</h3>
<table class="tabla">
  <tr><th>Celebrado en</th><th>Contrayentes</th><th>Forma y fondo</th></tr>
  <tr><td>Chile</td><td>Cualquiera</td><td>Ley chilena (art. 14 CC y art. 80 inc. 1° LMC).</td></tr>
  <tr><td>Extranjero</td><td>Dos extranjeros</td><td>Ley del lugar de celebración, con los correctivos de los incs. 2° y 3°.</td></tr>
  <tr><td>Extranjero</td><td>Chileno y extranjero</td><td>Igual: el art. 15 no desplaza al art. 80, que es especial.</td></tr>
  <tr><td>Extranjero</td><td>Dos chilenos</td><td>Igual: no se aplica la ley chilena por la vía del art. 15.</td></tr>
</table>`
      },
      {
        id: 'mt-efectos', grupo: 'IV. Matrimonio transfronterizo', titulo: 'IV.D-E. Efectos del matrimonio y régimen patrimonial (párrs. 209-221)',
        html: `
<div class="cita">«Los efectos de los matrimonios celebrados en Chile se regirán por la ley chilena, aunque los contrayentes sean extranjeros y no residan en Chile».<span class="fuente">Art. 81 LMC</span></div>
<h3 data-sub="mt-art81">D. Tipos de efectos y el art. 81 (párrs. 209-210)</h3>
<table class="tabla">
  <tr><th>Efecto</th><th>Contenido</th><th>Ley</th></tr>
  <tr><td>a. Personales</td><td>Fidelidad, socorro, ayuda mutua, respeto, protección, convivencia, auxilios para la litis.</td><td>Reglas de efectos (art. 81, 14 o 15).</td></tr>
  <tr><td>b. Patrimoniales</td><td>Régimen de bienes, alimentos, bienes familiares, compensación económica.</td><td>Varias tienen reglas especiales.</td></tr>
  <tr><td>c. Filiativos y sucesorios</td><td>Presunción de paternidad, herencia.</td><td>Estatutos propios de filiación y sucesión.</td></tr>
  <tr><td>d. De protección</td><td>VIF, penal, seguridad social, salud, previsión, procesal.</td><td>Ley del foro o normas de aplicación inmediata.</td></tr>
</table>
<p>El art. 81 es <b>unilateral</b>: no dice nada de los matrimonios celebrados afuera. La solución se construye con tres criterios: bilateralizar el art. 81, la territorialidad del art. 14 CC y el estatuto personal del art. 15 CC.</p>
<h3 data-sub="mt-casos-ef">D.1 y D.2. Los casos (párrs. 211-214)</h3>
<table class="tabla">
  <tr><th>Celebrado en</th><th>Cónyuges</th><th>Viven en Chile</th><th>Viven afuera</th></tr>
  <tr><td>Chile</td><td>Cualquiera</td><td colspan="2">Ley chilena (art. 81 LMC y art. 14 CC).</td></tr>
  <tr><td>Extranjero</td><td>Dos extranjeros</td><td>Discutible: ley chilena (art. 14) o extranjera (art. 81 bilateralizado).</td><td>Ley extranjera (art. 81 bilateralizado o residencia habitual).</td></tr>
  <tr><td>Extranjero</td><td>Chileno y extranjero</td><td>Discutible: ley chilena (art. 14) o extranjera (art. 81 bilateralizado).</td><td>Ley extranjera: el art. 15 N°2 solo opera respecto de cónyuges y parientes chilenos.</td></tr>
  <tr><td>Extranjero</td><td>Dos chilenos</td><td>Ley chilena (art. 14 y extrapolación del art. 15 N°2).</td><td>Ley chilena (art. 15 N°2).</td></tr>
</table>
<h3 data-sub="mt-regimen">E. Régimen patrimonial (párrs. 215-219)</h3>
<p>En Chile hay tres regímenes: sociedad conyugal, separación de bienes y participación en los gananciales. El régimen es un efecto patrimonial, así que en principio se relaciona con el art. 81; pero hay que atender también al art. 135 inc. 3° CC y, a veces, al art. 15.</p>
<div class="cita">«Los que se hayan casado en país extranjero se mirarán en Chile como separados de bienes, a menos que inscriban su matrimonio en el Registro de la Primera Sección de la Comuna de Santiago, y pacten en ese acto sociedad conyugal o régimen de participación en los gananciales, dejándose constancia de ello en dicha inscripción. Tratándose de matrimonios entre personas del mismo sexo casadas en país extranjero, sólo podrán pactar el régimen de participación en los gananciales».<span class="fuente">Art. 135 inc. 3° CC</span></div>
<p>No es una norma de conflicto, sino una <b>norma material</b> de DIPr: no remite a una ley extranjera, da directamente la solución. Regla general: casados afuera = separados de bienes en Chile. Contraexcepción: el estatuto personal cuando <b>ambos son chilenos</b>.</p>
<h3 data-sub="mt-urizar">Urizar con Dawidowicz (CS, 31-03-2008, Rol 16-2008) (párrs. 220-221)</h3>
<div class="flow"><div class="node">Dos chilenos casados en Alemania</div><div class="arrow">→</div><div class="node">Art. 15 N°2 CC, no art. 135</div><div class="arrow">→</div><div class="node g">Sociedad conyugal (régimen supletorio chileno)</div></div>
<p>La Corte entendió el art. 135 como una regla para matrimonios celebrados afuera que no involucran a dos chilenos. Así se evita que dos chilenos, por casarse afuera, queden en una situación patrimonial distinta de la que tendrían casándose en Chile. Tampoco bilateralizó el art. 81 (que habría llevado al derecho alemán), aunque no lo dice.</p>
<p class="small">El fallo habla del «inciso segundo» del art. 135: era el inc. 2° antes de la Ley 21.400 (nota 70).</p>`
      },
      {
        id: 'mt-alimentos', grupo: 'IV. Matrimonio transfronterizo', titulo: 'IV.F. Derecho de alimentos (párrs. 222-233)',
        html: `
<div class="cita">«El cónyuge domiciliado en Chile podrá exigir alimentos del otro cónyuge ante los tribunales chilenos y de conformidad con la ley chilena. Del mismo modo, el cónyuge residente en el extranjero podrá reclamar alimentos del cónyuge domiciliado en Chile».<span class="fuente">Art. 82 LMC</span></div>
<h3 data-sub="mt-art82">Una regla especial (párrs. 222-223)</h3>
<p>Los alimentos son un efecto patrimonial con finalidad <b>asistencial y protectora</b>: no van al art. 81, sino al art. 82. Aquí no importa dónde se celebró el matrimonio, sino dónde están domiciliados o residen el alimentario y el demandado.</p>
<h3 data-sub="mt-criticas82">Críticas y lectura funcional (párrs. 224-229)</h3>
<ol>
  <li><b>Mezcla competencia y ley aplicable</b> en el inc. 1°, sin la precisión de una norma de competencia («podrá exigir» también puede leerse como mera facultad).</li>
  <li>Como norma de ley aplicable, es <b>unilateral</b>: solo dice cuándo rige la ley chilena (alimentario domiciliado en Chile).</li>
  <li>El inc. 2° («del mismo modo»), leído al pie de la letra, haría del domicilio en Chile del demandado base suficiente para tribunales y ley chilenos: una competencia <b>exorbitante</b> y una ley chilena demasiado expansiva.</li>
</ol>
<div class="callout green"><p><b>Criterio del apunte.</b> El art. 82 es (1) norma de competencia basada en el domicilio en Chile del alimentario y (2) norma unilateral de ley aplicable para ese alimentario. Al alimentario residente afuera hay que leerlo funcionalmente: también puede demandar ante tribunales extranjeros y según el derecho extranjero.</p></div>
<h3 data-sub="mt-casos-al">F.1 y F.2. Los casos (párrs. 230-233)</h3>
<table class="tabla">
  <tr><th>Alimentario</th><th>Demandado</th><th>Solución</th></tr>
  <tr><td>Domiciliado en Chile</td><td>En Chile</td><td>Tribunales y ley chilenos (art. 82 inc. 1°).</td></tr>
  <tr><td>Domiciliado en Chile</td><td>En el extranjero</td><td>Igual: basta el domicilio del alimentario. Regla de protección.</td></tr>
  <tr><td>Residente afuera</td><td>Domiciliado en Chile</td><td>Art. 82 inc. 2°: ante tribunales chilenos puede regir la ley chilena; ante tribunales extranjeros, deciden sus propias reglas.</td></tr>
  <tr><td>Residente afuera</td><td>Afuera</td><td>Fuera del art. 82. Dos chilenos: el art. 15 N°2 puede llevar a la ley chilena (ante juez extranjero, solo si su norma de conflicto remite a ella, por reenvío). Mixtos o extranjeros: DIPr del Estado del juicio.</td></tr>
</table>`
      },
      {
        id: 'mt-divorcio', grupo: 'IV. Matrimonio transfronterizo', titulo: 'IV.G.1. Derecho aplicable al divorcio (párrs. 234-245)',
        html: `
<div class="cita">«El divorcio estará sujeto a la ley aplicable a la relación matrimonial al momento de interponerse la acción».<span class="fuente">Art. 83 inc. 1° LMC</span></div>
<div class="cita">«La ley que rija el divorcio y la nulidad del matrimonio se aplicará también a sus efectos».<span class="fuente">Art. 84 LMC</span></div>
<h3 data-sub="mt-art83">Una norma defectuosa (párrs. 234-236)</h3>
<p>El art. 83 inc. 1° <b>no identifica un factor de conexión</b>: remite a una categoría previa, la «ley aplicable a la relación matrimonial». Dos dudas: qué es esa ley y qué función cumple «al momento de interponerse la acción». Por el art. 84, la respuesta decide también los efectos del divorcio.</p>
<h3 data-sub="mt-tesis">Tres tesis (párrs. 237-239)</h3>
<table class="tabla">
  <tr><th>Tesis</th><th>Idea</th><th>Debilidad</th></tr>
  <tr><td>a. Lex fori</td><td>Divorcio pedido en Chile: ley chilena (carácter judicial, estado civil, orden público).</td><td>Vacía de sentido la referencia a la «relación matrimonial».</td></tr>
  <tr><td>b. Lugar donde se encuentran los cónyuges al demandar</td><td>Explica «al momento de interponerse la acción»: el centro de la relación pudo cambiar.</td><td>¿Presencia, residencia o domicilio? Si están en Estados distintos, ¿demandante o demandado? Confunde competencia y ley aplicable.</td></tr>
  <tr><td>c. Lugar de celebración (Carlos y Gabriel Villarroel)</td><td>Conecta con el art. 80; «al momento…» se refiere al contenido vigente de esa ley.</td><td>Puede desconectarse de la vida actual de la pareja.</td></tr>
</table>
<div class="callout green"><p><b>El apunte adopta la tesis del lugar de celebración</b>, por ser la más consistente; además, bilateralizar el art. 81 lleva al mismo resultado (nota 72). Sobre «al momento de interponerse la acción» hay tres lecturas: se aplica a divorcios pedidos en Chile y afuera; sobre todo a los pedidos afuera (Villarroel: en Chile el juez aplica la ley chilena); o solo a acciones en Chile.</p></div>
<h3 data-sub="mt-casos-div">Los casos (párrs. 240-245)</h3>
<table class="tabla">
  <tr><th>Celebrado en</th><th>Cónyuges</th><th>Ley del divorcio</th></tr>
  <tr><td>Chile</td><td>Cualquiera</td><td>Ley chilena (art. 83, tesis del lugar de celebración, y art. 14 CC; entre chilenos, se refuerza con el art. 15).</td></tr>
  <tr><td>Extranjero</td><td>Dos chilenos</td><td>Ley chilena: el art. 15 N°1 y 2 matiza la ley de celebración, porque el divorcio afecta su estado civil.</td></tr>
  <tr><td>Extranjero</td><td>Chileno y extranjero</td><td>Hay que optar por una sola ley para el vínculo: la del lugar de celebración (art. 83) o la chilena (art. 15 N°1).</td></tr>
  <tr><td>Extranjero</td><td>Dos extranjeros</td><td>Ley extranjera del lugar de celebración; el art. 15 no incide.</td></tr>
</table>`
      },
      {
        id: 'mt-nulidad', grupo: 'IV. Matrimonio transfronterizo', titulo: 'IV.G.2. Derecho aplicable a la nulidad matrimonial (párrs. 246-255)',
        html: `
<h3 data-sub="mt-nul-regla">La regla: la misma ley de los requisitos (párrs. 246-247)</h3>
<div class="grid dos">
  <div class="card"><b>Divorcio</b><p>Opera sobre un matrimonio válido y lo disuelve hacia el futuro.</p></div>
  <div class="card"><b>Nulidad</b><p>Revisa la regularidad del acto desde su celebración. Por eso se rige por la ley de los requisitos de forma y fondo: la del lugar de celebración (art. 80 LMC).</p></div>
</div>
<h3 data-sub="mt-nul-causales">Causales extranjeras y correctivos chilenos (párrs. 248-249)</h3>
<ul>
  <li>Si la ley del lugar de celebración tiene una causal de nulidad que Chile no prevé, esa causal <b>debería aplicarse</b>. No es reconocer una nulidad extranjera, sino aplicar la ley que llama la norma de conflicto chilena. El apunte advierte que el punto casi no se ha discutido.</li>
  <li><b>a. Correctivos:</b> los incs. 2° y 3° del art. 80 no controlan la nulidad extranjera; son reglas especiales de ley aplicable que aseguran dos mínimos chilenos: sin impedimentos dirimentes (arts. 5, 6 y 7) y con consentimiento libre y espontáneo.</li>
  <li><b>b. Superposición:</b> si la causal extranjera coincide con esos mínimos, se aplica necesariamente la ley chilena.</li>
  <li><b>Efectos:</b> por el art. 84, los rige la misma ley que rige la nulidad.</li>
</ul>
<h3 data-sub="mt-casos-nul">Los casos (párrs. 250-255)</h3>
<table class="tabla">
  <tr><th>Celebrado en</th><th>Ley de la nulidad</th></tr>
  <tr><td>Chile (chilenos, mixtos o extranjeros, aunque no residan)</td><td>Ley chilena (art. 14 CC y art. 80 LMC).</td></tr>
  <tr><td>Extranjero (cualquier combinación, aun dos chilenos)</td><td>En principio, la ley del lugar de celebración: el art. 80 es especial frente al art. 15. Pero si los hechos caen en los arts. 5, 6 o 7 LMC o falta consentimiento libre y espontáneo, ley chilena (incs. 2° y 3°).</td></tr>
</table>`
      },
      {
        id: 'mt-sentencias', grupo: 'IV. Matrimonio transfronterizo', titulo: 'IV.G.3. Sentencias extranjeras de divorcio y nulidad (párrs. 256-258)',
        html: `
<div class="cita">«Las sentencias de divorcio y nulidad de matrimonio dictadas por tribunales extranjeros serán reconocidas en Chile conforme a las reglas generales que establece el Código de Procedimiento Civil. En ningún caso tendrá valor en Chile el divorcio que no haya sido declarado por resolución judicial o que de otra manera se oponga al orden público chileno».<span class="fuente">Art. 83 incs. 2° y 3° LMC</span></div>
<h3 data-sub="mt-reconocimiento">Reconocimiento y ejecución (párrs. 256-257)</h3>
<p>La LMC parte de una regla <b>favorable al reconocimiento</b> y no crea un procedimiento propio: remite al exequátur de los <b>arts. 242 y siguientes del CPC</b>, con exigencias especiales.</p>
<div class="grid dos">
  <div class="card"><b>Reconocimiento</b><p>El divorcio tiene efecto constitutivo (disuelve el vínculo, cambia el estado civil): se hace valer sobre todo por reconocimiento.</p></div>
  <div class="card"><b>Ejecución</b><p>Solo para efectos patrimoniales o de condena (alimentos, compensación económica, costas) que deban cumplirse por la fuerza en Chile.</p></div>
</div>
<h3 data-sub="mt-requisitos-lmc">Tres exigencias especiales (párr. 258)</h3>
<ol>
  <li><b>Resolución judicial:</b> excluye disoluciones privadas, unilaterales, administrativas o solo religiosas; por ejemplo, el <b>repudio</b>. Importa que provenga de un órgano judicial, no el nombre que le dé el derecho extranjero.</li>
  <li><b>Orden público chileno:</b> no permite revisar el mérito ni si el juez extranjero aplicó bien su derecho; solo impide resultados manifiestamente incompatibles (defensa, igualdad de los cónyuges, consentimiento, protección de vulnerables). Es un límite excepcional.</li>
  <li><b>Fraude a la ley:</b> hipótesis legal del inc. 4°.</li>
</ol>
<h3 data-sub="mt-fraude">El fraude del art. 83 inc. 4° (párr. 258 c.)</h3>
<div class="cita">«Se entenderá que se ha actuado en fraude a la ley cuando el divorcio ha sido declarado bajo una jurisdicción distinta a la chilena, a pesar de que los cónyuges hubieren tenido domicilio en Chile durante cualquiera de los tres años anteriores a la sentencia que se pretende ejecutar, si ambos cónyuges aceptan que su convivencia ha cesado a lo menos ese lapso, o durante cualquiera de los cinco años anteriores a la sentencia, si discrepan acerca del plazo de cese de la convivencia».<span class="fuente">Art. 83 inc. 4° LMC</span></div>
<div class="grid dos">
  <div class="card"><b>Acuerdo sobre el cese de la convivencia</b><p>Domicilio en Chile en cualquiera de los <b>3 años</b> anteriores a la sentencia.</p></div>
  <div class="card"><b>Discrepancia</b><p>Domicilio en Chile en cualquiera de los <b>5 años</b> anteriores.</p></div>
</div>
<p>El acuerdo o la discrepancia puede constar en la sentencia o alegarse en el exequátur. Busca impedir que se eludan los plazos chilenos de cese de convivencia yendo a un tribunal extranjero.</p>
<p><b>Crítica del apunte:</b> más que fraude a la ley, describe un <b>fraude a la jurisdicción</b> chilena (se sanciona elegir un foro extranjero), y sus plazos de 3 y 5 años son más largos que los plazos internos de cese de convivencia, lo que da resultados rígidos.</p>
<p class="small">Complemento (Lukas y Tomás): lo explican como una regla contra el <i>forum shopping</i>, en línea con la crítica del apunte.</p>`
      }
    ],

    interactivos: [
      {
        id: 'quienrige', titulo: '¿Qué ley rige este matrimonio?', seccion: 'mt-efectos',
        descripcion: 'Elige dónde se celebró, quiénes son los cónyuges, dónde viven y la materia. Muestra la solución del apunte oficial.',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Celebrado en</label><select id="lu"><option value="c">Chile</option><option value="x">El extranjero</option></select></div>' +
            '<div class="campo"><label>Cónyuges</label><select id="na"><option value="cc">Dos chilenos</option><option value="cx">Chileno y extranjero</option><option value="xx">Dos extranjeros</option></select></div>' +
            '<div class="campo"><label>Viven en</label><select id="vi"><option value="c">Chile</option><option value="x">El extranjero</option></select></div>' +
            '<div class="campo"><label>Materia</label><select id="ma"><option value="r">Requisitos de forma y fondo</option><option value="e">Efectos personales</option><option value="p">Régimen patrimonial</option><option value="d">Divorcio</option><option value="n">Nulidad</option></select></div>' +
            '</div><div id="out"></div>';
          function sol(lu, na, vi, ma) {
            if (ma === 'r') return lu === 'c' ? ['Ley chilena', 'Art. 80 inc. 1° LMC y art. 14 CC: se celebró en Chile; la nacionalidad no importa.'] : ['Ley del lugar de celebración', 'Art. 80 inc. 1° LMC (especial frente al art. 15 CC), con los correctivos de los incs. 2° y 3°: arts. 5, 6 y 7 LMC y consentimiento libre y espontáneo.'];
            if (ma === 'n') return lu === 'c' ? ['Ley chilena', 'Art. 80 LMC y art. 14 CC (párrs. 250-252).'] : ['Ley del lugar de celebración, salvo correctivos', 'Art. 80 inc. 1°; pero si hay impedimento dirimente (arts. 5, 6, 7) o falta consentimiento libre y espontáneo, ley chilena (párrs. 253-255).'];
            if (ma === 'e') {
              if (lu === 'c') return ['Ley chilena', 'Art. 81 LMC y art. 14 CC (párr. 211).'];
              if (na === 'cc') return ['Ley chilena', vi === 'c' ? 'Art. 14 CC y extrapolación del art. 15 N°2 (párr. 214 a.).' : 'Art. 15 N°2 CC: los chilenos siguen sujetos a la ley chilena en sus relaciones de familia (párr. 214 b.).'];
              if (vi === 'c') return ['Discutido', 'Ley chilena por territorialidad (art. 14 CC) o ley extranjera por bilateralización del art. 81 LMC (párrs. 212 a. y 213 a.).'];
              return ['Ley extranjera', na === 'cx' ? 'Art. 81 bilateralizado; el art. 15 N°2 solo opera entre cónyuges y parientes chilenos (párr. 213 b.).' : 'Art. 81 bilateralizado o ley de la residencia habitual (párr. 212 b.).'];
            }
            if (ma === 'p') {
              if (lu === 'c') return ['Ley chilena', 'Art. 81 LMC: efecto patrimonial de un matrimonio celebrado en Chile.'];
              if (na === 'cc') return ['Ley chilena: sociedad conyugal', 'Art. 15 N°2 CC, según Urizar con Dawidowicz (CS, 2008), y no el art. 135 inc. 3° CC.'];
              return ['Separación de bienes en Chile', 'Art. 135 inc. 3° CC (norma material), salvo inscripción en la Primera Sección de Santiago y pacto de sociedad conyugal o participación en los gananciales.'];
            }
            if (lu === 'c') return ['Ley chilena', 'Art. 83 LMC con la tesis del lugar de celebración y art. 14 CC (párrs. 240-242).'];
            if (na === 'cc') return ['Ley chilena', 'El art. 15 N°1 y 2 CC matiza la ley de celebración: el divorcio afecta el estado civil de dos chilenos (párr. 243).'];
            if (na === 'cx') return ['Hay que optar', 'Ley del lugar de celebración (art. 83) o ley chilena (art. 15 N°1); no cabe una ley para cada cónyuge (párr. 244).'];
            return ['Ley del lugar de celebración', 'El art. 15 CC no incide: ninguno es chileno (párr. 245).'];
          }
          function calc() {
            var g = function (id) { return el.querySelector('#' + id).value; };
            var r = sol(g('lu'), g('na'), g('vi'), g('ma'));
            el.querySelector('#out').innerHTML = '<div class="resultado"><b>' + r[0] + '.</b> ' + r[1] + '</div>';
          }
          el.querySelectorAll('select').forEach(function (s) { s.onchange = calc; }); calc();
        }
      },
      {
        id: 'alimentos82', titulo: 'Alimentos entre cónyuges: art. 82 LMC', seccion: 'mt-alimentos',
        descripcion: 'Indica dónde está cada cónyuge y su nacionalidad: el apunte dice qué tribunal y qué ley.',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Alimentario</label><select id="a"><option value="c">Domiciliado en Chile</option><option value="x">Reside en el extranjero</option></select></div>' +
            '<div class="campo"><label>Demandado</label><select id="d"><option value="c">Domiciliado en Chile</option><option value="x">En el extranjero</option></select></div>' +
            '<div class="campo"><label>Nacionalidad</label><select id="n"><option value="cc">Dos chilenos</option><option value="cx">Mixtos</option><option value="xx">Dos extranjeros</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var a = el.querySelector('#a').value, d = el.querySelector('#d').value, n = el.querySelector('#n').value, r;
            if (a === 'c') r = 'Tribunales y ley chilenos (art. 82 inc. 1°). ' + (d === 'x' ? 'Aunque el deudor esté afuera: basta el domicilio del alimentario (regla de protección, párr. 231).' : 'Ambos vinculados con Chile (párr. 230).');
            else if (d === 'c') r = 'Art. 82 inc. 2°: puede demandar en Chile, y ahí puede regir la ley chilena; si demanda ante tribunales extranjeros, estos aplican sus propias reglas (párr. 232).';
            else if (n === 'cc') r = 'Fuera del art. 82. El art. 15 N°2 CC puede llevar a la ley chilena; ante juez extranjero, solo si su norma de conflicto remite a la ley chilena (reenvío) (párr. 233 a.).';
            else r = 'Fuera del art. 82 y del art. 15 N°2: competencia y ley las fija el DIPr del Estado donde se demande (párr. 233 b. y c.).';
            el.querySelector('#out').innerHTML = '<div class="resultado">' + r + '</div>';
          }
          el.querySelectorAll('select').forEach(function (s) { s.onchange = calc; }); calc();
        }
      },
      {
        id: 'fraude83', titulo: '¿Hay fraude a la ley? Art. 83 inc. 4° LMC', seccion: 'mt-sentencias',
        descripcion: 'Un divorcio se declaró en el extranjero. Indica hace cuántos años los cónyuges tuvieron domicilio en Chile (antes de la sentencia) y si están de acuerdo sobre el cese de la convivencia.',
        montar: function (el) {
          el.innerHTML = '<div class="fila">' +
            '<div class="campo"><label>Último domicilio en Chile (años antes de la sentencia)</label><select id="y"><option value="0">Nunca tuvieron domicilio en Chile</option><option value="1">Dentro del último año</option><option value="2">Hace 2 años</option><option value="3">Hace 3 años</option><option value="4">Hace 4 años</option><option value="5">Hace 5 años</option><option value="6">Hace más de 5 años</option></select></div>' +
            '<div class="campo"><label>Cese de la convivencia</label><select id="c"><option value="a">Ambos aceptan el plazo</option><option value="d">Discrepan</option></select></div>' +
            '</div><div id="out"></div>';
          function calc() {
            var y = +el.querySelector('#y').value, c = el.querySelector('#c').value, lim = c === 'a' ? 3 : 5;
            var hay = y > 0 && y <= lim;
            el.querySelector('#out').innerHTML = '<div class="resultado ' + (hay ? 'mal' : 'ok') + '"><b>' + (hay ? 'Se presume fraude: no se reconoce.' : 'No cae en la hipótesis de fraude.') + '</b> Plazo aplicable: ' + lim + ' años (' + (c === 'a' ? 'acuerdo' : 'discrepancia') + '). ' + (hay ? 'Tuvieron domicilio en Chile dentro de ese período.' : (y === 0 ? 'Nunca tuvieron domicilio en Chile.' : 'Su domicilio en Chile es anterior a ese período.')) + ' Igual se exigen resolución judicial, orden público y los requisitos del CPC.</div>';
          }
          el.querySelectorAll('select').forEach(function (s) { s.onchange = calc; }); calc();
        }
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'mt-familia', sub: 'mt-transformacion', enunciado: 'Según el apunte, ¿por qué el derecho de familia envejece más rápido que el derecho patrimonial?', opciones: ['Porque regula relaciones íntimas y afectivas, sujetas a transformaciones culturales intensas', 'Porque sus normas son más antiguas', 'Porque depende de tratados internacionales', 'Porque no tiene reglas de orden público'], correcta: 0, explicacion: 'Párr. 182.' },
      { tipo: 'vf', seccion: 'mt-familia', sub: 'mt-transformacion', enunciado: 'En el modelo tradicional de familia, el amor romántico ocupaba una posición central para justificar el matrimonio.', respuesta: false, explicacion: 'Párr. 183: ocupaba una posición secundaria; el matrimonio era demasiado relevante para quedar entregado a una experiencia subjetiva.' },
      { tipo: 'alternativas', seccion: 'mt-familia', sub: 'mt-dipr', enunciado: '¿En qué materias el apunte dice que la autonomía de la voluntad está severamente restringida en el derecho de familia?', opciones: ['Regímenes matrimoniales, divorcio y alimentos', 'Compraventa, arriendo y mandato', 'Filiación, adopción y tutela', 'Testamentos y legados'], correcta: 0, explicacion: 'Párr. 189: por el peso de la religión y del orden público.' },
      { tipo: 'relacionar', seccion: 'mt-familia', sub: 'mt-op', enunciado: 'Relaciona cada tipo de orden público con su ejemplo.', pares: [['Orden público prohibitivo', 'TC, caso Vera e Ibars (antes de la Ley 21.400)'], ['Orden público permisivo', 'Suecia frente a la propuesta de Roma III']], explicacion: 'Párrs. 191-193.' },
      { tipo: 'alternativas', seccion: 'mt-familia', sub: 'mt-op', enunciado: 'En el caso Vera e Ibars, ¿qué sostuvo la mayoría del Tribunal Constitucional?', opciones: ['Que redefinir el matrimonio corresponde al legislador y que el AUC da protección suficiente', 'Que el matrimonio celebrado en España debía inscribirse como matrimonio', 'Que el art. 80 LMC era inconstitucional', 'Que se aplicaba el Reglamento Roma III'], correcta: 0, explicacion: 'Párr. 192: los votos disidentes, en cambio, pedían reconocer eficacia matrimonial al vínculo.' },
      { tipo: 'vf', seccion: 'mt-requisitos', sub: 'mt-lexspecialis', enunciado: 'Si dos chilenos se casan en el extranjero, las formalidades de su matrimonio se rigen por la ley chilena en virtud del art. 15 CC.', respuesta: false, explicacion: 'Párr. 198: se rigen por la ley del lugar de celebración (art. 80 LMC), que es ley especial.' },
      { tipo: 'alternativas', seccion: 'mt-requisitos', sub: 'mt-lexspecialis', enunciado: '¿Cuál NO es una de las razones del apunte para que la forma del matrimonio celebrado afuera por chilenos no se rija por el art. 15 CC?', opciones: ['Que la ley chilena no reconoce matrimonios celebrados en el extranjero', 'Que la LMC es ley especial', 'Que sería impracticable exigir las formas chilenas en el extranjero', 'Que en la forma el estatuto personal cede ante el de los actos'], correcta: 0, explicacion: 'Párr. 198: razón triple.' },
      { tipo: 'alternativas', seccion: 'mt-requisitos', sub: 'mt-art80', enunciado: '¿Qué factor de conexión usa el art. 80 inc. 1° LMC para los requisitos de forma y fondo?', opciones: ['El lugar de celebración', 'La nacionalidad de los contrayentes', 'El domicilio del marido', 'La residencia habitual común'], correcta: 0, explicacion: 'Párrs. 202-203 y 205.' },
      { tipo: 'alternativas', seccion: 'mt-requisitos', sub: 'mt-art80', enunciado: '¿Cuáles son los dos correctivos del art. 80 LMC para los matrimonios celebrados en el extranjero?', opciones: ['Nulidad por la ley chilena si se infringen los arts. 5, 6 y 7 LMC, y falta de valor en Chile si no hubo consentimiento libre y espontáneo', 'Inscripción obligatoria en Santiago y separación de bienes', 'Exequátur y legalización', 'Nacionalidad chilena de uno de los contrayentes y domicilio en Chile'], correcta: 0, explicacion: 'Párr. 204: art. 80 incs. 2° y 3°.' },
      { tipo: 'vf', seccion: 'mt-requisitos', sub: 'mt-casos-req', enunciado: 'Un matrimonio celebrado en Chile entre dos extranjeros se rige, en sus requisitos de forma y fondo, por la ley chilena.', respuesta: true, explicacion: 'Párr. 205: art. 14 CC y art. 80 inc. 1° LMC.' },
      { tipo: 'alternativas', seccion: 'mt-efectos', sub: 'mt-art81', enunciado: '¿Por qué el art. 81 LMC es una norma de conflicto unilateral?', opciones: ['Porque solo dice que los efectos de los matrimonios celebrados en Chile se rigen por la ley chilena', 'Porque solo se aplica a chilenos', 'Porque solo regula el régimen patrimonial', 'Porque solo la puede invocar el cónyuge más débil'], correcta: 0, explicacion: 'Párr. 210.' },
      { tipo: 'relacionar', seccion: 'mt-efectos', sub: 'mt-art81', enunciado: 'Relaciona cada efecto del matrimonio con la ley que suele regirlo.', pares: [['Filiativos y sucesorios', 'Estatutos propios de filiación y sucesión'], ['De protección (VIF, previsión)', 'Ley del foro o normas de aplicación inmediata'], ['Alimentos', 'Regla especial del art. 82 LMC']], explicacion: 'Párrs. 209 y 222.' },
      { tipo: 'alternativas', seccion: 'mt-efectos', sub: 'mt-casos-ef', enunciado: 'Dos chilenos se casaron en Argentina y viven en Madrid. ¿Qué ley rige los efectos personales de su matrimonio?', opciones: ['La ley chilena, por el art. 15 N°2 CC', 'La ley argentina, por bilateralización del art. 81', 'La ley española, por residencia', 'La ley que elijan'], correcta: 0, explicacion: 'Párr. 214 b.' },
      { tipo: 'vf', seccion: 'mt-efectos', sub: 'mt-casos-ef', enunciado: 'Si una chilena y un extranjero se casaron afuera y viven afuera, el art. 15 N°2 CC lleva a aplicar la ley chilena a los efectos.', respuesta: false, explicacion: 'Párr. 213 b.: el art. 15 N°2 opera solo respecto de cónyuges y parientes chilenos; rige la ley extranjera.' },
      { tipo: 'alternativas', seccion: 'mt-efectos', sub: 'mt-regimen', enunciado: '¿Qué naturaleza tiene el art. 135 inc. 3° CC según el apunte?', opciones: ['Norma material de DIPr: da directamente la solución (separación de bienes) sin remitir a una ley extranjera', 'Norma de conflicto bilateral', 'Norma de competencia', 'Norma de reconocimiento de sentencias'], correcta: 0, explicacion: 'Párr. 218.' },
      { tipo: 'vf', seccion: 'mt-efectos', sub: 'mt-regimen', enunciado: 'Dos personas del mismo sexo casadas en el extranjero pueden pactar en Chile sociedad conyugal al inscribir su matrimonio.', respuesta: false, explicacion: 'Art. 135 inc. 3° CC: solo pueden pactar participación en los gananciales.' },
      { tipo: 'alternativas', seccion: 'mt-efectos', sub: 'mt-urizar', enunciado: '¿Qué resolvió la Corte Suprema en Urizar con Dawidowicz (2008)?', opciones: ['Que dos chilenos casados en Alemania quedaban en sociedad conyugal, por el art. 15 N°2 CC', 'Que dos chilenos casados en Alemania estaban separados de bienes por el art. 135 CC', 'Que su régimen se regía por el derecho alemán', 'Que el matrimonio era nulo'], correcta: 0, explicacion: 'Párr. 220.' },
      { tipo: 'vf', seccion: 'mt-efectos', sub: 'mt-urizar', enunciado: 'En Urizar con Dawidowicz, la Corte bilateralizó el art. 81 LMC y aplicó el derecho alemán.', respuesta: false, explicacion: 'Párr. 221: no siguió esa bilateralización; aplicó el estatuto personal chileno.' },
      { tipo: 'alternativas', seccion: 'mt-alimentos', sub: 'mt-art82', enunciado: 'En materia de alimentos entre cónyuges, ¿qué deja de ser relevante según el apunte?', opciones: ['El lugar de celebración del matrimonio', 'El domicilio del alimentario', 'El domicilio del demandado', 'La residencia del alimentario'], correcta: 0, explicacion: 'Párr. 223.' },
      { tipo: 'alternativas', seccion: 'mt-alimentos', sub: 'mt-criticas82', enunciado: '¿Qué problema ve el apunte en una lectura gramatical del art. 82 inc. 2° LMC?', opciones: ['Que convierte el domicilio en Chile del demandado en base suficiente para tribunales y ley chilenos: competencia exorbitante', 'Que impide al alimentario demandar en Chile', 'Que obliga a aplicar la ley extranjera', 'Que exige exequátur previo'], correcta: 0, explicacion: 'Párr. 227.' },
      { tipo: 'vf', seccion: 'mt-alimentos', sub: 'mt-criticas82', enunciado: 'Para el apunte, el art. 82 inc. 1° LMC mezcla competencia judicial internacional y ley aplicable.', respuesta: true, explicacion: 'Párr. 225.' },
      { tipo: 'alternativas', seccion: 'mt-alimentos', sub: 'mt-casos-al', enunciado: 'La cónyuge domiciliada en Santiago demanda alimentos a su marido domiciliado en Lima. Según el art. 82, ¿qué tribunales y qué ley?', opciones: ['Tribunales chilenos y ley chilena', 'Tribunales peruanos y ley peruana', 'Tribunales chilenos y ley peruana', 'Los que elija el demandado'], correcta: 0, explicacion: 'Párr. 231: basta que el alimentario esté domiciliado en Chile.' },
      { tipo: 'alternativas', seccion: 'mt-divorcio', sub: 'mt-art83', enunciado: '¿Por qué el apunte califica al art. 83 inc. 1° LMC de extremadamente defectuoso?', opciones: ['Porque no identifica un factor de conexión: remite a la «ley aplicable a la relación matrimonial»', 'Porque prohíbe el divorcio de extranjeros', 'Porque confunde nulidad y divorcio', 'Porque fue derogado por la Ley 21.400'], correcta: 0, explicacion: 'Párr. 237.' },
      { tipo: 'relacionar', seccion: 'mt-divorcio', sub: 'mt-tesis', enunciado: 'Relaciona cada tesis sobre el art. 83 con su debilidad.', pares: [['Lex fori', 'No explica la referencia a la «relación matrimonial»'], ['Lugar donde se encuentran los cónyuges', 'No es claro qué es «encontrarse» y confunde competencia con ley aplicable'], ['Lugar de celebración', 'Puede desconectarse de la vida actual de la pareja']], explicacion: 'Párr. 237.' },
      { tipo: 'alternativas', seccion: 'mt-divorcio', sub: 'mt-tesis', enunciado: '¿Qué tesis sobre el art. 83 adopta el apunte y quién la defiende?', opciones: ['La del lugar de celebración, de Carlos y Gabriel Villarroel', 'La lex fori, de Basedow', 'La del domicilio del demandante, de Picand', 'La de la nacionalidad común, de Savigny'], correcta: 0, explicacion: 'Párrs. 237 c. y 239.' },
      { tipo: 'alternativas', seccion: 'mt-divorcio', sub: 'mt-casos-div', enunciado: 'Dos chilenos se casaron en Italia. ¿Qué ley rige su divorcio según el apunte?', opciones: ['La ley chilena, porque el art. 15 N°1 y 2 CC matiza la ley del lugar de celebración', 'La ley italiana sin matices', 'La ley del domicilio del demandado', 'La que elija el tribunal'], correcta: 0, explicacion: 'Párr. 243.' },
      { tipo: 'vf', seccion: 'mt-divorcio', sub: 'mt-casos-div', enunciado: 'Si se casaron afuera una chilena y un extranjero, el apunte admite aplicar la ley chilena al cónyuge chileno y la extranjera al otro.', respuesta: false, explicacion: 'Párr. 244: no es razonable someter el mismo vínculo a dos leyes; hay que optar por una.' },
      { tipo: 'alternativas', seccion: 'mt-nulidad', sub: 'mt-nul-regla', enunciado: '¿Qué ley rige, en principio, la nulidad de un matrimonio?', opciones: ['La misma que rige sus requisitos de forma y fondo: la del lugar de celebración (art. 80 LMC)', 'La ley del foro', 'La ley del último domicilio común', 'La que rija el régimen patrimonial'], correcta: 0, explicacion: 'Párr. 247.' },
      { tipo: 'vf', seccion: 'mt-nulidad', sub: 'mt-nul-causales', enunciado: 'Si la ley del lugar de celebración prevé una causal de nulidad que el derecho chileno no contempla, según el apunte esa causal debería aplicarse.', respuesta: true, explicacion: 'Párr. 248: es aplicar la ley llamada por la norma de conflicto chilena, no reconocer una nulidad extranjera.' },
      { tipo: 'alternativas', seccion: 'mt-nulidad', sub: 'mt-casos-nul', enunciado: 'Dos chilenos se casaron en el extranjero y uno de ellos estaba ya casado (impedimento dirimente). ¿Qué ley rige la nulidad?', opciones: ['La ley chilena, por el art. 80 inc. 2° LMC', 'Solo la ley del lugar de celebración', 'La ley del domicilio actual', 'Ninguna: el matrimonio vale'], correcta: 0, explicacion: 'Párr. 255: los correctivos de los incs. 2° y 3° conservan plena aplicación.' },
      { tipo: 'alternativas', seccion: 'mt-sentencias', sub: 'mt-reconocimiento', enunciado: '¿Cómo se reconocen en Chile las sentencias extranjeras de divorcio y nulidad?', opciones: ['Conforme a las reglas generales del CPC (exequátur, arts. 242 y siguientes), con exigencias especiales de la LMC', 'Por un procedimiento autónomo de la LMC', 'Automáticamente, sin trámite', 'Solo si las dicta un tribunal de un Estado parte del CDIPr'], correcta: 0, explicacion: 'Párr. 256.' },
      { tipo: 'vf', seccion: 'mt-sentencias', sub: 'mt-requisitos-lmc', enunciado: 'Un repudio unilateral del marido, sin resolución judicial, puede tener valor en Chile si es válido en su país.', respuesta: false, explicacion: 'Párr. 258 a.: en ningún caso vale el divorcio no declarado por resolución judicial.' },
      { tipo: 'alternativas', seccion: 'mt-sentencias', sub: 'mt-requisitos-lmc', enunciado: '¿Qué permite el control de orden público sobre una sentencia extranjera de divorcio?', opciones: ['Impedir efectos manifiestamente incompatibles con principios fundamentales chilenos', 'Revisar si el juez extranjero aplicó bien su derecho', 'Revisar el mérito del divorcio', 'Exigir que se aplique la ley chilena'], correcta: 0, explicacion: 'Párr. 258 b.: límite excepcional, no revisión general.' },
      { tipo: 'alternativas', seccion: 'mt-sentencias', sub: 'mt-fraude', enunciado: 'Los cónyuges discrepan sobre cuándo cesó la convivencia. ¿En qué período previo a la sentencia extranjera haber tenido domicilio en Chile configura fraude a la ley?', opciones: ['Cualquiera de los cinco años anteriores', 'Cualquiera de los tres años anteriores', 'El año anterior', 'Cualquier momento del matrimonio'], correcta: 0, explicacion: 'Art. 83 inc. 4° LMC: tres años si aceptan el cese; cinco si discrepan.' },
      { tipo: 'vf', seccion: 'mt-sentencias', sub: 'mt-fraude', enunciado: 'Para el apunte, la hipótesis del art. 83 inc. 4° describe más bien un fraude a la jurisdicción chilena que un fraude a la ley.', respuesta: true, explicacion: 'Párr. 258 c.: se sanciona elegir un foro extranjero pese a la conexión con Chile.' },

      { tipo: 'oral', seccion: 'mt-familia', sub: 'mt-op', enunciado: 'Explique la transformación de la familia y su impacto en el DIPr de familia, con la distinción entre orden público prohibitivo y permisivo.', puntos: ['Modelo tradicional vs. contemporáneo; concepción directiva vs. expresiva.', 'Pluralismo y tolerancia jurídica; sistemas personales (religión, etnia).', 'Bilateralización y autonomía, con límites en régimen, divorcio y alimentos.', 'Prohibitivo: TC, Vera e Ibars (antes de la Ley 21.400).', 'Permisivo: Suecia y Roma III.'], norma: 'Apunte oficial, párrs. 181-193' },
      { tipo: 'oral', seccion: 'mt-requisitos', sub: 'mt-art80', enunciado: '¿Qué ley rige la validez de un matrimonio celebrado en el extranjero entre chilenos? Explique la relación entre la LMC y los arts. 15 y 17 CC.', puntos: ['Matrimonio entre estatuto personal y de los actos.', 'LMC como lex specialis; triple razón.', 'Art. 80: forma y fondo por la ley del lugar de celebración.', 'Correctivos: arts. 5, 6, 7 y consentimiento libre y espontáneo.', 'Casos C.1 y C.2.'], norma: 'Art. 80 LMC; arts. 14, 15 y 17 CC' },
      { tipo: 'oral', seccion: 'mt-efectos', sub: 'mt-urizar', enunciado: 'Explique la ley aplicable a los efectos y al régimen patrimonial de un matrimonio celebrado en el extranjero.', puntos: ['Tipos de efectos.', 'Art. 81 unilateral: bilateralización, art. 14 y art. 15.', 'Casos según nacionalidad y lugar de vida.', 'Art. 135 inc. 3° como norma material: separación de bienes.', 'Urizar con Dawidowicz: dos chilenos, art. 15 N°2, sociedad conyugal.'], norma: 'Art. 81 LMC; arts. 15 y 135 CC' },
      { tipo: 'oral', seccion: 'mt-divorcio', sub: 'mt-tesis', enunciado: 'Analice el art. 83 inc. 1° LMC: qué ley rige el divorcio y qué ley rige la nulidad de un matrimonio con elementos extranjeros.', puntos: ['Norma sin factor de conexión; art. 84.', 'Tres tesis y sus debilidades; el apunte sigue la del lugar de celebración.', 'Casos según lugar de celebración y nacionalidad; incidencia del art. 15.', 'Nulidad: ley del art. 80; causales extranjeras.', 'Correctivos y superposición; efectos por el art. 84.'], norma: 'Arts. 80, 83 y 84 LMC' },
      { tipo: 'oral', seccion: 'mt-sentencias', sub: 'mt-fraude', enunciado: '¿Qué requisitos debe cumplir una sentencia extranjera de divorcio para valer en Chile? Comente la regla de fraude a la ley.', puntos: ['Regla favorable; exequátur del CPC.', 'Reconocimiento vs. ejecución.', 'Resolución judicial (repudio).', 'Orden público como límite excepcional.', 'Fraude: 3 o 5 años; crítica: fraude a la jurisdicción y plazos rígidos.'], norma: 'Art. 83 LMC; arts. 242 y ss. CPC' }
    ]
  });
})();
