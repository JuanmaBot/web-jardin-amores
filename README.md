# El Jardín de mis Amores

Monorepo del sitio de El Jardín de mis Amores, parque cementerio ecológico para mascotas en Río Tala, San Pedro.

**Estado actual:** diseño listo; **datos en Supabase local** (Postgres + Auth + RLS) con fallback `VITE_DATA_SOURCE=mock` si hace falta. Mercado Pago y emails siguen simulados. Pendientes con el cliente: [`docs/pendientes-cliente.md`](docs/pendientes-cliente.md). Plan: [`docs/plan-implementacion.md`](docs/plan-implementacion.md).

| App | Carpeta | Qué es |
| --- | --- | --- |
| Web pública | `apps/web` | Sitio para las familias. React Router v8 en modo framework, con SSR y páginas prerenderizadas |
| Admin | `apps/admin` | Panel interno: órdenes, precios y homenajes. SPA con Vite |

| Paquete | Qué tiene |
| --- | --- |
| `packages/ui` | Sistema de diseño: tokens (`theme.css`), botones, campos de formulario y marca |
| `packages/core` | Datos de ejemplo, tipos y formato de precios y fechas |
| `packages/supabase` | Cliente de Supabase, listo para cuando haya proyecto |

## Desarrollo

Requiere Node.js 22 o superior.

```bash
npm install
npm run supabase:start
npm run env:local        # apps/web/.env y apps/admin/.env
npm run dev:web          # http://localhost:5173
npm run dev:admin        # http://localhost:5174
```

Panel local: **admin@jardin.local** / **localdev-admin** (ver [`docs/supabase-local.md`](docs/supabase-local.md)).

**Producción:** Supabase hosted + Vercel (web y admin) + Cloudinary → [`docs/deploy-hosted.md`](docs/deploy-hosted.md).

## Scripts

- `npm run lint`: ESLint en todo el monorepo
- `npm run build`: build de producción de las dos apps
- `npm run start:web`: sirve el build de la web
- `node scripts/optimize-images.mjs`: regenera las fotos optimizadas a partir de los originales

GitHub Actions corre `lint` y `build` en cada push y PR a `main`.

## Modo demo

- La web y el panel leen los datos de `packages/core` y guardan los cambios en `localStorage`.
- Cada app corre en su propio origen, así que no comparten esos cambios: una orden creada en la web no aparece en el panel, y un precio editado en el panel no cambia en la web.
- El pago es una pantalla simulada (`/pago-simulado`) en el lugar donde va a ir el checkout de Mercado Pago.
- El login del panel no protege nada hasta que se conecte Supabase. Cuando existan `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (ver `.env.example`), el panel pasa a pedir un usuario real de Supabase Auth.

## Diseño

- Tokens de color, tipografía y curvas: `packages/ui/src/theme.css`
- Animaciones de la web: `apps/web/app/app.css`
- Skills de diseño para agentes en `.agents/skills/` (ver `AGENTS.md`) y reglas en `.cursor/rules/`
