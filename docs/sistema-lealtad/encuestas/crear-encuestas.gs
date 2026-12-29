/**
 * Encuestas del estudio de hábitos de compra (Google Forms)
 *
 * Funciones que puedes ejecutar (elige UNA en la barra de arriba y da "Ejecutar"):
 *   crearTodo          -> crea las 3 encuestas + hoja de respuestas + carpeta
 *   crearSoloClientes  -> crea solo la encuesta a clientes + hoja de respuestas + carpeta
 *
 * Ejecútalo una sola vez: cada ejecución crea copias nuevas.
 */

const CARPETA = 'Estudio de hábitos de compra - Encuestas';

function crearTodo() {
  publicar([
    ['Encuesta a clientes', crearEncuestaClientes()],
    ['Encuesta a negocios', crearEncuestaNegocios()],
    ['Registro interno de entrevistas', crearRegistroEntrevistas()],
  ]);
}

function crearSoloClientes() {
  publicar([['Encuesta a clientes', crearEncuestaClientes()]]);
}

function publicar(formularios) {
  const carpeta = DriveApp.createFolder(CARPETA);
  const hoja = SpreadsheetApp.create('Respuestas - Estudio de hábitos de compra');

  formularios.forEach(([, form]) => {
    form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());
    DriveApp.getFileById(form.getId()).moveTo(carpeta);
  });
  DriveApp.getFileById(hoja.getId()).moveTo(carpeta);

  SpreadsheetApp.flush();
  const enlaces = hoja.insertSheet('Enlaces', 0);
  enlaces.appendRow(['Formulario', 'Enlace para responder (compartir)', 'Enlace para editar (solo equipo)']);
  formularios.forEach(([nombre, form]) => {
    enlaces.appendRow([nombre, form.getPublishedUrl(), form.getEditUrl()]);
  });
  enlaces.getRange('A1:C1').setFontWeight('bold').setBackground('#1F4E79').setFontColor('#FFFFFF');
  enlaces.autoResizeColumns(1, 3);
  const vacia = hoja.getSheetByName('Hoja 1') || hoja.getSheetByName('Sheet1');
  if (vacia && hoja.getSheets().length > 1) hoja.deleteSheet(vacia);

  Logger.log('Listo. Carpeta: ' + carpeta.getUrl());
  Logger.log('Hoja de respuestas: ' + hoja.getUrl());
  formularios.forEach(([nombre, form]) => {
    Logger.log(nombre + '\n  Responder: ' + form.getPublishedUrl() + '\n  Editar:    ' + form.getEditUrl());
  });
}

/* ------------------------------------------------------------------ */
/* Ayudantes                                                           */
/* ------------------------------------------------------------------ */

function opcion(form, titulo, opciones, cfg = {}) {
  const it = form.addMultipleChoiceItem().setTitle(titulo).setChoiceValues(opciones);
  if (cfg.otro) it.showOtherOption(true);
  if (cfg.ayuda) it.setHelpText(cfg.ayuda);
  return it.setRequired(cfg.req !== false);
}

function casillas(form, titulo, opciones, cfg = {}) {
  const it = form.addCheckboxItem().setTitle(titulo).setChoiceValues(opciones);
  if (cfg.otro) it.showOtherOption(true);
  if (cfg.ayuda) it.setHelpText(cfg.ayuda);
  if (cfg.max) {
    it.setValidation(FormApp.createCheckboxValidation()
      .setHelpText('Elige máximo ' + cfg.max + '.')
      .requireSelectAtMost(cfg.max).build());
  }
  return it.setRequired(cfg.req !== false);
}

function escala(form, titulo, izq, der, cfg = {}) {
  const it = form.addScaleItem().setTitle(titulo).setBounds(1, 5).setLabels(izq, der);
  if (cfg.ayuda) it.setHelpText(cfg.ayuda);
  return it.setRequired(cfg.req !== false);
}

function texto(form, titulo, cfg = {}) {
  const it = cfg.largo ? form.addParagraphTextItem() : form.addTextItem();
  it.setTitle(titulo);
  if (cfg.ayuda) it.setHelpText(cfg.ayuda);
  return it.setRequired(cfg.req === true);
}

function seccion(form, titulo, descripcion) {
  const pb = form.addPageBreakItem().setTitle(titulo);
  if (descripcion) pb.setHelpText(descripcion);
  return pb;
}

/* ------------------------------------------------------------------ */
/* 1. Encuesta a clientes                                              */
/* ------------------------------------------------------------------ */

function crearEncuestaClientes() {
  const f = FormApp.create('Encuesta: ¿Cómo compras en los negocios de tu zona?');
  f.setDescription(
    '¡Hola! Estamos haciendo un estudio sobre cómo compra la gente en los negocios de su zona ' +
    '(restaurantes, ferreterías, tiendas, etc.). Nos encantaría conocer tu opinión; la encuesta toma unos 4 minutos.\n\n' +
    'Tus respuestas son anónimas y solo se usarán con fines de investigación. No compartimos tus datos con nadie.')
    .setCollectEmail(false)
    .setProgressBar(true)
    .setAllowResponseEdits(false)
    .setConfirmationMessage('¡Gracias por tu tiempo! Tus respuestas nos ayudan muchísimo.');

  // Sección 1 — Sobre ti
  opcion(f, '¿Cuál es tu edad?', ['Menos de 18', '18 a 24', '25 a 34', '35 a 44', '45 a 54', '55 o más']);
  texto(f, '¿En qué municipio o colonia vives?');
  opcion(f, '¿A qué te dedicas principalmente?', [
    'Estudiante', 'Empleado(a)', 'Tengo un negocio propio',
    'Contratista o técnico (electricista, plomero, albañil, etc.)', 'Hogar',
  ], { otro: true });

  // Sección 2 — Hábitos de compra
  seccion(f, 'Tus hábitos de compra');
  opcion(f, '¿Con qué frecuencia compras en negocios locales de tu zona?', [
    'Diario', 'Varias veces por semana', 'Una vez por semana', 'Cada dos semanas', 'Una vez al mes o menos',
  ]);
  casillas(f, '¿En qué tipo de negocios compras al menos una vez al mes?', [
    'Restaurantes / fondas / comida', 'Cafeterías', 'Tiendas de abarrotes', 'Ferreterías / tlapalerías',
    'Material eléctrico', 'Papelerías', 'Farmacias', 'Estéticas / barberías',
  ], { otro: true });
  opcion(f, '¿En cuántos negocios diferentes compras de forma regular (al menos una vez al mes)?', [
    '1 a 2', '3 a 5', '6 a 10', 'Más de 10',
  ]);
  casillas(f, '¿Por qué regresas a un negocio? (elige máximo 3)', [
    'Precio', 'Cercanía', 'Calidad', 'Buen trato / atención', 'Promociones o descuentos',
    'Rapidez', 'Me conocen o me dan crédito/fiado', 'Variedad de productos',
  ], { max: 3 });
  casillas(f, '¿Cómo pagas normalmente en esos negocios?', [
    'Efectivo', 'Tarjeta de débito o crédito', 'Transferencia', 'Pago con el celular (CoDi, QR, Mercado Pago, etc.)',
  ]);

  // Sección 3 — Programas de recompensas
  seccion(f, 'Programas de recompensas', 'Tarjetas de sellos, puntos, monederos electrónicos, membresías, etc.');
  opcion(f, '¿En cuántos negocios tienes tarjeta o programa de puntos/sellos?', ['Ninguno', '1 a 2', '3 a 5', 'Más de 5']);
  opcion(f, '¿Qué tan seguido usas esas tarjetas o programas?', [
    'Siempre', 'A veces', 'Casi nunca, se me olvidan o las pierdo', 'No tengo ninguno',
  ]);
  casillas(f, '¿Qué es lo que más te molesta de las tarjetas de sellos o programas de puntos?', [
    'Se me olvida llevar la tarjeta', 'Se me pierden', 'Tardan mucho en darme el premio', 'Los puntos caducan',
    'Tengo que descargar una app por cada negocio', 'Me piden muchos datos', 'No sé cuántos puntos llevo', 'Nada, me gustan',
  ], { otro: true });
  opcion(f, '¿Qué recompensa prefieres?', [
    'Descuento directo en mi compra', 'Producto gratis (ej. la décima comida gratis)', 'Puntos que cambio por lo que yo elija',
    'Dinero de regreso en un monedero (cashback)', 'Promociones exclusivas para clientes frecuentes',
  ]);
  opcion(f, '¿Cada cuánto te gustaría recibir una recompensa para que valga la pena?', [
    'Cada 5 compras o menos', 'Cada 6 a 10 compras', 'Una vez al mes', 'No importa, mientras el premio sea bueno',
  ]);
  escala(f, '¿Qué tanto influye que un negocio tenga recompensas para que lo elijas sobre otro?', 'Nada', 'Muchísimo');
  const esContratista = opcion(f, '¿Compras material de construcción, eléctrico o de plomería con frecuencia por trabajo?', [
    'Sí', 'No',
  ], { ayuda: 'Por ejemplo, si eres electricista, plomero, albañil, contratista o técnico.' });

  // Sección 4 — Solo contratistas
  const pbContratistas = seccion(f, 'Preguntas para contratistas y técnicos');
  opcion(f, '¿Compras siempre en la misma ferretería o tienda eléctrica?', [
    'Sí, siempre en la misma', 'En 2 o 3 de confianza', 'Donde esté más barato', 'Donde me quede más cerca de la obra',
  ]);
  opcion(f, '¿Te dan precio especial o crédito?', ['Precio especial', 'Crédito', 'Ambos', 'Ninguno']);
  casillas(f, '¿Qué beneficio te haría comprar siempre en el mismo lugar? (elige máximo 2)', [
    'Precio de contratista', 'Crédito', 'Puntos o dinero de regreso por cada compra', 'Descuentos por volumen',
    'Regalos (herramienta, material, etc.)',
  ], { max: 2 });

  // Sección 5 — Tu opinión
  const pbOpinion = seccion(f, 'Tu opinión',
    'Imagina que pudieras tener en un solo lugar, desde tu celular, los puntos, sellos y recompensas de varios ' +
    'negocios de tu zona (restaurantes, ferreterías, tiendas, etc.), y que para acumularlos solo tuvieras que ' +
    'mostrar un código QR al pagar, sin tarjetas de cartón.');
  escala(f, '¿Qué tan probable es que usaras algo así?', 'Nada probable', 'Muy probable');
  opcion(f, '¿Cómo preferirías usarlo?', [
    'Una app en mi celular', 'Una página web, sin descargar nada', 'Por WhatsApp',
    'Una tarjeta física con código QR', 'Solo dando mi número de teléfono al pagar',
  ], { otro: true });
  casillas(f, '¿Qué te preocuparía o haría que no lo usaras?', [
    'Compartir mis datos', 'Tener otra app más', 'Que pocos negocios de mi zona lo tengan',
    'Que los puntos no valgan la pena', 'Que sea complicado', 'Nada, lo usaría',
  ], { otro: true });
  opcion(f, '¿Darías tu número o correo a cambio de recibir recompensas?', ['Sí, cualquiera de los dos', 'Solo correo', 'Solo número', 'No']);
  texto(f, '¿Qué te gustaría que tuviera algo así?', { largo: true });
  texto(f, 'Si te gustaría participar en una plática de 15 minutos sobre este tema, déjanos tu correo o WhatsApp', {
    ayuda: 'Opcional. Solo lo usaremos para esto.',
  });

  // Salto: si NO es contratista, pasar directo a "Tu opinión"
  esContratista.setChoices([
    esContratista.createChoice('Sí', pbContratistas),
    esContratista.createChoice('No', pbOpinion),
  ]);

  return f;
}

/* ------------------------------------------------------------------ */
/* 2. Encuesta a negocios                                              */
/* ------------------------------------------------------------------ */

function crearEncuestaNegocios() {
  const f = FormApp.create('Encuesta para negocios: clientes frecuentes');
  f.setDescription(
    'Estamos haciendo un estudio sobre cómo los negocios locales atienden y premian a sus clientes frecuentes. ' +
    'Toma unos 5 minutos.\n\n' +
    'Sus respuestas son confidenciales y solo se usan con fines de investigación.')
    .setCollectEmail(false)
    .setProgressBar(true)
    .setConfirmationMessage('¡Muchas gracias por su tiempo! Si nos dejó su contacto, le escribiremos más adelante.');

  // Sección 1 — El negocio
  opcion(f, '¿De qué giro es su negocio?', [
    'Restaurante / fonda / comida', 'Cafetería', 'Ferretería / tlapalería', 'Material eléctrico',
    'Papelería', 'Farmacia', 'Abarrotes', 'Estética / barbería',
  ], { otro: true });
  opcion(f, '¿Cuál es su papel en el negocio?', ['Dueño(a)', 'Encargado(a) / gerente', 'Empleado(a)']);
  opcion(f, '¿Cuánto tiempo tiene el negocio?', ['Menos de 1 año', '1 a 3 años', '4 a 10 años', 'Más de 10 años']);
  opcion(f, '¿Cuántas personas trabajan en el negocio (incluyéndole)?', ['1', '2 a 3', '4 a 10', 'Más de 10']);
  texto(f, 'Municipio o colonia del negocio');

  // Sección 2 — Ventas y clientes
  seccion(f, 'Sus clientes');
  opcion(f, '¿Cuántos clientes atiende en un día normal, aproximadamente?', ['Menos de 20', '20 a 50', '51 a 100', 'Más de 100']);
  opcion(f, '¿Qué parte de sus clientes diría que son frecuentes (vienen cada semana o cada mes)?', [
    'Pocos (menos del 25%)', 'Una parte (25% a 50%)', 'La mayoría (51% a 75%)', 'Casi todos (más del 75%)',
  ]);
  opcion(f, '¿Qué usa para registrar sus ventas?', [
    'Nada', 'Libreta / cuaderno', 'Excel o similar', 'Sistema de punto de venta', 'App en el celular',
  ], { otro: true });
  casillas(f, '¿Cómo le pagan sus clientes?', [
    'Efectivo', 'Tarjeta (terminal)', 'Transferencia', 'Pago con el celular (CoDi, QR, Mercado Pago, etc.)',
  ]);
  opcion(f, '¿Guarda algún dato de sus clientes (nombre, teléfono)?', [
    'No', 'Sí, en una libreta', 'Sí, en el WhatsApp del negocio', 'Sí, en un sistema o Excel',
  ]);
  opcion(f, '¿Sabe quiénes son sus mejores clientes?', [
    'Sí, los tengo registrados', 'Sí, de memoria', 'Más o menos', 'No',
  ]);

  // Sección 3 — Recompensas
  seccion(f, 'Recompensas a clientes frecuentes');
  casillas(f, '¿Qué hace hoy para que sus clientes regresen?', [
    'Descuentos', 'Regalos o producto extra', 'Tarjeta de sellos', 'Crédito / fiado', 'Precio especial a clientes frecuentes',
    'Trato personal', 'Nada en especial',
  ], { otro: true });
  opcion(f, '¿Ha usado alguna vez tarjetas de sellos o programas de puntos?', [
    'Sí, y funcionó bien', 'Sí, pero no funcionó', 'No, nunca',
  ]);
  casillas(f, '¿Qué problemas ha tenido (o cree que tendría) con las tarjetas de sellos o puntos?', [
    'Los clientes las pierden u olvidan', 'Hacen trampa o falsifican sellos', 'Cuesta imprimirlas',
    'Es difícil llevar el control', 'No sé si de verdad funcionan', 'Ninguno',
  ], { otro: true });
  opcion(f, '¿Qué tipo de recompensa le parecería mejor para su negocio?', [
    'Puntos por cada peso gastado', 'Sellos (ej. 10 compras = 1 gratis)', 'Descuentos para clientes frecuentes',
    'Dinero de regreso en monedero (cashback)', 'Niveles (cliente plata, oro, etc.)', 'No estoy seguro(a)',
  ]);
  texto(f, '¿Qué premio le parecería razonable dar a un cliente frecuente sin perder dinero?', {
    largo: true, ayuda: 'Ejemplo: "un café gratis cada 10 compras" o "5% de descuento".',
  });

  // Sección 4 — Tecnología y precio
  seccion(f, 'Tecnología y precio');
  casillas(f, '¿Qué tiene en la caja o mostrador?', [
    'Celular Android', 'iPhone', 'Tablet', 'Computadora', 'Terminal o sistema de punto de venta', 'Nada de esto',
  ]);
  opcion(f, '¿Quién se encargaría de registrar los puntos de los clientes?', [
    'Yo mismo(a)', 'Un familiar', 'Un empleado(a)', 'No hay quién',
  ]);
  opcion(f, '¿Cuánto tiempo por cliente le parecería aceptable para registrar sus puntos al cobrar?', [
    'Menos de 10 segundos', '10 a 30 segundos', 'Hasta 1 minuto', 'No tendría tiempo para eso',
  ]);
  f.addSectionHeaderItem().setTitle('Imagine lo siguiente').setHelpText(
    'Una herramienta en el celular para premiar a sus clientes frecuentes con puntos, sellos o descuentos. ' +
    'El cliente muestra un código QR al pagar y se le suman sus puntos; usted ve quiénes son sus mejores clientes ' +
    'y quiénes dejaron de venir.');
  escala(f, '¿Qué tanto le interesaría usar algo así en su negocio?', 'Nada', 'Muchísimo');
  casillas(f, '¿Qué le gustaría saber o poder hacer con sus clientes?', [
    'Saber quiénes vienen más', 'Saber cuánto gasta cada cliente', 'Saber quién dejó de venir',
    'Enviarles promociones', 'Felicitarlos en su cumpleaños', 'Nada en especial',
  ], { otro: true });
  opcion(f, '¿Qué forma de pago le parecería mejor?', [
    'Mensualidad fija', 'Pago según el número de clientes', 'Gratis con funciones básicas y pago por funciones extra', 'No pagaría',
  ]);
  opcion(f, '¿Cuánto le parecería justo pagar al mes?', [
    'Nada', 'Menos de $200 MXN', '$200 a $400 MXN', '$401 a $700 MXN', 'Más de $700 MXN',
  ]);

  // Sección 5 — Cierre
  seccion(f, 'Para terminar');
  casillas(f, '¿Qué le preocuparía de usar una herramienta así?', [
    'Que sea complicada', 'El costo', 'No tener tiempo', 'Perder dinero con las recompensas', 'Que mis clientes no la usen',
    'Seguridad de la información', 'Nada',
  ], { otro: true });
  opcion(f, '¿Le gustaría que le contactemos para conocer los resultados del estudio o probar herramientas así sin costo?', [
    'Sí', 'Tal vez', 'No',
  ]);
  texto(f, 'Si respondió que sí o tal vez, déjenos el nombre del negocio y un WhatsApp o correo', {
    ayuda: 'Opcional. Solo lo usaremos para esto.',
  });
  texto(f, 'Comentarios o sugerencias', { largo: true });

  return f;
}

/* ------------------------------------------------------------------ */
/* 3. Registro interno de entrevistas (lo llena el equipo)            */
/* ------------------------------------------------------------------ */

function crearRegistroEntrevistas() {
  const f = FormApp.create('[Interno] Registro de entrevistas');
  f.setDescription(
    'Uso exclusivo del equipo. Llenar el MISMO DÍA de cada entrevista. ' +
    'No anotar datos personales sensibles; los contactos van en la lista privada del PO.')
    .setCollectEmail(false)
    .setShowLinkToRespondAgain(true)
    .setConfirmationMessage('Registrado. Recuerda subir el audio (si se grabó) a la carpeta del equipo.');

  f.addDateItem().setTitle('Fecha de la entrevista').setRequired(true);
  opcion(f, 'Entrevistó', ['PO / Analista', 'Tech Lead', 'Backend', 'Frontend / UX', 'Full-stack / DevOps']);
  opcion(f, 'Tomó notas', ['PO / Analista', 'Tech Lead', 'Backend', 'Frontend / UX', 'Full-stack / DevOps', 'Nadie (entrevista individual)']);
  opcion(f, 'Tipo de entrevistado', ['Negocio', 'Cliente', 'Contratista / técnico']);
  opcion(f, 'Giro (si es negocio)', [
    'Restaurante / comida', 'Cafetería', 'Ferretería', 'Material eléctrico', 'Papelería', 'Farmacia', 'No aplica',
  ], { otro: true });
  texto(f, 'Zona / colonia');
  opcion(f, '¿Se grabó el audio con autorización?', ['Sí', 'No']);

  seccion(f, 'Supuestos');
  opcion(f, '¿Quiere / valora un programa de lealtad?', ['Sí', 'No', 'No quedó claro']);
  opcion(f, '¿Usaría una sola herramienta para los puntos de varios negocios?', ['Sí', 'No', 'No quedó claro']);
  opcion(f, '¿Pagaría por la herramienta? (solo negocios)', ['Sí', 'No', 'Tal vez', 'No aplica']);
  texto(f, '¿Cuánto pagaría o qué modelo prefiere?');
  casillas(f, 'Mecanismos de lealtad que le interesan', [
    'Puntos por monto', 'Sellos / visitas', 'Descuentos', 'Cashback / monedero', 'Niveles', 'Cupones / promociones', 'Ninguno',
  ], { req: false });

  seccion(f, 'Hallazgos');
  texto(f, 'Contexto (cómo compra / premia a sus clientes hoy)', { largo: true, req: true });
  texto(f, 'Dolores o problemas detectados', { largo: true, req: true });
  texto(f, 'Citas textuales relevantes', { largo: true });
  texto(f, 'Reacción a la idea', { largo: true });
  texto(f, 'Top 3 hallazgos de esta entrevista', { largo: true, req: true });
  opcion(f, '¿Acepta que le volvamos a contactar?', ['Sí', 'Tal vez', 'No', 'No aplica']);
  escala(f, '¿Qué tan útil fue esta entrevista?', 'Poco', 'Muy útil');

  return f;
}
