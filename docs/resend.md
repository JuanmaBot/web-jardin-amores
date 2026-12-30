# Resend — correos transaccionales

Notificaciones por email con [Resend](https://resend.com). La API key **nunca** va al navegador.

## Eventos que envían correo

| Evento | Quién recibe | Dónde se dispara |
| --- | --- | --- |
| Orden nueva (checkout MP) | Solo el cliente | `apps/web` → `api.mp.preference` |
| Pago acreditado | Cliente + admins | Edge Functions `mercadopago-webhook` y `sync-mp-payment` |
| Formulario de contacto | Admins (+ autorespuesta si el contacto es un email) | `contacto` action en `apps/web` |

Si faltan variables de Resend, el flujo sigue igual y solo se registra un warning en logs.

## Variables de entorno

### Vercel — proyecto **web** (`apps/web`)

| Variable | Obligatoria | Ejemplo |
| --- | --- | --- |
| `RESEND_API_KEY` | Sí (para enviar) | `re_…` |
| `RESEND_FROM` | Recomendada | `El Jardín de mis Ángeles <hola@ordenes.jardindeangeles.com>` |
| `RESEND_ADMIN_TO` | Recomendada | `dueño@empresa.com,operaciones@empresa.com` |

Copiá las mismas claves en `apps/web/.env` para probar en local (con `npm run dev` en la web).

### Supabase — secrets (pago confirmado)

El webhook de Mercado Pago corre en Edge Functions; necesita las mismas variables:

```bash
npx supabase secrets set --project-ref hwttenikodrqwhfgjikn \
  RESEND_API_KEY=re_... \
  RESEND_FROM="El Jardín de mis Ángeles <hola@ordenes.jardindeangeles.com>" \
  RESEND_ADMIN_TO=operaciones@empresa.com
```

Si `RESEND_ADMIN_TO` está vacío en Edge, se usa el email de `site_settings` en la base.

Luego redeploy de funciones:

```bash
npm run supabase:functions:deploy
```

## Dominio y remitente

Dominio verificado en Resend: **`ordenes.jardindeangeles.com`**. Cualquier dirección en ese subdominio sirve como `from` (ej. `hola@`, `noreply@`); no hace falta crear el buzón en otro proveedor solo para enviar.

Definí lo mismo en Vercel, `apps/web/.env` y secrets de Supabase:

`RESEND_FROM=El Jardín de mis Ángeles <hola@ordenes.jardindeangeles.com>`

En Resend conviene una API key **solo envío** restringida a ese dominio.

## Probar en local

1. Completá `RESEND_API_KEY`, `RESEND_FROM` y `RESEND_ADMIN_TO` en `apps/web/.env`.
2. Contratá un servicio de prueba → el cliente recibe “recibimos tu pedido”. El equipo se avisa recién cuando el pago se acredita.
3. Contacto → `/contacto` con un email válido en “Email o teléfono”.
4. Pago: con MP en prueba, al aprobar el pago revisá logs de `mercadopago-webhook` en Supabase.

## Idempotencia

Cada evento usa `Idempotency-Key` de Resend (`order-created:…`, `order-paid:…`) para no duplicar correos si se reintenta el webhook o el checkout.

## Próximo (opcional)

- Aviso al cliente cuando el admin agrega un **cargo adicional** (hoy el link de pago es demo).
- Plantillas en el dashboard de Resend para editar copy sin deploy.