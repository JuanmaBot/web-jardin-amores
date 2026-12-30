#!/usr/bin/env node
/**
 * Plantilla de variables para Supabase hosted + Vercel.
 * Completá VITE_SUPABASE_ANON_KEY y Cloudinary desde los dashboards.
 */
import { execSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
let projectRef = 'hwttenikodrqwhfgjikn'
try {
  const linked = JSON.parse(
    readFileSync(join(root, 'supabase/.temp/linked-project.json'), 'utf8'),
  )
  projectRef = linked.ref ?? projectRef
} catch {
  /* usar ref por defecto */
}

const apiUrl = `https://${projectRef}.supabase.co`

let anonKey = ''
try {
  const raw = execSync(
    `npx supabase projects api-keys --remote=${projectRef} -o json`,
    { cwd: root, encoding: 'utf8' },
  )
  const keys = JSON.parse(raw)
  anonKey =
    keys.find((k) => k.name === 'anon' && k.type === 'legacy')?.api_key ??
    keys.find((k) => k.type === 'publishable')?.api_key ??
    ''
} catch {
  /* completar a mano */
}

const webEnv = `VITE_DATA_SOURCE=supabase
VITE_SITE_URL=http://localhost:5173
VITE_SUPABASE_URL=${apiUrl}
VITE_SUPABASE_ANON_KEY=${anonKey}
`

const adminEnv = `${webEnv.replace('5173', '5174')}
# Cloudinary (subida directa en local; en Vercel producción usa Edge Function)
VITE_CLOUDINARY_CLOUD_NAME=
VITE_CLOUDINARY_UPLOAD_PRESET=jardin_tributes
`

function keepMpLines(file) {
  try {
    return readFileSync(file, 'utf8')
      .split('\n')
      .filter((line) => /^(MP_|APP_URL=|RESEND_)/.test(line))
      .join('\n')
  } catch {
    return ''
  }
}

const webFile = join(root, 'apps/web/.env')
const mp = keepMpLines(webFile)
writeFileSync(webFile, mp ? `${webEnv}\n${mp}\n` : webEnv)
writeFileSync(join(root, 'apps/admin/.env'), adminEnv)
console.log(`apps/web/.env y apps/admin/.env → Supabase ${projectRef}`)
if (!anonKey) console.log('Completá VITE_SUPABASE_ANON_KEY desde el dashboard.')