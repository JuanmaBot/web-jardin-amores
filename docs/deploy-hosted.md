# Despliegue hosted — Supabase + Vercel + Cloudinary

## Supabase (ya enlazado)

| Campo | Valor |
| --- | --- |
| Proyecto | **El-Jardin-De-Mis-Angeles** |
| Ref | `hwttenikodrqwhfgjikn` |
| API | `https://hwttenikodrqwhfgjikn.supabase.co` |

En este repo:

```bash
npx supabase link --project-ref hwttenikodrqwhfgjikn   # ya hecho
npm run supabase:push          # migraciones → remoto
npm run supabase:seed:remote   # datos iniciales + admin@jardin.local (si hace falta)
npm run supabase:functions:deploy
```

Secrets en el proyecto (Dashboard → Edge Functions → Secrets o CLI):

```bash
npx supabase secrets set --project-ref hwttenikodrqwhfgjikn \\
  CLOUDINARY_CLOUD_NAME=... \\
  CLOUDINARY_API_KEY=... \\
  CLOUDINARY_API_SECRET=... \\
  RESEND_API_KEY=... \\
  RESEND_FROM="El Jardín de mis Ángeles <hola@ordenes.jardindeangeles.com>" \\
  RESEND_ADMIN_TO=operaciones@empresa.com
```

**Auth → URL configuration**

- Site URL: URL del **admin** en producción.
- Redirect URLs: `http://localhost:5174/**`, URLs de preview y producción del admin en Vercel.

Usuario inicial (si corriste el seed): `admin@jardin.local` / `localdev-admin` — cambiá la contraseña en producción.

---

## Vercel — dos proyectos, mismo repo

Importá `JuanmaBot/web-jardin-amores` **dos veces** con raíz distinta:

### 1. Web pública

| Setting | Valor |
| --- | --- |
| Nombre sugerido | `jardin-amores-web` |
| **Root Directory** | `apps/web` |
| Framework | Detecta React Router + preset Vercel |
| Rama producción | `dev` (o `main` cuando mergeés) |

Variables de entorno (Production + Preview):

- `VITE_DATA_SOURCE=supabase`
- `VITE_SUPABASE_URL=https://hwttenikodrqwhfgjikn.supabase.co`
- `VITE_SUPABASE_ANON_KEY` (anon del dashboard)
- `VITE_SITE_URL` = URL canónica de **esta** app (ej. `https://jardin-amores-web.vercel.app`)
- `RESEND_API_KEY`, `RESEND_FROM`, `RESEND_ADMIN_TO` (correos transaccionales; ver `docs/resend.md`)

`vercel.json` en `apps/web` ya define `installCommand` / `buildCommand` para el monorepo.

### 2. Admin

| Setting | Valor |
| --- | --- |
| Nombre sugerido | `jardin-amores-admin` |
| **Root Directory** | `apps/admin` |
| Framework | Vite |

Mismas `VITE_SUPABASE_*` y:

- `VITE_SITE_URL` = URL del admin (para futuros links).
- Opcional dev local: `VITE_CLOUDINARY_*` con upload preset unsigned.

CLI (después de `npx vercel login`):

```bash
cd apps/web && npx vercel link    # proyecto web
cd apps/admin && npx vercel link  # proyecto admin
```

---

## Cloudinary — imágenes de homenajes

### Automático (recomendado, en tu terminal)

Dashboard → **Product environment credentials** (cloud name, API key, API secret). Luego:

```bash
CLOUDINARY_CLOUD_NAME=xxx CLOUDINARY_API_KEY=xxx CLOUDINARY_API_SECRET=xxx npm run setup:cloudinary
```

Eso crea o actualiza el preset unsigned `jardin_tributes` (máx. 2000px, `q_auto`), guarda secrets en Supabase y completa `apps/admin/.env`. El borrado de fotos reemplazadas usa la misma Edge Function `upload-tribute-photo` (el API secret no va al navegador).

En **Vercel (admin)** opcional solo si usás preset directo en el navegador:

- `VITE_CLOUDINARY_CLOUD_NAME`
- `VITE_CLOUDINARY_UPLOAD_PRESET=jardin_tributes`

En producción alcanza con los secrets en Supabase (subida vía Edge Function).

### MCP en Cursor

Conectaste el plugin, pero **asset-mgmt** y **env-config** suelen pedir un click más: Settings → Tools → servidor Cloudinary → **Authenticate** (OAuth). Desde el agente en la nube no se puede completar ese login; en el IDE de escritorio sí.

El servidor `cloudinary-smd` (metadata) no crea upload presets.

---

## Checklist rápido

- [ ] Migraciones en remoto (`npm run supabase:push`)
- [ ] Seed o admin creado en Auth
- [ ] Secrets Cloudinary en Supabase + functions deploy
- [ ] Dos proyectos Vercel con env vars
- [ ] Auth redirects con URLs reales del admin
- [ ] `npm run env:hosted` y completar `.env` locales si querés apuntar al remoto

MCP Supabase (`mcp.supabase.com`): autenticá en Cursor → Settings → Tools para gestionar el proyecto desde el chat.

Sin login en Vercel CLI en esta máquina: la importación de proyectos hay que hacerla en [vercel.com/new](https://vercel.com/new) o con `npx vercel login` en tu terminal.