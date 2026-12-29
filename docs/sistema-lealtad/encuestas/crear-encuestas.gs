/**
 * Sistema de Lealtad Multi-Negocio — Creador de encuestas en Google Forms
 *
 * Crea en tu Google Drive:
 *   1. Encuesta para CLIENTES (para difundir, meta 50+ respuestas)
 *   2. Encuesta para NEGOCIOS (para negocios que no se puedan entrevistar en persona
 *      o como filtro previo, y para reclutar negocios piloto)
 *   3. Registro INTERNO de entrevistas (lo llena el equipo después de cada entrevista)
 *   + Una hoja de cálculo con todas las respuestas y una pestaña "Enlaces"
 *   + Una carpeta "Sistema de Lealtad - Encuestas" donde se guarda todo
 *
 * Cómo usarlo: ver README.md en esta misma carpeta.
 * Ejecuta la función: crearTodo
 */

const CARPETA = 'Sistema de Lealtad - Encuestas';

function crearTodo() {
  const carpeta = DriveApp.createFolder(CARPETA);
  const hoja = SpreadsheetApp.create('Respuestas - Encuestas Sistema de Lealtad');

  const formularios = [
    ['Encuesta a clientes', crearEncuestaClientes()],
    ['Encuesta a negocios', crearEncuestaNegocios()],
    ['Registro interno de entrevistas', crearRegistroEntrevistas()],
  ];

  formularios.forEach(([, form]) => {
    form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());
    DriveApp.getFileById(form.getId()).moveTo(carpeta);
  });
  DriveApp.getFileById(hoja.getId()).moveTo(carpeta);

  // Pestaña con los enlaces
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

const CONCEPTO =
  'Imagina una página web/app donde puedes pedir en muchos negocios de tu zona ' +
  '(restaurantes, ferreterías, tiendas eléctricas, papelerías, etc.) y en cada compra ' +
  'acumulas puntos o sellos que cambias por descuentos o productos gratis. ' +
  'Todos tus puntos de todos los negocios se ven en un solo lugar, y también ' +
  'acumulas cuando compras en mostrador mostrando un código QR.';

const PRIVACIDAD =
  'Tus respuestas son anónimas y solo se usan para diseñar el proyecto. ' +
  'No compartimos tus datos. Si al final decides dejar un contacto, solo lo usaremos para invitarte a probar la plataforma.';

/* ------------------------------------------------------------------ */
/* 1. Encuesta a clientes                                              */
/* ------------------------------------------------------------------ */

function crearEncuestaClientes() {
  const f = FormApp.create('Encuesta: ¿Cómo compras en los negocios de tu zona?');
  f.setDescription(
    '¡Hola! Somos un equipo que está creando una plataforma de recompensas para negocios locales. ' +
    'Esta encuesta toma unos 4 minutos.\n\n' + PRIVACIDAD)
    .setCollectEmail(false)
    .setProgressBar(true)
    .setAllowResponseEdits(false)
    .setConfirmationMessage('¡Gracias por tu tiempo! Tus respuestas nos ayudan muchísimo. Si puedes, comparte esta encuesta con amigos y familia.');

  // Sección 1 — Perfil
  opcion(f, '¿Cuál es tu edad?', ['Menos de 18', '18 a 24', '25 a 34', '35 a 44', '45 a 54', '55 o más']);
  texto(f, '¿En qué municipio o colonia vives?', { ayuda: 'Opcional. Nos ayuda a saber qué zonas conviene atender primero.' });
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
  casillas(f, '¿Por qué regresas a un negocio? (elige máximo 3)', [
    'Precio', 'Cercanía', 'Calidad', 'Buen trato / atención', 'Promociones o descuentos',
    'Rapidez', 'Me conocen o me dan crédito/fiado', 'Variedad de productos',
  ], { max: 3 });
  casillas(f, '¿Cómo haces pedidos a negocios sin ir en persona?', [
    'Rappi', 'Uber Eats', 'DiDi Food', 'WhatsApp directo con el negocio', 'Llamada telefónica', 'No hago pedidos, siempre voy en persona',
  ], { otro: true });
  opcion(f, '¿Con qué frecuencia pides por app o en línea?', [
    'Nunca', 'Menos de una vez al mes', '1 a 3 veces al mes', 'Una vez por semana', 'Varias veces por semana',
  ]);

  // Sección 3 — Lealtad
  seccion(f, 'Programas de recompensas', 'Tarjetas de sellos, puntos, monederos electrónicos, membresías, etc.');
  opcion(f, '¿En cuántos negocios tienes tarjeta o programa de puntos/sellos?', ['Ninguno', '1 a 2', '3 a 5', 'Más de 5']);
  opcion(f, '¿Qué tan seguido usas esas tarjetas o programas?', [
    'Siempre', 'A veces', 'Casi nunca, se me olvidan o las pierdo', 'No tengo ninguno',
  ]);
  opcion(f, '¿Qué recompensa prefieres?', [
    'Descuento directo en mi compra', 'Producto gratis (ej. la décima comida gratis)', 'Puntos que cambio por lo que yo elija',
    'Dinero de regreso en un monedero (cashback)', 'Promociones exclusivas para clientes frecuentes',
  ]);
  escala(f, '¿Qué tanto influye que un negocio tenga recompensas para que lo elijas sobre otro?', 'Nada', 'Muchísimo');

  // Sección 4 — Ferreterías / material eléctrico
  seccion(f, 'Ferreterías y material eléctrico');
  opcion(f, '¿Pedirías en línea a una ferretería o tienda de material eléctrico?', [
    'Sí, para pasar a recoger', 'Sí, con entrega a domicilio', 'Sí, de las dos formas', 'No, prefiero ir en persona',
  ]);
  casillas(f, '¿Qué necesitarías ver para pedirles en línea?', [
    'Precio', 'Si hay existencia', 'Fotos del producto', 'Tiempo de entrega', 'Poder preguntar / asesoría por chat', 'Especificaciones técnicas',
  ], { otro: true, req: false });
  const esContratista = opcion(f, '¿Compras material de construcción, eléctrico o de plomería con frecuencia por trabajo?', [
    'Sí', 'No',
  ], { ayuda: 'Por ejemplo, si eres electricista, plomero, albañil, contratista o técnico.' });

  // Sección 5 — Solo contratistas
  const pbContratistas = seccion(f, 'Preguntas para contratistas y técnicos');
  opcion(f, '¿Compras siempre en la misma ferretería o tienda eléctrica?', [
    'Sí, siempre en la misma', 'En 2 o 3 de confianza', 'Donde esté más barato', 'Donde me quede más cerca de la obra',
  ]);
  opcion(f, '¿Te dan precio especial o crédito?', ['Precio especial', 'Crédito', 'Ambos', 'Ninguno']);
  casillas(f, '¿Qué beneficio te sería más útil? (elige máximo 2)', [
    'Precio de contratista', 'Crédito', 'Puntos o dinero de regreso', 'Pedir antes y solo pasar a recoger', 'Entrega en la obra',
  ], { max: 2 });

  // Sección 6 — Concepto
  const pbConcepto = seccion(f, 'Nuestra idea', CONCEPTO);
  escala(f, '¿Qué tan probable es que uses una plataforma así?', 'Nada probable', 'Muy probable');
  casillas(f, '¿Qué te preocuparía o haría que no la usaras?', [
    'Compartir mis datos', 'Tener otra app más', 'Que pocos negocios de mi zona estén', 'Que los puntos no valgan la pena',
    'Que sea complicada', 'Nada, la usaría',
  ], { otro: true });
  opcion(f, '¿Darías tu número o correo a cambio de recibir recompensas?', ['Sí, cualquiera de los dos', 'Solo correo', 'Solo número', 'No']);
  texto(f, '¿Qué le agregarías o qué te gustaría que tuviera?', { largo: true });
  texto(f, 'Si quieres probar la plataforma antes que nadie o platicar 15 minutos con nosotros, déjanos tu correo o WhatsApp', {
    ayuda: 'Opcional. Solo lo usaremos para esto.',
  });

  // Ramificación: si NO es contratista, saltar la sección de contratistas
  esContratista.setChoices([
    esContratista.createChoice('Sí', pbContratistas),
    esContratista.createChoice('No', pbConcepto),
  ]);

  return f;
}

/* ------------------------------------------------------------------ */
/* 2. Encuesta a negocios                                              */
/* ------------------------------------------------------------------ */

function crearEncuestaNegocios() {
  const f = FormApp.create('Encuesta para negocios: clientes frecuentes y recompensas');
  f.setDescription(
    'Estamos creando una plataforma para que negocios locales reciban pedidos en línea y premien a sus clientes ' +
    'frecuentes con puntos o sellos, sin necesidad de saber de tecnología. ' +
    'Nos gustaría conocer su experiencia. Toma unos 6 minutos.\n\n' +
    'Sus respuestas son confidenciales y solo se usan para diseñar el proyecto.')
    .setCollectEmail(false)
    .setProgressBar(true)
    .setConfirmationMessage('¡Muchas gracias! Si nos dejó su contacto, le escribiremos para invitarle al programa piloto gratuito.');

  // Sección 1 — El negocio
  opcion(f, '¿De qué giro es su negocio?', [
    'Restaurante / fonda / comida', 'Cafetería', 'Ferretería / tlapalería', 'Material eléctrico',
    'Papelería', 'Farmacia', 'Abarrotes', 'Estética / barbería',
  ], { otro: true });
  opcion(f, '¿Cuál es su papel en el negocio?', ['Dueño(a)', 'Encargado(a) / gerente', 'Empleado(a)']);
  opcion(f, '¿Cuánto tiempo tiene el negocio?', ['Menos de 1 año', '1 a 3 años', '4 a 10 años', 'Más de 10 años']);
  opcion(f, '¿Cuántas personas trabajan en el negocio (incluyéndole)?', ['1', '2 a 3', '4 a 10', 'Más de 10']);
  texto(f, 'Municipio o colonia del negocio', { ayuda: 'Opcional.' });

  // Sección 2 — Ventas
  seccion(f, 'Ventas y pedidos');
  opcion(f, '¿Cuántos clientes atiende en un día normal, aproximadamente?', ['Menos de 20', '20 a 50', '51 a 100', 'Más de 100']);
  opcion(f, '¿Qué parte de sus clientes diría que son frecuentes (vienen cada semana o cada mes)?', [
    'Pocos (menos del 25%)', 'Una parte (25% a 50%)', 'La mayoría (51% a 75%)', 'Casi todos (más del 75%)',
  ]);
  casillas(f, '¿Por dónde le hacen pedidos o compras?', [
    'Mostrador / en persona', 'WhatsApp', 'Teléfono', 'Rappi', 'Uber Eats', 'DiDi Food', 'Redes sociales (Facebook, Instagram)', 'Página web propia',
  ], { otro: true });
  opcion(f, '¿Qué usa para registrar sus ventas?', [
    'Nada', 'Libreta / cuaderno', 'Excel o similar', 'Sistema de punto de venta', 'App en el celular',
  ], { otro: true });
  opcion(f, '¿Cuántos productos diferentes maneja aproximadamente?', ['Menos de 50', '50 a 200', '201 a 1,000', 'Más de 1,000']);
  opcion(f, '¿Tiene su lista de productos y precios en digital (Excel, sistema, etc.)?', ['Sí, completa', 'Solo una parte', 'No']);
  const usaApps = opcion(f, '¿Vende actualmente por apps de entrega (Rappi, Uber Eats, DiDi Food, etc.)?', ['Sí', 'No']);

  // Sección 3 — Solo si usa apps de entrega
  const pbApps = seccion(f, 'Apps de entrega');
  escala(f, '¿Cómo considera las comisiones que le cobran?', 'Muy justas', 'Muy caras');
  opcion(f, '¿Qué porcentaje de comisión le cobran aproximadamente?', ['Menos de 15%', '15% a 25%', '26% a 35%', 'Más de 35%', 'No sé']);
  texto(f, '¿Qué es lo que menos le gusta de esas apps?', { largo: true });

  // Sección 4 — Lealtad
  const pbLealtad = seccion(f, 'Clientes frecuentes y recompensas');
  casillas(f, '¿Qué hace hoy para que sus clientes regresen?', [
    'Descuentos', 'Regalos o producto extra', 'Tarjeta de sellos', 'Crédito / fiado', 'Precio especial a clientes frecuentes',
    'Trato personal', 'Nada en especial',
  ], { otro: true });
  opcion(f, '¿Ha usado alguna vez tarjetas de sellos o programas de puntos?', [
    'Sí, y funcionó bien', 'Sí, pero no funcionó', 'No, nunca',
  ]);
  opcion(f, '¿Sabe quiénes son sus mejores clientes?', [
    'Sí, los tengo registrados', 'Sí, de memoria', 'Más o menos', 'No',
  ]);
  opcion(f, '¿Qué tipo de recompensa le parecería mejor para su negocio?', [
    'Puntos por cada peso gastado', 'Sellos (ej. 10 compras = 1 gratis)', 'Descuentos para clientes frecuentes',
    'Dinero de regreso en monedero (cashback)', 'Niveles (cliente plata, oro, etc.)', 'No estoy seguro(a)',
  ]);
  texto(f, '¿Qué premio le parecería razonable dar a un cliente frecuente sin perder dinero?', {
    largo: true, ayuda: 'Ejemplo: "un café gratis cada 10 compras" o "5% de descuento".',
  });

  // Sección 5 — Tecnología y precio
  seccion(f, 'Tecnología y precio');
  opcion(f, '¿Quién usaría el celular o la computadora para atender la plataforma?', [
    'Yo mismo(a)', 'Un familiar', 'Un empleado(a)', 'No hay quién',
  ]);
  opcion(f, '¿Cuánto tiempo al día podría dedicar a atender pedidos en línea?', [
    'Menos de 15 minutos', '15 a 30 minutos', '30 minutos a 1 hora', 'Más de 1 hora',
  ]);
  f.addSectionHeaderItem().setTitle('Nuestra idea').setHelpText(
    'Una página web/app donde su negocio publica sus productos, recibe pedidos en línea y crea su propio ' +
    'programa de recompensas (puntos, sellos o descuentos) en pocos minutos. Sus clientes acumulan en cada compra, ' +
    'en línea o en mostrador mostrando un código QR, y usted ve quiénes son sus clientes más frecuentes.');
  escala(f, '¿Qué tanto le interesaría usar una plataforma así en su negocio?', 'Nada', 'Muchísimo');
  opcion(f, '¿Qué forma de pago le parecería mejor?', [
    'Mensualidad fija', 'Comisión pequeña por cada pedido en línea', 'Gratis con funciones básicas y pago por funciones extra', 'No pagaría',
  ]);
  opcion(f, '¿Cuánto le parecería justo pagar al mes?', [
    'Nada', 'Menos de $200 MXN', '$200 a $400 MXN', '$401 a $700 MXN', 'Más de $700 MXN',
  ]);

  // Sección 6 — Cierre
  seccion(f, 'Para terminar');
  casillas(f, '¿Qué le preocuparía de usar una plataforma así?', [
    'Que sea complicada', 'El costo', 'No tener tiempo', 'Perder dinero con las recompensas', 'Que mis clientes no la usen',
    'Seguridad de la información', 'Nada',
  ], { otro: true });
  opcion(f, '¿Le gustaría ser negocio piloto GRATIS durante unos meses?', ['Sí', 'Tal vez, quiero más información', 'No']);
  texto(f, 'Si respondió que sí o tal vez, déjenos el nombre del negocio y un WhatsApp o correo', {
    ayuda: 'Opcional. Solo lo usaremos para contactarle sobre el piloto.',
  });
  texto(f, 'Comentarios o sugerencias', { largo: true });

  // Ramificación: si NO usa apps de entrega, saltar esa sección
  usaApps.setChoices([
    usaApps.createChoice('Sí', pbApps),
    usaApps.createChoice('No', pbLealtad),
  ]);

  return f;
}

/* ------------------------------------------------------------------ */
/* 3. Registro interno de entrevistas (lo llena el equipo)            */
/* ------------------------------------------------------------------ */

function crearRegistroEntrevistas() {
  const f = FormApp.create('[Interno] Registro de entrevistas — Sistema de Lealtad');
  f.setDescription(
    'Uso exclusivo del equipo. Llenar el MISMO DÍA de cada entrevista. ' +
    'No anotar datos personales sensibles; los contactos de negocios piloto van en la lista privada del PO.')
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
  opcion(f, '¿Usaría una sola plataforma para varios negocios?', ['Sí', 'No', 'No quedó claro']);
  opcion(f, '¿Pagaría por la herramienta? (solo negocios)', ['Sí', 'No', 'Tal vez', 'No aplica']);
  texto(f, '¿Cuánto pagaría o qué modelo prefiere?');
  casillas(f, 'Mecanismos de lealtad que le interesan', [
    'Puntos por monto', 'Sellos / visitas', 'Descuentos', 'Cashback / monedero', 'Niveles', 'Cupones / promociones', 'Ninguno',
  ], { req: false });

  seccion(f, 'Hallazgos');
  texto(f, 'Contexto (cómo vende / compra hoy)', { largo: true, req: true });
  texto(f, 'Dolores o problemas detectados', { largo: true, req: true });
  texto(f, 'Citas textuales relevantes', { largo: true });
  texto(f, 'Reacción al concepto', { largo: true });
  texto(f, 'Top 3 hallazgos de esta entrevista', { largo: true, req: true });
  opcion(f, '¿Acepta ser negocio piloto / volver a contactarle?', ['Sí', 'Tal vez', 'No', 'No aplica']);
  escala(f, '¿Qué tan útil fue esta entrevista?', 'Poco', 'Muy útil');

  return f;
}
