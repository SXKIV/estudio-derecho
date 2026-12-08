# Plan: Licencia profesional Clases A2 y A4 (`licencia-profesional`)

Estado: **en preparación** (diciembre de 2026). Primera materia no jurídica: el examen teórico de las licencias
profesionales Clase A2 (pasajeros) y Clase A4 (carga). Sirve para probar que la página funciona para cualquier
área. El examen se rinde en enero–febrero de 2027: el orden de los PR prioriza lo que permite estudiar antes.

Cada etapa es un pull request propio. Al cerrarla, marcarla aquí como **lista**.

## 1. Decisiones tomadas (diciembre de 2026)

- **Nombre, firma y colores.** La materia mantiene el nombre «Derecho al Estudio» y la firma «Desarrollado por
  Joaquín Anza Pizarro - Derecho UC - (DT DEPT)». Usa la paleta UC con **acento negro** (`color: '#000000'` en
  `materia.js`). En modo oscuro el negro no se ve: hace falta `colorOscuro` (PR 2).
- **Se activa** (`activa: true`) desde la tanda 1, para estudiar también en el celular.
- **Simulacro con dos modos, a elección al empezar:** «Como el examen oficial» (una pregunta a la vez, sin volver
  atrás) y «Con navegación libre» (grilla para saltar, marcar y volver). Todas las respuestas del simulacro, buenas
  y malas, cuentan en el repaso espaciado (como en Kahoot).
- **Señales en SVG propios**, tomando como referencia las figuras del Manual de Señalización (forma, colores,
  pictograma y código del manual), porque el examen pregunta así (en el de Clase B las preguntas mostraban la
  señal). Si una señal es difícil de dibujar o el trabajo se vuelve muy largo, **consultar antes** de seguir.
- El nombre del campo es `simulacros` (no `examenes`): ya existen el campo `examen` de las preguntas y la vista
  `#/examen` («Preguntas de examen»).

## 2. Material

En `apuntes/licencia-profesional/` (no se sube, como todo `apuntes/`):

| Material | Uso |
|---|---|
| `LIBRO_DEL_NUEVO_CONDUCTOR_PROFESIONAL_02_01_2024.pdf` (CONASET; edición de agosto de 2022, 339 págs., con texto) | Fuente principal. Se cita por capítulo y página: «Libro CONASET, cap. 2, p. 37». |
| `manual-de-señalizacion-de-tránsito/` (CONASET, por capítulos) | Complemento, solo para el significado y la figura de las señales: caps. 2.2–2.4 (verticales), 3.2–3.5 (demarcaciones), 4 (indicaciones de semáforos) y 5.2–5.3 (obras). Es un manual de ingeniería: diseño, programación de semáforos y dimensiones no se usan. |

**Lo que dice el libro sobre el examen:** hay un examen teórico y uno práctico **por cada clase de licencia** a la
que se postula, y dos oportunidades por examen; el teórico se repite en un plazo no superior a 25 días hábiles
(Anexo, pp. 337–338). **No dice** cuántas preguntas tiene, cuánto dura ni el puntaje mínimo: los valores 20
preguntas, 35 minutos y 18 correctas quedan como parámetros con la nota «por confirmar».

### Material por llegar (avisa el usuario cuando lo tenga)

1. **Preguntas tipo y cuestionarios** (de municipios u otras fuentes públicas). CONASET publica solo los manuales;
   no hay cuestionario oficial conocido. Si aparece:
   - Guardarlo en `apuntes/licencia-profesional/preguntas-tipo/` (PDF, foto o texto), con un archivo
     `fuentes.md` que diga de dónde salió cada uno (municipio, página, fecha).
   - En una conversación nueva: «agrega el material de `apuntes/licencia-profesional/preguntas-tipo/`».
   - Uso: confirmar el formato del examen (preguntas, tiempo, mínimo) y ajustar `simulacros`; ver qué temas y qué
     estilo de pregunta aparecen. **No se copian las preguntas**: cada dato se revisa contra el libro y la pregunta
     se redacta de nuevo. Lo que no está en el libro queda pendiente. Nada de PracticaTest ni de otros bancos
     comerciales, ni como base.
2. **Material de la escuela de conductores** (el usuario aún no se inscribe; cada escuela tiene su propio
   cuestionario). Cuando lo tenga:
   - Guardarlo en `apuntes/licencia-profesional/escuela/` y contar el nombre de la escuela solo en la conversación
     (no va a la página).
   - Decir qué temas pesan más según la escuela: con eso se reordenan las tandas que falten.
   - Su contenido se usa solo como síntesis propia y sus preguntas siguen la misma regla del punto 1.

## 3. Unidades (desde el índice del libro)

**Criterio de bloque:** el índice marca algunos subtítulos con «Sólo licencias Clases …». Sin marca → «Común»;
marcado para A2 y A4 a la vez → «Común»; marcado solo para A2 o solo para A4 → se mueve a ese bloque con la nota
«En el libro: cap. X, p. Y»; marcado sin A2 ni A4 → fuera. En el cuerpo del libro esas marcas casi no salen como
texto: cada tanda las confirma leyendo las páginas.

| id | Bloque | Unidad | Libro |
|---|---|---|---|
| c1 | Común | Definiciones | cap. 1, pp. 13–26 |
| c2 | Común | La vía: velocidad, maniobras, preferencia, peatones (incluye vehículos hechizos, A2–A5) | cap. 2, pp. 29–39 |
| c3 | Común | Documentos del vehículo, luces y elementos obligatorios | pp. 40–43 y 45–48 |
| c4 | Común | Mecánica: motor y sistemas | pp. 49–73 |
| c5 | Común | Seguridad activa y pasiva; revisiones | pp. 74–98 |
| c6 | Común | El conductor: alcohol, drogas, fatiga, sueño, medicamentos, distracción; riesgos laborales | pp. 99–132 |
| c7 | Común | Infracciones, delitos y sanciones | pp. 133–140 |
| c8 | Común | Adaptación a la vía: condiciones adversas, noche, autopista, conducción eficiente y preventiva | pp. 141–164 |
| c9 | Común | Siniestros: factores, distancia de detención, grupos vulnerables, responsabilidad | pp. 165–177 |
| c10 | Común | Primeros auxilios e incendio | pp. 178–198 (sin pp. 180–181) |
| c11 | Común | Licencias, requisitos, registros, transporte internacional y proceso de obtención | cap. 3, pp. 203–210 y 214–216; Anexo, pp. 336–338 |
| c12 | Común | Técnicas de conducción (estabilidad y voladizo, A2–A5) y calidad del servicio | cap. 4, pp. 219–233 |
| sen1 | Común | Señales verticales | Anexo, pp. 295–316; Manual, cap. 2 |
| sen2 | Común | Demarcaciones, semáforos y señalización de obras | pp. 317–335; Manual, caps. 3–5 |
| bus1 | A2 | Buses: conducción, seguridad a bordo, trato a pasajeros, movilidad reducida, evacuación | pp. 234–235, 271–277 (sin escolares ni taxis), 199–201 |
| bus2 | A2 | Servicios de pasajeros: jornada laboral, requisitos, otros servicios, Manual ABC, infracciones | pp. 211–213, 278–282, 285–294 (sin taxis ni escolares) |
| cam1 | A4 | Camiones: pesos y dimensiones, cisternas, tijeras, jornada laboral | pp. 43–44, 213, 236–240 |
| cam2 | A4 | Cargas peligrosas (NCh 2190, gas licuado, explosivos) y especiales; actuación en siniestros | pp. 241–252 y 180–181 |
| cam3 | A4 | Carga, estiba, amarre y entoldado | pp. 253–268 |

Fuera del alcance: taxis (A1), transporte de escolares (A3) y acoplamiento (A5).

**Simulacros** (en `materia.js`; valores por confirmar):
```js
simulacros: [
  { id: 'a2', nombre: 'Clase A2', bloques: ['Común', 'A2'], preguntas: 20, minutos: 35, minimo: 18, porConfirmar: true },
  { id: 'a4', nombre: 'Clase A4', bloques: ['Común', 'A4'], preguntas: 20, minutos: 35, minimo: 18, porConfirmar: true }
]
```
Por defecto entran solo alternativas y V/F, sin las preguntas que el motor arma desde el glosario.

**Forma del contenido:** el libro no está numerado. `grupo` lleva el título del libro y cada sección indica sus
páginas. Sin preguntas orales (el examen es cerrado): alternativas, V/F y relacionar (señales, definiciones).
Sin «Profundización» ni agradecimiento de apuntes.

## 4. Orden de trabajo

| # | Rama | Qué | Estado |
|---|---|---|---|
| 1 | `docs/plan-licencia` | Este plan y `CLAUDE.md` | **lista** (#73) |
| 2 | `motor/acento-oscuro` | Campo opcional `colorOscuro` en `materia.js` para el acento en modo oscuro (hoy `--acento` es el mismo en ambos modos). Probar con Financiamiento (sin cambios) y con un acento negro. Hecho: `colorOscuro` en `materia.js` y en `registro.js` (borde de la portada); `--sobre-acento` elige texto blanco u oscuro según el acento. | **lista** (#74) |
| 3 | `materia/licencia-profesional` (tanda 1) | `registro.js` (`activa: true`), `materia.js` (acento negro), c1, c2, c3, c6, c7 | en revisión |
| 4 | `motor/simulacro` | Vista `#/simulacro/<id>` y link en la barra lateral solo si hay `simulacros`; los dos modos; cronómetro con `Date.now()` (como Kahoot) y cierre automático (lo no respondido cuenta como error); veredicto y revisión con explicación y link a la sección; respuestas al repaso espaciado; últimas 20 notas en `datos.simulacros` (entran en exportar/importar; un archivo sin ese campo se sigue importando). `verificar.js` revisa bloques, cantidad de preguntas y mínimo. | |
| 5 | `materia/licencia-profesional` (tanda 2) | bus1, bus2, cam1, cam2, cam3; `simulacros` | |
| 6 | `materia/licencia-profesional` (tanda 3) | c8 a c12 | |
| 7 | `motor/imagen-pregunta` | Campo opcional `imagen` en las preguntas (archivo SVG propio), en práctica, Kahoot y simulacro | |
| 8 | `materia/licencia-profesional` (tanda 4) | sen1 y sen2, SVG en `materias/licencia-profesional/img/senales/` | |
| 9 | `materia/licencia-profesional` (tanda 5) | c4 y c5 (mecánica) | |
| 10 | `motor/portada-areas` | Campo `area` en `registro.js`; la portada agrupa por área sin cambiar cómo se ve Derecho UC; aviso del pie por materia (no material oficial de CONASET) | |
| 11 | `motor/sin-orales` | Ocultar «Simulacro oral», «Preguntas de examen» y el consejo del oral cuando la materia no los tiene | |
| 12 | `skills/importar-preguntas-fuentes` | Fuente por unidad configurable (el libro CONASET con rango de páginas) y `/nueva-materia` sin exigir programa ni formulario fuera de Derecho | |
| 13 | `motor/carga-paralela`, `motor/pwa` | Según `docs/plan-dipr.md` | |

Las tandas 3 a 5 se reordenan si la escuela indica otros temas prioritarios.

## 5. Próximo paso

En una conversación nueva: `git checkout main && git pull`, leer `CLAUDE.md` y este archivo, y seguir el punto 4.
