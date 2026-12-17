# Derecho al Estudio

## Qué es este proyecto
Página de estudio para ramos de Derecho UC, hecha por estudiantes para estudiantes.
Primera materia: Financiamiento de la Empresa (DER010C), para el examen oral (ya rendido y aprobado;
su contenido se mantiene publicado). Segunda materia, publicada: Derecho Internacional Privado
(`dipr`: Parte General y Parte Especial completas; plan en `docs/plan-dipr.md`). La idea es reutilizar la misma página para otras materias
(Civil, Tributario…). Tercera materia, en preparación y la primera no jurídica: el examen teórico de las licencias
profesionales Clase A2 y Clase A4 (`licencia-profesional`; plan en `docs/plan-licencia-profesional.md`), para
probar que la página sirve para cualquier área.

Se publica con GitHub Pages desde la rama `main` y se comparte con amigos.

El nombre visible de la página es **«Derecho al Estudio»** (antes «Estudio Derecho»; el repo y el formato
del archivo de progreso, `formato: 'estudio-derecho'` en `almacen.js`, conservan el nombre antiguo para no
romper la importación de progresos ya exportados). La portada y cada materia terminan con la firma
«Desarrollado por Joaquín Anza Pizarro - Derecho UC - (DT DEPT)» (`.firma` en `estilos.css`, con la tipografía de la
página): mantenerla en la portada y en las páginas de materias; no cambiarla ni quitarla. Las materias de
otras áreas (como `licencia-profesional`) mantienen el mismo nombre, la misma firma y la paleta UC; solo
cambia el color de acento.

## Reglas de contenido
- No publicar notas ni calificaciones de nadie, ni datos personales.
- No copiar párrafos de libros ni subir PDF de apuntes o lecturas: el contenido es una
  síntesis propia. Las citas textuales son solo de normas, de sentencias o frases breves.
- Todo dato jurídico (artículos, cifras, fechas, casos) debe salir del material de **esa materia**
  que entregó el usuario, guardado en `apuntes/<id-materia>/`. No agregar normas ni artículos de
  memoria. Si algo no está en el material, se deja fuera o se marca como pendiente. Lo que viene de
  un manual o lectura complementaria va en secciones «Profundización (<autor>)» o con la fuente indicada.
- A quien redactó y preparó los apuntes de una materia se le nombra solo por su nombre de pila, y solo en
  el agradecimiento del inicio de la materia (`agradecimiento` en `materia.js`); nunca su apellido ni en
  otra parte de la página o del repo.
- Fuentes por materia:
  - **Financiamiento:** los apuntes completos de clases de ambos profesores
    (`Financiamiento-Gol-Completo.pdf` y `Financiamiento-Gaspar Completo.pdf`, preparados por «Naomi»),
    los apuntes y diapositivas del Prof. Goldenberg y Sandoval, Derecho Comercial, tomo II (5ª ed., 2005),
    en secciones «Profundización (Sandoval)».
  - **DIPr:** base, el apunte oficial del curso (Parte Especial, del profesor; se cita por capítulo y párrafo).
    Complemento: los apuntes de clases de «Lukas» y «Tomás» (compañeros): lo confuso no se usa y, si contradicen
    al oficial, callout amarillo; se citan como «Complemento (Lukas y Tomás)». Los Materiales I–IV (~2.300 págs.)
    no se leen completos: el mapa está en `apuntes/dipr/indice-materiales.md` y se consultan puntualmente. La
    Parte General (`pg2`–`pg6`) no tiene apunte oficial: sigue el orden del programa y sale de las clases del curso
    (2 y 4–12; falta la 3), de Lukas y Tomás y del manual de Carlos y Gabriel Villarroel (*Derecho Internacional
    Privado*, 2ª ed., 2015; se cita «Villarroel, p. N»), que es el complemento principal y resuelve las
    inconsistencias menores; si la discrepancia es de fondo, callout amarillo. Los apuntes de Lukas y
    Tomás terminan en la clase del 01/10: desde `pe4` las unidades salen solo del apunte oficial.
  - **Licencia profesional (A2 y A4):** base, el *Libro del Nuevo Conductor Profesional* de CONASET (ed. agosto de
    2022, PDF del 02/01/2024); se cita por capítulo y página («Libro CONASET, cap. 2, p. 37»). Complemento, solo
    para el significado y la figura de las señales: el *Manual de Señalización de Tránsito* (CONASET), caps. 2.2–2.4,
    3.2–3.5, 4 y 5.2–5.3; lo de ingeniería (diseño, programación de semáforos, dimensiones) no se usa. Material por
    llegar (preguntas tipo de municipios, material de la escuela de conductores): ver
    `docs/plan-licencia-profesional.md`, punto 2.
- Materias no jurídicas (hoy, `licencia-profesional`):
  - Ningún dato técnico o normativo (velocidades, alcoholemia, pesos y dimensiones, jornadas, mercancías
    peligrosas) de memoria: si no está en el material, se omite o queda pendiente.
  - Si el libro parece desactualizado frente a una ley posterior, callout amarillo y nota en «Pendientes
    conocidos»; no elegir.
  - No copiar ni reformular preguntas de PracticaTest ni de otros bancos comerciales, ni como base. Las preguntas
    tipo públicas (municipios) y las de una escuela de conductores sirven para ver el formato y los temas: cada
    dato se revisa contra el libro y la pregunta se redacta de nuevo.
  - Sin numeración del apunte: `grupo` lleva el título del libro y cada sección indica sus páginas. Sin preguntas
    orales (el examen es cerrado), sin «Profundización» ni agradecimiento de apuntes.
  - Imágenes: nunca fotos del libro (algunas son cedidas por fabricantes). Las señales se dibujan como SVG propios
    tomando como referencia las figuras del Manual (forma, colores, pictograma y su código); si una cuesta mucho,
    consultar antes.
- Lenguaje claro, en español de Chile. Frases cortas.

## Tecnología
- HTML, CSS y JavaScript simples. Sin frameworks, sin dependencias, sin compilación.
- Debe funcionar abriendo `index.html` directo en el navegador (por eso el contenido
  está en archivos `.js` y no en `.json`).
- No agregar librerías ni servicios externos sin consultarlo.
- Privacidad: el progreso se guarda solo en el navegador (localStorage). Nada se envía
  a internet. El chat NO usa IA: busca en el texto de la propia página.

## Estructura
```
index.html                  portada: lista de materias
materia.html                la app (se abre como materia.html?m=<id>)
docs/                       planes y propuestas (no se publican en la página)
  plan-infografias-notebooklm.md   propuesta: NotebookLM hace el guion con citas, Claude verifica y dibuja SVG
  plan-dipr.md                plan de la materia DIPr: material, orden de PR, carga de la página y camino a app
  plan-licencia-profesional.md  plan de la materia licencia profesional A2 y A4: decisiones, material por llegar,
                              unidades por bloque (Común, A2, A4), simulacro y orden de PR
  logo-y-favicon.md           pendiente: logo y favicon propios en SVG (qué se probó y qué evitar)
motor/                      igual para todas las materias — no depende del contenido
  estilos.css                 colores y diseño (paleta UC: azul #1479c9, amarillo #ffdd00);
                              los colores son variables de :root y se redefinen en
                              :root[data-theme="dark"] (modo oscuro). Usar var(--…), no #hex.
                              El acento de la materia (--acento) sale de `color` y, en modo oscuro,
                              de `colorOscuro` si existe; el texto encima usa var(--sobre-acento)
  tema.js                     botón 🌙/☀️ de modo claro/oscuro (se carga en el <head>)
  iconos.js                   íconos SVG propios de un color (Icono('libro')); la interfaz no usa emojis.
                              El campo icono de una unidad acepta un nombre de iconos.js o un emoji
                              conocido (p. ej. '⚖️'), que se dibuja como SVG
  almacen.js                  perfiles, guardado local, exportar/importar progreso; última sección
                              vista por unidad (datos.ultima, para «Seguir donde quedé»)
  srs.js                      repetición espaciada (cajas de Leitner, estilo Anki)
  app.js                      carga la materia, navegación, vistas, progreso
  quiz.js                     alternativas, V/F, relacionar, modo Kahoot, modo oral
  chat.js                     buscador de la materia (sin IA)
  tutorial.js                 guía rápida: pasos que iluminan cada parte de la página; se abre sola una vez por
                              navegador, al crear un perfil (ed:tutorial-visto en almacen.js) y se puede saltar
                              (Saltar, Esc o clic fuera). Se vuelve a ver con «Ver la guía rápida» en el inicio
materias/
  registro.js                 lista de materias de la portada (solo se muestran y se abren las de
                              activa: true; DIPr y licencia-profesional están activas; Tributario, en false hasta tener contenido)
  financiamiento/
    materia.js                nombre, color, unidades, sinónimos del chat
    u1-dinero-ley18010.js     una unidad por archivo
    u2-contratos.js           (al final de interactivos, el ejercicio de clases ccm-transportes-pacifico:
                              Transportes Pacífico con Comercial Andes; solución propia, la hoja no la trae)
    u3-operaciones-bancarias.js
    u4-garantias.js
    u5-titulos-credito.js     (puntos 1-9 del apunte de Gaspar; al final, Profundización (Sandoval))
    u6-letra-cambio.js        (punto 10 del apunte de Gaspar; al final, Profundización (Sandoval))
    u7-pagare-factura.js      (punto 11 del apunte de Gaspar; factura y factoring sin número; al final,
                              Profundización (Sandoval); descuento y factoring: pendiente)
    u8-mercado-valores-1.js   (puntos 1-6 de «Mercado de valores» del apunte de Gaspar)
    u9-mercado-valores-2.js   (puntos 7.1-7.7 de «Mercado de valores»; caso Almacenes París: pendiente,
                              no está en el apunte)
    u10-mercado-valores-3.js  (puntos 7.8-9 de «Mercado de valores» del apunte de Gaspar)
    casos.js                  unidad especial de casos (tipo:'casos'): un caso por sección, con ficha
                              (ver «Casos vistos en clases»)
  dipr/                       (activa: true desde la tanda 4; plan en docs/plan-dipr.md)
    materia.js                unidades pg1–pg6 (Parte General) y pe1–pe10 (Parte Especial); las sin archivo
                              se ven como «Próximamente». Ids pg*/pe*, numero = orden en la página (pg6 es la 4)
    pg1-introduccion.js       caps. 1-2 del apunte oficial (nociones, sectores, fuentes, CDIPr y su reserva); al final,
                              programa 1.4, evolución del DIPr (Villarroel, pp. 38-43, 184-187 y 457-460)
    pg2-norma-conflicto.js    programa 2.1-2.3 e introducción a 2.4 (norma de conflicto, tratados y lex mercatoria, factores
                              de conexión, críticas al método; Villarroel, caps. III-IV)
    pg3-reenvio-calificacion.js  programa 2.4.1-2.4.2 (reenvío y calificación; Villarroel, caps. V-VI)
    pg6-cuestion-previa-conflicto-movil.js  programa 2.4.3-2.4.6 (cuestión previa, dépeçage, plurilegislativos y
                              problemas temporales; Villarroel, caps. VII-VIII)
    pg4-derecho-extranjero-excepciones.js  programa 2.5-2.6 (derecho extranjero, orden público y fraude a la ley;
                              Villarroel, caps. IX-XII)
    pg5-metodo-material-policia.js  programa 3-4 (método material y normas de policía; clase 12; Villarroel,
                              caps. XIII-XIV)
    pe1-estatuto-personal.js  cap. 3, I-II (estatuto personal: tesis sobre el art. 15 CC; lex societatis)
    pe2-estatuto-real.js      cap. 3, III (estatuto real, art. 16 CC, conflicto móvil, art. 955)
    pe3-matrimonio.js         cap. 3, IV (matrimonio transfronterizo: arts. 80-84 LMC, art. 135 CC)
    pe4-sucesion.js           cap. 3, V (sucesión: art. 955 CC, arts. 148-149 COT, art. 998 CC, testamento)
    pe5-forma-contratos.js    cap. 3, VI-VII (forma de los actos, art. 17 CC; contratos internacionales,
                              art. 113 CCom, CISG y Principios de La Haya)
    pe6-responsabilidad.js    cap. 3, VIII (responsabilidad civil: arts. 167-168 y 323 CDIPr, Rivas Nielsen)
    pe7-competencia.js        cap. 4 (competencia judicial internacional: inmunidad, sumisión, Holzmann con
                              Gainsborg, art. 134 COT extrapolado, arts. 318-326 y 394 CDIPr, Tompkins)
    pe8-eficacia.js           cap. 5 (reconocimiento, exequátur arts. 243-251 CPC, apostilla y legalización)
    pe9-arbitraje-1.js        cap. 6, I-VIII (arbitraje comercial internacional: LACI, CNY, ámbito, principios,
                              acuerdo arbitral)
    pe10-arbitraje-2.js       cap. 6, IX-XII (competencia arbitral, derecho aplicable al fondo, nulidad y ejecución)
  licencia-profesional/       (activa: true desde la tanda 1; plan en docs/plan-licencia-profesional.md)
    materia.js                acento negro (colorOscuro gris claro); unidades c1-c12, sen1-sen2 (Común), bus1-bus2 (A2)
                              y cam1-cam3 (A4); las sin archivo, «Próximamente». numero = orden en la página
    c1-definiciones.js        cap. 1, pp. 13-26 (generales, vía y vehículo)
    c2-via.js                 cap. 2, pp. 29-39 (uso de la vía, velocidad, adelantar, virar, estacionar,
                              preferencia, emergencias, hechizos, peatones)
    c3-documentos-luces.js    pp. 40-43 y 45-48 (documentos, permiso, revisión técnica, SOAP, luces, elementos)
    c6-conductor.js           pp. 99-132 (capacidades, alcohol, drogas, fatiga, salud, distracción, riesgos
                              laborales, ergonomía, cargas)
    c7-infracciones.js        pp. 133-140 (delitos, infracciones y multas, suspensión, alcohol, responsables)
```

## Plan de trabajo (seguir siempre este orden)
1. **Leer antes de tocar.** Leer este archivo y el archivo que se va a cambiar. No reescribir
   archivos enteros si basta con editar una parte.
2. **Un cambio por vez.** Cada pedido toca solo lo necesario. No "mejorar" de paso otras
   unidades ni el motor.
3. **Contenido vs. motor.** El contenido va en `materias/`. Solo se toca `motor/` si el
   cambio sirve para todas las materias; en ese caso, probar al menos dos unidades.
4. **No romper el progreso guardado.** No cambiar `id` de unidades, secciones ni
   interactivos; no borrar ni reordenar preguntas ni términos del glosario. Para corregir
   una pregunta, editar su texto en el mismo lugar. Para agregar, al final.
5. **Fuentes.** Todo dato nuevo debe venir del material entregado. Si hay dudas o
   contradicciones en el material, se marcan en la página (callout amarillo) en vez de elegir.
6. **Verificar** (ver al final): consola sin errores, la unidad abre, el chat responde,
   celular a 390 px sin desborde horizontal.
7. **Entregar.** En una rama propia (`materia/<id>`, `actualizacion/<id>-<tema>`,
   `motor/<tema>`), commit con mensaje claro, push y pull request hacia `main`. No trabajar
   directo en `main`: GitHub Pages publica desde ahí. Solo si la sesión no puede hacer push
   (por ejemplo, el chat de claude.ai), entregar un zip con los archivos cambiados y sus
   carpetas, para copiarlos encima del repo.
8. **Actualizar este archivo** si cambia la estructura o se cierra un pendiente.

## Fuentes y colaboración
- Los apuntes, programas, formularios y lecturas van en `apuntes/<id-materia>/` en el computador
  de cada uno. Esa carpeta y los PDF/Word están en `.gitignore`: **nunca** se suben (el repo es
  público). Al repo solo va la síntesis.
- Comandos del proyecto para Claude Code (en `.claude/skills/`):
  - `/nueva-materia <id> "<Nombre>"`: crea una materia desde `apuntes/<id>/`.
  - `/actualizar-materia <id> [unidades y material]`: agrega material nuevo sin romper el progreso.
  - `node .claude/skills/actualizar-materia/verificar.js <id>`: revisa ids, secciones y que lo ya
    publicado siga intacto respecto de `HEAD`.
  - `/importar-preguntas <id> <unidad>`: genera con NotebookLM (`notebooklm-py`, cuenta de Google
    secundaria) un cuestionario difícil, lo revisa contra el apunte y agrega al final las preguntas
    que sirvan. Los JSON y hojas de revisión quedan en `apuntes/<id>/notebooklm/` (no se suben).
  - `/verificar-navegador <id> [unidades] [anchos]`: revisa la materia en el navegador automático
    (`revisar.mjs` con el ejecutor de la skill `browser-automation`): perfil de prueba, consola, todas las
    vistas, secciones, ejemplos y pestañas, una respuesta, chat, desborde a 390 px y capturas (claro/oscuro).
- Cambios al `motor/` (por ejemplo, modo oscuro) van en un pull request separado de los de contenido.

## Pendientes conocidos
- Licencia profesional: el libro dice que hay un examen teórico por clase de licencia (Anexo, p. 337), pero no da el
  número de preguntas, el tiempo ni el puntaje mínimo: 20 preguntas, 35 minutos y 18 correctas quedan «por confirmar»
  hasta tener preguntas tipo o el material de la escuela. No hay cuestionario oficial de CONASET conocido.
- Licencia profesional: el libro es de agosto de 2022; revisar en cada tanda si cita normas que una ley posterior
  entregada por el usuario cambió (callout amarillo). Las marcas «Sólo licencias Clases …» salen del índice; en el
  cuerpo casi no se leen como texto: confirmarlas en las páginas de cada tanda.
- Licencia profesional: prioridad entre temas, pendiente hasta que el usuario se inscriba en una escuela.
- Licencia profesional / c7: el libro califica «detener o estacionar en puentes, túneles, cuestas, curvas o cruces» como
  grave (n.° 10, p. 134) y como menos grave (n.° 23, p. 137), y «detener en doble fila» como grave (n.° 26, p. 135) y
  menos grave (n.° 9, p. 136) (callout). No se preguntó la calificación salvo para preguntar qué dice el libro.
- Licencia profesional / c7: el libro da la tolerancia de 5 km/h para denunciar excesos de velocidad (p. 137) pero no
  dice cómo se combina con los tramos de exceso (hasta 10, 11-20, más de 20 km/h).
- Licencia profesional / c6: el libro usa «gramos por mil» para los límites legales de alcohol (p. 103) y «g/l» en la
  tabla de efectos (p. 104); no califica dosificaciones de 0,3 o menos.
- DIPr / pg1: «Evolución del DIPr» (programa 1.4) no está en el apunte oficial: sale del manual. Lukas y Tomás remontan
  los estatutos al siglo XVI; el manual, a los siglos XIII-XV (pp. 186 y 459) (callout). Lukas y Tomás listan cuatro ámbitos del DIPr (agregan nacionalidad y condición de los extranjeros); el oficial, tres sectores (callout).
- DIPr / Parte General: falta la clase 3 del curso. «Ordenamientos
  plurilegislativos» (2.4.5) casi no está en el material: la sección de pg6 trae solo menciones del manual (callout).
- DIPr / pg2: ninguna fuente define «normas atributivas y sustantivas» (programa 2.1): se leyó como norma de conflicto y
  norma material (nota en la página). Lukas y Tomás presentan el «falso conflicto» como fundamento de Milliken v. Pratt;
  según la clase 2, fue la ley del lugar de celebración y el falso conflicto es de Currie (callout).
- DIPr / pg3: Lukas y Tomás dicen que la doctrina estima que Chile rechaza el reenvío; el manual y la clase 6, que la
  aceptación jurisprudencial sigue vigente. El resultado de Bartholo difiere entre Lukas y Tomás (lex fori) y la clase 4
  (lex causae) (callouts).
- DIPr / pg6: el manual dice que Chile suscribió y no ratificó la Convención Interamericana sobre Normas Generales
  (p. 87) y que no la ha suscrito ni ratificado (p. 145) (callout).
- DIPr / pg5: la fórmula «interviene un servicio público o autoridad del foro» es de Loussouarn y Bourel según la clase 12
  y de Lerebours-Pigeonnière según el manual (p. 169). La clase 12 y el manual tratan las normas laborales y de consumo como
  de policía; el apunte oficial (párrs. 418-420) dice que no lo son automáticamente (callouts). La pauta del ejercicio de la
  clase 12 no está en el material: la solución de la página es propia (callout).
- DIPr / pg4: Villarroel extiende el convenio con Uruguay (1984) a todo derecho extranjero; según Lukas y Tomás, el
  profesor discrepa. Derecho extranjero inaccesible: mayor probabilidad (clase 10 y manual) o lex fori y equidad (Lukas y
  Tomás). La clase 10 pone a Duncker contra la casación por ley extranjera mal interpretada; el manual (p. 123), a favor
  (callouts).
- DIPr / pe1: condición jurídica de los extranjeros, pendiente. Lukas y Tomás atribuyen la tesis dominante sobre el
  art. 15 a Villarroel y otros autores; el oficial, a la doctrina tradicional y a Gesche. Sobre la capacidad, hablan
  de un «efecto sustancial» que el oficial no recoge (callouts).
- DIPr / pe2: Lukas y Tomás escriben «Moreno Litón»; el oficial, «Fiscal con Moreno, Melitón Jaime» (callout). Sus
  pasajes sobre muebles en tránsito y su tabla del CDIPr sobre concesiones y servidumbres no se usaron.
- DIPr / pe3: el apunte oficial fecha la sentencia del TC (Vera e Ibars, Rol 7.774-2019) el 4 de junio de 2020 en el
  texto y el 25 de junio de 2020 en la nota 64 (callout). Lukas y Tomás citan una «Ley 18.101» que no se usó.
- DIPr / pe7: el apunte oficial fecha Marlex en 2007 en el párr. 580 y el 28 de julio de 2008 (Rol 2026-2007) en el
  párr. 475 y la nota 236 (callout).
- DIPr / pe8: el apunte oficial fecha la Convención de Panamá en 1976 (párr. 652) y en 1975 (párr. 565). El párr. 645
  dice que no se reconoce la sentencia si los tribunales chilenos eran competentes; los párrs. 659-660 llaman a eso
  interpretación restrictiva y dicen que la amplia es la más recurrente (callouts).
- DIPr / pe9: el apunte oficial describe las directrices IBA sobre conflictos de intereses con listas «verdes, naranjas
  o rojas» y luego con una «lista amarilla» intermedia (párr. 707, callout).
- U1 3.8.4.2: las diapositivas/apuntes de clase atribuyen la crítica a la propuesta de Jackson al Banco
  Central y la ABIF; el apunte completo, al Banco Central y la CMF (callout amarillo en la página).
- U7: descuento y factoring (clase de profesora invitada; falta material). La edición de
  Sandoval que tenemos (2005) no trata estos temas.
- U9: caso Almacenes París (no está en el apunte).
- Casos: Chispas (al parecer se vio en clases, pero no está en ninguno de los dos apuntes completos;
  falta confirmar en qué materia) y D&S/Falabella (D&S no está en los apuntes; Falabella aparece una
  vez en el de Gaspar). No se publican hasta tener material.
- Casos / Azul Azul: el apunte dice que la Corte Suprema confirmó, con fallo ejecutoriado, la obligación
  de OPA. No se pudo confirmar en una fuente externa: según CNN Chile (oct. 2026), Clark apeló a la Corte
  Suprema, pero la nota no dice qué resolvió (callout amarillo). La multa de 65.000 UF a Clark que menciona
  esa nota es la del caso Sartor (CMF, Res. N° 11.869 de 2025).
- Casos / Navarrete: el apunte dice que se sancionó a los tres hermanos por revelación e inducción; la CMF
  sancionó al director por uso y por infringir su deber de reserva, y a sus hermanas por no abstenerse
  (callout amarillo). El apunte escribe «Ibercap»; la CMF, «Invercap».
- Casos / Chang: el apunte dice que Malta denegó la extradición por falta de tratado y de reciprocidad; según
  El Dínamo (2018), la apelación se rechazó por defectos de la documentación (callout amarillo).
- Casos / Blanco y Negro: el apunte llama «Gabriel Restle» al director que vendió y fecha el caso en 2020;
  la CMF (nov. 2019) nombra a Gabriel Ruiz-Tagle y estados financieros al 31 de marzo de 2018 (callout
  amarillo). La pregunta de NotebookLM ya publicada (Mosa, sección Navarrete) dice «Restle» en su
  explicación: no se cambió para no alterar una pregunta publicada.
- Casos / La Polar: el apunte ubica el fallo de la Corte Suprema contra PwC «hacia 2020»; el Poder Judicial
  cita una sentencia de 3 de septiembre de 2021 (rol 8.429-2018). Nota en la página.
- U3 3.2/3.3.2: el apunte de Goldenberg incluye a los directores entre los relacionados del art. 84 N°2
  (crédito permitido en condiciones no más favorables) y, a la vez, el N°4 prohíbe «en ningún caso» el
  crédito a directores y a sociedades en que participen. No se hicieron preguntas sobre ese cruce.
- Casos / Cencosud (tarjeta Jumbo Más): el apunte dice que la comisión subió de $190 a $490 y que se devolvieron
  «$400 de exceso» a más de dos millones de tarjetahabientes; según el Sernac, pasó de $460 a $990 desde marzo de 2006
  y los afectados fueron unos 608 mil o 700.486. El apunte no da el año (Corte Suprema, 24 de abril de 2013, según el
  Sernac) y las fuentes revisadas no mencionan el Costanera Center (callout amarillo). La tarjeta de la U1
  (`cc-proconsumidor`) repite las cifras del apunte; no se cambió.
- U8: número de la Ley Fintech (el apunte dice 21.521 y 21.236).
- U9/U10: numeración del delito de información falsa y de oferta sin registro (arts. 59 A / 62 a);
  el apunte completo mantiene la contradicción.
- U6 10.5.1.4: el apunte transcribe el art. 10 Ley 18.092 (la cláusula que exime al librador del pago «se tendrá
  por no escrita»), pero al explicarlo dice que el título «vale cero» / «no hay letra» (callout amarillo).
- U7 11.2.2: el art. 102 N° 3 que transcribe el apunte dice que, sin lugar de pago, se paga en el lugar de expedición;
  al explicarlo agrega «el domicilio del suscriptor o el lugar de expedición» (callout amarillo).
- U7 11.4: el art. 29 Ley 18.092 que transcribe el apunte dice que el endoso hecho por el endosatario en cobro «sólo
  produce los efectos propios del endoso en cobranza»; el ejercicio del apunte dice que quien lo recibe es «nadie».
  No se hicieron preguntas nuevas sobre ese cruce.
- U10: el apunte ubica el período de bloqueo en el «art. 16 LMV» y no dice si los 30 días son
  corridos o hábiles.

## Próximas tareas (cada una en una conversación nueva)
Cada tarea es un pull request propio. Al empezar: `git checkout main && git pull`, leer este archivo y
la sección de la tarea, y crear la rama indicada. Las tareas C-contenido y E son de contenido; C-motor
y D son de `motor/` (PR separados, como pide «Fuentes y colaboración»).

### C. «Preguntas de examen» en la barra lateral
Objetivo: una vista con los temas que los profesores dijeron que preguntarían (notas al pie
«Pregunta de examen» de ambos apuntes), cada uno con una pregunta tipo para responder.
- **Datos:** campo opcional `examen` en una pregunta (normalmente oral):
  `examen: { profesor: 'Gaspar', nota: 'Nota al pie del punto 7.3' }`. Marcar una pregunta ya
  publicada se hace en su mismo lugar (no cambia su id); las preguntas tipo nuevas, al final.
- **C-motor** (rama `motor/preguntas-examen`): **lista.** `verificar.js` ignora `examen` al comparar
  (informa «se marca como pregunta de examen») y falla si falta `examen.nota`. Vista `#/examen`
  («Preguntas de examen» en la barra lateral, ícono `diana`), agrupada por unidad, con tema, profesor,
  nota, estado y botones para responder cada una o todas.
- **C-contenido** (rama `actualizacion/financiamiento-preguntas-examen`): **lista.** 13 notas al pie
  (Goldenberg 1; Gaspar 9, 18, 19, 33, 35, 39, 40, 43, 44, 49, 50 y 51) → 14 preguntas marcadas:
  u1-q28 y u1-q48 (tasas y su cálculo), u9-q37 (art. 54), las orales de 9 casos y 2 orales nuevas al
  final de U6 (lugar de pago «se indica, no se estipula» y vale vista). Para buscar notas en otra materia:
  `pdftotext -layout` + `grep -i -n "examen"`, tabla nota ↔ pregunta y mostrarla antes de editar.

### D. Otras mejoras recomendadas (motor, una por PR)
1. **Seguir donde quedé** (`motor/seguir-donde-quede`): **lista.** La última sección abierta por su ruta se
   guarda por unidad en `datos.ultima` del perfil (`almacen.js`; entra en exportar/importar y se borra al
   reiniciar). Botón «Seguir: …» en el inicio (la más reciente de la materia) y al entrar a la unidad sin
   elegir sección (si no es la primera). Funciona en diapositivas y en lista.
2. **Índice fijo en la vista de lista** (`motor/indice-lista-fijo`): **lista.** En «Ver todo como lista» el
   índice compacto queda fijo bajo la cabecera (`fijarIndiceLista` en `app.js`, `.nav-indice.fijo` en
   `estilos.css`) y muestra la sección que se está leyendo («dónde estoy», «N de M», barra de avance y la
   pestaña de su grupo). Los saltos a secciones y subsecciones dejan el título bajo el índice (`--margen-fijo`).
3. **Barra lateral más liviana** (`motor/lateral-compacta`): **lista.** «% dominio · N preguntas» y la barra
   se ven solo en la unidad abierta; en las demás, en el `title` (al pasar el mouse). El detalle completo
   sigue en «Mi progreso».
4. **Revisión en navegador reproducible** (`.claude/skills/verificar-navegador/`): **lista.** Skill
   `/verificar-navegador` con el script `revisar.mjs` (ver «Verificar antes de subir»).
5. **Guía rápida** (`motor/guia-rapida`): **lista.** `tutorial.js` (ver «Estructura»). `revisar.mjs` la salta
   al crear el perfil de prueba.
6. **Mapa de avance en el inicio** (`motor/mapa-avance`): **lista.** Entre «Dominio de la materia» y «Unidades»,
   «Tu avance por unidad» (`mapaAvance` y `radialAvance` en `app.js`, `.mapa-*` y `.rad-*` en `estilos.css`).
   Arriba, un gráfico radial con un eje por unidad numerada (la de casos queda fuera): dominio (relleno) y %
   leído (punteado), grilla y anillos de 40 % y 75 % como circunferencias (la figura de datos sigue con lados
   rectos), con fondo suave rojo bajo 40 % y verde sobre 75 % (`.rad-zona`), y al lado «Para reforzar» / «Lo manejas» / «Sin empezar»; tocar
   un eje o una unidad abre su detalle. Abajo, «Detalle por unidad» (parte cerrado en cada visita): una fila
   por unidad con un cuadrito por sección (sin empezar, leída sin practicar, débil, en proceso, lo manejo;
   mismos umbrales que «Mi progreso»), filtros (por empezar, en proceso, con temas débiles, lo manejo; el
   elegido se recuerda en `localStorage`, `ed:filtro-mapa`) y, al abrir la fila, la lista de secciones con su
   estado, «Siguiente: …» (la primera débil o sin practicar) y «Practicar la unidad».

### G. Derecho Internacional Privado y mejoras de carga
**Antes de empezar, leer `docs/plan-dipr.md`**: qué material se necesita (`apuntes/dipr/`), el orden de los
pull requests (materia por tandas en `materia/dipr`; skeleton, carga en paralelo y PWA en ramas `motor/…`
separadas) y el diagnóstico de la carga (hoy las unidades se cargan en serie antes de mostrar nada).
Al cerrar cada etapa, marcarla como **lista** en ese archivo.

### H. Licencia profesional Clases A2 y A4
**Antes de empezar, leer `docs/plan-licencia-profesional.md`**: decisiones ya tomadas (acento negro con
`colorOscuro`, activa desde la tanda 1, simulacro con y sin volver atrás, señales SVG), unidades por bloque y orden
de los PR. Rinde en enero–febrero de 2027: primero el contenido y el simulacro. Al cerrar cada etapa, marcarla como
**lista** en ese archivo.
**Material por llegar** (cuando el usuario lo entregue, seguir el punto 2 del plan):
- Preguntas tipo o cuestionarios (de municipios u otras fuentes públicas) → `apuntes/licencia-profesional/preguntas-tipo/`,
  con `fuentes.md` (de dónde salió cada uno). Sirven para confirmar el formato del examen y los temas.
- Material de la escuela de conductores (aún no inscrito) → `apuntes/licencia-profesional/escuela/`, junto con qué temas
  pesan más: con eso se reordenan las tandas pendientes.

### F. Logo y favicon en SVG (motor, `motor/logo-favicon`)
Pendiente. Por ahora la cabecera mantiene el punto amarillo (`.marca .punto`). Antes de empezar, leer
`docs/logo-y-favicon.md`: la balanza con libro abierto se descartó porque se parece al logo del CADe UC, y
las tres variantes con § no convencieron. Mostrar opciones en capturas y esperar la elección antes de editar.

### E. Preguntas para las subsecciones de los casos (contenido, en 4 tandas)
Objetivo: que cada subsección de `casos.js` con contenido propio tenga al menos una pregunta en
«Comprueba lo que leíste». Hoy casi todas las preguntas de un caso están en la subsección general:
la revisión de #56 encontró unas 40 subsecciones sin preguntas en los 16 casos («Hechos», «Problema
jurídico», «Cómo se resolvió», «Por qué importa en la materia» y otras propias de cada caso). En U1–U10
todas las subsecciones hoja tienen preguntas.
- **Tandas** (un PR por tanda, en el orden de `casos.js`; rama `actualizacion/financiamiento-casos-preguntas-<N>`):
  1. Cofisa, Cencosud / tarjeta Jumbo Más, Inverlink, Howey.
  2. Azul Azul, Aurus, Sartor, Crisis subprime.
  3. Chang, Clínica Las Condes, Piñera/LAN, Cascadas.
  4. La Polar, Videla/Cencosud, Blanco y Negro, Navarrete/CAP.
- **Pasos:**
  1. Correr `/verificar-navegador financiamiento` con `VN_UNIDADES=casos` y tomar del aviso
     `subseccionesSinPreguntas` las de la tanda. «Contexto (fuente externa)» no lleva preguntas (es fuente
     externa, no materia del curso).
  2. Por subsección faltante, una pregunta (alternativas o V/F; si el caso se presta, relacionar) con un
     dato de «Lo que dice el apunte»: apunte completo de Gaspar; Cencosud, apunte de Goldenberg (3.14.2).
     Revisar cada dato contra el apunte. No preguntar por datos marcados con callout amarillo (contradicciones
     de «Pendientes conocidos») salvo para preguntar justamente qué dice el apunte.
  3. **Mostrar la tabla subsección ↔ pregunta y esperar el visto bueno antes de editar.**
  4. Agregar al final del arreglo `preguntas` de `casos.js`, con `seccion` y `sub`. No tocar las ya publicadas
     (tampoco mover sus `sub`).
  5. Verificar: `verificar.js financiamiento` («Todo bien») y `/verificar-navegador` con `VN_UNIDADES=casos`
     (las subsecciones de la tanda ya no aparecen en el aviso).
  6. Al cerrar cada tanda, anotarla aquí como **lista**; tras la cuarta, actualizar el «Estado» de «Casos
     vistos en clases».

## Numerar una unidad según el apunte completo y completar sus preguntas
Objetivo: que cada pestaña y subtítulo lleve el número del apunte completo de clases, para estudiar
con el apunte al lado, y que cada subsección tenga preguntas propias en «Comprueba lo que leíste».
Se hace **una unidad por pull request** (numeración + contenido + preguntas juntos), en la rama
`actualizacion/financiamiento-uN-numeracion`, partiendo de `main` actualizado.

**Estado:** U1–U4 listas (apunte de Goldenberg) y U5–U10 listas (apunte de Gaspar). Todas las unidades están numeradas. El índice
de Gaspar tiene dos partes que reinician la numeración: títulos de crédito (1–11: U5 = 1–9 y U6 = 10 Letra de cambio
(confirmados), U7 = 11 Pagaré (confirmado)) y mercado de valores (1–9: U8 = 1–6 (confirmado); U9 = 7.1–7.7 (confirmado); U10 = 7.8–9 (confirmado; el apunte numera «2.6» el período de bloqueo, que va como 9.3)).

1. **Leer el apunte.** Índice con números de página:
   `python -c "import pypdf; r=pypdf.PdfReader('apuntes/financiamiento/<pdf>'); ..."` recorriendo
   `r.outline`. Texto de las páginas de la unidad: `pdftotext -f <ini> -l <fin> -layout <pdf> -`
   (sale en latin1: pasarlo por `iconv -f latin1 -t utf-8`; quitar el pie de página con el nombre).
   Guardar los textos en el scratchpad, nunca en el repo. Leer la unidad actual completa.
2. **Calzar pestañas y puntos.** Hacer una tabla pestaña ↔ puntos del apunte.
   - Si el orden ya coincide, solo se numera. Si no, se reordena para seguir el apunte (el usuario
     eligió esa opción en U1); se pueden crear pestañas nuevas con texto ya publicado.
   - Nunca cambiar el `id` de una sección existente (de él depende la marca de «leída»).
   - Si el cambio es grande o ambiguo, mostrar la tabla y preguntar antes de editar.
3. **Numerar.** En cada sección:
   - `grupo`: el punto principal del apunte (p. ej. `'2. Operaciones bancarias'`).
   - `titulo`: con su número; si junta puntos, un rango: `'2.3.3–2.3.6. Descuento, avales…'`.
   - Subtítulos con `data-sub="<id-unico-en-la-unidad>"` y el número: `<h3>` para el primer nivel
     dentro de la pestaña, `<h4>` para el siguiente. El elemento con `data-sub` debe tener **texto
     corto** (un título), porque ese texto se muestra en el índice y en los grupos del cuestionario.
   - Si el apunte numera mal (números repetidos o saltados), usar el número lógico y dejar una nota
     `<p class="small">En el apunte aparece como …</p>`.
   - Lo que no está en el apunte (p. ej. Sandoval en U5–U7) queda **sin número**, en secciones
     «Profundización (Sandoval)» al final de la unidad, con su fuente.
4. **Completar contenido.** Agregar lo que el apunte trata y la página no, como **síntesis propia**
   (frases cortas, sin copiar párrafos). Contradicciones entre fuentes o dentro del apunte:
   callout amarillo y anotar en «Pendientes conocidos»; un dato del apunte que no cuadra se omite.
5. **Preguntas y glosario existentes.** Asignar `sub` (y cambiar `seccion` si el tema cambió de
   pestaña) **en su mismo lugar**. Los ids de preguntas salen del orden (`uN-q1`…): no mover ni
   borrar. Conviene un script que recorra las líneas `{ tipo: …, seccion: …` en orden, con una
   palabra clave por pregunta para confirmar que cada número es la pregunta esperada.
   Glosario: agregar `"sub"` al término.
6. **Preguntas nuevas.** Al final del arreglo `preguntas` (después de las orales), con `seccion` y
   `sub`, hasta que toda subsección con contenido propio tenga al menos una. Opciones sin «todas las
   anteriores»; explicación con la norma o el ejemplo del apunte. Una oral nueva si hay un tema
   grande sin oral. Términos nuevos del glosario, al final de `glosario`.
7. **Cabecera de la unidad.** Agregar al comentario inicial y a `lecturas` que el orden y la
   numeración siguen el apunte completo de clases.
8. **Verificar.**
   - `node .claude/skills/actualizar-materia/verificar.js financiamiento` (antes del commit compara
     con `HEAD`; después, pasar `main` como segundo argumento). Debe decir «Todo bien»; las preguntas
     que cambian de pestaña solo se informan.
   - En el navegador (skill `verificar-navegador`, con `VN_UNIDADES=uN`): consola sin errores; recorrer
     todas las pestañas y revisar que cada subsección con contenido tenga preguntas (el aviso
     `subseccionesSinPreguntas`); responder alguna; el chat responde un término; 390 px sin desborde.
9. **Entregar.** Commit, push y pull request hacia `main` describiendo numeración, contenido nuevo,
   preguntas y cambios de pestaña. Si `gh pr create` falla (error de GraphQL), crear el PR con
   `gh api repos/<dueño>/<repo>/pulls -f title=… -f head=<rama> -f base=main -F body=@<archivo>`.
   No sobrescribir ramas ya subidas (sin force push).

## Preguntas de razonamiento con NotebookLM
Se generan con `/importar-preguntas <id> <unidad>` (ver `.claude/skills/importar-preguntas/SKILL.md`):
NotebookLM redacta, Claude Code revisa cada dato contra el apunte y agrega solo lo que sirve.

**Estado:** U1 (#12), U2 (#15), U3 (#16), U4 (#18), U5 (#19), U6 (#25), U7 (#26), U8 (#27), U9 (#28), U10 y casos listas. En U4–U10 casi
todo salió repetido (entraron 13 de 26, 2 de 27, 5 de 26, 5 de 26, 8 de 26, 4 de 26 y 3 de 26): conviene más en unidades con pocas preguntas.
En casos (fuente: apunte de Gaspar; Cofisa queda fuera) entraron 6 de 26 y, en la segunda tanda (Howey, Chang,
Clínica Las Condes, LAN, Blanco y Negro), 3 de 26: rinden las que comparan casos entre sí. La clave de NotebookLM
repite «Restle» y atribuye al apunte reglas de nulidad por omitir la OPA que no contiene.
Los quiz se generan con `--difficulty hard` (el nivel más alto de NotebookLM).
Nunca dos pull requests abiertos sobre la misma unidad.
Fuente por unidad (opción `-s`): apunte de Goldenberg para U1–U4; apunte de Gaspar para U5–U10.
Sandoval no está en el cuaderno de NotebookLM.

## Cómo agregar una unidad
1. En `materias/<materia>/materia.js`, la unidad ya está listada; agrégale `archivo: 'uN-nombre.js'`.
2. Crea ese archivo con `Estudio.registrarUnidad({...})`. Copia la forma de `u1-dinero-ley18010.js`:
   - `secciones`: `[{ id, titulo, html }]`. Cada sección es una diapositiva (con «Ver todo como
     lista» se ven todas seguidas). Al final de cada diapositiva aparece «Comprueba lo que leíste»
     con las preguntas cuyo `seccion` es esa sección.
     - `grupo` (opcional): el punto principal del apunte al que pertenece la sección, p. ej.
       `grupo: '1. Dinero'`. Agrupa el índice de pestañas y se muestra sobre el título. El índice es
       compacto (una línea con «dónde estoy» y una barra de avance); al abrirlo, cada `grupo` es una
       pestaña horizontal con sus secciones debajo. Los ejemplos interactivos usan el mismo índice.
       Las secciones siguen el orden y la numeración del apunte completo de clases.
     - Subsecciones: los títulos internos llevan `data-sub` con un id único en la unidad y el número
       del apunte, p. ej. `<h3 data-sub="dinero-funciones">1.1.2. Funciones y naturaleza jurídica</h3>`.
       Se enlazan como `#/u/u1/contenido/dinero/dinero-funciones`.
     - Preguntas y términos del glosario pueden llevar `sub: 'dinero-funciones'` para agruparse
       bajo esa subsección. Agregar `sub` a una pregunta ya publicada no rompe el progreso
       (`verificar.js` lo permite y revisa que el `data-sub` exista).
     El HTML puede usar las clases de estilos.css:
     `card`, `grid`, `grid dos`, `callout` (`yellow`, `red`, `green`), `cita` + `fuente`,
     `tabla`, `norma`, `etiqueta`, `flow` + `node` + `arrow`, `figure.diagrama` con un `<svg>`.
   - `interactivos`: `[{ id, titulo, descripcion, seccion, montar: function (el) {…} }]`.
     El motor los ordena según el orden de su `seccion` y los muestra en dos lugares: dentro de la
     diapositiva de esa sección (antes de «Comprueba lo que leíste») y en la pestaña «Ejemplos
     interactivos», como diapositivas (`#/u/<unidad>/interactivos/<id>`). Como pueden montarse varios
     en la misma página (vista de lista), `montar` debe buscar sus elementos con `el.querySelector`,
     nunca con `document`.
   - `preguntas`, cada una con `seccion` (para la barra de progreso por tema):
     - `{ tipo:'alternativas', enunciado, opciones:[...], correcta: <índice>, explicacion }`
     - `{ tipo:'vf', enunciado, respuesta: true|false, explicacion }`
     - `{ tipo:'relacionar', enunciado, pares:[[izq, der], ...], explicacion }`
     - `{ tipo:'oral', enunciado, puntos:[...], norma }`
     - Cualquiera puede llevar `examen: { profesor, nota }` si los profesores dijeron que lo
       preguntarían; aparece en la vista «Preguntas de examen» (`#/examen`). Marcar una pregunta ya
       publicada no rompe el progreso (`verificar.js` lo permite y exige `nota`).
   - `glosario`: `[{ termino, definicion, fuente, seccion, literal?, alias? }]`.
     - `literal: true` solo si la definición es el texto exacto de la norma o fuente citada
       (se muestra entre comillas). Si es síntesis, no se marca.
     - `alias`: otras formas de nombrar el concepto (siglas, plurales, sinónimos) para que
       el chat lo reconozca: p. ej. `['tmc', 'interes maximo convencional']`.
     - El motor crea solo dos preguntas por concepto (id fijo `uN-g-<termino>-a` y `-d`):
       «¿qué concepto se define así?» y una tarjeta para definir de memoria.
     - El chat responde con la definición del glosario cuando se pregunta «qué es X»,
       «define X», «diferencia entre X e Y» o se escribe solo el concepto.
   - Las opciones se muestran desordenadas; no uses «todas las anteriores».
   - Los `id` de preguntas se generan solos (`u1-q1`, …). No reordenes preguntas ya
     publicadas: el progreso guardado depende del orden. Agrega las nuevas al final.

## Casos vistos en clases
Los casos de una materia van en una **unidad especial**, `materias/<materia>/casos.js`: un caso por
sección. Así heredan diapositivas, «Comprueba lo que leíste», modo oral, repaso y progreso.
1. En `materia.js`, al final de `unidades`:
   `{ id: 'casos', tipo: 'casos', icono: '⚖️', bloque: 'Casos', titulo: 'Casos vistos en clases', archivo: 'casos.js' }`
   (sin `numero`: el motor muestra solo el ícono y el título). En `casos.js`, los mismos campos en
   `Estudio.registrarUnidad({...})`.
2. Cada caso es una sección con `id` fijo (`azul-azul`, `cofisa`…) y un campo `ficha` que dibuja el motor:
   ```js
   ficha: {
     datos: [['Año', '…'], ['Órgano', '…']],                                // filas libres
     enLaMateria: [{ u: 'u9', seccion: 'control', sub: 'ct-opa', nota: '…' }], // dónde se menciona
     fuentes: [{ titulo: '…', url: 'https://…' }]                          // solo links https
   }
   ```
   El motor muestra `datos` como franja al inicio del caso; `enLaMateria` y `fuentes`, al final, en dos
   desplegables cerrados (`<details>`), para no cortar la lectura. En la barra lateral, la unidad
   `tipo: 'casos'` va justo después de «Mi progreso» (el resto de la página sigue el orden de `materia.js`).
   Cada sección nombrada en `enLaMateria` muestra sola un aviso «⚖️ Caso relacionado» con un link
   al caso: no hay que editar las unidades.
3. Contenido de cada caso: primero «Lo que dice el apunte» (con el número del punto); después
   «Contexto (fuente externa)», separado y solo con datos confirmados en la fuente enlazada.
   Imágenes: SVG propios o archivos en `materias/<materia>/casos/img/`, nunca fotos de prensa.
   Sin videos incrustados (servicio externo).
   **Infografías:** SVG en línea dentro de `<figure class="diagrama" style="max-width:440px;margin:16px auto">`
   con `figcaption`, `role="img"` y `aria-label`. Usar `viewBox` de **320 de ancho** y diseño vertical (así
   el texto de 12 px se lee a 390 px) y solo los colores que `estilos.css` adapta al modo oscuro (`#fff`,
   `#eaf4fb`, `#eaf7f0`, `#fff7f7`, `#fff8cc`, `#fffdf0`, `#637386`, `#b9c7d4`; bordes `#1479c9`, `#c9a400`,
   `#20845c`, `#c62828`). Los `marker` llevan id único (`m-<caso>`), porque en «Ver todo como lista» se ven
   todos juntos. Para comparaciones, mejor HTML (`grid dos`, `tabla`, `flow`), que se adapta solo al celular.
   Solo datos del apunte; si el esquema usa cifras de ejemplo, decirlo en el `figcaption`.
4. Preguntas: una oral por caso («Explique el caso X y su importancia en la materia»: hechos,
   problema jurídico, norma, cómo se resolvió, por qué importa) y luego alternativas o V/F.
   Se agregan al final, como en cualquier unidad.
5. `verificar.js` revisa que `enLaMateria` apunte a unidades, secciones y subsecciones existentes
   y que las fuentes sean links https con título.

**Estado (financiamiento):** `casos.js` tiene 16 casos, en el orden de los apuntes: Cofisa, Cencosud / tarjeta
Jumbo Más (`cencosud-jumbo`, Goldenberg 3.14.2; no confundir con `videla`), Inverlink, Howey,
Azul Azul, Aurus, Sartor, Crisis subprime, Chang, Clínica Las Condes, Piñera/LAN, Cascadas, La Polar,
Videla/Cencosud, Blanco y Negro y Navarrete/CAP. Incluye todos los que el apunte de Gaspar marca con la
nota «Pregunta de examen». Cada caso tiene subsecciones `<id>-hechos`, `-problema`, `-decision`,
`-importancia` y `-contexto` (algunos con otras; los prefijos cortos son `clc-`, `lan-` y `byn-`). Las
secciones se pueden reordenar (su `id` no cambia); las preguntas, solo al final. Otros casos mencionados
en el apunte, sin página propia (son ejemplos breves): Real Fondo Capital (7.3), STF (7.6.3.3), Enron
(7.8.2), Arcano (8.3), UDP (6.4, dentro de Subprime). Para las preguntas de NotebookLM:
`/importar-preguntas financiamiento casos`.

## Cómo agregar una materia
1. Agrega una línea en `materias/registro.js`. Con `activa: false` la materia no aparece en la portada
   ni se abre por link; cámbiala a `activa: true` cuando esté lista para compartir.
2. Crea `materias/<id>/materia.js` (copia el de financiamiento) y sus unidades. Campo opcional
   `agradecimiento: 'Gracias a … por …'`: una línea bajo la descripción, en el inicio de la materia.
   `color` es el acento; `colorOscuro` (opcional, también en `registro.js` para la portada) lo reemplaza en modo
   oscuro cuando `color` no se ve sobre fondo oscuro (p. ej. negro). El texto sobre el acento (blanco u oscuro)
   se elige solo.
3. No hay que tocar nada en `motor/`.

## Verificar antes de subir
- Abrir `materia.html?m=<id>` y revisar que no haya errores en la consola.
- Revisar en celular (ancho 390 px).
- Con el navegador automático: usar la skill `verificar-navegador` (`.claude/skills/verificar-navegador/`),
  que corre `revisar.mjs` con el ejecutor de `browser-automation` y devuelve un JSON con `ok`, errores de
  consola, desbordes, ejemplos rotos y avisos de preguntas. Para chequeos puntuales: la página parte sin
  perfil (llenar «Apodo para un perfil nuevo» y pulsar «Crear»; si no, queda en «Cargando…»);
  `page.evaluate` no ve `window.Estudio` (leer el DOM o `localStorage`); esperar con `state: 'attached'`.
  La URL puede ser `file:///…/materia.html?m=<id>#/u/<unidad>/contenido/<sección>`.
- El usuario revisa cada PR en su computador con Live Server (VS Code), en la rama del PR, antes del merge.
  Al entregar, recordarle en qué rama quedó el repo local.
