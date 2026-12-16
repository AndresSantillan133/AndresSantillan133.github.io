# 04 · Forma de trabajo semanal

## 1. Metodología

**Scrum ligero** adaptado a un equipo de 5:
- **Fase 0 (documentación):** sprints de **1 semana** (para ajustar rápido).
- **Fases de desarrollo:** sprints de **2 semanas**.
- Dedicación supuesta: **10–15 horas por persona a la semana** (ajustar a la realidad del equipo; si es tiempo completo, se escala el plan).

## 2. Calendario de una semana tipo

| Día | Reunión / actividad | Duración | Quién |
|-----|--------------------|:--------:|-------|
| **Lunes** | **Planeación** (inicio de sprint): se eligen historias del backlog, se reparten tareas y se estiman | 45–60 min | Todos |
| **Martes** | Daily asíncrono (mensaje en el canal antes de las 11:00) | 5 min | Todos |
| **Miércoles** | **Sync del equipo** en vivo: avance, bloqueos, demos rápidas. En desarrollo incluye refinamiento del backlog | 30 min | Todos |
| **Jueves** | Daily asíncrono · Espacio para *pair programming* y revisiones de código | 5 min | Todos |
| **Viernes** | **Revisión** (demo de lo terminado) + **Retrospectiva** + cierre del **reporte semanal** | 60 min | Todos |

En sprints de 2 semanas: la planeación es el lunes de la semana 1 y la revisión + retro el viernes de la semana 2; el viernes intermedio solo se entrega el reporte semanal.

### Formato del daily asíncrono (canal #daily)
```
✅ Ayer/último avance:
🎯 Hoy/siguiente:
🚧 Bloqueos:
```

## 3. Herramientas

| Necesidad | Herramienta sugerida |
|-----------|---------------------|
| Comunicación | Discord o WhatsApp (canales: #general, #daily, #dev, #entrevistas) |
| Tablero de tareas | GitHub Projects (o Trello) — columnas: Backlog · Por hacer · En progreso · En revisión · Prueba de aceptación · Hecho |
| Documentación | Este repositorio (`docs/`) + Notion/Google Drive para notas de entrevistas |
| Diseño | Figma |
| Código | GitHub |
| Videollamadas | Google Meet / Discord |

## 4. Flujo de trabajo con Git

- Rama principal `main` (siempre desplegable) y rama `develop` para integración.
- Una rama por tarea: `feature/<nombre-corto>`, `fix/<nombre-corto>`, `docs/<nombre-corto>`.
- Commits claros en español: `feat: registro de negocio`, `fix: cálculo de puntos con decimales`.
- Todo cambio entra por **Pull Request** con al menos **1 revisión** (Tech Lead o compañero).
- No se hace merge si fallan las pruebas automáticas.

## 5. Historias de usuario

Formato (ver [plantilla](plantillas/historia-de-usuario.md)):
> **Como** dueño de ferretería **quiero** configurar "1 punto por cada $50" **para** premiar a mis clientes frecuentes.

Cada historia lleva **criterios de aceptación** y estimación en puntos (1, 2, 3, 5, 8). Si una historia vale más de 8, se divide.

## 6. Definition of Done

Una tarea está **Hecha** cuando:
- [ ] El código está en `develop` vía Pull Request revisado.
- [ ] Tiene pruebas automatizadas (cuando aplica) y todas pasan.
- [ ] Funciona en celular y en computadora.
- [ ] El PO hizo la prueba de aceptación y la aprobó.
- [ ] Se actualizó la documentación si cambió algo de uso o de API.

Para tareas de documentación/investigación: el documento está en el repositorio, revisado por al menos otra persona.

## 7. Stack propuesto (a confirmar)

Propuesta del Tech Lead a validar en la Fase 0, pensada para un equipo pequeño y costo bajo:

| Capa | Opción recomendada | Alternativa |
|------|-------------------|-------------|
| Frontend | Next.js (React) + Tailwind, como PWA | Vue/Nuxt |
| Backend | Node.js (NestJS o Express) con API REST | Django / Laravel |
| Base de datos | PostgreSQL | MySQL |
| Autenticación | Supabase Auth o JWT propio | Firebase Auth |
| Hosting | Vercel (frontend) + Railway/Render (backend y BD) | Firebase / AWS |
| Pruebas | Jest/Vitest + Playwright | Cypress |

> La decisión final se registra como ADR con la [plantilla de decisiones](plantillas/registro-de-decision.md).
