# 06 · Plan de fases (roadmap)

Duraciones estimadas con 10–15 h/semana por persona. Se ajustan al cierre de cada fase.

| Fase | Duración | Objetivo | Entregables principales |
|------|:--------:|----------|-------------------------|
| **0 · Descubrimiento y documentación** | 3–4 semanas | Entender el problema y definir el MVP | Entrevistas y encuesta, resultados de investigación, personas, backlog priorizado, prototipo de baja fidelidad, arquitectura y stack, repositorio listo |
| **1 · Base técnica y diseño** | 2–3 semanas | Cimientos del sistema | Prototipo en Figma de alta fidelidad, modelo de datos, autenticación con roles (cliente/negocio/admin), CI/CD y ambiente de pruebas |
| **2 · MVP** | 6–8 semanas (3–4 sprints) | Producto mínimo usable | Registro de negocios, catálogo, exploración, pedidos, motor de lealtad (puntos y sellos), QR de mostrador, monedero, panel de negocio, panel admin mínimo |
| **3 · Piloto** | 4 semanas | Probar con negocios reales | 5 negocios piloto en 2+ giros, capacitación, soporte, métricas, correcciones |
| **4 · Mejora y crecimiento** | Continua | Escalar | Niveles, cashback, cupones, pagos en línea, empleados por negocio, notificaciones, app/PWA mejorada |

## Detalle de la Fase 0 (semana a semana)

| Semana | PO | Tech Lead | Backend | Frontend | DevOps/SM |
|--------|----|-----------|---------|----------|-----------|
| **1** | Guiones de entrevista, lista de negocios a contactar, encuesta | Comparar opciones de stack | Investigar motores de lealtad existentes | Análisis de competencia (UX de Rappi, DiDi Food, apps de lealtad) | Repositorio, tablero, canales, plantillas de reporte |
| **2** | Entrevistas (con programador en pareja) | Entrevistas en pareja + borrador de arquitectura | Entrevistas en pareja + borrador de modelo de datos | Entrevistas en pareja + flujos de usuario | Entrevistas en pareja + propuesta de CI/CD y hosting |
| **3** | Entrevistas restantes, síntesis, personas | Arquitectura final (ADR) | Modelo de datos v1 | Wireframes de baja fidelidad | Ambientes de desarrollo listos |
| **4** | Backlog priorizado del MVP, presentación de resultados | Estimación del MVP con el equipo | Estimación | Validar wireframes con 2–3 entrevistados | Reporte de cierre de fase |

**Hito de cierre de Fase 0:** revisión con todo el equipo (y asesor, si aplica) donde se aprueba el alcance del MVP y el stack.

## Riesgos principales

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|:-----------:|:-------:|------------|
| Alcance demasiado grande ("ser como Rappi") | Alta | Alto | MVP estricto; todo lo demás va al backlog de Fase 4 |
| Negocios no se comprometen al piloto | Media | Alto | Reclutar desde las entrevistas; ofrecer piloto gratis |
| Catálogos enormes (ferreterías) | Media | Medio | Permitir carga por Excel/CSV y catálogo de "destacados" |
| Baja disponibilidad del equipo | Media | Medio | Reporte de horas semanal, replanear a tiempo |
| Dependencia de una sola persona en una parte técnica | Media | Medio | Revisión de código cruzada y documentación |
| Manejo de datos personales | Media | Alto | Aviso de privacidad, mínimos datos necesarios, contraseñas cifradas |
