# Supabase en local

No es un “SDK de base de datos local” aparte: **el mismo cliente** [`@supabase/supabase-js`](https://supabase.com/docs/reference/javascript/introduction) apunta a una instancia que levantás en tu máquina con el **Supabase CLI + Docker**. Esa stack incluye Postgres, Auth, PostgREST, Storage, Realtime y el runtime de **Edge Functions**, igual que en la nube.

## Requisitos

- Docker (o compatible con la API de Docker)
- Node.js 22+ (este repo)

## Primera vez

```bash
npm install
npm run supabase:start
npm run env:local   # genera apps/web/.env y apps/admin/.env
```

La primera ejecución descarga imágenes y puede tardar varios minutos.

Servicios útiles:

| Servicio | URL |
| --- | --- |
| API (REST + Auth) | http://127.0.0.1:54321 |
| Postgres | `postgresql://postgres:postgres@127.0.0.1:54322/postgres` |
| Studio | http://127.0.0.1:54323 |
| Inbucket (emails de prueba) | http://127.0.0.1:54324 |

## Variables para las apps

Con el stack en marcha:

```bash
npm run supabase:status
# o solo las variables:
npx supabase status -o env
```

Copiá `API_URL` y `ANON_KEY` a `apps/admin/.env` y `apps/web/.env`:

```env
VITE_DATA_SOURCE=mock
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=<anon key de supabase status>
```

Con `VITE_DATA_SOURCE=supabase`, la web y el admin leen y escriben en Postgres vía `getRepositories()` (RLS incluido). Con `mock` volvés al modo `localStorage` anterior.

### Probar login del panel contra Auth local

Con `VITE_SUPABASE_*` configurado, el admin deja el modo demo y usa Supabase Auth. Tras `npm run supabase:reset` el seed crea:

| Campo | Valor |
| --- | --- |
| Email | `admin@jardin.local` |
| Contraseña | `localdev-admin` |

Solo usuarios con fila en `staff_profiles` pueden usar el panel (RLS + comprobación en el cliente).

## Comandos habituales

```bash
npm run supabase:start    # levantar stack
npm run supabase:stop     # bajar contenedores
npm run supabase:status    # URLs y claves
npm run supabase:reset     # migraciones + seed.sql desde cero
npm run supabase:types     # generar database.types.ts
```

## Qué hay en `supabase/`

| Ruta | Contenido |
| --- | --- |
| `config.jsonc` | Puertos, Auth, Storage, Edge runtime |
| `migrations/` | Esquema, RLS, bucket `tribute-photos` |
| `seed.sql` | Servicios de ejemplo + usuario admin |
| `functions/mercadopago-webhook/` | Stub para webhooks de pago |

### Modelo y seguridad (resumen)

- **`staff_profiles`**: quién puede entrar al panel (`admin` \| `staff`).
- **RLS** en todas las tablas de negocio.
- **Público (`anon`)**: lectura de servicios activos y homenajes publicados.
- **Staff (`authenticated` + perfil)**: CRUD de órdenes, servicios, homenajes y fotos en Storage.
- **`enable_signup: false`**: no hay registro abierto; en local el admin viene del seed.

## Edge Functions en local

```bash
curl -i http://127.0.0.1:54321/functions/v1/mercadopago-webhook \
  -H "Authorization: Bearer <anon key>" \
  -H "Content-Type: application/json" \
  -d '{"type":"payment"}'
```

## Pasar a Supabase hosted

1. `npx supabase link` al proyecto en la nube.
2. `npx supabase db push` (o migraciones vía CI).
3. Mismas `VITE_SUPABASE_*` del proyecto remoto en Vercel.
4. Crear usuarios staff en Auth y filas en `staff_profiles` (sin depender del seed).

Documentación: [Local development](https://supabase.com/docs/guides/local-development).