# 02 · Roles del equipo

Equipo de **5 personas**: 4 programadores y 1 ingeniera de otra carrera (no programadora). Los nombres se completan en la tabla de asignación.

## 1. Asignación

| # | Rol principal | Rol secundario | Integrante |
|---|---------------|----------------|------------|
| 1 | **Product Owner / Analista de negocio e investigación** (no programadora) | Responsable de QA funcional (pruebas de aceptación) | _______ |
| 2 | **Tech Lead / Arquitecto** | Revisión de código, apoyo backend | _______ |
| 3 | **Desarrollador Backend** | Base de datos y motor de lealtad | _______ |
| 4 | **Desarrollador Frontend + UX/UI** | Diseño de pantallas y prototipos | _______ |
| 5 | **Full-stack / DevOps / QA técnico** | **Scrum Master** (facilitador) | _______ |

> El rol de Scrum Master puede rotar cada mes entre los programadores si el equipo lo prefiere. Se recomienda **no** dárselo al Tech Lead para no saturarlo.

## 2. Responsabilidades por rol

### 1 · Product Owner / Analista de negocio (no programadora)
Este rol es **clave**: es la voz del cliente y del negocio dentro del equipo.
- Dirige el **plan de entrevistas** y la síntesis de resultados.
- Redacta y prioriza el **backlog** (historias de usuario con criterios de aceptación).
- Define reglas de negocio del motor de lealtad (vigencias, mínimos de canje, etc.).
- Contacto con **negocios piloto**: reclutamiento, seguimiento, capacitación.
- Valida cada historia terminada (**prueba de aceptación**) antes de darla por "Hecha".
- Mantiene la documentación funcional, manual de usuario y materiales de presentación.
- Análisis de competencia, modelo de negocio y precios.
- Herramientas: Notion/Docs, Figma (ver y comentar), Trello/GitHub Projects, Excel/Sheets.

### 2 · Tech Lead / Arquitecto
- Define arquitectura, stack y estándares de código.
- Diseña el modelo de datos junto con Backend.
- Revisa y aprueba Pull Requests.
- Estima esfuerzo técnico con el equipo y alerta riesgos técnicos al PO.
- Registra decisiones técnicas (ADR).

### 3 · Backend
- API (autenticación, negocios, catálogo, pedidos, lealtad).
- Base de datos, migraciones y datos de prueba.
- Motor de reglas de lealtad configurable por negocio.
- Pruebas unitarias y de integración del backend.
- Documentación de la API.

### 4 · Frontend + UX/UI
- Wireframes y prototipos en Figma (con insumos del PO y las entrevistas).
- Sistema de diseño básico (colores, tipografía, componentes).
- Web del cliente (exploración, carrito, pedidos, monedero).
- Panel del negocio.
- Diseño responsivo (móvil primero) y accesibilidad básica.

### 5 · Full-stack / DevOps / QA técnico + Scrum Master
- Repositorio, ramas, CI/CD, ambientes (desarrollo, pruebas, producción).
- Pruebas automatizadas end-to-end.
- Seguridad básica (contraseñas, permisos por rol, respaldos).
- Integraciones (correo, notificaciones, mapas; pagos en fase posterior).
- Apoya donde haya cuello de botella (backend o frontend).
- **Como Scrum Master:** facilita reuniones, elimina bloqueos, cuida el tablero y consolida el reporte semanal.

## 3. Participación de todos en la Fase 0 (documentación)

En la fase de descubrimiento **todos** participan, no solo el PO:

| Actividad | Responsable | Apoyan |
|-----------|-------------|--------|
| Plan y guiones de entrevista | PO | Frontend (UX) |
| Realizar entrevistas | PO + 1 programador en pareja (rotando) | Todos |
| Análisis de competencia | PO | Frontend |
| Prototipo de baja fidelidad | Frontend | PO |
| Propuesta de arquitectura y stack | Tech Lead | Backend, DevOps |
| Modelo de datos preliminar | Backend | Tech Lead |
| Setup de repositorio y herramientas | DevOps | — |

## 4. Matriz RACI

**R** = lo hace · **A** = aprueba / rinde cuentas · **C** = se le consulta · **I** = se le informa

| Actividad | PO | Tech Lead | Backend | Frontend | DevOps/SM |
|-----------|:--:|:---------:|:-------:|:--------:|:---------:|
| Entrevistas y síntesis | A/R | I | C | C | I |
| Backlog y prioridades | A/R | C | C | C | C |
| Reglas del motor de lealtad | A | C | R | I | I |
| Arquitectura y stack | C | A/R | C | C | C |
| Diseño UX/UI | C | C | I | A/R | I |
| Desarrollo de API | I | A | R | C | C |
| Desarrollo de interfaz | I | A | C | R | C |
| CI/CD y despliegue | I | A | C | C | R |
| Pruebas automatizadas | I | A | R | R | R |
| Pruebas de aceptación | A/R | I | C | C | C |
| Reporte semanal | C | C | C | C | A/R |
| Relación con negocios piloto | A/R | I | I | I | I |

## 5. Reglas de convivencia

- Si alguien se bloquea más de **4 horas**, lo avisa en el canal del equipo.
- Ninguna tarea se considera hecha si no cumple la [Definition of Done](04-forma-de-trabajo.md#6-definition-of-done).
- Los desacuerdos técnicos los decide el Tech Lead; los de producto, el PO. Si no hay consenso, se vota y se registra la decisión.
- Se respetan los horarios acordados; avisar con anticipación si no se podrá asistir.
