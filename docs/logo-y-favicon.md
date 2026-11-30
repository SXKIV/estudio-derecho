# Logo y favicon en SVG (pendiente)

Estado: **pendiente.** Mientras tanto, la cabecera de la portada y de cada materia mantiene el punto
amarillo original (`<i class="punto">` en `index.html` y `materia.html`; `.marca .punto` en
`motor/estilos.css`). La página aún no tiene favicon.

## Objetivo
- Un logo propio de «Derecho al Estudio» que reemplace el punto amarillo de la esquina superior izquierda.
- El mismo dibujo como favicon (ícono de la pestaña del navegador).
- Ambos en SVG propio, sin imágenes ni servicios externos, como pide el CLAUDE.md.

## Requisitos técnicos
- **Logo:** SVG en línea dentro de `.marca`, en `index.html` y `materia.html`. Los colores se ponen con
  clases CSS en `estilos.css` (`var(--acento)`, `var(--yellow)`), no con `#hex` sueltos, para que se
  adapte al color de cada materia y al modo oscuro.
- **Favicon:** archivo `motor/logo.svg`, enlazado con
  `<link rel="icon" type="image/svg+xml" href="motor/logo.svg">` en las dos páginas. Un favicon no lee
  las variables CSS de la página: lleva los colores fijos (azul UC `#1479c9`, amarillo `#ffdd00`).
- Debe leerse a **16 px** (pestaña), a unos 34 px (cabecera) y en la cabecera del celular a 390 px
  sin desborde, en modo claro y oscuro.
- Evitar texto `<text>` en el SVG, o probarlo en Windows, Mac y celular: depende de las fuentes
  del sistema.

## Lo que ya se probó (noviembre de 2026)
1. **Balanza amarilla sobre un libro abierto, en un disco azul** (PR #61, cerrado sin fusionar; el
   código quedó en la rama `motor/logo`). Se veía bien a todo tamaño, pero **se parece demasiado al
   logo del Centro de Alumnos de Derecho UC (CADe UC, https://cadeuc.cl/)**: un sello con balanza y
   libro abierto (más una espada). Para no confundirlo con el del CADe, **no usar balanza ni libro
   abierto**, ni juntos ni en un sello o disco parecido. Cambiar solo los colores no basta.
2. **Tres alternativas con el signo §** (no convencieron al usuario):
   - A. Hoja azul con la esquina doblada en amarillo y un § blanco.
   - B. Dos tarjetas superpuestas (azul y amarilla) con un §, por el repaso tipo Anki.
   - C. Cuadrado azul con un § «subrayado» con destacador amarillo.

## Para la próxima conversación
- Mostrar varias ideas como capturas a tamaño grande, de cabecera y de favicon antes de editar el repo
  (por ejemplo, una página de prueba en el scratchpad).
- Revisar que la idea elegida no se parezca a logos de la UC, del CADe ni de otras organizaciones.
- Entregarlo en una rama `motor/logo-favicon`, con logo y favicon en el mismo PR, y actualizar este
  archivo y el CLAUDE.md.
