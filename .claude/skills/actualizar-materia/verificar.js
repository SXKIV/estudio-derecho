/* Verificación de una materia (sin navegador). Uso, desde la raíz del repo:
     node .claude/skills/actualizar-materia/verificar.js <id-materia> [ref-git]
   - Carga materia.js y todas sus unidades como lo haría la página.
   - Revisa ids, secciones referenciadas, respuestas correctas y términos repetidos.
   - Si se da una ref de git (por defecto HEAD), comprueba que las preguntas, términos e
     interactivos que ya existían sigan intactos y en el mismo orden (no romper el progreso). */
const fs = require('fs'), vm = require('vm'), path = require('path'), { execSync } = require('child_process');

const id = process.argv[2]; const ref = process.argv[3] || 'HEAD';
if (!id) { console.error('Falta el id de la materia. Ej.: node verificar.js financiamiento'); process.exit(2); }
const dir = path.join('materias', id);
let fallas = 0; const falla = m => { fallas++; console.log('  ✗ ' + m); };

function cargar(leer) {
  const unidades = []; let materia = null;
  const ctx = { Estudio: { registrarMateria: m => { materia = m; }, registrarUnidad: u => unidades.push(Object.assign({ secciones: [], preguntas: [], glosario: [], interactivos: [] }, u)) }, console, Number, Math, Date };
  vm.createContext(ctx);
  const codigoMateria = leer(path.join(dir, 'materia.js'));
  if (codigoMateria == null) return null;
  vm.runInContext(codigoMateria, ctx);
  for (const meta of materia.unidades.filter(u => u.archivo)) {
    const codigo = leer(path.join(dir, meta.archivo));
    if (codigo != null) vm.runInContext(codigo, ctx, { filename: meta.archivo });
  }
  return { materia, unidades };
}

const actual = cargar(p => fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : (falla('no existe ' + p), null));
if (!actual) process.exit(1);
let anterior = null;
try { anterior = cargar(p => { try { return execSync(`git show ${ref}:${p.split(path.sep).join('/')}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { return null; } }); } catch (e) { anterior = null; }

const reg = fs.readFileSync(path.join('materias', 'registro.js'), 'utf8');
if (!reg.includes(`id: '${id}'`)) falla(`materias/registro.js no tiene la materia '${id}'`);

const terminos = {};
for (const meta of actual.materia.unidades) {
  const u = actual.unidades.find(x => x.id === meta.id);
  if (meta.archivo && !u) { falla(`${meta.id}: el archivo ${meta.archivo} no registró la unidad`); continue; }
  if (!u) { console.log(`· ${meta.id}: sin archivo (aparece como «Próximamente»)`); continue; }
  console.log(`· ${u.id}: ${u.secciones.length} secciones, ${u.preguntas.length} preguntas, ${u.glosario.length} conceptos, ${(u.interactivos || []).length} interactivos`);
  const secs = new Set();
  u.secciones.forEach(s => { if (secs.has(s.id)) falla(`${u.id}: sección repetida '${s.id}'`); secs.add(s.id); });
  [...u.preguntas, ...u.glosario, ...(u.interactivos || [])].forEach(x => { if (x.seccion && !secs.has(x.seccion)) falla(`${u.id}: '${x.enunciado || x.termino || x.id}' apunta a la sección inexistente '${x.seccion}'`); });
  // Subsecciones: títulos con data-sub="<id>" dentro del html de cada sección (ids únicos en la unidad).
  const subsDe = {}; const subsVistas = new Set();
  u.secciones.forEach(s => {
    subsDe[s.id] = new Set();
    for (const m of String(s.html || '').matchAll(/data-sub="([^"]+)"/g)) {
      if (subsVistas.has(m[1])) falla(`${u.id}: subsección repetida '${m[1]}'`);
      subsVistas.add(m[1]); subsDe[s.id].add(m[1]);
    }
  });
  u.preguntas.forEach((q, i) => {
    if (!q.seccion) falla(`${u.id}-q${i + 1}: sin sección`);
    if (q.sub && subsDe[q.seccion] && !subsDe[q.seccion].has(q.sub)) falla(`${u.id}-q${i + 1}: 'sub: ${q.sub}' no existe en la sección '${q.seccion}' (falta data-sub="${q.sub}")`);
    if (q.tipo === 'alternativas' && !(q.correcta >= 0 && q.correcta < q.opciones.length)) falla(`${u.id}-q${i + 1}: 'correcta' fuera de rango`);
    if (q.tipo === 'relacionar' && !(q.pares && q.pares.length >= 2)) falla(`${u.id}-q${i + 1}: 'relacionar' necesita al menos 2 pares`);
    if (q.examen !== undefined && !(q.examen && typeof q.examen.nota === 'string' && q.examen.nota.trim())) falla(`${u.id}-q${i + 1}: 'examen' sin 'nota' (p. ej. examen: { profesor: 'Gaspar', nota: 'Nota al pie del punto 7.3' })`);
    if (q.tipo === 'vf' && typeof q.respuesta !== 'boolean') falla(`${u.id}-q${i + 1}: 'vf' sin respuesta true/false`);
  });
  const ints = new Set(); (u.interactivos || []).forEach(x => { if (ints.has(x.id)) falla(`${u.id}: interactivo repetido '${x.id}'`); ints.add(x.id); });
  u.glosario.forEach(g => { if (g.sub && subsDe[g.seccion] && !subsDe[g.seccion].has(g.sub)) falla(`${u.id}: término '${g.termino}' con 'sub: ${g.sub}' que no existe en la sección '${g.seccion}'`); });
  u.glosario.forEach(g => { const k = g.termino.toLowerCase(); if (terminos[k]) falla(`término '${g.termino}' repetido en ${terminos[k]} y ${u.id}`); terminos[k] = u.id; });
  const a = anterior && anterior.unidades.find(x => x.id === u.id);
  if (a) {
    // Cambiar 'seccion' o 'sub' (reordenar el contenido según el apunte) o marcarla como pregunta de
    // examen ('examen') no altera el id ni el progreso: se ignora al comparar, pero se informa.
    const sinSub = q => q && JSON.stringify(Object.assign({}, q, { sub: undefined, seccion: undefined, examen: undefined }));
    a.preguntas.forEach((q, i) => { const n = u.preguntas[i]; if (n && JSON.stringify(q.examen) !== JSON.stringify(n.examen)) console.log(`  · ${u.id}-q${i + 1}: ${n.examen ? 'se marca como pregunta de examen' : 'deja de ser pregunta de examen'}`); });
    a.preguntas.forEach((q, i) => { const n = u.preguntas[i]; if (n && q.seccion !== n.seccion) console.log(`  · ${u.id}-q${i + 1}: pasa de la sección '${q.seccion}' a '${n.seccion}'`); });
    a.preguntas.forEach((q, i) => { if (sinSub(q) !== sinSub(u.preguntas[i])) falla(`${u.id}-q${i + 1}: una pregunta que ya existía cambió o se movió (rompe el progreso guardado)`); });
    a.glosario.forEach(g => { if (!u.glosario.some(h => h.termino === g.termino)) falla(`${u.id}: se borró o renombró el término '${g.termino}'`); });
    (a.interactivos || []).forEach(x => { if (!ints.has(x.id)) falla(`${u.id}: se borró el interactivo '${x.id}'`); });
    a.secciones.forEach(s => { if (!secs.has(s.id)) console.log(`  ! ${u.id}: ya no existe la sección '${s.id}' (solo se pierde su marca de «leída»; justifícalo en el commit)`); });
  }
}
// Fichas de casos (campo 'ficha' de una sección): enLaMateria debe apuntar a unidad, sección y
// subsección existentes; las fuentes deben ser links https con título.
for (const u of actual.unidades) {
  for (const s of u.secciones.filter(x => x.ficha)) {
    const f = s.ficha;
    (f.enLaMateria || []).forEach(r => {
      const du = actual.unidades.find(x => x.id === r.u);
      const ds = du && du.secciones.find(x => x.id === r.seccion);
      if (!ds) return falla(`${u.id}/${s.id}: la ficha apunta a '${r.u}/${r.seccion}', que no existe`);
      if (r.sub && !String(ds.html || '').includes(`data-sub="${r.sub}"`)) falla(`${u.id}/${s.id}: la ficha apunta a la subsección '${r.sub}', que no está en '${r.u}/${r.seccion}'`);
    });
    (f.fuentes || []).forEach(x => { if (!/^https:\/\//.test(x.url || '') || !x.titulo) falla(`${u.id}/${s.id}: fuente sin título o sin link https (${x.url || 'sin url'})`); });
    (f.datos || []).forEach(p => { if (!Array.isArray(p) || p.length !== 2) falla(`${u.id}/${s.id}: cada fila de 'datos' debe ser [etiqueta, valor]`); });
  }
}

console.log(fallas ? `\n${fallas} problema(s).` : `\nTodo bien${anterior ? ' (comparado con ' + ref + ')' : ''}.`);
process.exit(fallas ? 1 : 0);
