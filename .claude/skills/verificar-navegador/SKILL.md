---
name: verificar-navegador
description: Revisa una materia en el navegador automático antes de subir un cambio (perfil de prueba, consola sin errores, todas las vistas y pestañas, una pregunta respondida, chat, 390 px sin desborde, capturas en modo claro y oscuro). Úsala en el paso «Verificar» de cualquier pull request que toque contenido o motor.
argument-hint: <id-materia> [unidades, p. ej. u4,u5] [anchos, p. ej. 390,1280]
arguments: [id]
---

# Revisar la materia `$id` en el navegador

Instrucciones del usuario: $ARGUMENTS

Usa el ejecutor de la skill `browser-automation` (`browser.mjs`, en la carpeta de esa skill) con el
script de esta carpeta. No hay que escribir chequeos nuevos: el script ya hace lo de los PR #40–#55.

## 1. Correr
Desde la raíz del repo (las capturas van al scratchpad, **nunca** al repo):

```bash
VN_UNIDADES=u4,u5 VN_ANCHOS=390 VN_CAPTURAS=<scratchpad>/vn \
node <carpeta-de-browser-automation>/browser.mjs "file:///<ruta-del-repo>/materia.html?m=$id" \
  --wait "#nuevo-perfil" --script .claude/skills/verificar-navegador/revisar.mjs
```

- `VN_UNIDADES`: las unidades que tocó el cambio (ids separados por coma). Sin ella, revisa todas
  (en financiamiento, ~1,5 min a un ancho). Un cambio de **motor** se revisa con al menos dos unidades.
- `VN_ANCHOS`: `390` por omisión (celular). Agrega `1280` si el cambio se ve distinto en el computador.
- `VN_CAPTURAS`: carpeta para las capturas. Sin ella, no hay capturas.
- Bash en Windows: usa rutas con `/` (`C:/Users/...`) en las variables y en el `file:///`.

## 2. Qué revisa
1. Crea un perfil de prueba (la página parte sin perfil y si no, queda en «Cargando…»).
2. Vistas generales: inicio, repaso, Kahoot, simulacro oral, preguntas de examen, glosario y progreso.
3. En cada unidad elegida: **todas** las secciones en diapositivas, cada ejemplo interactivo en su
   pestaña, «Practicar» (abre el repaso inteligente y responde una pregunta) y «Oral».
4. La vista de lista de la primera unidad (índice fijo y desborde a media página).
5. El chat: pregunta «¿Qué es <término>?» con un término del glosario y comprueba que responda con él.
6. Con `VN_CAPTURAS`: inicio, primera sección de cada unidad y vista de lista, por ancho, y el inicio
   y la primera unidad en modo oscuro.

## 3. Leer el resultado
El script devuelve un JSON; además, el ejecutor lista los errores de consola y las peticiones fallidas.
- `ok: true` → sin errores de consola, sin desbordes, sin ejemplos rotos y sin fallas.
- `errores`: mensajes de consola con la ruta donde ocurrieron. Siempre son un problema real.
- `desbordes`: ruta, ancho y hasta 5 elementos que se salen de la pantalla (fuera de tablas o
  contenedores con scroll). Corrígelos antes de subir.
- `interactivosConError`: ejemplos que muestran «Error al cargar el ejemplo» o quedan vacíos.
- `fallas`: algo que no apareció (una sección, el selector de práctica) o el chat no respondió.
- `sinPreguntas` y `subseccionesSinPreguntas`: **avisos**, no errores. Sirven para el paso «cada
  subsección con contenido propio tiene preguntas» al numerar una unidad. Un `<h3>` con `<h4>` hijos no
  se informa. En la unidad de casos, «Contexto (fuente externa)» no lleva preguntas a propósito.
- **Mira las capturas** (léelas con Read) si el cambio es visual: texto cortado, elementos encimados,
  colores que no se adaptan al modo oscuro.

## 4. Informar
En el resumen al usuario y en el pull request: unidades y anchos revisados, `ok`, y cualquier error,
desborde o aviso relevante. Si algo falla, corrígelo y vuelve a correr la revisión.

## Notas técnicas
- `page.evaluate` corre en un mundo aislado: no ve `window.Estudio`. Para un chequeo extra, lee el
  DOM o `localStorage` (`ed:datos:<perfil>`), no el objeto de la app.
- Espera elementos con `state: 'attached'`: una sección fuera de la pantalla no cuenta como visible.
- En el celular, la barra lateral se desliza; una captura justo después de cambiar el ancho puede
  mostrarla a medio cerrar.
- Para un chequeo puntual que el script no cubre, escribe otro script en el scratchpad (mismo formato:
  `export default async function run(page) {…}`) en vez de editar este, salvo que sirva siempre.
