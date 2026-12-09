# Plan de implementación — El Jardín de mis Amores

Parque cementerio ecológico para mascotas. Predio propio de 4 hectáreas en Río Tala, San Pedro (Buenos Aires), operado por sus dueños. Público: familias de CABA y AMBA.

Redes sociales quedan fuera de este plan.

## Decisiones tomadas

| Tema | Decisión |
| --- | --- |
| Alcance | Fase 1: sitio + contratación de servicios + homenajes + admin. Fase 2: planes previsionales |
| Precios | Fijos por servicio. El traslado se cotiza aparte y se cobra con un link de pago generado desde el admin |
| Pagos | Mercado Pago (tarjetas, débito, dinero en cuenta). Sin Rapipago/Pago Fácil en fase 1 |
| Web pública | React Router v8 en modo framework (Vite): páginas institucionales prerenderizadas, homenajes con SSR |
| Admin | SPA Vite + React Router, login con Supabase Auth |
| Homenajes | Los carga solo el admin. Condolencias modeladas pero desactivadas |
| Planes (fase 2) | Precio congelado al contratar, pagado con cuotas de tarjeta vía Mercado Pago. Certificado al aprobarse el pago |
| Dirección visual | "Jardín editorial" |
| Alcance técnico actual | **Diseño y estética primero. Supabase, Mercado Pago y emails quedan como stubs** |

### Riesgos a tener presentes

- **Precio congelado en planes:** solo es seguro si el negocio cobra el total al contratar (cuotas con tarjeta). Si en algún momento se cobran cuotas propias mes a mes, hay que revisar el modelo.
- **Cuotas con tarjeta:** definir si son sin interés (el costo lo paga el negocio) o con interés (lo paga el cliente), y el plazo de acreditación de Mercado Pago.
- **Transferencia bancaria:** el cliente la pidió y quedó afuera de fase 1. Confirmar con el cliente.
- **Legales de venta online (Argentina):** botón de arrepentimiento, link a Defensa del Consumidor, términos y política de privacidad. Obligatorio antes de cobrar.

## Dirección visual — "Jardín editorial"

Se siente como una publicación sobre naturaleza, no como una funeraria.

- **Paleta** (a validar con `frontend-design`):
  - Crema `#F5EFE4` — fondo
  - Verde bosque `#1F3A2E` — texto y titulares
  - Salvia `#A9B8A0` — superficies secundarias
  - Musgo `#5E7254` — detalles, links
  - Terracota `#B8643F` — único acento, CTAs principales
- **Tipografía:** Fraunces (titulares, serif expresiva con eje óptico) + una sans humanista para texto (p. ej. Source Sans 3 o Figtree). Escala fluida con `clamp()`.
- **Imagen:** fotografía grande del paisaje del delta y del predio. Mientras no haya fotos propias, stock curado con tratamiento de color uniforme (cálido, poco saturado) para que el reemplazo sea directo. Ilustración botánica de línea fina como detalle de marca.
- **Motion:** sereno. Fundidos y desplazamientos cortos al entrar en pantalla, hovers discretos, nada que rebote. Tokens en `packages/ui/src/theme.css` y animaciones en `apps/web/app/app.css`, siempre respetando `prefers-reduced-motion`.
- **Tono de texto:** contención, calidez, el predio como un lugar vivo. Lo ecológico como identidad, no como argumento de venta. Nunca humor sobre la pérdida.
- **Logo:** no existe. Proponer un wordmark en Fraunces con un isotipo botánico simple (hoja o rama), usable en favicon.

## Mapa del sitio público

| Ruta | Contenido | Render |
| --- | --- | --- |
| `/` | Hero con el predio, propuesta de valor (4 ha, dueños directos, ecológico), servicios, el predio, homenajes destacados, cómo funciona en 3 pasos, teaser de planes, preguntas frecuentes, contacto | Prerender |
| `/servicios` | Comparativa de servicios con precios | Prerender |
| `/servicios/:slug` | Inhumación individual, inhumación colectiva, cremación: qué incluye, especies admitidas, precio, CTA contratar | Prerender |
| `/el-predio` | Historia, galería, mapa, cómo llegar desde CABA, proyección de compostaje | Prerender |
| `/homenajes` | Grilla de homenajes | SSR |
| `/homenajes/:slug` | Homenaje individual con fotos y texto, Open Graph propio para compartir | SSR |
| `/contratar/:servicio` | Flujo de contratación: datos de la familia y la mascota, resumen, pago | Cliente |
| `/contratar/resultado` | Pago aprobado, pendiente o rechazado | Cliente |
| `/planes-previsionales` | Fase 1: página informativa con "próximamente" y formulario de interés. Fase 2: contratación | Prerender |
| `/preguntas-frecuentes` | Preguntas frecuentes | Prerender |
| `/contacto` | WhatsApp, email, horarios, formulario | Prerender |
| `/terminos`, `/privacidad`, `/arrepentimiento` | Legales | Prerender |
| `/certificado/:codigo` | Verificación de certificado (fase 2) | SSR |

## Admin (`apps/admin`)

- **Inicio:** resumen de órdenes recientes y pendientes.
- **Órdenes:** lista, detalle, cambio de estado (pagada, coordinada, realizada, cancelada), generar link de pago de traslado.
- **Servicios y precios:** editar nombre, descripción, qué incluye y precio.
- **Homenajes:** alta, edición, subida de fotos, publicar u ocultar, destacar en la home.
- **Fase 2 — Planes:** planes contratados, estado, reemisión de certificado.

Usa el mismo sistema de tokens que la web, en una versión más sobria y densa.

## Arquitectura

```
apps/web          React Router v8 (framework mode, Vite) — sitio público
apps/admin        Vite SPA — panel privado
packages/ui       Tokens de diseño (CSS), fuentes, componentes compartidos básicos
packages/core     Tipos de dominio + interfaces de repositorios y pagos + implementación mock
packages/supabase Cliente Supabase (ya existe); implementación real de los repositorios, más adelante
```

### Stubs

Todo el acceso a datos y pagos pasa por interfaces en `packages/core`:

- `ServicesRepository`, `OrdersRepository`, `TributesRepository` (y `PlansRepository` en fase 2)
- `PaymentProvider` con `createCheckout(order)` y `getPaymentStatus(id)`

En esta etapa solo existe la implementación **mock**: datos de ejemplo en memoria o `localStorage`, y un checkout simulado que permite elegir "aprobado / pendiente / rechazado". Una variable `VITE_DATA_SOURCE=mock|supabase` selecciona la implementación, de modo que conectar Supabase y Mercado Pago después no toca las pantallas.

### Modelo de datos (borrador, para la futura migración a Supabase)

- `services`: id, slug, nombre, descripción, incluye[], especies admitidas, precio, activo
- `orders`: id, servicio, datos de la familia, datos de la mascota, monto, estado, id de pago de Mercado Pago, fechas
- `order_charges`: cargos extra como el traslado, con su link y estado de pago
- `tributes`: id, slug, nombre de la mascota, especie, fechas, texto, publicado, destacado, orden vinculada (opcional)
- `tribute_photos`: id, homenaje, ruta en Storage, orden
- `condolences`: modelado, desactivado
- Fase 2: `plans`, `certificates` (con código público para el QR)

## Etapas

### Etapa 0 — Fundaciones

- Migrar `apps/web` a React Router v8 framework mode, con prerender configurado.
- Corregir la marca visible a "El Jardín de mis Amores".
- Crear `packages/ui` (tokens, fuentes autohosteadas, reset, motion) y `packages/core` (tipos, interfaces, mocks con datos de ejemplo realistas).
- Ajustar CI para que construya los paquetes nuevos.

### Etapa 1 — Sistema de diseño y marca

- Plan visual con `frontend-design`: validar paleta, tipografías y layout antes de codear.
- Propuesta de wordmark e isotipo, favicon y Open Graph por defecto.
- Componentes base: botón (primario, secundario, terciario), link, tarjeta de servicio, tarjeta de homenaje, encabezado de sección, campos de formulario, acordeón de preguntas frecuentes, navegación, footer, CTA flotante de WhatsApp.
- Página interna de muestra de componentes para revisar todo junto.

### Etapa 2 — Páginas institucionales

- Home completa, servicios y su detalle, el predio, preguntas frecuentes, contacto, planes (versión informativa), legales.
- Textos provisorios redactados con el tono de marca (no lorem ipsum), marcados para validar con el cliente.
- SEO: títulos y descripciones por página, JSON-LD `LocalBusiness` y `Service`, `sitemap.xml`, `robots.txt`.

### Etapa 3 — Homenajes

- Grilla y página individual en la web con datos mock, y Open Graph por homenaje.
- CRUD de homenajes en el admin, con subida de fotos simulada.

### Etapa 4 — Contratación (stub)

- Flujo `/contratar/:servicio` con validación de formularios y resumen.
- Checkout simulado con los tres resultados posibles y sus pantallas.
- Admin: órdenes, cambio de estado, servicios y precios, link de traslado simulado.

### Etapa 5 — QA y pulido

- Verificación en browser, responsive (375, 768 y 1280 px), revisión de motion con `emil-design-eng`, auditoría con `web-design-guidelines`.
- Objetivos: Lighthouse 95+ en performance, accesibilidad y SEO en mobile; contraste WCAG AA; navegable por teclado.

### Después (fuera de esta etapa)

- **Integraciones reales:** esquema Supabase con RLS, Storage para fotos, Mercado Pago Checkout Pro con notificaciones a una Edge Function, emails transaccionales, deploy en Vercel con dominio propio.
- **Fase 2 — Planes previsionales:** contratación con cuotas de tarjeta, certificado PDF con QR, página de verificación, gestión en admin.

## Información a pedirle al cliente

- Precios de cada servicio y qué incluye cada uno.
- Especies admitidas y peso o tamaño máximo.
- Cómo funciona el traslado: zonas, costos, horarios.
- Fotos del predio (idealmente una sesión profesional; es lo que más impacto tiene en el resultado).
- Número de WhatsApp, email, horarios de atención y de visita.
- Razón social y CUIT para los legales.
- Dominio deseado.
- Cuánto quieren comunicar hoy sobre el compostaje futuro.
- Para fase 2: cantidad de cuotas, con o sin interés, condiciones si la mascota fallece o si el cliente cancela.
- Confirmar si quieren transferencia bancaria en fase 1.

## Flujo de trabajo con skills

Ver `.cursor/rules/design-workflow.mdc`: `frontend-design` → `effective-ui-design` → `emil-design-eng` → verificación en browser y responsive → `web-design-guidelines` antes de cada merge.
