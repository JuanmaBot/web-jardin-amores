#!/usr/bin/env node
/**
 * Escribe apps/web/.env y apps/admin/.env con claves de `supabase status`.
 * Requiere stack local en marcha (`npm run supabase:start`).
 */
import { execSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const raw = execSync('npx supabase status -o json', {
  cwd: root,
  encoding: 'utf8',
})
const status = JSON.parse(raw)
const env = `VITE_DATA_SOURCE=supabase
VITE_SITE_URL=http://localhost:5173
VITE_SUPABASE_URL=${status.API_URL}
VITE_SUPABASE_ANON_KEY=${status.ANON_KEY}
`

for (const app of ['apps/web', 'apps/admin']) {
  writeFileSync(join(root, app, '.env'), env)
}
console.log('Actualizado:', 'apps/web/.env', 'y', 'apps/admin/.env')