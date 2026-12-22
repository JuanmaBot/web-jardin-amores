#!/usr/bin/env node
/**
 * Plantilla de variables para Supabase hosted + Vercel.
 * Completá VITE_SUPABASE_ANON_KEY y Cloudinary desde los dashboards.
 */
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

const template = (siteUrl) => `# Generado por npm run env:hosted — completá las claves marcadas.
VITE_DATA_SOURCE=supabase
VITE_SITE_URL=${siteUrl}
VITE_SUPABASE_URL=${apiUrl}
VITE_SUPABASE_ANON_KEY=

# Cloudinary (opcional en local: upload preset sin firma)
VITE_CLOUDINARY_CLOUD_NAME=
VITE_CLOUDINARY_UPLOAD_PRESET=

# Producción: subida firmada vía Edge Function (secrets en Supabase, no acá):
# CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
`

writeFileSync(join(root, 'apps/web/.env'), template('https://TU-DOMINIO-WEB.vercel.app'))
writeFileSync(
  join(root, 'apps/admin/.env'),
  template('https://TU-DOMINIO-ADMIN.vercel.app'),
)
console.log(`Plantillas .env para proyecto Supabase ${projectRef}`)
console.log('Completá ANON_KEY: Dashboard → Settings → API → anon public')