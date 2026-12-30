#!/usr/bin/env node
/**
 * Escribe apps/web/.env y apps/admin/.env con claves de `supabase status`.
 * Requiere stack local en marcha (`npm run supabase:start`).
 */
import { execSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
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

function keepMpLines(file) {
  if (!existsSync(file)) return ''
  return readFileSync(file, 'utf8')
    .split('\n')
    .filter((line) => /^(MP_|APP_URL=)/.test(line))
    .join('\n')
}

const adminEnv = `${env}VITE_PUBLIC_WEB_ORIGIN=http://localhost:5173
VITE_SITE_URL=http://localhost:5174
`
for (const app of ['apps/web', 'apps/admin']) {
  const file = join(root, app, '.env')
  const mp = app === 'apps/web' ? keepMpLines(file) : keepMpLines(file)
  const body = app === 'apps/admin' ? adminEnv : env
  writeFileSync(file, mp ? `${body}\n${mp}\n` : body)
}
console.log('Actualizado:', 'apps/web/.env', 'y', 'apps/admin/.env')