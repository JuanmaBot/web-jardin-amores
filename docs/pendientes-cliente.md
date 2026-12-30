# Pendientes con el cliente

La demo usa contenido provisorio para mostrar el diseño. Esto es lo que hay que reemplazar o confirmar antes de publicar.

## Contenido inventado para la demo

| Qué | Dónde está | Qué hace falta |
| --- | --- | --- |
| Fotos del parque | `apps/web/public/img/` | Son imágenes generadas con IA. Reemplazar por fotos reales del predio |
| Homenajes (Nina, Michi, Rocky) | `packages/core/src/data/tributes.ts`, Cloudinary y Supabase | Son ficticios; fotos de referencia (Unsplash). Reemplazar por homenajes reales con permiso de las familias |
| Precios de los servicios | `packages/core/src/data/services.ts` | Cargados con el catálogo real del cliente (cremación, sepultura, planes, compostaje). Falta la quinta categoría: no vino en el texto. |
| Órdenes del panel | `packages/core/src/data/orders.ts` | Ficticias, solo para mostrar el panel |
| WhatsApp, teléfono, email, horario y CUIT | `packages/core/src/site.ts` | Son marcadores. Cargar los datos reales |
| Preguntas frecuentes | `packages/core/src/data/faqs.ts` | Redactadas por nosotros. Revisar que cada respuesta sea cierta |
| Términos, privacidad y arrepentimiento | `apps/web/app/routes/` | Borradores con aviso visible. Tiene que revisarlos un abogado |

## Afirmaciones a validar

- "A unas dos horas de la Ciudad de Buenos Aires por la Ruta Nacional 9."
- "Te respondemos el mismo día" y "te llamamos en las próximas horas".
- Que el traslado cubre toda la Ciudad de Buenos Aires y el AMBA.
- Qué mascotas se reciben (hoy dice perros, gatos, conejos, cobayos, hurones, aves y otras pequeñas y medianas).
- Que la cremación incluye la entrega de cenizas.
- Los árboles nativos del predio (el sitio habla de talas y ceibos).
- Planes previsionales: edad mínima de 12 años, precio congelado y pago en cuotas.

## Marca

El logo (ramita de tala), la paleta y las tipografías son una propuesta nuestra. Falta que el cliente la apruebe o pase la suya.

## Para pasar de demo a producción

- Proyecto de Supabase: base de datos, usuarios del panel y almacenamiento de fotos.
- Cuenta de Mercado Pago del cliente y checkout real en lugar del pago simulado.
- Resend: orden nueva, pago confirmado y contacto (`docs/resend.md`). Falta dominio verificado y aviso por cargos adicionales.
- Dominio y hosting.
- Fase 2: contratación de planes previsionales y certificado digital.
