# Plan: Derecho Internacional Privado (DIPr) y mejoras de carga

Estado: **en preparación** (diciembre de 2026). Financiamiento de la Empresa ya se rindió y aprobó; la
página sirvió para medir el avance, saber qué repasar y ubicar cada tema en su unidad. DIPr es la
segunda materia y sirve de prueba para tres cosas:
- cómo se integra una materia nueva con el motor actual;
- arreglar lo que ya se identificó y mejorar la carga (skeletons, carga más natural);
- preparar una eventual app para Android e iOS.

Cada etapa es un pull request propio. Al cerrarla, marcarla aquí como **lista**.

## 1. Material que se necesita

`/nueva-materia` se detiene si faltan los dos primeros.

| Material | Para qué sirve |
|---|---|
| **Programa del curso** | Unidades y su orden: base de la materia. |
| **Formulario de condiciones y evaluaciones** | Tipo de examen (oral o escrito) y ponderaciones: define qué tipo de preguntas pesa más. |
| **Apuntes completos de clases** | Fuente principal de la síntesis y de la numeración de las pestañas. |
| Diapositivas de los profesores | Complemento y control de contradicciones. |
| Manual o lecturas obligatorias | Secciones de «Profundización», con la fuente indicada. |
| Textos de tratados y normas que usa el curso; sentencias vistas en clases | Citas textuales y unidad de casos. |
| Preguntas de examen de años anteriores (si existen) | Vista «Preguntas de examen» (`examen: { profesor, nota }`). |

Datos que hay que contar al empezar: profesores, sigla, si hay más de un profesor (las unidades llevan
`bloque`) y quién preparó los apuntes (si se agradece, solo con el nombre de pila).

## 2. Dónde dejar el material

En el computador, en `apuntes/dipr/` dentro del repo. Esa carpeta, los PDF y los Word están en
`.gitignore`: **nunca** se suben (el repo es público). No se pegan en el chat. Si un PDF es escaneado
(sin texto seleccionable), avisarlo: hay que pasarlo por OCR antes.

## 3. Orden de trabajo

1. **Ajustar `CLAUDE.md` para varias materias** (rama `docs/plan-dipr`): **lista.** Las reglas de fuentes
   ya no nombran solo los PDF de Financiamiento, y este plan queda enlazado en «Próximas tareas».
2. **Crear la materia** (rama `materia/dipr`): `/nueva-materia dipr "Derecho Internacional Privado"`.
   Primero, la tabla de unidades, fuentes y pendientes; esperar el visto bueno. Construir **por tandas**
   (p. ej. `materia.js` + U1–U3 en el primer PR, luego el resto) para revisar cómodo en Live Server.
   - **Tanda 1: lista** (`materia.js`, `pg1` Introducción y fuentes, `pe1` Estatuto personal y lex societatis,
     `pe2` Estatuto real, `pe3` Matrimonio transfronterizo). Las demás unidades se ven como «Próximamente».
   - **Tanda 2: lista** (`pe4` Sucesión, `pe5` Forma de los actos y contratos internacionales, `pe6` Responsabilidad
     civil; solo apunte oficial, porque los de Lukas y Tomás no cubren esas clases).
   - **Tanda 3: lista** (`pe7` Competencia judicial internacional, `pe8` Eficacia extraterritorial de actos y decisiones
     extranjeras; solo apunte oficial, caps. 4 y 5).
   - **Tanda 4: lista** (`pe9` y `pe10` Arbitraje comercial internacional I y II; solo apunte oficial, cap. 6). Con ella
     queda completa la Parte Especial.
   - **Tanda 5: lista** (rama `materia/dipr-parte-general`: `pg3` Reenvío y calificación, `pg6` Cuestión previa, dépeçage y
     conflicto móvil, `pg4` Derecho extranjero, orden público y fraude a la ley). La unidad 3 se dividió en dos (`pg3` y
     `pg6`) y las siguientes corrieron un número. No llegó apunte oficial de la Parte General: se usan las clases del
     curso (2 y 4–12; falta la 3), los apuntes de Lukas y Tomás y el manual de Villarroel (2ª ed., 2015).
   - **Tanda 6: lista** (rama `materia/dipr-norma-conflicto`: `pg2`, programa 2.1–2.3 e introducción a 2.4).
   - **Tanda 7: lista** (rama `materia/dipr-metodos`: `pg5`, programa 3–4, y «Evolución del DIPr», 1.4, al final de `pg1`).
     Con ella queda completa la Parte General.
   - Después, solo si el manual lo trata: vacíos de la Parte Especial como «Profundización (Villarroel)» (condición
     jurídica de los extranjeros, exhortos).
3. **Mejoras del motor** (una rama `motor/…` por mejora, en paralelo al contenido o después). Ver punto 4.
4. **Activar** DIPr en `materias/registro.js` (`activa: true`): **lista**, con la Parte Especial completa (la Parte
   General se completó después, en las tandas 5 a 7).

Lista de arreglos ya identificados por el usuario: _pendiente de anotar aquí_ (cada uno será un PR de
motor, separado del contenido).

## 4. Carga de la página

**Diagnóstico.** `motor/app.js` (líneas ~108-110) carga `materia.js` y después **todas las unidades una
tras otra, en serie**, antes de mostrar algo distinto de «Cargando…». En Financiamiento son 12 archivos y
~1,1 MB. Cada materia paga ese costo por separado.

Propuestas, de menor a mayor esfuerzo:
1. **Skeleton** (`motor/skeleton`): en vez de «Cargando…», la forma gris de la barra lateral y del inicio.
   Barato; mejora la sensación, no la velocidad.
2. **Carga en paralelo** (`motor/carga-paralela`): pedir todas las unidades a la vez manteniendo el orden
   de registro. Ganancia real con poco código.
3. **Carga diferida** (a evaluar): cargar solo la unidad abierta. Gana más, pero el chat, «Mi progreso»,
   el repaso y el mapa de avance necesitan todas las preguntas: haría falta un índice liviano en
   `materia.js`. Es el cambio más delicado.

## 5. Camino a Android e iOS

- Lo coherente con «sin frameworks ni compilación» es una **PWA** (manifest + service worker):
  se instala desde el navegador en Android y con «Agregar a inicio» en iOS, funciona sin conexión y no
  cambia el contenido.
- Pasar a las tiendas (Google Play, App Store) requiere una herramienta externa (p. ej. Capacitor):
  **consultar antes**, como pide `CLAUDE.md`.
- Cuidados:
  - El service worker no funciona con `file://` (abrir `index.html` directo). La página debe seguir
    funcionando igual sin él.
  - iOS puede borrar el `localStorage` de sitios no instalados: exportar e importar el progreso gana
    importancia (quizá un recordatorio en la página).
  - La app necesita ícono: depende de la tarea F (logo y favicon, `docs/logo-y-favicon.md`).

## 6. Próximo paso

1. ~~Copiar el material en `apuntes/dipr/`.~~ Hecho (mapa de los Materiales I–IV en `apuntes/dipr/indice-materiales.md`).
2. ~~Dar profesores, sigla, tipo de examen y quién hizo los apuntes.~~ Hecho.
3. Anotar en el punto 3 la lista de arreglos identificados.
4. Elegir si se parte por el skeleton y la carga en paralelo (rápidos) o directo con el contenido.
5. En una conversación nueva: `git checkout main && git pull`, leer `CLAUDE.md` y este archivo, y seguir el punto 3.
