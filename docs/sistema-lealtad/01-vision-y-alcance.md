# 01 · Visión y alcance

## 1. Problema

- Los negocios pequeños y medianos (restaurantes, ferreterías, eléctricas, etc.) **no tienen cómo premiar a sus clientes frecuentes**, o usan tarjetas de cartón con sellos que se pierden.
- Las soluciones de lealtad existentes suelen ser caras, están pensadas para cadenas grandes o para un solo giro (casi siempre restaurantes/cafeterías).
- El cliente tiene que cargar una tarjeta o app distinta por cada negocio.

## 2. Propuesta de valor

| Para… | Ofrecemos… |
|-------|-----------|
| **Negocio** | Registrarse en minutos, publicar catálogo, recibir pedidos y crear su programa de lealtad sin saber de tecnología. Ver quiénes son sus clientes frecuentes. |
| **Cliente** | Una sola cuenta para pedir en muchos negocios y ver todos sus puntos, sellos y recompensas en un mismo lugar. |

**Frase de visión (borrador):** *"La tarjeta de lealtad de todos los negocios de tu colonia, en un solo lugar."*

## 3. Tipos de usuario (roles del sistema)

| Rol | Qué ve | Qué puede hacer |
|-----|--------|-----------------|
| **Cliente** | Solo el apartado de negocios y pedidos + su monedero de lealtad | Buscar negocios por categoría/ubicación, ver catálogo, hacer pedidos, ver historial, ver puntos/sellos, canjear recompensas |
| **Negocio (dueño)** | Panel de administración de su negocio | Registrar su negocio, gestionar catálogo, recibir y actualizar pedidos, configurar el programa de lealtad, registrar compras en mostrador, ver métricas |
| **Empleado del negocio** *(post-MVP)* | Panel limitado | Atender pedidos y registrar compras en mostrador, sin acceso a configuración |
| **Administrador de la plataforma** | Panel global | Aprobar/suspender negocios, gestionar categorías, soporte, métricas globales |

## 4. Motor de lealtad genérico

La clave del proyecto es que **funcione para cualquier giro**. Cada negocio elige uno o varios mecanismos:

| Mecanismo | Ejemplo restaurante | Ejemplo ferretería |
|-----------|--------------------|--------------------|
| **Puntos por monto** | 1 punto por cada $10 | 1 punto por cada $50 |
| **Sellos / visitas** | 10 comidas = 1 gratis | 5 compras = 10% de descuento |
| **Niveles** | Bronce / Plata / Oro según gasto | Cliente frecuente / Contratista |
| **Cashback (monedero)** | 5% regresa como saldo | 2% regresa como saldo |
| **Cupones / promociones** | 2x1 los martes | 15% en herramienta eléctrica |

Reglas generales a definir con las entrevistas: vigencia de puntos, monto mínimo de canje, si se acumula en compras en mostrador (vía QR del cliente) además de pedidos en línea.

## 5. Alcance del MVP (propuesta, se valida con entrevistas)

**Entra:**
- Registro e inicio de sesión (cliente y negocio).
- Perfil de negocio: nombre, giro/categoría, horario, ubicación, logo.
- Catálogo de productos con precio y foto.
- Exploración de negocios por categoría y búsqueda.
- Carrito y pedido (para recoger o envío del negocio), estados del pedido: recibido → en preparación → listo → entregado.
- Programa de lealtad: **puntos por monto** y **sellos** (los dos más pedidos).
- Monedero del cliente con saldo por negocio.
- Código QR del cliente para acumular en compras de mostrador.
- Canje de recompensas.
- Panel del negocio con métricas básicas (pedidos, clientes recurrentes, puntos emitidos/canjeados).
- Panel de administrador mínimo (aprobar negocios).

**No entra en el MVP:**
- Repartidores propios y rastreo en mapa.
- Pago en línea (se evalúa para Fase 3).
- Apps nativas (el MVP es web responsiva / PWA).
- Niveles, cashback y cupones avanzados.
- Integración con sistemas de punto de venta externos.

## 6. Criterios de éxito del MVP

- 5 negocios piloto de al menos 2 giros distintos usándolo durante 4 semanas.
- 50 clientes registrados con al menos 1 pedido o acumulación.
- 30% de clientes regresan a comprar en el mismo negocio en 30 días.
- Un dueño de negocio puede registrarse y configurar su programa en **menos de 15 minutos** sin ayuda.

## 7. Supuestos a validar (ver [03 · Entrevistas](03-entrevistas.md))

1. Los negocios pequeños **sí quieren** un programa de lealtad y pagarían por él.
2. Los clientes prefieren **una sola app** para varios negocios.
3. Las ferreterías/eléctricas tienen clientes recurrentes (contratistas, técnicos) que valorarían beneficios.
4. Los dueños pueden mantener actualizado un catálogo en línea (en ferreterías puede haber miles de productos — ¿catálogo completo o solo destacados?).
