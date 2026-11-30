/* Unidad 2 — Otros contratos sobre dinero o crédito: mutuo, crédito sindicado, covenants,
   apertura de crédito, depósito y cuentas corrientes.
   Fuentes: diapositivas y apuntes de clases del Prof. Goldenberg.
   Orden y numeración de las secciones (4.1.1 … 4.4.4): los del apunte completo de clases del Prof. Goldenberg. */
(function () {
  var fmt = function (n, d) { return Number(n).toLocaleString('es-CL', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };

  Estudio.registrarUnidad({
    id: 'u2', numero: 2, bloque: 'Prof. Goldenberg', profesor: 'Goldenberg',
    titulo: 'Contratos sobre dinero o crédito',
    resumen: 'El mutuo civil y mercantil, el crédito sindicado con sus covenants y eventos de incumplimiento, la apertura de crédito, el depósito (regular, irregular y mercantil) y las cuentas corrientes mercantil y bancaria.',
    lecturas: 'Diapositivas «Unidad 1: Dinero y operaciones relativas al dinero», parte «Otros contratos sobre dinero o crédito», y apuntes de clases (Prof. Goldenberg). El orden y la numeración de las secciones siguen el apunte completo de clases.',

    /* ---------------- Glosario (definiciones del material) ---------------- */
    glosario: [
      {"termino": "Mutuo", "definicion": "Contrato en que una de las partes entrega a la otra cierta cantidad de cosas fungibles con cargo de restituir otras tantas del mismo género y calidad.", "fuente": "Art. 2196 CC", "seccion": "mutuo", "sub": "mutuo-civil", "literal": true, "alias": ["prestamo de consumo", "mutuo mercantil"]},
      {"termino": "Tantundem", "definicion": "Otras tantas cosas del mismo género y calidad que debe restituir el mutuario o el depositario irregular.", "fuente": "Apuntes de clases", "seccion": "mutuo", "sub": "mutuo-civil"},
      {"termino": "Teoría de lo accesorio", "definicion": "Criterio para calificar como mercantil un acto no enumerado en el art. 3° CCom: es mercantil si accede a una actividad mercantil principal.", "fuente": "Apuntes de clases", "seccion": "mutuo", "sub": "mutuo-civil", "alias": ["teoria de los accesorios"]},
      {"termino": "Crédito sindicado", "definicion": "Contrato único de financiamiento en que concurren varios acreedores con términos, tasas y covenants comunes; cada uno aporta y cobra su porción (obligación mancomunada).", "fuente": "Apuntes de clases", "seccion": "sindicado", "sub": "sind-concepto", "alias": ["sindicado", "creditos sindicados"]},
      {"termino": "Banco agente", "definicion": "Banco que estructura el crédito sindicado, actúa como interlocutor único con el deudor y recibe y distribuye los pagos a prorrata.", "fuente": "Diapositivas y apuntes", "seccion": "sindicado", "sub": "sind-sujetos", "alias": ["agente de credito"]},
      {"termino": "Agente de garantías", "definicion": "Mandatario de todos los acreedores para constituir, custodiar, administrar y ejecutar las garantías del crédito.", "fuente": "Diapositivas y apuntes", "seccion": "sindicado", "sub": "sind-sujetos", "alias": ["security agent"]},
      {"termino": "Intercreditor agreement", "definicion": "Convenio entre los acreedores del sindicato que regula sus relaciones internas: quórums, waivers, aceleración, ejecución de garantías y compartición de pagos.", "fuente": "Diapositivas y apuntes", "seccion": "sindicado", "sub": "sind-intercreditor", "alias": ["convenio entre acreedores"]},
      {"termino": "Cláusula de compartición", "definicion": "Obliga al banco que recibe un pago superior a su prorrata a repartir el exceso con los demás miembros del sindicato.", "fuente": "Apuntes de clases", "seccion": "sindicado", "sub": "sind-intercreditor", "alias": ["sharing clause", "sharing"]},
      {"termino": "Covenant", "definicion": "Obligación de hacer o de no hacer con que el acreedor controla el riesgo durante la vida del crédito, ya que no tiene derechos políticos en la empresa.", "fuente": "Diapositivas y apuntes", "seccion": "covenants", "alias": ["covenants"]},
      {"termino": "Evento de incumplimiento", "definicion": "Hecho pactado que permite al acreedor acelerar el crédito: mora, infracción de covenants, cross-default, cambio de control, insolvencia o efecto material adverso.", "fuente": "Diapositivas, unidad 1", "seccion": "covenants", "alias": ["event of default", "eventos de incumplimiento"]},
      {"termino": "Cross-default", "definicion": "Evento de incumplimiento que se activa si el deudor incumple otra obligación financiera, aunque esté al día en este crédito.", "fuente": "Apuntes de clases", "seccion": "covenants", "alias": ["incumplimiento cruzado", "cross default"]},
      {"termino": "Cláusula de aceleración", "definicion": "Faculta al acreedor, ante un incumplimiento, a declarar vencido el crédito y exigir de inmediato todo el saldo.", "fuente": "Apuntes de clases", "seccion": "covenants", "alias": ["aceleracion"]},
      {"termino": "Efecto material adverso", "definicion": "Cláusula general que permite acelerar ante cualquier circunstancia que empeore sustancialmente la posición del acreedor; es ambigua y litigiosa.", "fuente": "Apuntes de clases", "seccion": "covenants", "alias": ["mae", "mac", "material adverse effect"]},
      {"termino": "Período de cura", "definicion": "Plazo pactado (típicamente 10, 15 o 30 días) para que el deudor corrija una falta antes de que el acreedor pueda acelerar.", "fuente": "Apuntes de clases", "seccion": "covenants", "alias": ["cure period"]},
      {"termino": "Waiver", "definicion": "Dispensa o autorización de los acreedores para que el deudor realice un acto prohibido por los covenants.", "fuente": "Apuntes de clases", "seccion": "covenants", "alias": ["dispensa"]},
      {"termino": "Apertura de crédito", "definicion": "Contrato por el que el banco se obliga a otorgar crédito al cliente en la forma convenida (aceptación o suscripción de documentos, descuento, pagos a terceros o abono en cuenta corriente). Su objeto es el crédito en forma genérica, disponible al solo requerimiento del cliente.", "fuente": "Diapositivas, unidad 1", "seccion": "apertura"},
      {"termino": "Comisión de disponibilidad", "definicion": "La que paga el cliente en la apertura de crédito por mantener los fondos a su disposición, los use o no.", "fuente": "Apuntes de clases", "seccion": "apertura", "sub": "ap-cliente"},
      {"termino": "Depósito", "definicion": "Contrato en que se confía una cosa corporal a una persona que se encarga de guardarla y de restituirla en especie.", "fuente": "Art. 2211 CC", "seccion": "deposito", "sub": "dep-intro", "literal": true, "alias": ["deposito regular", "deposito mercantil"]},
      {"termino": "Depósito irregular", "definicion": "Depósito de dinero que no se hace en arca cerrada cuya llave tiene el depositante: se presume que se permite emplearlo y el depositario debe restituir otro tanto en la misma moneda.", "fuente": "Art. 2221 CC", "seccion": "deposito", "sub": "dep-irregular"},
      {"termino": "Cuenta corriente mercantil", "definicion": "Contrato bilateral y conmutativo por el cual una de las partes remite a otra o recibe de ella en propiedad cantidades de dinero u otros valores, sin aplicación a un empleo determinado ni obligación de tener a la orden una cantidad o un valor equivalente, pero a cargo de acreditar al remitente por sus remesas, liquidarlas en las épocas convenidas, compensarlas de una sola vez hasta concurrencia del débito y crédito y pagar el saldo.", "fuente": "Art. 602 CCom", "seccion": "ccm", "sub": "ccm-definicion", "literal": true, "alias": ["ccm"]},
      {"termino": "Remesa", "definicion": "Cada envío de dinero o valores que una parte hace a la otra en la cuenta corriente mercantil; mientras el contrato está vigente no es un crédito exigible.", "fuente": "Arts. 602 y 605 CCom", "seccion": "ccm", "sub": "ccm-definicion", "alias": ["remesas"]},
      {"termino": "Cuenta corriente bancaria", "definicion": "Contrato a virtud del cual un banco se obliga a cumplir las órdenes de pago de otra persona hasta concurrencia de las cantidades de dinero que hubiere depositado en ella o del crédito que se haya estipulado.", "fuente": "Art. 1° DFL 707", "seccion": "ccb", "literal": true}
    ],

    secciones: [
      {
        id: 'mutuo', grupo: '4. Otros contratos sobre dinero o crédito', titulo: '4.1.1–4.1.2. Mutuo civil y mutuo mercantil',
        html: `
<h3 data-sub="mutuo-civil">4.1.1. El mutuo civil</h3>
<div class="cita">«El mutuo o préstamo de consumo es un contrato en que una de las partes entrega a la otra cierta cantidad de cosas fungibles con cargo de restituir otras tantas del mismo género y calidad.»<span class="fuente">Art. 2196 CC</span></div>
<div class="grid dos">
  <div class="card"><h4 style="margin-top:0">Naturaleza</h4><ul><li><b>Real</b>: se perfecciona con la entrega.</li><li><b>Unilateral</b>, aunque puede ser sinalagmático imperfecto (la oveja enferma que contagia al rebaño del mutuario obliga a indemnizar).</li><li><b>Principal.</b></li><li>En general <b>oneroso</b>, pero puede pactarse la gratuidad por escrito.</li></ul></div>
  <div class="card"><h4 style="margin-top:0">Partes y objeto</h4><ul><li><b>Mutuante</b> (presta) y <b>mutuario</b> (recibe y restituye el <i>tantundem</i>). Puede haber pluralidad (créditos sindicados).</li><li>Objeto: cosas <b>fungibles</b> (dinero, acciones, mercaderías).</li><li>Si es <b>dinero</b>, rige la <b>Ley 18.010</b>; si es otra cosa fungible, el CC o el CCom.</li></ul></div>
</div>
<h4>¿Civil o mercantil?</h4>
<p>El mutuo no está en el art. 3° del Código de Comercio, así que se aplica la <b>teoría de lo accesorio</b>: se mira la actividad del <b>mutuario</b>. El carbón prestado a una empresa de transporte para su locomotora es mutuo mercantil; las ovejas que pide el profesor a su madre para comérselas, civil, y para su restaurante, mercantil. Importa, entre otras cosas, para las garantías.</p>
<h3 data-sub="mutuo-mercantil">4.1.2. El mutuo mercantil (arts. 795 y ss. CCom)</h3>
<h4 data-sub="mutuo-restitucion">4.1.2.1. Restitución</h4>
<p>Primero se está a lo pactado. En silencio, el préstamo por <b>tiempo indeterminado</b> es exigible <b>10 días después de reclamada</b> la restitución (<span class="norma">art. 795</span>). Si el plazo no está bien determinado, el <b>juez lo fija prudencialmente</b> según los términos del contrato, la operación a la que se destinó y las circunstancias de las partes (<span class="norma">art. 796</span>). Ejemplo de clase: las ovejas se devolverán «cuando el mutuario tenga hambre».</p>
<h4 data-sub="mutuo-intereses">4.1.2.2. Intereses</h4>
<p>A diferencia del mutuo civil, el mercantil es <b>oneroso por naturaleza</b>, por el principio de lucro del derecho comercial. Los intereses de los arts. 798 a 800 son <b>remuneratorios</b>: el precio por usar la cosa ajena.</p>
<table class="tabla">
<tr><th>Materia</th><th>Regla</th></tr>
<tr><td>Onerosidad</td><td>La gratuidad <b>no se presume</b>: devenga intereses legales, hoy el interés corriente (art. 798).</td></tr>
<tr><td>Forma</td><td>La estipulación de intereses o la que exonera de pagarlos debe constar <b>por escrito</b>; si no, es ineficaz en juicio (art. 799).</td></tr>
<tr><td>Intereses en dinero</td><td>Siempre en dinero, aunque se presten mercaderías, calculados según el precio corriente del día y lugar de la restitución (art. 800). Si se prestan tres ovejas, el interés no es una cuarta oveja: se valoran las ovejas ese día y sobre ese monto se aplica la tasa.</td></tr>
<tr><td>Mora</td><td>Interés corriente desde que se reclama judicialmente el pago (art. 801).</td></tr>
<tr><td>Anatocismo</td><td>Por demanda judicial o convenio especial, sobre intereses debidos por <b>al menos un año completo</b> (art. 804). Es más favorable al deudor que la Ley 18.010 (30 días).</td></tr>
</table>
<div class="callout yellow"><p><b>Compara el anatocismo:</b> CC, prohibido (art. 1559 N°3) · Ley 18.010, períodos de 30 días o más (art. 9°) · cuenta corriente mercantil, 6 meses o más (art. 617 CCom) · mutuo mercantil, al menos 1 año (art. 804 CCom).</p></div>`
      },
      {
        id: 'sindicado', grupo: '4. Otros contratos sobre dinero o crédito', titulo: '4.1.3. Crédito moderno: estructura y partes',
        html: `
<h3 data-sub="sind-evolucion">4.1.3.1. Evolución: del mutuo simple al crédito sindicado</h3>
<p>El mutuo del Código Civil es bilateral y lineal. Los grandes financiamientos (project finance, adquisiciones) requieren montos que un solo banco no puede o no quiere asumir, por sus <b>límites legales de crédito</b> y sus políticas de riesgo: concentrar mucho en un deudor ataría la solvencia del banco a ese cliente. La solución es el <b>sindicato</b>: varias instituciones (bancos, fondos, aseguradoras) comparten el riesgo a prorrata.</p>
<p>La obligación es <b>mancomunada, no solidaria</b> (la regla general en Chile ante pluralidad de sujetos): cada banco aporta su cuota y solo puede cobrar su porción.</p>
<h3 data-sub="sind-concepto">4.1.3.2. Concepto y naturaleza del crédito sindicado</h3>
<p>Es un <b>contrato único</b> de financiamiento (normalmente una escritura pública) con pluralidad de acreedores y uno o más deudores, con términos, plazos, tasas y covenants comunes. No son varios préstamos negociados por separado (500 con un banco, 200 con otro y 300 con un tercero).</p>
<div class="callout"><p><b>Ejemplo de clase:</b> un proyecto de litio o hidrógeno verde necesita US$1.000 millones. Un banco solo puede aportar 500, pero se ofrece como banco agente e invita a otros bancos y a un fondo a firmar una sola escritura por el total.</p></div>
<h3 data-sub="sind-sujetos">4.1.3.3. Sujetos y roles clave</h3>
<figure class="diagrama">
<svg viewBox="0 0 760 250" role="img" aria-label="Estructura de un crédito sindicado">
  <defs><marker id="fl3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto"><path d="M0,0 L9,3 L0,6 z" fill="#637386"/></marker></defs>
  <g font-family="Inter,Segoe UI,Arial" font-size="13" text-anchor="middle">
    <rect x="20" y="20" width="130" height="44" rx="10" fill="#fff" stroke="#1479c9" stroke-width="2"/><text x="85" y="47" font-weight="800">Banco A</text>
    <rect x="20" y="80" width="130" height="44" rx="10" fill="#fff" stroke="#1479c9" stroke-width="2"/><text x="85" y="107" font-weight="800">Banco B</text>
    <rect x="20" y="140" width="130" height="44" rx="10" fill="#fff" stroke="#1479c9" stroke-width="2"/><text x="85" y="167" font-weight="800">Fondo C</text>
    <rect x="260" y="55" width="200" height="94" rx="12" fill="#eaf4fb" stroke="#1479c9" stroke-width="2"/><text x="360" y="88" font-weight="800">Banco agente</text><text x="360" y="108" fill="#637386">estructura, interlocutor único,</text><text x="360" y="124" fill="#637386">distribuye pagos a prorrata</text>
    <rect x="570" y="55" width="170" height="94" rx="12" fill="#fff" stroke="#1479c9" stroke-width="2"/><text x="655" y="96" font-weight="800">Deudor</text><text x="655" y="116" fill="#637386">empresa o SPV</text>
    <rect x="260" y="185" width="200" height="50" rx="12" fill="#fffdf0" stroke="#e0c200" stroke-width="2"/><text x="360" y="208" font-weight="800">Agente de garantías</text><text x="360" y="225" fill="#637386">mandatario de todos los acreedores</text>
    <line x1="152" y1="42" x2="258" y2="90" stroke="#637386" stroke-width="1.5" marker-end="url(#fl3)"/><line x1="152" y1="102" x2="258" y2="102" stroke="#637386" stroke-width="1.5" marker-end="url(#fl3)"/><line x1="152" y1="162" x2="258" y2="116" stroke="#637386" stroke-width="1.5" marker-end="url(#fl3)"/>
    <line x1="462" y1="102" x2="566" y2="102" stroke="#637386" stroke-width="1.5" marker-end="url(#fl3)"/><text x="514" y="94" fill="#172536">desembolsos</text>
    <line x1="85" y1="186" x2="85" y2="232" stroke="#b9c7d4" stroke-width="1.5"/><text x="85" y="246" fill="#637386">intercreditor agreement</text>
  </g>
</svg>
<figcaption>El intercreditor agreement (4.1.3.5) regula las relaciones entre los acreedores; el deudor casi no participa en él.</figcaption>
</figure>
<table class="tabla">
<tr><th>Rol</th><th>Función</th></tr>
<tr><td><b>Deudor o mutuario</b></td><td>La empresa o el vehículo de propósito especial (<b>SPV</b>) que pide el financiamiento para el proyecto o la adquisición.</td></tr>
<tr><td><b>Banco agente</b></td><td>Normalmente el banco líder: estructura la operación e invita a los demás bancos. Durante la vigencia es el <b>interlocutor único</b> con el deudor y <b>recibe y distribuye los pagos</b> a prorrata. Cobra una comisión de estructuración o de agencia.</td></tr>
<tr><td><b>Agente de garantías</b></td><td><b>Mandatario de los acreedores</b> para constituir, custodiar, administrar y ejecutar las garantías. Existe porque prendas reales exigen entregar la cosa, y no se puede entregar el mismo bien a cinco bancos. A menudo coincide con el banco agente; en operaciones internacionales puede haber uno por jurisdicción.</td></tr>
</table>
<h3 data-sub="sind-desembolso">4.1.3.4. Modalidades de desembolso</h3>
<div class="grid">
  <div class="card"><h4 style="margin-top:0">Único al firmar</h4><p>Cumplidas las condiciones precedentes, todos los bancos desembolsan en un acto. Desde ese día corren intereses sobre el 100% del capital.</p></div>
  <div class="card"><h4 style="margin-top:0">Sucesivos por hitos</h4><p>Cada tramo se libera al acreditar un avance ante el banco agente, que pide a cada banco su prorrata. Así el deudor no paga intereses por dinero inactivo.</p></div>
  <div class="card"><h4 style="margin-top:0">Línea de crédito rotativa</h4><p>Giros según necesidad dentro de un cupo, sin hitos. El cupo baja con cada giro y se repone con los pagos.</p></div>
</div>
<p><b>Ejemplo de clase (carretera concesionada):</b> hito 1, ingenieros; hito 2, movimiento de tierras y pavimento; hito 3, peajes y barreras; hito 4, puesta en marcha, mantención y seguros. Los bancos liberan cada tramo solo cuando el agente verifica el hito anterior.</p>
<h3 data-sub="sind-intercreditor">4.1.3.5. El intercreditor agreement (convenio entre acreedores)</h3>
<p>Contrato paralelo al crédito que vincula solo a los acreedores; el deudor casi no participa. Los bancos son competidores y pueden tener intereses distintos, así que regula:</p>
<ul>
  <li><b>Quórums</b> para modificar el contrato, otorgar <i>waivers</i>, acelerar («tirar la cadena») o ejecutar garantías.</li>
  <li><b>Cláusulas de compartición</b> (<i>sharing</i>): el banco que recibe más de su prorrata debe repartir el exceso entre los demás.</li>
</ul>`
      },
      {
        id: 'covenants', grupo: '4. Otros contratos sobre dinero o crédito', titulo: '4.1.4. Covenants y eventos de incumplimiento',
        html: `
<p>Los <b>covenants</b> son obligaciones de hacer y de no hacer con que el acreedor, que no vota en la empresa, vigila el riesgo durante la vida del crédito y verifica que la situación del deudor no empeore respecto de la que tuvo a la vista al prestar.</p>
<div class="grid dos">
  <div class="card"><h4 style="margin-top:0">Covenants (obligaciones)</h4><ul>
    <li><b>Informar:</b> entregar estados financieros periódicos. Rompe el secreto contable.</li>
    <li><b>Financieros:</b> mantener ratios (EBITDA/deuda, cobertura). Si no se cumplen, hay un evento de incumplimiento.</li>
    <li><b>No endeudarse</b> sobre cierto límite.</li>
    <li><b>No vender activos significativos</b> (los hornos del restaurante).</li>
    <li><b>No cambiar la línea de negocios.</b></li>
    <li><b>No alterar relevantemente la situación financiera.</b></li>
    <li><b>Restringir el reparto de dividendos</b> («primero me paga a mí»).</li></ul></div>
  <div class="card"><h4 style="margin-top:0">Eventos de incumplimiento</h4><ul>
    <li><b>Mora o simple retardo</b> en cualquier pago.</li>
    <li><b>Infracción a covenants.</b></li>
    <li><b>Cross-default:</b> incumplir otro crédito del deudor, aunque esté al día en este (también con deudas laborales).</li>
    <li><b>Cambio de control</b> del deudor: el crédito es <i>intuito personae</i>.</li>
    <li><b>Insolvencia</b>, con el límite de la protección financiera concursal.</li>
    <li><b>Efecto material adverso (MAE/MAC):</b> cualquier circunstancia que empeore sustancialmente la posición del acreedor. Es ambigua y litigiosa (ejemplo: el 11 de septiembre de 2001).</li></ul></div>
</div>
<div class="callout"><p><b>Consecuencia:</b> el acreedor puede <b>acelerar</b> el crédito («tirar la cadena») y exigir todo el saldo. Suele haber un <b>período de cura</b> (10, 15 o 30 días) para corregir faltas menores. Si el deudor necesita hacer algo prohibido, pide un <b>waiver</b> (dispensa), normalmente pagando una comisión.</p></div>
<div class="callout red"><p><b>Límite legal:</b> si el deudor entra en un procedimiento de <b>reorganización concursal (Ley 20.720)</b>, mientras dure la protección financiera concursal los acreedores no pueden acelerar ni ejecutar garantías.</p></div>
<h4>Ejemplos de clase</h4>
<ul>
  <li><b>Cross-default laboral:</b> si el deudor debe un solo sueldo, el banco puede acelerar: los trabajadores cobran antes que el banco y el impago puede paralizar el negocio.</li>
  <li><b>MAE:</b> el profesor solo lo ha visto aplicarse de forma masiva tras el 11 de septiembre de 2001. En el estallido social de 2019 se discutió, pero la banca prefirió reprogramar.</li>
  <li><b>Y2K:</b> a fines de 1999 los créditos incluían el «bug del milenio» como evento de incumplimiento.</li>
</ul>`
      },
      {
        id: 'apertura', grupo: '4. Otros contratos sobre dinero o crédito', titulo: '4.2. Apertura de crédito',
        html: `
<p>El banco <b>se obliga a poner crédito a disposición</b> del cliente en la forma convenida. Es un contrato <b>atípico</b> (no está regulado en detalle) y funciona como <b>contrato marco</b>: cada giro efectivo es una operación de crédito de dinero que se rige por las condiciones ya pactadas, sin negociar cada vez.</p>
<div class="callout"><p><b>Diferencia con el mutuo:</b> el objeto no es una cosa fungible entregada, sino el <b>crédito en forma genérica</b>, disponible al solo requerimiento del cliente.</p></div>
<h3 data-sub="ap-obligaciones">4.2.1. Obligaciones de las partes</h3>
<h4 data-sub="ap-banco">4.2.1.1. Obligaciones del banco</h4>
<p>Obligación de <b>hacer</b>: mantener el crédito disponible desde la firma, aunque el cliente no lo use en meses. Incumple si se niega injustificadamente a un giro solicitado dentro de las condiciones.</p>
<h4 data-sub="ap-cliente">4.2.1.2. Obligaciones del cliente</h4>
<p>No está obligado a usar el crédito ni paga intereses si no gira. En la práctica paga una <b>comisión de disponibilidad</b> (en la tarjeta, la de mantención), aunque no gire nada. Ejemplo de clase: la tarjeta del profesor, con cupo de $5.000.000, no genera intereses si no la usa, pero sí la comisión de mantención mensual.</p>
<h3 data-sub="ap-utilizacion">4.2.2. Forma de utilización del crédito</h3>
<ul><li><b>Abono en cuenta corriente</b> para libre uso.</li><li><b>Pagos a terceros</b> (proveedores) por cuenta del cliente.</li><li><b>Suscripción o aceptación</b> de letras o pagarés por cuenta del cliente.</li><li><b>Descuento</b> de documentos que presenta el cliente (p. ej. facturas a 90 días), cargado al cupo.</li></ul>
<h3 data-sub="ap-caracteristicas">4.2.3. Características</h3>
<table class="tabla">
<tr><th>Característica</th><th>Explicación</th></tr>
<tr><td>Consensual</td><td>Se perfecciona por el consentimiento, aunque en la práctica siempre consta por escrito.</td></tr>
<tr><td>Unilateral o bilateral</td><td>En teoría solo obliga al banco; en la práctica es bilateral por la comisión.</td></tr>
<tr><td>Instantáneo o de tracto sucesivo</td><td>Un giro único futuro o, por regla general, giros parciales en el tiempo.</td></tr>
<tr><td><i>Intuito personae</i></td><td>Se otorga según la persona del cliente, su solvencia y la viabilidad de su negocio (ejemplo de clase: un videoclub hoy no la obtendría; una panadería, quizás sí).</td></tr>
</table>
<h3 data-sub="ap-usos">4.2.4. Usos habituales</h3>
<ul>
  <li><b>Tarjeta de crédito bancaria</b> (uso <b>rotativo</b>): el cupo baja con las compras y se repone con los pagos. Regulada por el Compendio de Normas Financieras del Banco Central.</li>
  <li><b>Financiamiento de proyectos</b> (uso <b>no rotativo</b>): un cupo global disponible por etapas; cada desembolso consume el cupo de forma definitiva.</li>
</ul>`
      },
      {
        id: 'deposito', grupo: '4. Otros contratos sobre dinero o crédito', titulo: '4.3. Depósito mercantil',
        html: `
<h3 data-sub="dep-intro">4.3.1. Introducción</h3>
<div class="cita">«Llámase depósito en general el contrato en que se confía una cosa corporal a una persona que se encarga de guardarla y de restituirla en especie.»<span class="fuente">Art. 2211 CC</span></div>
<p>Será civil o mercantil según la <b>teoría de lo accesorio</b>, o mercantil si es un depósito bancario. El Código de Comercio no lo define; el <span class="norma">art. 807 CCom</span> dice que se constituye «en la misma forma que la comisión», y de ahí se concluye que es <b>consensual</b>. <span class="etiqueta roja">Crítica</span> El profesor y la doctrina lo critican: no se puede custodiar lo que aún no se recibe.</p>
<h3 data-sub="dep-caracteristicas">4.3.2. Características del depósito mercantil</h3>
<ul>
  <li><b>Consensual</b> por regla legal (art. 807), pero necesita la entrega para que la custodia tenga sentido.</li>
  <li><b>Oneroso</b> (<span class="norma">art. 809</span>): retribución pactada o según el uso de la plaza.</li>
  <li><b>Bilateral</b>: el depositante paga y el depositario custodia y restituye.</li>
  <li>El depositario responde de <b>culpa leve</b> (<span class="norma">art. 808</span>).</li>
  <li>Si usa la cosa, <b>pierde el derecho a retribución</b> (<span class="norma">art. 810</span>), según el apunte aun con autorización.</li>
</ul>
<h3 data-sub="dep-comparacion">4.3.3. Comparación: depósito civil y mercantil</h3>
<table class="tabla">
<tr><th>Aspecto</th><th>Depósito civil</th><th>Depósito mercantil</th></tr>
<tr><td>Perfeccionamiento</td><td><b>Real</b> (entrega).</td><td><b>Consensual</b>, porque el art. 807 lo remite a la comisión.</td></tr>
<tr><td>Onerosidad</td><td><b>Gratuito</b> (art. 2219). Si se pacta un cobro, pasa a ser arrendamiento de servicios.</td><td><b>Oneroso</b> (art. 809).</td></tr>
<tr><td>Obligaciones</td><td><b>Unilateral</b> (sinalagmático imperfecto por gastos o perjuicios).</td><td><b>Bilateral.</b></td></tr>
<tr><td>Culpa</td><td><b>Grave</b>: el contrato solo beneficia al depositante (art. 1547 CC).</td><td><b>Leve</b> (art. 808): beneficia a ambas partes.</td></tr>
<tr><td>Uso de la cosa</td><td>Prohibido salvo permiso, que puede presumirse (art. 2220): el auto que se deja a la madre, no al guardia de la universidad. Si se usa sin permiso, se puede terminar el contrato (el encargado del guardarropía que baila con tu chaqueta).</td><td>Si el depositario usa la cosa, <b>pierde el derecho a retribución</b> (art. 810).</td></tr>
</table>
<h3 data-sub="dep-irregular">4.3.4. Depósito irregular (art. 2221 CC)</h3>
<div class="cita">«En el depósito de dinero, si no es en arca cerrada cuya llave tiene el depositante, se presumirá que se permite emplearlo, y el depositario será obligado a restituir otro tanto en la misma moneda.»<span class="fuente">Art. 2221 CC</span></div>
<p>El depositario (típicamente el banco) <b>se hace dueño del dinero</b>, y el depositante tiene un <b>crédito</b> para exigir el <i>tantundem</i>. Por eso, cuando un tercero sustrae fondos de una cuenta por fraude informático, lo que se roba es dinero <b>del banco</b>: cobrar al cliente un seguro antifraude es hacerle asegurar el patrimonio del banco.</p>
<h4 data-sub="dep-irr-mutuo">4.3.4.1. Depósito irregular y mutuo de dinero</h4>
<p><b>Se parecen</b> en que ambos transfieren el dominio, se restituye un <i>tantundem</i> y pueden devengar intereses. <b>Se diferencian</b> en la <b>causa</b> (el mutuo financia; el depósito irregular busca custodia) y en la <b>restitución</b> (el mutuo tiene plazo, y sin pacto se exige a los 10 días; el depósito, a voluntad del depositante, art. 2226, salvo un depósito a plazo).</p>
<h4 data-sub="dep-irr-regular">4.3.4.2. Depósito irregular y depósito regular</h4>
<p><b>Se parecen</b> en la causa de custodia y en que la restitución es a voluntad del depositante. <b>Se diferencian</b> en el <b>objeto</b> (especie o cuerpo cierto, o dinero en arca cerrada, frente a dinero genérico), el <b>dominio</b> (el regular no lo transfiere) y la <b>restitución</b> (en especie frente a un <i>tantundem</i>).</p>
<table class="tabla">
<tr><th></th><th>Mutuo</th><th>Depósito irregular</th><th>Depósito regular</th></tr>
<tr><td>Causa</td><td>Transferir el <b>uso</b> del dinero (financiamiento).</td><td><b>Custodia</b> del dinero, aunque se permita usarlo.</td><td><b>Custodia</b> de una cosa corporal en especie.</td></tr>
<tr><td>¿Se puede emplear?</td><td>Siempre: es el objeto del contrato.</td><td>Se presume que sí (art. 2221).</td><td>Solo con permiso; en lo mercantil, perdiendo la remuneración.</td></tr>
<tr><td>Dominio</td><td>Se transfiere.</td><td>Se transfiere.</td><td>No se transfiere (mera tenencia).</td></tr>
<tr><td>Restitución</td><td>Al plazo; sin pacto, 10 días desde la entrega.</td><td>A voluntad del depositante (art. 2226), salvo pacto (depósito a plazo).</td><td>A voluntad del depositante (art. 2226).</td></tr>
</table>
<p class="small">El profesor menciona el debate de Guzmán Brito sobre si al depósito irregular de dinero se aplica una regla similar a la de las operaciones de crédito de dinero.</p>`
      },
      {
        id: 'ccm', grupo: '4. Otros contratos sobre dinero o crédito', titulo: '4.4.1–4.4.3. Cuenta corriente mercantil',
        html: `
<p>Regulada en los <span class="norma">arts. 602 a 619 CCom</span>. Se usa mucho entre empresas de un mismo grupo y el <b>SII</b> la fiscaliza para que no encubra préstamos.</p>
<h3 data-sub="ccm-origen">4.4.1. Origen</h3>
<p>Nace de la contabilidad de <b>partida doble</b> entre comerciantes que se hacen cargos y abonos continuos y recíprocos. En vez de pagar cada negocio, los ligan en una unidad de relación y al final liquidan, compensan y pagan el saldo. Al anotarse, cada remesa se <b>nova</b>: pierde su causa original (préstamo, saldo de precio, arriendo) y queda como partida contable. Olavarría la describe como la convención en que dos personas se conceden crédito recíprocamente y acuerdan novar en cuenta corriente las relaciones que nazcan de ello. Ejemplos: matriz y filial que se envían fondos en distintas épocas; proveedor y distribuidor que devuelve mercadería defectuosa.</p>
<h3 data-sub="ccm-definicion">4.4.2. Definición del Código de Comercio</h3>
<div class="cita">«La cuenta corriente es un contrato bilateral y conmutativo por el cual una de las partes remite a otra o recibe de ella en propiedad cantidades de dinero u otros valores, sin aplicación a un empleo determinado ni obligación de tener a la orden una cantidad o un valor equivalente, pero a cargo de acreditar al remitente por sus remesas, liquidarlas en las épocas convenidas, compensarlas de una sola vez hasta concurrencia del débito y crédito y pagar el saldo.»<span class="fuente">Art. 602 CCom</span></div>
<p>Itinerario: <b>remitir</b> en propiedad → <b>acreditar</b> en libros → <b>liquidar</b> en la época convenida → <b>compensar</b> → <b>pagar el saldo</b>. Ejemplo: la filial recibe 200 UF de la matriz y luego le envía 400 UF; al liquidar, la matriz debe un saldo de 200 UF.</p>
<h4 data-sub="ccm-requisitos">4.4.2.1. Requisitos</h4>
<ul><li>Al menos una parte <b>comerciante</b> (art. 604).</li><li>Remesas <b>en propiedad</b>, sin destino determinado ni obligación de tenerlas a la orden (si no, sería depósito o mandato).</li><li>Más de una remesa <b>recíproca</b> (SII y doctrina mayoritaria). El «fiado» de Don Mario no es cuenta corriente: los flujos van en un solo sentido.</li><li>Una <b>legítima razón de negocios</b>, por las normas antielusión.</li></ul>
<div class="callout yellow"><p><b>Ojo tributario:</b> el SII fiscaliza que no se simule una cuenta corriente para encubrir un préstamo unilateral y no pagar impuesto de timbres (por ejemplo, devolver $500 frente a US$2 millones). Debe haber reciprocidad real y una legítima razón de negocios.</p></div>
<h4 data-sub="ccm-caracteristicas">4.4.2.2. Características</h4>
<ul><li><b>Consensual</b>, pero no se prueba por testigos (art. 618): en la práctica siempre es escrita.</li><li>Bilateral, principal, oneroso conmutativo.</li><li>De prestaciones sucesivas.</li><li><b>Título traslaticio de dominio.</b></li></ul>
<h4 data-sub="ccm-efecto">4.4.2.3. Efecto clave: art. 605</h4>
<p>Mientras dura el contrato, <b>nadie es acreedor ni deudor</b>. Por eso las remesas no son operaciones de crédito de dinero (no pagan impuesto de timbres), no se pueden embargar ni ceder. Ejemplo: un acreedor de la filial no puede embargar una remesa de $100 millones que esta envió a la matriz; debe esperar la liquidación y embargar el saldo, si es favorable a su deudor.</p>
<h3 data-sub="ccm-efectos">4.4.3. Efectos y terminación</h3>
<h4 data-sub="ccm-esenciales">4.4.3.1. Obligaciones esenciales</h4>
<p>Remitir o recibir las remesas; acreditarlas en libros; compensar débito y crédito al liquidar; pagar el saldo.</p>
<h4 data-sub="ccm-naturaleza">4.4.3.2. Obligaciones de la naturaleza (art. 606)</h4>
<p>Las remesas devengan <b>interés corriente</b> (o el pactado) desde su envío hasta la liquidación. <b>Anatocismo</b> permitido por períodos de <b>6 meses o más</b> (art. 617). Ejemplo: 200 UF enviadas en enero y 400 UF en noviembre no se compensan como 400 − 200, sino con sus intereses (p. ej. 404 − 207 = 197 UF).</p>
<h4 data-sub="ccm-terminacion">4.4.3.3. Terminación (art. 611)</h4>
<p>Llegada de la época pactada; mutuo consentimiento; muerte natural o civil; interdicción o demencia; resolución de liquidación concursal; cualquier suceso que prive de la libre disposición de los bienes. La liquidación concursal la termina de inmediato porque, mientras está vigente, no hay créditos exigibles (art. 605) y el liquidador necesita saber cuál es el saldo.</p>
<h4 data-sub="ccm-liquidacion">4.4.3.4. Efecto de la liquidación (arts. 613 y ss.)</h4>
<p>Fija irrevocablemente las relaciones (<b>novación</b>); opera la <b>compensación</b>; el saldo es <b>capital productivo de intereses</b> (art. 614); puede garantizarse con <b>hipoteca</b> o prenda (art. 615); la acción prescribe en <b>4 años</b> desde la liquidación (art. 619).</p>`
      },
      {
        id: 'ccb', grupo: '4. Otros contratos sobre dinero o crédito', titulo: '4.4.4. Cuenta corriente bancaria',
        html: `
<div class="cita">«Contrato en virtud del cual un Banco se obliga a cumplir las órdenes de pago de otra persona hasta concurrencia de las cantidades de dinero que hubiere depositado en ella o del crédito que se haya estipulado.»<span class="fuente">Art. 1° DFL 707</span></div>
<p>Es un contrato de depósito y crédito de <b>disponibilidad inmediata</b>: da seguridad al dinero del cliente y canales para pagar y transferir.</p>
<h3 data-sub="ccb-diferencias">4.4.4.1. Diferencias con la cuenta corriente mercantil</h3>
<table class="tabla">
<tr><th></th><th>Cuenta corriente mercantil</th><th>Cuenta corriente bancaria</th></tr>
<tr><td>Partes</td><td>Al menos una comerciante.</td><td>Una debe ser <b>necesariamente un banco</b> (no una cooperativa ni una caja de compensación).</td></tr>
<tr><td>Objeto</td><td>Dinero u otros valores.</td><td><b>Solo dinero.</b></td></tr>
<tr><td>Destino de los fondos</td><td>Sin empleo determinado ni obligación de tenerlos a la orden.</td><td>Los fondos deben estar <b>a la orden y disponibles</b>: hay un uso determinado.</td></tr>
<tr><td>Crédito y deuda</td><td>Nadie es acreedor ni deudor hasta la liquidación (art. 605).</td><td>El saldo es exigible y se conoce a diario.</td></tr>
</table>
<h3 data-sub="ccb-caracteristicas">4.4.4.2. Características</h3>
<ul><li>Consensual (en la práctica, contrato de adhesión sujeto a la LPDC y al Sernac financiero).</li><li>Bilateral.</li><li>Oneroso conmutativo: el cliente paga comisiones y el banco da seguridad y disponibilidad. Las cuentas «gratuitas» para estudiantes son una forma de fidelizar.</li><li>Principal y de tracto sucesivo.</li></ul>
<h3 data-sub="ccb-efectos">4.4.4.3. Efectos</h3>
<div class="grid dos">
  <div class="card"><h4 style="margin-top:0">Obligaciones del banco</h4><p>Abrir la cuenta; acreditar los depósitos; cumplir las órdenes de pago (cheque, débito, PAC, transferencia); informar los movimientos mensualmente (cartola). El saldo se entiende aceptado si no se objeta en 30 días.</p></div>
  <div class="card"><h4 style="margin-top:0">Obligaciones del cliente</h4><p>Pagar comisiones de apertura y mantención, y los sobregiros que el banco haya cubierto.</p></div>
</div>
<p><b>Línea de crédito:</b> casi siempre va asociada a la cuenta. Si el cliente gira más que su saldo, cubre la diferencia y evita el protesto, pero con intereses muy altos. Ejemplo: con $2.000.000 de saldo y un cheque de $3.000.000, sin línea el cheque se protesta; con línea, el banco cubre el $1.000.000 faltante y cobra intereses.</p>`
      }
    ],

    interactivos: [
      {
        id: 'quecontrato', titulo: '¿Mutuo, depósito irregular o depósito regular?', seccion: 'deposito',
        descripcion: 'Lee cada situación y clasifícala. La pista está en la causa (financiamiento o custodia), en el objeto y en quién se hace dueño.',
        montar: function (el) {
          var casos = [
            ['Ana entrega $2.000.000 al banco en una cuenta vista para tenerlos seguros y retirarlos cuando quiera.', 'irregular', 'Es dinero entregado para custodia, no en arca cerrada: el banco se hace dueño y se presume que puede emplearlo (art. 2221 CC).'],
            ['Una empresa recibe $50 millones del banco y se obliga a devolverlos en 24 cuotas con intereses.', 'mutuo', 'La causa es el financiamiento: es un mutuo de dinero, es decir, una operación de crédito de dinero.'],
            ['Pedro deja su chaqueta en el guardarropía de la discoteca y recibe un número.', 'regular', 'Es una cosa corporal en especie, entregada para guardarla y devolverla: depósito regular.'],
            ['Una persona deja monedas de oro en una caja de seguridad del banco cuya llave conserva ella.', 'regular', 'Es dinero en «arca cerrada» cuya llave tiene el depositante: no se presume permiso de uso y se restituye en especie.'],
            ['Una bodega mercantil guarda la mercadería de un importador a cambio de una tarifa y la usa en su propio negocio.', 'regular', 'Es un depósito regular mercantil. Al usar la cosa, pierde el derecho a la retribución (art. 810 CCom).']
          ];
          var nombres = { mutuo: 'Mutuo', irregular: 'Depósito irregular', regular: 'Depósito regular' }, i = 0, ok = 0;
          function pintar() {
            if (i >= casos.length) { el.innerHTML = '<div class="resultado ok"><b>Resultado: ' + ok + ' de ' + casos.length + '.</b> <button class="btn sec" id="re">Repetir</button></div>'; el.querySelector('#re').onclick = function () { i = 0; ok = 0; pintar(); }; return; }
            var c = casos[i];
            el.innerHTML = '<p class="small">Situación ' + (i + 1) + ' de ' + casos.length + '</p><p style="font-size:18px;font-weight:700">' + c[0] + '</p><div class="opciones-chip">' +
              Object.keys(nombres).map(function (k) { return '<button data-k="' + k + '">' + nombres[k] + '</button>'; }).join('') + '</div><div id="fb"></div>';
            el.querySelectorAll('[data-k]').forEach(function (b) {
              b.onclick = function () {
                var bien = b.dataset.k === c[1]; if (bien) ok++;
                el.querySelectorAll('[data-k]').forEach(function (x) { x.disabled = true; if (x.dataset.k === c[1]) x.classList.add('activo'); });
                el.querySelector('#fb').innerHTML = '<div class="resultado ' + (bien ? 'ok' : 'mal') + '"><b>' + (bien ? '✓ Correcto' : '✗ Es ' + nombres[c[1]].toLowerCase()) + '.</b> ' + c[2] + '<div style="margin-top:10px"><button class="btn" id="sig">Siguiente</button></div></div>';
                el.querySelector('#sig').onclick = function () { i++; pintar(); };
              };
            });
          }
          pintar();
        }
      },
      {
        id: 'liquidacion', titulo: 'Simulador de cuenta corriente mercantil', seccion: 'ccm',
        descripcion: 'Agrega remesas entre la matriz y la filial y liquida la cuenta. Mientras no liquides, nadie es acreedor ni deudor (art. 605).',
        montar: function (el) {
          var remesas = [{ de: 'Matriz', monto: 200 }, { de: 'Filial', monto: 400 }];
          el.innerHTML = '<div class="fila"><div class="campo"><label>Remite</label><select id="de"><option>Matriz</option><option>Filial</option></select></div><div class="campo"><label>Monto (UF)</label><input type="number" id="monto" value="150"></div><button class="btn sec" id="add">Agregar remesa</button><button class="btn ghost" id="lim">Vaciar</button><button class="btn" id="liq">Liquidar</button></div><div id="lista"></div><div id="out"></div>';
          function lista() {
            el.querySelector('#lista').innerHTML = '<table class="tabla"><tr><th>#</th><th>Remesa</th><th>Monto</th><th>Estado</th></tr>' + remesas.map(function (r, k) {
              return '<tr><td>' + (k + 1) + '</td><td>' + r.de + ' → ' + (r.de === 'Matriz' ? 'Filial' : 'Matriz') + '</td><td>' + fmt(r.monto) + ' UF</td><td class="small">Partida en suspenso: no es crédito exigible</td></tr>';
            }).join('') + '</table>';
            el.querySelector('#out').innerHTML = '';
          }
          el.querySelector('#add').onclick = function () { var m = +el.querySelector('#monto').value; if (m > 0) { remesas.push({ de: el.querySelector('#de').value, monto: m }); lista(); } };
          el.querySelector('#lim').onclick = function () { remesas = []; lista(); };
          el.querySelector('#liq').onclick = function () {
            var m = 0, f = 0; remesas.forEach(function (r) { if (r.de === 'Matriz') m += r.monto; else f += r.monto; });
            var recip = m > 0 && f > 0, saldo = Math.abs(m - f), deudor = m > f ? 'la Filial' : 'la Matriz', acreedor = m > f ? 'la Matriz' : 'la Filial';
            el.querySelector('#out').innerHTML = (recip ? '' : '<div class="resultado mal"><b>Ojo:</b> todas las remesas van en un solo sentido. Sin reciprocidad no hay cuenta corriente mercantil según el SII y la doctrina mayoritaria; sería más bien un préstamo, es decir, una operación de crédito de dinero.</div>') +
              '<div class="resultado ' + (recip ? 'ok' : '') + '"><div class="kicker">Liquidación (art. 613 CCom)</div><p>Matriz remitió ' + fmt(m) + ' UF · Filial remitió ' + fmt(f) + ' UF → compensación hasta la concurrencia de ' + fmt(Math.min(m, f)) + ' UF.</p>' +
              (saldo ? '<div class="big">' + fmt(saldo) + ' UF</div><p><b>' + deudor.charAt(0).toUpperCase() + deudor.slice(1) + '</b> debe el saldo a ' + acreedor + '. Desde ahora el saldo es capital productivo de intereses (art. 614), puede garantizarse con hipoteca (art. 615) y la acción prescribe en 4 años (art. 619).</p>' : '<p>No hay saldo: las remesas se compensan totalmente.</p>') +
              '<p class="small">Simplificado: en la realidad cada remesa devenga interés corriente desde que se hizo (art. 606), así que también se compensan los intereses.</p></div>';
          };
          lista();
        }
      },
      {
        id: 'sharing', titulo: 'Crédito sindicado: prorrata y cláusula de compartición', seccion: 'sindicado',
        descripcion: 'Un crédito de US$1.000 millones entre tres acreedores. El deudor hace un pago: mira cómo lo distribuye el banco agente y qué pasa si un banco cobra por su cuenta.',
        montar: function (el) {
          var bancos = [['Banco A (agente)', 500], ['Banco B', 300], ['Fondo C', 200]];
          el.innerHTML = '<div class="fila"><div class="campo"><label>Pago del deudor (US$ millones)</label><input type="number" id="pago" value="100"></div><label class="check"><input type="checkbox" id="directo"> El deudor le paga todo directamente al Banco B</label></div><div id="out"></div>';
          function calc() {
            var pago = +el.querySelector('#pago').value || 0, directo = el.querySelector('#directo').checked;
            var filas = bancos.map(function (b) {
              var cuota = pago * b[1] / 1000;
              var recibido = directo ? (b[0] === 'Banco B' ? pago : 0) : cuota;
              return '<tr><td>' + b[0] + '</td><td>' + (b[1] / 10) + '%</td><td>' + fmt(cuota, 1) + '</td><td>' + fmt(recibido, 1) + '</td><td>' + (directo ? (recibido > cuota ? 'Debe compartir ' + fmt(recibido - cuota, 1) : 'Recibe ' + fmt(cuota - recibido, 1) + ' por sharing') : '—') + '</td></tr>';
            }).join('');
            el.querySelector('#out').innerHTML = '<table class="tabla"><tr><th>Acreedor</th><th>Participación</th><th>Prorrata</th><th>Recibió</th><th>Ajuste</th></tr>' + filas + '</table>' +
              '<p class="small">' + (directo ? 'La <b>cláusula de compartición</b> del intercreditor agreement obliga al banco que recibió más que su prorrata a repartir el exceso, para mantener el equilibrio del sindicato.' : 'El <b>banco agente</b> recibe el pago y lo distribuye a prorrata. Recuerda que la obligación es mancomunada: cada uno cobra solo su porción.') + '</p>';
          }
          el.querySelectorAll('input').forEach(function (i) { i.oninput = calc; }); calc();
        }
      },
      {
        id: 'ccm-transportes-pacifico', titulo: 'Ejercicio: Transportes Pacífico SpA con Comercial Andes Ltda.', seccion: 'ccm',
        descripcion: 'Ejercicio entregado en clases por el Prof. Goldenberg. Anota los seis movimientos en las planillas de ambas partes, totaliza y determina el saldo al cierre del 30 de junio.',
        montar: function (el) {
          var A = 'Comercial Andes', P = 'Transportes Pacífico';
          // [fecha, operación, monto, quién remite ('A' o 'P'), concepto corto]
          var movs = [
            ['5 de abril', 'Transportes Pacífico presta servicios de transporte a Comercial Andes.', 4000000, 'P', 'Transporte'],
            ['12 de abril', 'Comercial Andes vende combustible a Transportes Pacífico.', 1500000, 'A', 'Combustible'],
            ['25 de abril', 'Transportes Pacífico presta servicios de transporte a Comercial Andes.', 2200000, 'P', 'Transporte'],
            ['10 de mayo', 'Comercial Andes vende repuestos a Transportes Pacífico.', 3000000, 'A', 'Repuestos'],
            ['2 de junio', 'Transportes Pacífico presta servicios de transporte a Comercial Andes.', 3500000, 'P', 'Transporte'],
            ['15 de junio', 'Comercial Andes vende neumáticos a Transportes Pacífico.', 2400000, 'A', 'Neumáticos']
          ];
          // En la planilla de cada parte: Debe = lo que recibe de la otra; Haber = lo que entrega (como en el ejemplo resuelto).
          function lado(parte, m) { return m[3] === parte ? 'haber' : 'debe'; }
          function totales(parte) {
            var t = { debe: 0, haber: 0 };
            movs.forEach(function (m) { t[lado(parte, m)] += m[2]; });
            return t;
          }
          var tA = totales('A'), tP = totales('P'), saldo = Math.abs(tA.debe - tA.haber);
          var acreedor = tA.haber > tA.debe ? 'A' : 'P';
          function num(v) { v = String(v || '').replace(/[^0-9]/g, ''); return v ? +v : 0; }
          function inp(id) { return '<div class="campo" style="min-width:0"><input type="text" inputmode="numeric" id="' + id + '" placeholder="$" style="width:120px"><span data-m="' + id + '" style="align-self:flex-start"></span></div>'; }
          function sel(id, ops) { return '<div class="campo" style="min-width:0"><select id="' + id + '"><option value="">—</option>' + ops.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('') + '</select><span data-m="' + id + '" style="align-self:flex-start"></span></div>'; }
          function planilla(parte, nombre) {
            var p = parte.toLowerCase();
            return '<h4>Planilla ' + (parte === 'A' ? '1' : '2') + ': ' + nombre + (parte === 'A' ? ' Ltda.' : ' SpA') + '</h4><p class="small">Registra los seis movimientos desde la perspectiva de esta parte.</p>' +
              '<table class="tabla"><tr><th>N°</th><th>Fecha</th><th>Concepto</th><th>Debe</th><th>Haber</th></tr>' +
              movs.map(function (m, k) { return '<tr><td>' + (k + 1) + '</td><td>' + m[0] + '</td><td>' + m[4] + '</td><td>' + inp(p + '-d' + k) + '</td><td>' + inp(p + '-h' + k) + '</td></tr>'; }).join('') +
              '<tr><td colspan="3"><b>Totales</b></td><td>' + inp(p + '-td') + '</td><td>' + inp(p + '-th') + '</td></tr>' +
              '<tr><td colspan="3"><b>Saldo al 30 de junio</b></td><td colspan="2">' + inp(p + '-s') + sel(p + '-ss', [['favor', 'a favor de esta parte'], ['contra', 'en contra de esta parte']]) + '</td></tr></table>';
          }
          el.innerHTML =
            '<p><b>Antecedentes.</b> ' + A + ' Ltda. vende insumos y repuestos a ' + P + ' SpA, y Pacífico le presta servicios de transporte. Pactaron incorporar estas operaciones a una cuenta corriente mercantil que se cierra el <b>30 de junio</b>. Para simplificar, no se consideran intereses, comisiones ni otros cargos.</p>' +
            '<p class="small">Cada movimiento se refleja de manera especular en las dos planillas. No se compensa operación por operación: el saldo se determina al cierre.</p>' +
            '<table class="tabla"><tr><th>N°</th><th>Fecha</th><th>Operación</th><th>Monto</th><th>¿Quién remite?</th></tr>' +
            movs.map(function (m, k) { return '<tr><td>' + (k + 1) + '</td><td>' + m[0] + '</td><td>' + m[1] + '</td><td>$' + fmt(m[2]) + '</td><td>' + sel('r' + k, [['A', 'Andes'], ['P', 'Pacífico']]) + '</td></tr>'; }).join('') + '</table>' +
            planilla('A', A) + planilla('P', P) +
            '<h4>Pregunta final</h4><p>Una vez efectuado el cierre, ¿a favor de cuál de las partes queda el saldo?</p>' +
            '<div class="fila"><div class="campo"><label>Parte acreedora</label>' + sel('acr', [['A', A], ['P', P]]) + '</div><div class="campo"><label>Parte deudora</label>' + sel('deu', [['A', A], ['P', P]]) + '</div></div>' +
            '<p class="small">Escribe los montos sin puntos o con puntos (4000000 o 4.000.000). Deja en blanco la columna que no corresponde.</p>' +
            '<div class="fila"><button class="btn" id="rev">Revisar</button><button class="btn sec" id="sol">Ver solución</button><button class="btn ghost" id="lim">Borrar</button></div><div id="out"></div>';
          function marcar(id, bien) {
            var s = el.querySelector('[data-m="' + id + '"]');
            s.className = 'etiqueta ' + (bien ? 'verde' : 'roja'); s.textContent = bien ? '✓' : '✗';
          }
          function val(id) { return el.querySelector('#' + id).value; }
          el.querySelector('#rev').onclick = function () {
            var ok = 0, n = 0;
            function ver(id, bien) { marcar(id, bien); n++; if (bien) ok++; }
            movs.forEach(function (m, k) { ver('r' + k, val('r' + k) === m[3]); });
            [['A', tA], ['P', tP]].forEach(function (x) {
              var p = x[0].toLowerCase(), t = x[1];
              movs.forEach(function (m, k) {
                var l = lado(x[0], m);
                ver(p + '-d' + k, num(val(p + '-d' + k)) === (l === 'debe' ? m[2] : 0));
                ver(p + '-h' + k, num(val(p + '-h' + k)) === (l === 'haber' ? m[2] : 0));
              });
              ver(p + '-td', num(val(p + '-td')) === t.debe);
              ver(p + '-th', num(val(p + '-th')) === t.haber);
              ver(p + '-s', num(val(p + '-s')) === saldo);
              ver(p + '-ss', val(p + '-ss') === (x[0] === acreedor ? 'favor' : 'contra'));
            });
            ver('acr', val('acr') === acreedor);
            ver('deu', val('deu') === (acreedor === 'A' ? 'P' : 'A'));
            el.querySelector('#out').innerHTML = '<div class="resultado ' + (ok === n ? 'ok' : 'mal') + '"><b>' + ok + ' de ' + n + ' casillas bien.</b> ' +
              (ok === n ? 'La cuenta está bien liquidada.' : 'Las casillas en blanco del Debe o del Haber cuentan como $0. Pista: en la planilla de cada parte, el Debe recoge lo que esa parte recibe de la otra y el Haber, lo que entrega.') + '</div>';
          };
          el.querySelector('#lim').onclick = function () {
            el.querySelectorAll('input, select').forEach(function (i) { i.value = ''; });
            el.querySelectorAll('[data-m]').forEach(function (s) { s.className = ''; s.textContent = ''; });
            el.querySelector('#out').innerHTML = '';
          };
          el.querySelector('#sol').onclick = function () {
            function tabla(parte, t, nombre) {
              return '<p><b>' + nombre + '</b></p><table class="tabla"><tr><th>N°</th><th>Concepto</th><th>Debe</th><th>Haber</th></tr>' +
                movs.map(function (m, k) {
                  var l = lado(parte, m), c = m[4] + (m[3] === parte ? ' entregado' : ' recibido');
                  return '<tr><td>' + (k + 1) + '</td><td>' + c + '</td><td>' + (l === 'debe' ? '$' + fmt(m[2]) : '—') + '</td><td>' + (l === 'haber' ? '$' + fmt(m[2]) : '—') + '</td></tr>';
                }).join('') +
                '<tr><td colspan="2"><b>Totales</b></td><td><b>$' + fmt(t.debe) + '</b></td><td><b>$' + fmt(t.haber) + '</b></td></tr>' +
                '<tr><td colspan="2"><b>Saldo al 30 de junio</b></td><td colspan="2"><b>$' + fmt(saldo) + '</b> ' + (parte === acreedor ? 'a favor' : 'en contra') + '</td></tr></table>';
            }
            el.querySelector('#out').innerHTML = '<div class="resultado">' +
              '<div class="callout yellow"><p><b>Solución propia.</b> La hoja del ejercicio no trae la solución impresa. Esta se calculó con las reglas del apunte (4.4.3) y con el ejemplo resuelto en clases, que usa las mismas operaciones.</p></div>' +
              '<p><b>1. Quién remite.</b> Pacífico remite los transportes (1, 3 y 5); Andes, el combustible, los repuestos y los neumáticos (2, 4 y 6). Son operaciones de distinto tipo (servicios y ventas), pero todas entran a la cuenta como remesas.</p>' +
              '<p><b>2. Anotación especular.</b> En la planilla de cada parte, el <b>Debe</b> recoge lo que esa parte recibe de la otra y el <b>Haber</b>, lo que entrega. Lo que una anota en el Debe, la otra lo anota en el Haber.</p>' +
              tabla('A', tA, A + ' Ltda.') + tabla('P', tP, P + ' SpA') +
              '<p><b>3. Compensación al cierre.</b> Durante la cuenta, ninguna parte es acreedora ni deudora (<span class="norma">art. 605 CCom</span>): por eso Pacífico no podía cobrar el transporte de abril antes del 30 de junio. Al liquidar se compensan débito y crédito de una sola vez, hasta la concurrencia del menor (<span class="norma">arts. 602 y 613 CCom</span>): $' + fmt(tP.haber) + ' − $' + fmt(tP.debe) + ' = <b>$' + fmt(saldo) + '</b>.</p>' +
              '<div class="big">$' + fmt(saldo) + '</div><p><b>' + P + ' SpA es acreedora y ' + A + ' Ltda. es deudora</b> del saldo.</p>' +
              '<p><b>4. Efectos de la liquidación (art. 613).</b> Las partidas pierden su vínculo con los contratos de origen (transporte, compraventas) y nace un crédito nuevo por el saldo. Desde el cierre, el saldo produce intereses (<span class="norma">art. 614</span>); Pacífico puede pedir que se garantice con hipoteca o prenda (<span class="norma">art. 615</span>); y la acción para cobrarlo prescribe en 4 años desde la liquidación (<span class="norma">art. 619</span>).</p>' +
              '<p class="small">Sin la simplificación del ejercicio, cada remesa devengaría interés corriente desde su envío hasta la liquidación (art. 606), y se compensarían también esos intereses. En el ejemplo resuelto en clases se suman dos remesas en dinero (Andes entrega $1.000.000 el 22 de mayo y Pacífico entrega $800.000 el 25 de junio): Andes totaliza un Debe de $10.500.000 y un Haber de $7.900.000, y el saldo es de $2.600.000 a favor de Pacífico, la cifra que usa el apunte. En el apunte aparece como «Transporte Pacífico SpA»; en la hoja del ejercicio, «Transportes Pacífico SpA».</p>' +
              '</div>';
          };
        }
      }
    ],

    preguntas: [
      { tipo: 'alternativas', seccion: 'mutuo', sub: 'mutuo-civil', enunciado: '¿Cómo se determina si un mutuo es civil o mercantil?', opciones: ['Por la teoría de lo accesorio, según la actividad del mutuario', 'Porque está enumerado en el art. 3° del Código de Comercio', 'Según si el mutuante es un banco', 'Según el monto del préstamo'], correcta: 0, explicacion: 'El mutuo no está en el art. 3° CCom; se mira si el préstamo es accesorio a una actividad mercantil del mutuario.' },
      { tipo: 'vf', seccion: 'mutuo', sub: 'mutuo-restitucion', enunciado: 'En el mutuo mercantil por tiempo indeterminado, la restitución es exigible 10 días después de reclamada.', respuesta: true, explicacion: 'Art. 795 CCom. Si el plazo no está bien determinado, lo fija el juez prudencialmente (art. 796).' },
      { tipo: 'vf', seccion: 'mutuo', sub: 'mutuo-intereses', enunciado: 'El mutuo civil es oneroso por naturaleza.', respuesta: false, explicacion: 'El mutuo civil es naturalmente gratuito (art. 2206 CC). El mercantil es oneroso: la gratuidad no se presume (art. 798 CCom).' },
      { tipo: 'alternativas', seccion: 'mutuo', sub: 'mutuo-intereses', enunciado: 'Si se prestan mercaderías en un mutuo mercantil, ¿cómo se pagan los intereses?', opciones: ['En dinero, según el precio corriente de las mercaderías el día y lugar de la restitución', 'En mercaderías del mismo género', 'Como lo elija el mutuario', 'No devengan intereses'], correcta: 0, explicacion: 'Art. 800 CCom.' },
      { tipo: 'relacionar', seccion: 'mutuo', sub: 'mutuo-intereses', enunciado: 'Relaciona cada régimen con su regla de anatocismo.', pares: [['Código Civil', 'Prohibido (art. 1559 N°3)'], ['Ley 18.010', 'Períodos de 30 días o más'], ['Cuenta corriente mercantil', 'Períodos de 6 meses o más'], ['Mutuo mercantil', 'Intereses de al menos 1 año']], explicacion: 'Es una comparación que suele preguntarse en el oral.' },
      { tipo: 'alternativas', seccion: 'mutuo', sub: 'mutuo-civil', enunciado: 'Si la oveja prestada está enferma y contagia al rebaño del mutuario, el mutuo…', opciones: ['Se vuelve sinalagmático imperfecto: el mutuante debe indemnizar', 'Se resuelve de pleno derecho', 'Se transforma en depósito', 'Se vuelve mercantil'], correcta: 0, explicacion: 'Nace una obligación para el mutuante por los vicios de la cosa prestada.' },
      { tipo: 'alternativas', seccion: 'sindicado', sub: 'sind-evolucion', enunciado: 'En un crédito sindicado, la obligación de los bancos frente al deudor es, en principio…', opciones: ['Mancomunada: cada banco aporta y cobra su porción', 'Solidaria activa', 'Indivisible', 'Subsidiaria del banco agente'], correcta: 0, explicacion: 'Cada banco se compromete con su cuota y tiene derecho a su porción.' },
      { tipo: 'alternativas', seccion: 'sindicado', sub: 'sind-sujetos', enunciado: '¿Por qué existe el agente de garantías?', opciones: ['Porque una garantía real que exige entrega no puede entregarse a varios bancos a la vez', 'Porque la ley prohíbe a los bancos tener prendas', 'Para cobrar la comisión de estructuración', 'Para votar en la junta de accionistas del deudor'], correcta: 0, explicacion: 'Es el mandatario común de todos los acreedores para constituir, custodiar y ejecutar las garantías.' },
      { tipo: 'vf', seccion: 'sindicado', sub: 'sind-intercreditor', enunciado: 'El intercreditor agreement regula las relaciones entre los acreedores, como los quórums y la compartición de pagos.', respuesta: true, explicacion: 'El deudor tiene una participación marginal en ese convenio.' },
      { tipo: 'relacionar', seccion: 'sindicado', sub: 'sind-sujetos', enunciado: 'Relaciona cada figura con su función.', pares: [['Banco agente', 'Interlocutor único y distribuye pagos'], ['Agente de garantías', 'Mandatario para administrar las garantías'], ['Sharing clause', 'Reparte lo cobrado sobre la prorrata'], ['Desembolso por hitos', 'Libera fondos según el avance del proyecto']], explicacion: 'Estructura típica del crédito sindicado moderno.' },
      { tipo: 'alternativas', seccion: 'covenants', enunciado: '¿Qué es el cross-default?', opciones: ['Un evento de incumplimiento que se activa si el deudor incumple otro crédito', 'El incumplimiento recíproco de dos bancos del sindicato', 'Un covenant de información', 'La compensación en la cuenta corriente mercantil'], correcta: 0, explicacion: 'Permite acelerar aunque el deudor esté al día en este crédito, para anticiparse a los demás acreedores.' },
      { tipo: 'vf', seccion: 'covenants', enunciado: 'Durante la protección financiera concursal de una reorganización (Ley 20.720), los bancos pueden acelerar el crédito por la insolvencia del deudor.', respuesta: false, explicacion: 'La ley lo impide mientras dure la protección financiera concursal.' },
      { tipo: 'alternativas', seccion: 'covenants', enunciado: '¿Qué es un waiver?', opciones: ['La dispensa que dan los acreedores para realizar un acto prohibido por los covenants', 'El período para corregir un incumplimiento', 'La aceleración del crédito', 'Una garantía personal'], correcta: 0, explicacion: 'El período para corregir es el «período de cura».' },
      { tipo: 'alternativas', seccion: 'covenants', enunciado: 'El cambio de control del deudor es evento de incumplimiento porque…', opciones: ['El crédito se otorga intuito personae, en consideración a quien controla y administra', 'La ley prohíbe vender acciones de un deudor', 'Lo exige la NCG 484', 'Extingue la sociedad deudora'], correcta: 0, explicacion: 'El banco evaluó a ese controlador; si cambia, puede querer salir de la operación.' },
      { tipo: 'vf', seccion: 'covenants', enunciado: 'La restricción al reparto de dividendos es un covenant usual en los créditos a empresas.', respuesta: true, explicacion: '«Primero me paga a mí como acreedor».' },
      { tipo: 'alternativas', seccion: 'apertura', sub: 'ap-banco', enunciado: '¿Cuál es la obligación principal del banco en la apertura de crédito?', opciones: ['Una obligación de hacer: mantener el crédito a disposición del cliente', 'Una obligación de dar: entregar todo el dinero al firmar', 'Garantizar las deudas del cliente con terceros', 'Pagar intereses al cliente'], correcta: 0, explicacion: 'Incumple si se niega injustificadamente a un giro solicitado dentro de las condiciones.' },
      { tipo: 'vf', seccion: 'apertura', sub: 'ap-cliente', enunciado: 'En la apertura de crédito, el cliente está obligado a girar el total del cupo.', respuesta: false, explicacion: 'El uso es facultativo; en la práctica paga una comisión de disponibilidad.' },
      { tipo: 'alternativas', seccion: 'apertura', sub: 'ap-caracteristicas', enunciado: '¿Por qué la apertura de crédito, siendo teóricamente unilateral, es en la práctica bilateral?', opciones: ['Por el cobro habitual de una comisión de disponibilidad al cliente', 'Porque el cliente debe girar todo el cupo', 'Porque la ley la califica como bilateral', 'Porque siempre lleva hipoteca'], correcta: 0, explicacion: 'Solo el banco se obliga a la disponibilidad, pero el cliente asume pagar la comisión.' },
      { tipo: 'relacionar', seccion: 'apertura', sub: 'ap-utilizacion', enunciado: 'Relaciona cada forma de utilizar la apertura de crédito con su descripción.', pares: [['Abono en cuenta corriente', 'El banco deposita el monto para libre uso'], ['Pagos a terceros', 'El banco paga a proveedores por cuenta del cliente'], ['Aceptación de documentos', 'El banco acepta letras o pagarés por el cliente'], ['Descuento', 'El banco anticipa fondos contra documentos del cliente']], explicacion: 'El contrato es multipropósito.' },
      { tipo: 'alternativas', seccion: 'deposito', sub: 'dep-intro', enunciado: 'Según el art. 807 CCom, el depósito mercantil es…', opciones: ['Consensual, porque se constituye en la forma de la comisión', 'Real, como el civil', 'Solemne', 'Siempre gratuito'], correcta: 0, explicacion: 'La doctrina lo critica: no se puede custodiar lo que no se ha recibido.' },
      { tipo: 'alternativas', seccion: 'deposito', sub: 'dep-caracteristicas', enunciado: 'El depositario mercantil que usa la cosa depositada…', opciones: ['Pierde el derecho a la retribución (art. 810 CCom)', 'Comete el delito de usura', 'Se transforma en mutuario', 'No tiene ninguna consecuencia'], correcta: 0, explicacion: 'En el civil, en cambio, el uso no autorizado permite terminar el contrato.' },
      { tipo: 'vf', seccion: 'deposito', sub: 'dep-irregular', enunciado: 'En el depósito irregular de dinero el banco se hace dueño de los fondos y el cliente tiene un crédito para exigir el tantundem.', respuesta: true, explicacion: 'Por eso el fraude informático a una cuenta afecta, jurídicamente, el patrimonio del banco.' },
      { tipo: 'alternativas', seccion: 'deposito', sub: 'dep-irr-mutuo', enunciado: '¿Cuál es la diferencia de CAUSA entre el mutuo y el depósito irregular?', opciones: ['Mutuo: transferir el uso del dinero (financiar); depósito irregular: custodia', 'Mutuo: custodia; depósito irregular: financiar', 'No hay diferencia', 'El mutuo recae en cosas no fungibles'], correcta: 0, explicacion: 'En ambos se transfiere el dominio y se restituye un tantundem; cambian la causa y la época de restitución.' },
      { tipo: 'vf', seccion: 'deposito', sub: 'dep-comparacion', enunciado: 'El depósito civil es oneroso por naturaleza.', respuesta: false, explicacion: 'El depósito civil es gratuito (art. 2219 CC); el mercantil es oneroso (art. 809 CCom).' },
      { tipo: 'alternativas', seccion: 'ccm', sub: 'ccm-efecto', enunciado: 'Según el art. 605 CCom, mientras la cuenta corriente mercantil está vigente…', opciones: ['Ninguna parte es acreedora ni deudora', 'Cada remesa es un crédito exigible', 'Las remesas son operaciones de crédito de dinero', 'El saldo prescribe en 4 años'], correcta: 0, explicacion: 'Por eso las remesas no son OCD (sin impuesto de timbres) y no se pueden embargar ni ceder.' },
      { tipo: 'vf', seccion: 'ccm', sub: 'ccm-requisitos', enunciado: 'Para que haya cuenta corriente mercantil basta con remesas en un solo sentido.', respuesta: false, explicacion: 'Según el SII y la doctrina mayoritaria se requiere más de una remesa recíproca. El «fiado» del almacén no es cuenta corriente.' },
      { tipo: 'alternativas', seccion: 'ccm', sub: 'ccm-liquidacion', enunciado: '¿En qué plazo prescribe la acción por el saldo de la cuenta corriente mercantil?', opciones: ['4 años', '1 año', '5 años', '6 meses'], correcta: 0, explicacion: 'Art. 619 CCom.' },
      { tipo: 'alternativas', seccion: 'ccm', sub: 'ccm-liquidacion', enunciado: '¿Qué efecto produce la liquidación de la cuenta corriente mercantil?', opciones: ['Fija irrevocablemente las relaciones (novación), opera la compensación y el saldo devenga intereses', 'Resuelve los contratos de origen con efecto retroactivo', 'Transforma cada remesa en un mutuo independiente', 'Obliga a constituir hipoteca'], correcta: 0, explicacion: 'Arts. 613 y 614. La hipoteca del art. 615 es facultativa.' },
      { tipo: 'vf', seccion: 'ccm', sub: 'ccm-caracteristicas', enunciado: 'La cuenta corriente mercantil puede probarse por testigos.', respuesta: false, explicacion: 'Art. 618 CCom: aunque es consensual, no puede probarse por testigos.' },
      { tipo: 'relacionar', seccion: 'ccb', sub: 'ccb-diferencias', enunciado: 'Relaciona el rasgo con la cuenta corriente que corresponde.', pares: [['Una parte debe ser banco', 'Cuenta corriente bancaria'], ['Al menos una parte comerciante', 'Cuenta corriente mercantil'], ['Fondos a la orden y disponibles', 'Cuenta corriente bancaria'], ['Remesas sin empleo determinado', 'Cuenta corriente mercantil']], explicacion: 'DFL 707 frente al art. 602 CCom.' },
      { tipo: 'vf', seccion: 'ccb', sub: 'ccb-efectos', enunciado: 'En la cuenta corriente bancaria, el saldo informado en la cartola se entiende aceptado si no se objeta en 30 días.', respuesta: true, explicacion: 'Es una de las obligaciones de información del banco.' },

      { tipo: 'oral', seccion: 'mutuo', enunciado: 'Explique el mutuo mercantil y en qué se diferencia del mutuo civil.', puntos: ['Concepto (art. 2196 CC): entrega de cosas fungibles con cargo de restituir otras tantas del mismo género y calidad.', 'Real, unilateral (puede ser sinalagmático imperfecto) y principal.', 'Calificación: teoría de lo accesorio, según la actividad del mutuario. Si es dinero, Ley 18.010.', 'Restitución: 10 días después de reclamada (art. 795) o plazo fijado por el juez (art. 796).', 'Oneroso por naturaleza (art. 798); los intereses deben pactarse por escrito (art. 799) y en dinero (art. 800).', 'Anatocismo con intereses de al menos un año (art. 804).'], norma: 'Arts. 2196 CC; 795-804 CCom' },
      { tipo: 'oral', seccion: 'sindicado', enunciado: 'Describa la estructura de un crédito sindicado y sus principales actores.', puntos: ['Razón: límites de crédito y riesgo de cada banco; se reparte el riesgo.', 'Contrato único con pluralidad de acreedores; la obligación es mancomunada.', 'Banco agente: estructura, interlocutor único, distribuye pagos; cobra comisión.', 'Agente de garantías: mandatario de los acreedores para las garantías (problema de la entrega).', 'Intercreditor agreement: quórums, waivers, aceleración y sharing.', 'Desembolsos: único, por hitos (condiciones precedentes) o línea de crédito.'], norma: 'Diapositivas, crédito moderno' },
      { tipo: 'oral', seccion: 'covenants', enunciado: '¿Qué son los covenants y los eventos de incumplimiento? Dé ejemplos.', puntos: ['Covenants: obligaciones de hacer y no hacer con que el acreedor, sin derechos políticos, controla el riesgo.', 'Ejemplos: informar estados financieros, ratios, no endeudarse, no vender activos, no cambiar de giro, restringir dividendos.', 'Eventos de incumplimiento: mora, infracción de covenants, cross-default, cambio de control, insolvencia, MAE.', 'Efecto: aceleración; período de cura; waiver.', 'Límite: protección financiera concursal (Ley 20.720).'], norma: 'Diapositivas, covenants' },
      { tipo: 'oral', seccion: 'apertura', enunciado: 'Explique la apertura de crédito: naturaleza, obligaciones y formas de uso.', puntos: ['El banco se obliga a dar crédito en la forma convenida; el objeto es el crédito en forma genérica, no una cosa fungible entregada.', 'Atípica; contrato marco: cada giro es una OCD.', 'Banco: obligación de hacer (disponibilidad). Cliente: uso facultativo y comisión de disponibilidad.', 'Consensual (escrita en la práctica), unilateral o bilateral, instantánea o de tracto sucesivo, intuito personae.', 'Formas: abono en cuenta, pagos a terceros, aceptación o suscripción de documentos, descuento.', 'Usos: tarjeta de crédito (rotativa) y project finance.'], norma: 'Diapositivas, apertura de crédito' },
      { tipo: 'oral', seccion: 'deposito', enunciado: 'Compare el mutuo, el depósito irregular y el depósito regular.', puntos: ['Causa: mutuo = transferir el uso (financiar); irregular y regular = custodia.', 'Empleo: mutuo, siempre; irregular, se presume (art. 2221); regular, solo con permiso.', 'Dominio: se transfiere en el mutuo y en el irregular; en el regular hay mera tenencia.', 'Restitución: mutuo al plazo (sin pacto, 10 días); depósitos a voluntad del depositante (art. 2226).', 'Consecuencia práctica: el fraude informático afecta el patrimonio del banco.', 'Depósito mercantil: consensual (art. 807, criticado), oneroso (809), pierde la retribución si usa la cosa (810).'], norma: 'Arts. 2211, 2219-2221, 2226 CC; 807-810 CCom' },
      { tipo: 'oral', seccion: 'ccm', enunciado: 'Explique la cuenta corriente mercantil: concepto, requisitos y efectos.', puntos: ['Art. 602 CCom: remesas en propiedad, sin empleo determinado, que se acreditan, liquidan, compensan y cuyo saldo se paga.', 'Requisitos: una parte comerciante (604); remesas en propiedad; reciprocidad.', 'Art. 605: nadie es acreedor ni deudor antes de liquidar; las remesas no son OCD (timbres) ni son embargables.', 'Naturaleza: interés corriente de las remesas (606); anatocismo de 6 meses o más (617).', 'Terminación (611) y efectos de la liquidación: novación, compensación, saldo productivo de intereses (614), hipoteca (615), prescripción de 4 años (619).', 'Se diferencia de la cuenta corriente bancaria (DFL 707): banco, solo dinero, fondos disponibles.'], norma: 'Arts. 602-619 CCom; DFL 707' },
      /* ---- Preguntas por subsección según el apunte completo de clases (agregadas al final) ---- */
      { tipo: 'alternativas', seccion: 'mutuo', sub: 'mutuo-restitucion', enunciado: 'Un mutuo mercantil dice que las ovejas se devolverán «cuando el mutuario tenga hambre». ¿Qué ocurre si hay conflicto?', opciones: ['El juez fija prudencialmente el plazo (art. 796 CCom)', 'Es exigible de inmediato', 'Es exigible 10 días después de la entrega', 'El contrato es nulo'], correcta: 0, explicacion: 'Si el plazo no está bien determinado, el juez lo fija según los términos del contrato, la operación y las circunstancias de las partes. Los 10 días del art. 795 son para el préstamo por tiempo indeterminado, contados desde que se reclama.' },
      { tipo: 'vf', seccion: 'mutuo', sub: 'mutuo-intereses', enunciado: 'En el mutuo mercantil, el anatocismo es más favorable para el deudor que en la Ley 18.010.', respuesta: true, explicacion: 'El art. 804 CCom exige intereses debidos por al menos un año completo; la Ley 18.010 permite capitalizar cada 30 días.' },
      { tipo: 'vf', seccion: 'sindicado', sub: 'sind-concepto', enunciado: 'El crédito sindicado consiste en varios préstamos independientes que el deudor negocia por separado con cada banco.', respuesta: false, explicacion: 'Es un contrato único (normalmente una escritura pública) con pluralidad de acreedores y términos comunes.' },
      { tipo: 'alternativas', seccion: 'sindicado', sub: 'sind-desembolso', enunciado: '¿Por qué en un proyecto de construcción se pactan desembolsos sucesivos por hitos?', opciones: ['Para que el deudor no pague intereses por dinero que aún no necesita', 'Porque la ley prohíbe el desembolso único', 'Para que cada banco cobre una tasa distinta', 'Para evitar nombrar un banco agente'], correcta: 0, explicacion: 'Cada tramo se libera al acreditar el hito ante el banco agente, que pide a cada banco su prorrata.' },
      { tipo: 'vf', seccion: 'sindicado', sub: 'sind-desembolso', enunciado: 'En una línea de crédito rotativa, el cupo disponible baja con cada giro y se repone con los pagos.', respuesta: true, explicacion: 'Es la tercera modalidad de desembolso: giros según necesidad, sin hitos.' },
      { tipo: 'alternativas', seccion: 'covenants', enunciado: '¿Para qué sirve el covenant de información?', opciones: ['Para que el acreedor reciba estados financieros periódicos y verifique los covenants financieros', 'Para que el deudor conozca la contabilidad del banco', 'Para inscribir el crédito en el Conservador', 'Para fijar la tasa de interés'], correcta: 0, explicacion: 'Rompe el secreto contable del deudor y permite revisar ratios como EBITDA o deuda/EBITDA.' },
      { tipo: 'alternativas', seccion: 'covenants', enunciado: '¿Qué es el período de cura?', opciones: ['Un plazo (10, 15 o 30 días) para que el deudor corrija una falta antes de que se pueda acelerar', 'El plazo de gracia de la tarjeta de crédito', 'La suspensión de pagos durante la reorganización', 'El plazo para objetar la cartola'], correcta: 0, explicacion: 'Se pacta para faltas menores, como un atraso de pocos días o un error de forma.' },
      { tipo: 'vf', seccion: 'covenants', enunciado: 'La cláusula de efecto material adverso (MAE) es fácil de probar en juicio, por lo que se aplica con frecuencia.', respuesta: false, explicacion: 'Es ambigua y litigiosa. El profesor solo la vio aplicarse de forma masiva tras el 11 de septiembre de 2001; en 2019 la banca prefirió reprogramar.' },
      { tipo: 'vf', seccion: 'apertura', sub: 'ap-caracteristicas', enunciado: 'La apertura de crédito es intuito personae: el banco la otorga según la solvencia del cliente y la viabilidad de su negocio.', respuesta: true, explicacion: 'El banco evalúa el riesgo antes de autorizar el cupo.' },
      { tipo: 'alternativas', seccion: 'apertura', sub: 'ap-usos', enunciado: '¿Qué diferencia la tarjeta de crédito del financiamiento de proyectos como usos de la apertura de crédito?', opciones: ['La tarjeta es rotativa (el cupo se repone con los pagos); el proyecto no es rotativo', 'La tarjeta no tiene cupo; el proyecto sí', 'Ambos son rotativos', 'El proyecto no requiere contrato escrito'], correcta: 0, explicacion: 'En el financiamiento de proyectos cada desembolso consume el cupo de forma definitiva.' },
      { tipo: 'alternativas', seccion: 'deposito', sub: 'dep-comparacion', enunciado: '¿De qué grado de culpa responde el depositario mercantil?', opciones: ['Culpa leve (art. 808 CCom)', 'Culpa grave, como en el depósito civil', 'Culpa levísima', 'Solo de dolo'], correcta: 0, explicacion: 'El depósito mercantil es oneroso y beneficia a ambas partes. El civil es gratuito y el depositario responde de culpa grave.' },
      { tipo: 'vf', seccion: 'deposito', sub: 'dep-irregular', enunciado: 'Si un tercero sustrae por fraude informático fondos de una cuenta corriente, jurídicamente se roba dinero del banco.', respuesta: true, explicacion: 'Por ser depósito irregular, el banco es dueño del dinero y el cliente solo tiene un crédito. Cobrarle un seguro antifraude es hacerle asegurar el patrimonio del banco.' },
      { tipo: 'alternativas', seccion: 'deposito', sub: 'dep-irr-regular', enunciado: '¿En qué se diferencia el depósito irregular del depósito regular?', opciones: ['El irregular transfiere el dominio y se restituye un tantundem; el regular no transfiere el dominio y se restituye en especie', 'El regular siempre es de dinero', 'Solo el irregular tiene causa de custodia', 'Solo en el regular la restitución es a voluntad del depositante'], correcta: 0, explicacion: 'Ambos tienen causa de custodia y restitución a voluntad del depositante; difieren en objeto, dominio y forma de restituir.' },
      { tipo: 'alternativas', seccion: 'ccm', sub: 'ccm-origen', enunciado: '¿Qué mecanismo jurídico hace que cada remesa pierda su causa original al anotarse en la cuenta corriente mercantil?', opciones: ['La novación', 'La cesión de créditos', 'La compensación legal inmediata', 'La subrogación'], correcta: 0, explicacion: 'Al anotarse, la obligación de origen se nova y queda como partida contable regida por el contrato.' },
      { tipo: 'alternativas', seccion: 'ccm', sub: 'ccm-definicion', enunciado: 'La filial recibe 200 UF de la matriz y luego le envía 400 UF por la cuenta corriente mercantil. Sin considerar intereses, ¿qué ocurre al liquidar?', opciones: ['La matriz debe un saldo de 200 UF', 'La filial debe 200 UF', 'Cada una debe pagar su remesa por separado', 'Nadie debe nada'], correcta: 0, explicacion: 'Se compensan las partidas hasta la menor y la matriz queda deudora de la diferencia.' },
      { tipo: 'vf', seccion: 'ccm', sub: 'ccm-efecto', enunciado: 'Un acreedor de la filial puede embargar una remesa que esta envió a la matriz mientras la cuenta corriente mercantil está vigente.', respuesta: false, explicacion: 'Art. 605: mientras dura el contrato nadie es acreedor ni deudor. Debe esperar la liquidación y embargar el saldo, si favorece a su deudor.' },
      { tipo: 'alternativas', seccion: 'ccm', sub: 'ccm-naturaleza', enunciado: 'En la cuenta corriente mercantil, ¿por qué períodos mínimos se permite el anatocismo?', opciones: ['6 meses (art. 617 CCom)', '30 días', '1 año', 'Está prohibido'], correcta: 0, explicacion: 'Compáralo: Ley 18.010, 30 días; mutuo mercantil, 1 año; Código Civil, prohibido.' },
      { tipo: 'alternativas', seccion: 'ccm', sub: 'ccm-terminacion', enunciado: '¿Por qué la resolución de liquidación concursal termina de inmediato la cuenta corriente mercantil?', opciones: ['Porque mientras está vigente no hay créditos exigibles y el liquidador necesita conocer el saldo', 'Porque la ley prohíbe a los fallidos llevar contabilidad', 'Porque se transforma en cuenta corriente bancaria', 'Porque el saldo prescribe'], correcta: 0, explicacion: 'Art. 611: al cerrarse, se liquida y el liquidador puede cobrar el saldo para la masa.' },
      { tipo: 'vf', seccion: 'ccm', sub: 'ccm-esenciales', enunciado: 'Acreditar las remesas en los libros de contabilidad es una obligación esencial de la cuenta corriente mercantil.', respuesta: true, explicacion: 'Las obligaciones esenciales son remitir o recibir, acreditar en libros, compensar al liquidar y pagar el saldo.' },
      { tipo: 'vf', seccion: 'ccb', sub: 'ccb-diferencias', enunciado: 'Una cooperativa de ahorro puede celebrar un contrato de cuenta corriente bancaria como banco.', respuesta: false, explicacion: 'Una de las partes debe ser necesariamente un banco.' },
      { tipo: 'alternativas', seccion: 'ccb', sub: 'ccb-caracteristicas', enunciado: '¿Por qué la cuenta corriente bancaria es onerosa y conmutativa?', opciones: ['El cliente paga comisiones que se miran como equivalentes a la seguridad y disponibilidad que da el banco', 'Porque el banco paga intereses al cliente', 'Porque depende de un contrato de garantía', 'Porque se perfecciona con la entrega del dinero'], correcta: 0, explicacion: 'Es además consensual, bilateral, principal y de tracto sucesivo.' },
      { tipo: 'alternativas', seccion: 'ccb', sub: 'ccb-efectos', enunciado: 'Un cliente con $2.000.000 de saldo gira un cheque por $3.000.000 y tiene línea de crédito. ¿Qué ocurre?', opciones: ['El banco cubre el $1.000.000 faltante y cobra intereses por la línea', 'El cheque se protesta igual', 'El banco paga solo $2.000.000', 'El cliente queda sin cuenta'], correcta: 0, explicacion: 'La línea de crédito asociada evita el protesto, pero con intereses muy altos. Sin línea, el cheque se protesta por falta de fondos.' },
      { tipo: 'oral', seccion: 'ccb', enunciado: 'Compare la cuenta corriente bancaria con la cuenta corriente mercantil.', puntos: ['CCB: art. 1° DFL 707; una parte debe ser un banco; solo dinero; fondos a la orden y disponibles; saldo exigible a diario.', 'CCM: art. 602 CCom; al menos una parte comerciante; dinero u otros valores; remesas sin destino determinado.', 'CCM: art. 605, nadie es acreedor ni deudor hasta la liquidación (novación de las remesas).', 'CCB: obligaciones del banco (acreditar, cumplir órdenes, cartola con aceptación en 30 días) y del cliente (comisiones, sobregiros).'], norma: 'Art. 1° DFL 707; arts. 602, 604 y 605 CCom' },
      /* ---- Preguntas de razonamiento (borrador de NotebookLM, revisadas contra el apunte completo de Goldenberg; agregadas al final) ---- */
      { tipo: 'alternativas', seccion: 'mutuo', sub: 'mutuo-intereses', enunciado: 'Una empresa de transportes pide prestadas 50 toneladas de carbón para sus locomotoras y se obliga a devolver igual cantidad y calidad en 6 meses. Nada dicen sobre intereses. ¿Cómo se califica el contrato y qué pasa con los intereses?', opciones: ['Mutuo mercantil por la teoría de lo accesorio; devenga intereses, pagaderos en dinero según el valor del carbón al restituir', 'Mutuo civil, gratuito por naturaleza: solo se devuelven las 50 toneladas', 'Mutuo mercantil, con intereses pagaderos en más carbón al final del plazo', 'Operación de crédito de dinero regida por la Ley 18.010'], correcta: 0, explicacion: 'El préstamo es accesorio a un giro mercantil (el transporte), así que es mercantil. La gratuidad no se presume (art. 798 CCom) y los intereses se pactan en dinero, estimando las mercaderías por su precio el día y lugar de la restitución (art. 800). No es OCD: el objeto no es dinero.' },
      { tipo: 'alternativas', seccion: 'mutuo', sub: 'mutuo-restitucion', enunciado: 'Un comerciante presta mercaderías a otro sin fijar plazo. A los 5 días de reclamar la devolución, demanda la restitución inmediata. ¿Procede la demanda?', opciones: ['No todavía: en el préstamo mercantil por tiempo indeterminado la restitución es exigible diez días después de reclamada', 'Sí: sin plazo, la restitución es exigible de inmediato', 'Sí, porque el juez debe fijar un plazo prudencial de cinco días', 'No, porque sin plazo el contrato es nulo'], correcta: 0, explicacion: 'Art. 795 CCom. El plazo prudencial del juez (art. 796) es para cuando hay una cláusula de restitución, pero ambigua.' },
      { tipo: 'alternativas', seccion: 'sindicado', sub: 'sind-concepto', enunciado: 'Cuatro bancos otorgan un crédito sindicado de US$ 100 millones en una sola escritura. El deudor se atrasa en una cuota y uno de los bancos lo demanda por los US$ 100 millones. ¿Puede hacerlo?', opciones: ['No: la obligación es mancomunada y cada banco solo cobra su cuota de participación', 'Sí: al ser un contrato único, hay solidaridad activa entre los bancos', 'Sí, si ese banco es el banco agente', 'No, porque solo el agente de garantías puede demandar'], correcta: 0, explicacion: 'En el crédito sindicado no se pacta solidaridad activa. Rige la regla general de las obligaciones mancomunadas: cada banco aporta y cobra su porción. Que sea una sola escritura no cambia eso.' },
      { tipo: 'alternativas', seccion: 'sindicado', sub: 'sind-sujetos', enunciado: '¿Cuál de estas funciones NO corresponde al banco agente de un crédito sindicado?', opciones: ['Fijar los quórums con que los bancos deciden acelerar el crédito', 'Ser el canal de comunicación entre el deudor y los bancos del sindicato', 'Recibir los pagos del deudor y distribuirlos a prorrata', 'Convocar a los demás bancos para completar el monto del crédito'], correcta: 0, explicacion: 'Los quórums los define el intercreditor agreement, un contrato entre los bancos. El banco agente estructura la operación, sindica a los demás y luego administra el crédito: interlocutor único y distribución de pagos.' },
      { tipo: 'alternativas', seccion: 'covenants', enunciado: 'Una empresa está al día con su banco, pero no paga los sueldos ni las cotizaciones de sus trabajadores. El banco acelera el crédito invocando una cláusula de cross-default. ¿Procede?', opciones: ['Sí: el cross-default permite acelerar si el deudor incumple con otros acreedores, y las deudas laborales son las más riesgosas', 'No: el deudor está al día con ese banco', 'No: el cross-default solo se refiere a otros créditos bancarios', 'Solo si el atraso dura más de un año'], correcta: 0, explicacion: 'El cross-default se activa aunque el deudor esté al día con ese contrato. El caso de los trabajadores es el más clásico: tienen preferencia de pago sobre los bancos y el impago lleva a huelgas y paralización.' },
      { tipo: 'alternativas', seccion: 'covenants', enunciado: 'Una empresa entra a un procedimiento de reorganización judicial (Ley 20.720) y su banco le notifica de inmediato la aceleración del crédito por insolvencia. ¿Qué efecto tiene?', opciones: ['Ninguno mientras dure la protección financiera concursal: la ley prohíbe acelerar y ejecutar garantías', 'Es válida, porque la insolvencia es un evento de incumplimiento', 'Es válida solo si hay cross-default', 'Obliga a liquidar la empresa'], correcta: 0, explicacion: 'Es un límite de orden público (casos Joy, Papa John\'s, Casa Ideas). Fuera de esa protección, la insolvencia sigue siendo causal de aceleración.' },
      { tipo: 'alternativas', seccion: 'covenants', enunciado: 'El contrato de crédito tiene un período de cura de 15 días. El deudor no entrega sus balances en la fecha pactada y, al segundo día de atraso, el banco acelera la deuda. ¿Es legítimo?', opciones: ['No: el deudor tiene 15 días para corregir la falta antes de que el banco pueda acelerar', 'Sí: infringir un covenant de información es un evento de incumplimiento inmediato', 'Sí, porque el período de cura solo se aplica a la mora en los pagos', 'No, porque los covenants de información no pueden fundar una aceleración'], correcta: 0, explicacion: 'Infringir un covenant sí es evento de incumplimiento, pero el período de cura (típicamente 10, 15 o 30 días) permite rectificar faltas menores antes de «tirar la cadena».' },
      { tipo: 'alternativas', seccion: 'covenants', enunciado: '¿Cuál de estas cláusulas NO es un covenant negativo?', opciones: ['Entregar periódicamente estados financieros auditados', 'No vender ni gravar los activos productivos esenciales sin autorización', 'No repartir dividendos mientras haya cuotas impagas', 'No contraer nueva deuda por sobre cierto límite'], correcta: 0, explicacion: 'Entregar estados financieros es un covenant de información, una obligación de hacer. Los covenants negativos son prohibiciones; para hacer el acto prohibido el deudor necesita un waiver.' },
      { tipo: 'alternativas', seccion: 'apertura', sub: 'ap-cliente', enunciado: 'Un cliente tiene una apertura de crédito con cupo de $10.000.000 por un año y nunca gira. Al final, el banco le cobra intereses sobre los $10.000.000. ¿Es correcto?', opciones: ['No: el cliente no está obligado a girar y sin desembolsos no hay intereses; sí puede deber la comisión de disponibilidad', 'Sí: los intereses se devengan sobre el cupo autorizado', 'Sí, porque el banco mantuvo el dinero congelado', 'No, y tampoco puede cobrarle ninguna comisión'], correcta: 0, explicacion: 'El interés es el precio por usar el capital, y aquí no hubo uso. Lo que remunera la disponibilidad es la comisión de disponibilidad o mantención (ejemplo de la tarjeta del profesor: sin compras, no hay intereses, pero sí comisión).' },
      { tipo: 'alternativas', seccion: 'apertura', sub: 'ap-caracteristicas', enunciado: '¿Cuál de estas afirmaciones sobre la apertura de crédito es INCORRECTA?', opciones: ['Es un contrato real: se perfecciona cuando el banco entrega el dinero', 'Es un contrato atípico y marco; la obligación principal del banco es de hacer (mantener la disponibilidad)', 'Cada giro que hace el cliente es una operación de crédito de dinero', 'Es intuito personae: el banco evalúa antes la solvencia del cliente'], correcta: 0, explicacion: 'Es consensual: se perfecciona por el acuerdo, aunque en la práctica siempre consta por escrito. El banco no entrega el capital al celebrarse; solo lo deja disponible.' },
      { tipo: 'alternativas', seccion: 'apertura', sub: 'ap-usos', enunciado: 'En un project finance con apertura no rotativa, la empresa gira un tramo, lo paga con los ingresos del proyecto y pide girar de nuevo sobre ese monto. El banco se niega. ¿Es legítima la negativa?', opciones: ['Sí: en la modalidad no rotativa los giros consumen el cupo de forma definitiva y los pagos no lo reponen', 'No: al pagar, el cupo se repone automáticamente', 'No: el banco está obligado a mantener la disponibilidad siempre', 'Sí, pero solo si el proyecto está atrasado'], correcta: 0, explicacion: 'La reposición automática del cupo es propia del uso rotativo (tarjeta de crédito). En el project finance los pagos amortizan la deuda sin reactivar la disponibilidad.' },
      { tipo: 'alternativas', seccion: 'deposito', sub: 'dep-caracteristicas', enunciado: 'Un comerciante recibe 100 sacos de harina en depósito mercantil remunerado. Sin permiso, usa 10 y al día siguiente los repone con sacos idénticos. ¿Qué consecuencia le impone el Código de Comercio?', opciones: ['Pierde el derecho a la retribución por la custodia', 'Ninguna, porque restituyó cosas idénticas', 'Solo debe indemnizar si el depositante prueba un daño', 'El depósito se transforma en mutuo'], correcta: 0, explicacion: 'Art. 810 CCom: el depositario mercantil que usa la cosa pierde la retribución, aunque haya tenido autorización. Reponer sacos idénticos no lo salva.' },
      { tipo: 'alternativas', seccion: 'deposito', sub: 'dep-intro', enunciado: 'Dos comerciantes celebran un depósito mercantil de trigo que se entregará el mes siguiente. Antes de la entrega, la bodega del depositario colapsa y el depositante lo demanda por no conservar el grano. ¿Qué problema tiene la demanda?', opciones: ['Aunque el art. 807 haga consensual el depósito, la custodia y conservación solo pueden nacer con la entrega de la cosa', 'Ninguno: como es consensual, el depositario ya debía conservar el trigo', 'Que el depósito mercantil es gratuito', 'Que el depositario mercantil solo responde de culpa grave'], correcta: 0, explicacion: 'Es la crítica del profesor y la doctrina al art. 807: no se puede custodiar lo que aún no se recibe. Además, el depósito mercantil es oneroso y el depositario responde de culpa leve.' },
      { tipo: 'alternativas', seccion: 'deposito', sub: 'dep-irr-mutuo', enunciado: '¿Cuál de estas afirmaciones sobre el depósito irregular de dinero y el mutuo de dinero es INCORRECTA?', opciones: ['En el depósito irregular el depositario es un mero tenedor del dinero', 'En ambos se transfiere el dominio y se restituye un tantundem', 'La causa del depósito irregular es la custodia; la del mutuo, el financiamiento', 'En el depósito irregular la restitución es a simple requerimiento; en el mutuo hay un plazo'], correcta: 0, explicacion: 'La mera tenencia es propia del depósito regular. En el irregular el banco se hace dueño de los billetes y el cliente tiene un crédito; por eso, si un hacker sustrae los fondos, el robo es al banco.' },
      { tipo: 'alternativas', seccion: 'ccm', sub: 'ccm-requisitos', enunciado: 'Dos personas que no son comerciantes acuerdan por escrito llevar una «cuenta corriente» de sus préstamos recíprocos, compensarlos y pagar el saldo cada 6 meses. ¿Es una cuenta corriente mercantil?', opciones: ['No: el art. 604 CCom exige que al menos una de las partes sea comerciante', 'Sí, porque hay remesas recíprocas', 'Sí, porque consta por escrito', 'No, porque el plazo mínimo de liquidación es de un año'], correcta: 0, explicacion: 'El requisito subjetivo es copulativo con los demás (transferencia en propiedad, reciprocidad y razón de negocio). Que conste por escrito no lo suple.' },
      { tipo: 'alternativas', seccion: 'ccm', sub: 'ccm-efecto', enunciado: 'Durante una cuenta corriente mercantil vigente, la empresa A remite a B mercaderías por $20.000.000. Un acreedor de A pide embargar el crédito de A contra B por esa remesa. ¿Procede?', opciones: ['No: antes de la liquidación nadie es acreedor ni deudor (art. 605); el acreedor debe esperar y embargar el saldo', 'Sí: la remesa es un crédito exigible de A', 'Sí, si el monto supera las 5.000 UF', 'No, porque las remesas en mercaderías no son embargables'], correcta: 0, explicacion: 'Las remesas pierden su individualidad: son partidas contables en suspenso. Por lo mismo, tampoco pueden cederse ni pagan impuesto de timbres durante la vigencia de la cuenta.' },
      { tipo: 'alternativas', seccion: 'ccm', sub: 'ccm-caracteristicas', enunciado: 'X demanda a Y por el saldo de una cuenta corriente mercantil que habrían acordado de palabra, y ofrece tres testigos para probarla. ¿Es admisible esa prueba?', opciones: ['No: el art. 618 CCom prohíbe probar la cuenta corriente mercantil con testigos', 'Sí: es un contrato consensual, así que basta cualquier prueba', 'Sí, si los testigos son comerciantes', 'No, porque la cuenta corriente mercantil es solemne y nula si es verbal'], correcta: 0, explicacion: 'Es consensual, pero no puede probarse por testigos. En la práctica siempre se celebra por escrito.' },
      { tipo: 'alternativas', seccion: 'ccb', sub: 'ccb-diferencias', enunciado: '¿Cuál de estas afirmaciones sobre la cuenta corriente bancaria frente a la mercantil es INCORRECTA?', opciones: ['La cuenta corriente bancaria puede celebrarla una cooperativa de ahorro o una caja de compensación', 'En la bancaria una parte debe ser un banco; en la mercantil basta que una sea comerciante', 'En la bancaria los fondos están siempre a la orden del cliente; en la mercantil las remesas no tienen un empleo determinado', 'En la bancaria el saldo es exigible día a día; en la mercantil nadie es acreedor ni deudor hasta la liquidación'], correcta: 0, explicacion: 'Solo un banco puede ser parte de la cuenta corriente bancaria (DFL 707); cooperativas y cajas de compensación no pueden celebrarla.' },
      { tipo: 'oral', seccion: 'covenants', enunciado: '¿Qué es la cláusula de efecto material adverso (MAE o MAC) y por qué es difícil aplicarla?', puntos: ['Evento de incumplimiento general o «de cierre»: permite acelerar si cualquier circunstancia empeora sustancialmente la situación del deudor o la garantía del acreedor.', 'Es muy ambigua: su aplicación suele terminar en largos juicios y es difícil de probar.', 'El profesor solo la vio aplicarse masivamente tras el 11 de septiembre de 2001.', 'En el estallido social de 2019 se discutió, pero la banca prefirió reprogramar en vez de acelerar.'], norma: 'Apunte completo de clases, 4.1.4' },
    ]
  });
})();
