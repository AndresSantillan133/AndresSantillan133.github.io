# Encuestas en Google Forms

El archivo [`crear-encuestas.gs`](crear-encuestas.gs) crea **automáticamente** en tu Google Drive:

| Formulario | Para quién | Preguntas | Duración |
|------------|-----------|:---------:|:--------:|
| **Encuesta a clientes** | Público general (difundir por WhatsApp, redes, grupos). Meta: **50+ respuestas** | 24 | ~4 min |
| **Encuesta a negocios** | Negocios que no se puedan entrevistar en persona, o como filtro previo. Recluta negocios piloto | 27 | ~5 min |
| **[Interno] Registro de entrevistas** | Lo llena el equipo después de cada entrevista en persona | 19 | ~5 min |

Además crea una **hoja de cálculo** con todas las respuestas (una pestaña por formulario) y una pestaña **"Enlaces"**, todo dentro de la carpeta **"Estudio de hábitos de compra - Encuestas"**.

Las encuestas hablan de un "estudio de hábitos de compra" para no revelar el proyecto, y se enfocan solo en lealtad (no en pedidos en línea). A quien no es contratista no le salen las preguntas de contratistas.

## Cómo crearlas (5 minutos, no hace falta saber programar)

1. Entra a **https://script.google.com** con la cuenta de Google del equipo y da clic en **"Nuevo proyecto"**.
2. Borra lo que aparece en el editor y **pega todo el contenido** de `crear-encuestas.gs`.
3. Da clic en **Guardar** (ícono de disco).
4. Arriba, en la lista de funciones, elige **`crearTodo`** (las 3 encuestas) o **`crearSoloClientes`** (solo la de clientes) y da clic en **Ejecutar**.
5. Google pedirá permisos:
   - Clic en **"Revisar permisos"** y elige tu cuenta.
   - Saldrá *"Google no verificó esta app"*: es normal porque el script es tuyo. Da clic en **"Configuración avanzada"** → **"Ir a Proyecto sin título (no seguro)"** → **"Permitir"**.
   - Los permisos son para crear formularios, la hoja de respuestas y la carpeta en tu Drive.
6. Espera unos 30–60 segundos. Al terminar, en el **Registro de ejecución** aparecen los enlaces. También están en la pestaña **"Enlaces"** de la hoja de respuestas, en tu Drive.

> Ejecútalo **una sola vez**. Si lo vuelves a ejecutar, se crea otra copia de todo.

## Antes de difundir

- [ ] Que la PO y al menos otra persona respondan cada encuesta de prueba (desde el enlace **para responder**).
- [ ] Ajustar redacción, opciones o zonas si hace falta (desde el enlace **para editar**, en Google Forms directamente).
- [ ] Borrar las respuestas de prueba: en el formulario → pestaña **Respuestas** → ⋮ → **Borrar todas las respuestas**.
- [ ] Compartir el enlace de **edición** solo con el equipo (botón *Compartir* / agregar colaboradores).
- [ ] Opcional: acortar el enlace para responder (en Forms → **Enviar** → 🔗 → *Acortar URL*) y crear un código QR para pegarlo en negocios.

## Cómo difundir la encuesta a clientes

| Canal | Responsable sugerido |
|-------|---------------------|
| Grupos de WhatsApp de familia, amigos, escuela/trabajo | Todos (meta: 10 respuestas por persona) |
| Grupos de Facebook de la colonia o ciudad | PO |
| QR impreso en los negocios entrevistados (con su permiso) | PO + quien hizo la entrevista |
| Contratistas conocidos y grupos de oficios | Todos |

Mensaje sugerido:

> ¡Hola! Estamos creando una plataforma de recompensas para los negocios de la zona y nos ayudaría mucho tu opinión. Son 4 minutos y es anónima 🙏 [enlace]

## Seguimiento

- La PO revisa la hoja de respuestas cada lunes y reporta el avance en el **reporte semanal** (respuestas por encuesta vs. meta).
- Al cerrar la encuesta (fin de la semana 3 de la Fase 0): en Forms → **Respuestas** → desactivar **"Aceptar respuestas"**, y usar la pestaña **Resumen** para las gráficas del documento *Resultados de investigación*.
