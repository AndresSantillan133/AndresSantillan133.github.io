# 05 · Reportes

## 1. Resumen: qué se reporta y cuándo

| Reporte | Frecuencia | Quién lo hace | Para quién | Formato |
|---------|-----------|---------------|------------|---------|
| **Daily** | Lun–Vie (asíncrono) | Cada integrante | Equipo | Mensaje en #daily |
| **Reporte semanal** | Cada viernes | Scrum Master consolida; cada uno llena su sección | Equipo, asesor/profesor, interesados | [Plantilla](plantillas/reporte-semanal.md) |
| **Reporte de sprint** | Fin de cada sprint | Scrum Master + PO | Equipo y asesor | Demo + resumen |
| **Bitácora de decisiones** | Cuando se decide algo importante | Quien propone la decisión | Equipo | [Plantilla](plantillas/registro-de-decision.md) |
| **Reporte de investigación** | Fin de Fase 0 | PO | Todos | Documento + presentación |
| **Reporte mensual** | Último viernes del mes | PO + Tech Lead | Asesor / socios | 1 página |

## 2. Reporte semanal — contenido

Cada viernes, antes de la revisión, cada integrante llena su parte en `reportes/AAAA-MM-DD.md` (copiando la [plantilla](plantillas/reporte-semanal.md)):

1. **Resumen de la semana** (3–5 líneas, lo escribe el Scrum Master).
2. **Avance contra el plan:** % de historias/tareas completadas del sprint.
3. **Por integrante:**
   - Tareas completadas (con enlace al PR o documento).
   - Tareas en progreso.
   - Horas dedicadas.
   - Bloqueos.
4. **Entregables de la semana** (documentos, pantallas, funcionalidades).
5. **Riesgos y problemas** (con responsable y acción).
6. **Decisiones tomadas.**
7. **Plan de la siguiente semana.**

## 3. Métricas a dar seguimiento

### Durante la Fase 0 (investigación)
- Entrevistas realizadas vs. meta (por segmento).
- Respuestas de la encuesta.
- Negocios piloto comprometidos.
- Documentos terminados vs. planeados.

### Durante el desarrollo
- **Velocidad:** puntos de historia completados por sprint.
- **Burndown** del sprint.
- Historias aceptadas por el PO vs. rechazadas.
- Bugs abiertos / cerrados.
- Cobertura de pruebas (meta ≥ 60% en el backend).
- Horas por persona (para detectar sobrecarga).

### Durante el piloto
- Negocios activos, clientes registrados, pedidos por semana.
- Puntos emitidos vs. canjeados.
- % de clientes que regresan en 30 días.
- Tiempo de registro y configuración de un negocio.
- Satisfacción de negocios (encuesta 1–5) y comentarios.

## 4. Semáforo de estado

Cada reporte semanal incluye un estado general:

| Color | Significado |
|:-----:|-------------|
| 🟢 | En tiempo; sin bloqueos importantes |
| 🟡 | Retraso menor o riesgo identificado con plan de acción |
| 🔴 | Retraso que afecta la fecha de la fase o bloqueo sin solución |

## 5. Retrospectiva (viernes)

Formato rápido (20 min), las respuestas se anotan al final del reporte semanal:
- **¿Qué funcionó bien?**
- **¿Qué no funcionó?**
- **¿Qué vamos a cambiar la próxima semana?** (máximo 2 acciones, con responsable)
