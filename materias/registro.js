/* Lista de materias disponibles. Para agregar una materia nueva, añade una línea aquí
   y crea la carpeta materias/<id>/ con su materia.js (ver CLAUDE.md). */
window.REGISTRO_MATERIAS = [
  { id: 'financiamiento', nombre: 'Financiamiento de la Empresa', sigla: 'DER010C', descripcion: 'Dinero y crédito, operaciones bancarias, garantías, títulos de crédito y mercado de valores.', color: '#1479c9', activa: true },
  { id: 'dipr', nombre: 'Derecho Internacional Privado', sigla: 'DER012C', descripcion: 'Estatuto personal y real, matrimonio, sucesión, contratos, responsabilidad, competencia, exequátur y arbitraje.', color: '#20845c', activa: true },
  { id: 'licencia-profesional', nombre: 'Licencia profesional Clases A2 y A4', sigla: 'Examen teórico · A2 y A4', descripcion: 'Definiciones, la vía, documentos y luces, el conductor e infracciones. Libro del Nuevo Conductor Profesional (CONASET).', color: '#000000', colorOscuro: '#d7dee6', activa: true },
  { id: 'tributario', nombre: 'Derecho Tributario', descripcion: 'Próximamente.', activa: false }
];
