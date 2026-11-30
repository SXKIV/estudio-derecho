/* =========================================================
   revisar.mjs — revisión de una materia en el navegador (skill verificar-navegador).
   Se corre con el ejecutor de la skill browser-automation:
     node <browser-automation>/browser.mjs "file:///<repo>/materia.html?m=<id>" --wait "#nuevo-perfil" \
       --script .claude/skills/verificar-navegador/revisar.mjs
   Opciones por variables de entorno:
     VN_UNIDADES  ids separados por coma (u1,u5,casos). Por omisión, todas las de la barra lateral.
     VN_ANCHOS    anchos de pantalla, p. ej. "390,1280". Por omisión, 390 (celular).
     VN_CAPTURAS  carpeta para capturas PNG (fuera del repo, p. ej. el scratchpad). Sin ella, no hay capturas.
     VN_PERFIL    apodo del perfil de prueba (por omisión, «Revisión»).
   Notas (aprendidas en los PR #40–#55):
     - La página parte sin perfil: hay que crearlo o queda en «Cargando…».
     - page.evaluate corre en un mundo aislado: no ve window.Estudio. Todo se lee del DOM o de localStorage.
     - Esperar con state:'attached' (una sección fuera de la pantalla no cuenta como «visible»).
   Devuelve un resumen JSON; «ok» es true si no hubo errores de consola, desbordes ni ejemplos rotos.
   ========================================================= */
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const env = process.env;
const ANCHOS = (env.VN_ANCHOS || '390').split(',').map(Number).filter(Boolean);
const CAPTURAS = env.VN_CAPTURAS || '';
if (CAPTURAS) mkdirSync(CAPTURAS, { recursive: true });

export default async function run(page) {
  const base = page.url().split('#')[0];
  const r = {
    ok: false, materia: (/[?&]m=([^&#]+)/.exec(base) || [])[1] || '?', anchos: ANCHOS,
    errores: [], desbordes: [], interactivosConError: [], fallas: [],
    sinPreguntas: [], subseccionesSinPreguntas: [], unidades: {}, vistas: {}, chat: null, capturas: []
  };
  let ruta = 'inicio';
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') r.errores.push({ ruta, texto: m.text() }); });
  page.on('pageerror', (e) => r.errores.push({ ruta, texto: String(e) }));

  async function ir(hash, espera) {
    ruta = hash;
    await page.goto(base + '#' + hash);
    if (espera) {
      try { await page.waitForSelector(espera, { state: 'attached', timeout: 10000 }); }
      catch (e) { r.fallas.push({ ruta, texto: 'No apareció ' + espera }); return false; }
    }
    await page.waitForTimeout(60);
    return true;
  }
  async function captura(nombre) {
    if (!CAPTURAS) return;
    const p = join(CAPTURAS, nombre + '.png');
    await page.screenshot({ path: p });
    r.capturas.push(p);
  }
  // Si la página es más ancha que la pantalla, nombra los elementos que se salen (fuera de contenedores con scroll).
  async function revisarDesborde(ancho) {
    const d = await page.evaluate(() => {
      if (document.documentElement.scrollWidth <= innerWidth) return null;
      const fuera = [];
      for (const el of document.querySelectorAll('body *')) {
        const b = el.getBoundingClientRect();
        if (!b.width || b.right <= innerWidth + 1) continue;
        let p = el.parentElement, recortado = false;
        while (p && p !== document.body) { if (getComputedStyle(p).overflowX !== 'visible') { recortado = true; break; } p = p.parentElement; }
        if (recortado) continue;
        const clase = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).join('.') : '';
        fuera.push(el.tagName.toLowerCase() + clase + ' «' + (el.textContent || '').trim().slice(0, 40) + '»');
        if (fuera.length >= 5) break;
      }
      return { scrollWidth: document.documentElement.scrollWidth, fuera };
    });
    if (d) r.desbordes.push({ ruta, ancho, ...d });
  }
  const textos = (sel) => page.$$eval(sel, (xs) => xs.map((x) => x.textContent.trim()));
  const ids = (sel) => page.$$eval(sel, (xs) => xs.map((x) => x.dataset.item));

  // 1. Perfil de prueba
  await page.waitForSelector('#nuevo-perfil', { state: 'attached' });
  await page.fill('#nuevo-perfil', env.VN_PERFIL || 'Revisión');
  await page.click('#f-perfil button');
  await page.waitForSelector('#lateral a.lat-link', { state: 'attached' });
  // Al crear el primer perfil se abre la guía rápida (motor/tutorial.js): se salta para seguir.
  if (await page.$('.guia')) await page.click('.guia-saltar');
  await page.evaluate(() => localStorage.setItem('estudio-vista-contenido', 'diapositivas'));
  const todas = (await page.$$eval('#lateral a.lat-link[href^="#/u/"]', (as) => as.map((a) => a.getAttribute('href').split('/')[2])));
  const unidades = env.VN_UNIDADES ? env.VN_UNIDADES.split(',').map((s) => s.trim()).filter(Boolean) : todas;
  for (const u of unidades) if (!todas.includes(u)) r.fallas.push({ ruta: 'lateral', texto: 'La unidad ' + u + ' no está en la barra lateral' });

  for (const ancho of ANCHOS) {
    await page.setViewportSize({ width: ancho, height: ancho < 600 ? 800 : 900 });

    // 2. Vistas generales
    for (const [hash, espera] of [['/inicio', 'h1'], ['/repaso', '#rep'], ['/kahoot', '#k-ir'], ['/oral', '#or'], ['/examen', 'h1'], ['/glosario', '#g-lista'], ['/progreso', '.tabla']]) {
      const bien = await ir(hash, espera);
      r.vistas[hash] = bien ? 'ok' : 'falla';
      await revisarDesborde(ancho);
    }
    await ir('/inicio', 'h1'); await captura('inicio-' + ancho);

    // 3. Cada unidad: secciones (diapositivas), ejemplos, practicar, oral
    for (const u of unidades) {
      const info = { secciones: 0, interactivos: 0, respondio: false, oral: null };
      if (!(await ir('/u/' + u, '.tabs'))) continue;
      const secs = await ids('#cuerpo-unidad .ni-lista a[data-item]');
      info.secciones = secs.length;
      for (const [k, s] of secs.entries()) {
        if (!(await ir('/u/' + u + '/contenido/' + s, '#sec-' + s))) continue;
        if (k === 0) await captura(u + '-' + ancho);
        await revisarDesborde(ancho);
        if (ancho !== ANCHOS[0]) continue; // el contenido se revisa una vez; los otros anchos, solo el desborde
        const comp = await page.$eval('#comprueba', (c) => c.textContent).catch(() => '');
        if (/todavía no tiene preguntas propias/.test(comp)) r.sinPreguntas.push(u + ' › ' + s);
        // Subsecciones «hoja»: un <h3> seguido de <h4> hijos no cuenta (sus preguntas van en los hijos).
        const subs = await page.$$eval('#sec-' + s + ' [data-sub]', (els) => {
          const nivel = (x) => (/^H[1-6]$/.test(x.tagName) ? +x.tagName[1] : 9);
          return els.filter((e, i) => !(els[i + 1] && nivel(els[i + 1]) > nivel(e))).map((e) => e.textContent.trim());
        });
        const grupos = await textos('#comprueba .comprueba-grupo b');
        const faltan = subs.filter((t) => !grupos.includes(t));
        if (subs.length && faltan.length) r.subseccionesSinPreguntas.push({ seccion: u + ' › ' + s, subsecciones: faltan });
        const rotos = await textos('#sec-' + s + ' .int-cuerpo');
        if (rotos.some((t) => /Error al cargar el ejemplo/.test(t))) r.interactivosConError.push(u + ' › ' + s);
      }
      // Ejemplos interactivos (pestaña), uno por uno
      if (await ir('/u/' + u + '/interactivos', '#cuerpo-unidad')) {
        const ints = await ids('#cuerpo-unidad .ni-lista a[data-item]');
        info.interactivos = ints.length;
        for (const i of ints) {
          if (!(await ir('/u/' + u + '/interactivos/' + i, '#int-' + i))) continue;
          await revisarDesborde(ancho);
          const t = await page.$eval('#int-' + i + ' .int-cuerpo', (c) => c.textContent).catch(() => '');
          if (/Error al cargar el ejemplo/.test(t) || !t.trim()) r.interactivosConError.push(u + ' › ejemplo ' + i + (t.trim() ? '' : ' (vacío)'));
        }
      }
      // Practicar: abrir «Alternativas» (o, si no hay, «Repaso inteligente») y responder una pregunta.
      // No se parte del repaso: puede tocar primero una de «Relacionar», que no se responde con un clic.
      if (await ir('/u/' + u + '/practicar', '.modo')) {
        await revisarDesborde(ancho);
        const alternativas = page.locator('.modo[data-modo="alternativas"]');
        const hayAlt = !/^0 /.test((await alternativas.locator('span').last().textContent().catch(() => '0 ')) || '0 ');
        await (hayAlt ? alternativas : page.locator('.modo[data-modo="srs"]')).click();
        try {
          await page.waitForSelector('#caja-q', { state: 'attached', timeout: 5000 });
          const alt = page.locator('#caja-q .alt').first();
          if (await alt.count()) await alt.click(); else await page.locator('#caja-q #ver').click({ timeout: 5000 });
          await page.waitForSelector('#caja-q .explicacion', { state: 'attached', timeout: 5000 });
          info.respondio = true;
          await revisarDesborde(ancho);
        } catch (e) { r.fallas.push({ ruta, texto: 'No se pudo responder una pregunta: ' + e.message.split('\n')[0] }); }
      }
      // Oral
      if (await ir('/u/' + u + '/oral', '#cuerpo-unidad')) {
        info.oral = (await page.locator('#caja-o').count()) ? 'ok' : 'sin preguntas orales';
        await revisarDesborde(ancho);
      }
      r.unidades[u + (ANCHOS.length > 1 ? '@' + ancho : '')] = info;
    }

    // 4. Vista de lista (primera unidad revisada): índice fijo y desborde
    if (unidades.length) {
      await page.evaluate(() => localStorage.setItem('estudio-vista-contenido', 'lista'));
      if (await ir('/u/' + unidades[0], '#cuerpo-unidad section.seccion')) {
        await page.evaluate(() => scrollTo(0, document.body.scrollHeight / 2));
        await page.waitForTimeout(200);
        await revisarDesborde(ancho);
        r.vistas['lista ' + unidades[0] + '@' + ancho] = await page.$eval('.nav-indice .ni-donde', (e) => e.textContent.trim()).catch(() => 'sin índice');
        await captura('lista-' + unidades[0] + '-' + ancho);
      }
      await page.evaluate(() => localStorage.setItem('estudio-vista-contenido', 'diapositivas'));
    }
  }

  // 5. Chat: preguntar por un término del glosario (de la primera unidad revisada que tenga términos)
  await ir('/glosario', '#g-lista');
  let termino = null;
  for (const u of unidades) {
    await page.selectOption('#g-uni', u).catch(() => {});
    termino = await page.$eval('#g-lista .glosa h3', (h) => h.textContent.trim()).catch(() => null);
    if (termino) break;
  }
  if (termino) {
    await page.click('.chat-burbuja');
    const antes = await page.locator('.chat-msgs .msg').count();
    await page.fill('#chat-in', '¿Qué es ' + termino + '?');
    await page.press('#chat-in', 'Enter');
    await page.waitForFunction((n) => document.querySelectorAll('.chat-msgs .msg').length >= n + 2, antes, { timeout: 5000 }).catch(() => {});
    const resp = await page.$$eval('.chat-msgs .msg', (ms) => (ms[ms.length - 1] || {}).textContent || '');
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    r.chat = { pregunta: termino, respondeConElTermino: norm(resp).includes(norm(termino)), respuesta: resp.trim().slice(0, 160) };
    if (!r.chat.respondeConElTermino) r.fallas.push({ ruta: 'chat', texto: 'El chat no respondió con «' + termino + '»' });
    await page.click('#chat-x').catch(() => {});
  }

  // 6. Modo oscuro: captura del inicio y de la primera unidad
  if (CAPTURAS) {
    await page.setViewportSize({ width: ANCHOS[0], height: ANCHOS[0] < 600 ? 800 : 900 });
    await ir('/inicio', 'h1');
    await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
    await captura('inicio-oscuro-' + ANCHOS[0]);
    if (unidades.length) { await ir('/u/' + unidades[0], '.tabs'); await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark')); await captura(unidades[0] + '-oscuro-' + ANCHOS[0]); }
    await page.evaluate(() => document.documentElement.removeAttribute('data-theme'));
  }

  r.ok = !r.errores.length && !r.desbordes.length && !r.interactivosConError.length && !r.fallas.length;
  return r;
}
