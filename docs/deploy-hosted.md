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
  CLOUDINARY_API_SECRET=...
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

1. En [Cloudinary](https://cloudinary.com): anotá **cloud name**, **API key** y **API secret**.
2. **Producción (recomendado):** secrets en Supabase + función `upload-tribute-photo` (el panel no expone el secret).
3. **Desarrollo opcional:** upload preset **unsigned** limitado a carpeta `jardin-amores/tributes` → `VITE_CLOUDINARY_UPLOAD_PRESET` en `apps/admin/.env`.

Plugin **Cloudinary** en Cursor: activá el MCP en Settings → Tools (asset-mgmt / env-config) para revisar assets y presets desde el IDE.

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