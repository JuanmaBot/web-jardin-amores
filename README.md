# Jardín Amores

Monorepo para el sitio de un cementerio de mascotas.

| App | Carpeta | Uso |
| --- | --- | --- |
| **Web (pública)** | `apps/web` | Sitio para familias y visitantes |
| **Admin (privada)** | `apps/admin` | Panel interno con login (Supabase Auth) |

Paquete compartido: `packages/supabase` (cliente Supabase).

## Requisitos

- Node.js 20+
- Proyecto en [Supabase](https://supabase.com) (cuando lo tengan)

## Configuración

1. `npm install` en la raíz del repo.
2. Copiá `.env.example` a `apps/web/.env` y `apps/admin/.env` (mismas variables).
3. Completá `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` desde el dashboard de Supabase.

En Supabase, creá usuarios de admin con email/contraseña (Authentication → Users) para ingresar al panel.

## Desarrollo

```bash
npm run dev:web      # http://localhost:5173
npm run dev:admin    # http://localhost:5174 (puerto alternativo si 5173 está ocupado)
```

## Scripts

- `npm run lint` — ESLint en todo el monorepo
- `npm run build` — build de producción de ambas apps

## CI

GitHub Actions (`.github/workflows/ci.yml`): `lint` y `build` en cada push/PR a `main`.

## Skills de diseño (Cursor)

En `.agents/skills/` (ver también `AGENTS.md`):

| Skill | Rol |
| --- | --- |
| frontend-design | Dirección visual |
| effective-ui-design | Accesibilidad, layout, SEO |
| emil-design-eng | Transiciones y microinteracciones |
| web-design-guidelines | Auditoría pre-launch (Vercel) |
| visual-qa-testing / verifying-in-browser | QA en browser integrado |
| responsive-testing | Móvil, tablet, desktop |

Reglas: `.cursor/rules/jardin-amores-web.mdc`, `.cursor/rules/design-workflow.mdc`.

Tokens de motion: `apps/web/src/styles/motion.css`.

Reiniciá Cursor para ver las skills en **Customize → Skills**. Invocalas con `/` en el chat.