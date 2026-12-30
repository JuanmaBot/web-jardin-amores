#!/usr/bin/env node
/**
 * Crea el upload preset, guarda secrets en Supabase y actualiza apps/admin/.env
 *
 * Uso (no commitear estos valores):
 *   CLOUDINARY_CLOUD_NAME=... CLOUDINARY_API_KEY=... CLOUDINARY_API_SECRET=... \\
 *     node scripts/setup-cloudinary.mjs
 */
import { execSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const cloud = process.env.CLOUDINARY_CLOUD_NAME
const apiKey = process.env.CLOUDINARY_API_KEY
const apiSecret = process.env.CLOUDINARY_API_SECRET
const presetName = process.env.CLOUDINARY_UPLOAD_PRESET_NAME ?? 'jardin_tributes'

if (!cloud || !apiKey || !apiSecret) {
  console.error(
    'Faltan CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY y CLOUDINARY_API_SECRET en el entorno.',
  )
  process.exit(1)
}

const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64')
const apiBase = `https://api.cloudinary.com/v1_1/${cloud}`

async function cloudinary(path, { method = 'GET', form } = {}) {
  const response = await fetch(`${apiBase}${path}`, {
    method,
    headers: {
      Authorization: `Basic ${auth}`,
    },
    body: form,
  })
  const text = await response.text()
  if (!response.ok) {
    throw new Error(`Cloudinary ${method} ${path}: ${response.status} ${text}`)
  }
  return text ? JSON.parse(text) : null
}

async function ensureUploadPreset() {
  const list = await cloudinary('/upload_presets?max_results=500')
  const exists = list.presets?.some((p) => p.name === presetName)

  const form = new URLSearchParams()
  form.set('name', presetName)
  form.set('unsigned', 'true')
  form.set('asset_folder', 'jardin-amores/tributes')
  form.set('allowed_formats', 'jpg,png,webp,jpeg')
  form.set('max_file_size', '10485760')
  form.set('unique_filename', 'true')
  form.set('transformation', 'c_limit,w_2000,h_2000,q_auto:good')

  if (exists) {
    await cloudinary(`/upload_presets/${presetName}`, { method: 'PUT', form })
    console.log(
      `Upload preset "${presetName}" actualizado (máx. 2000px, q_auto).`,
    )
    return
  }

  await cloudinary('/upload_presets', { method: 'POST', form })
  console.log(`Creado upload preset unsigned "${presetName}" → jardin-amores/tributes`)
}

function patchAdminEnv() {
  const root = new URL('..', import.meta.url).pathname
  const envPath = join(root, 'apps/admin/.env')
  let content = ''
  try {
    content = readFileSync(envPath, 'utf8')
  } catch {
    content = `VITE_DATA_SOURCE=supabase\n`
  }

  const set = (key, value) => {
    const line = `${key}=${value}`
    const re = new RegExp(`^${key}=.*$`, 'm')
    content = re.test(content)
      ? content.replace(re, line)
      : `${content.trimEnd()}\n${line}\n`
  }

  set('VITE_CLOUDINARY_CLOUD_NAME', cloud)
  set('VITE_CLOUDINARY_UPLOAD_PRESET', presetName)
  writeFileSync(envPath, content)
  console.log('Actualizado apps/admin/.env (cloud name + preset)')
}

function setSupabaseSecrets() {
  const root = new URL('..', import.meta.url).pathname
  let projectRef = 'hwttenikodrqwhfgjikn'
  try {
    const linked = JSON.parse(
      readFileSync(join(root, 'supabase/.temp/linked-project.json'), 'utf8'),
    )
    projectRef = linked.ref ?? projectRef
  } catch {
    /* default */
  }

  const cmd = [
    'npx',
    'supabase',
    'secrets',
    'set',
    '--project-ref',
    projectRef,
    `CLOUDINARY_CLOUD_NAME=${cloud}`,
    `CLOUDINARY_API_KEY=${apiKey}`,
    `CLOUDINARY_API_SECRET=${apiSecret}`,
  ]
  execSync(cmd.join(' '), { cwd: root, stdio: 'inherit' })
  console.log('Secrets Cloudinary en Supabase (Edge Function upload-tribute-photo).')
}

await ensureUploadPreset()
setSupabaseSecrets()
patchAdminEnv()
console.log('Listo. Reiniciá el admin y probá subir una foto en un homenaje.')