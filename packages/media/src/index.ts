import { getSupabase, isSupabaseConfigured } from '@jardin-amores/supabase'

const MEDIA_FOLDER = 'jardin-amores'
const TRIBUTE_FOLDER = 'jardin-amores/tributes'
const UPLOAD_MAX_EDGE = 2000
const DELIVERY_DEFAULT_WIDTH = 1600

export function isCloudinaryDirectUploadConfigured(): boolean {
  return Boolean(
    import.meta.env.VITE_CLOUDINARY_CLOUD_NAME &&
      import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
  )
}

function jsonErrorMessage(data: unknown, fallback: string): string {
  if (data && typeof data === 'object' && 'error' in data) {
    const message = (data as { error?: unknown }).error
    if (typeof message === 'string' && message.trim()) return message
  }
  return fallback
}

async function invokeErrorMessage(
  error: unknown,
  data: unknown,
  fallback: string,
): Promise<string> {
  const fromData = jsonErrorMessage(data, '')
  if (fromData) return fromData
  if (error && typeof error === 'object' && 'context' in error) {
    const context = (error as { context?: Response }).context
    if (context && typeof context.json === 'function') {
      try {
        const body = await context.json()
        const message = jsonErrorMessage(body, '')
        if (message) return message
      } catch {
        // El cuerpo no era JSON; usamos el mensaje genérico.
      }
    }
  }
  return fallback
}

/** Extrae el public_id de una URL de entrega de Cloudinary. */
export function cloudinaryPublicId(url: string): string | null {
  try {
    const parsed = new URL(url)
    if (parsed.hostname !== 'res.cloudinary.com') return null
    const parts = parsed.pathname.split('/').filter(Boolean)
    const uploadIdx = parts.indexOf('upload')
    if (uploadIdx < 0) return null
    let rest = parts.slice(uploadIdx + 1)
    while (
      rest.length > 1 &&
      !/^v\d+$/.test(rest[0]) &&
      rest[0] !== MEDIA_FOLDER &&
      /[,_]/.test(rest[0])
    ) {
      rest = rest.slice(1)
    }
    if (rest[0] && /^v\d+$/.test(rest[0])) rest = rest.slice(1)
    const joined = decodeURIComponent(rest.join('/')).replace(/\.[a-z0-9]+$/i, '')
    return joined || null
  } catch {
    return null
  }
}

/** True si la URL es un upload de Cloudinary de esta app (carpeta jardin-amores/). */
export function isOwnedCloudinaryUrl(url: string): boolean {
  const publicId = cloudinaryPublicId(url)
  return Boolean(publicId?.startsWith(`${MEDIA_FOLDER}/`))
}

/** Subida directa con upload preset sin firma (restringir en el dashboard de Cloudinary). */
async function uploadWithPreset(file: File): Promise<string> {
  const cloud = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
  const preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
  const form = new FormData()
  form.append('file', file)
  form.append('upload_preset', preset)
  form.append('folder', TRIBUTE_FOLDER)

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloud}/image/upload`,
    { method: 'POST', body: form },
  )
  if (!response.ok) {
    throw new Error('Cloudinary rechazó la imagen.')
  }
  const json = (await response.json()) as { secure_url?: string }
  if (!json.secure_url) throw new Error('Cloudinary no devolvió la URL.')
  return json.secure_url
}

/** Subida vía Edge Function (API secret solo en Supabase). */
async function uploadWithEdgeFunction(file: File): Promise<string> {
  const form = new FormData()
  form.append('file', file)
  const { data, error } = await getSupabase().functions.invoke(
    'upload-tribute-photo',
    { body: form },
  )
  if (error) {
    throw new Error(await invokeErrorMessage(error, data, 'No pudimos subir la imagen.'))
  }
  const payload = data as { url?: string; error?: string } | null
  if (!payload?.url) {
    throw new Error(payload?.error || 'No recibimos la URL de la imagen.')
  }
  return payload.url
}

/**
 * Sube una foto a Cloudinary.
 * Preferimos la función firmada (optimiza en el servidor); si no está
 * disponible, usamos el upload preset de Vite.
 */
export async function uploadTributePhoto(file: File): Promise<string> {
  if (isSupabaseConfigured()) {
    try {
      return await uploadWithEdgeFunction(file)
    } catch (cause) {
      if (!isCloudinaryDirectUploadConfigured()) throw cause
    }
  }
  if (isCloudinaryDirectUploadConfigured()) {
    return uploadWithPreset(file)
  }
  throw new Error('Cloudinary no está configurado.')
}

/**
 * Borra un asset de Cloudinary de esta app. No toca placeholders locales
 * ni URLs ajenas. El secreto de API vive solo en la Edge Function.
 */
export async function deleteOwnedCloudinaryAsset(url: string): Promise<void> {
  const trimmed = url.trim()
  if (!trimmed || !isOwnedCloudinaryUrl(trimmed)) return
  if (!isSupabaseConfigured()) {
    throw new Error('No pudimos borrar la imagen anterior en Cloudinary.')
  }
  const { data, error } = await getSupabase().functions.invoke(
    'upload-tribute-photo',
    { body: { action: 'destroy', url: trimmed } },
  )
  if (error) {
    throw new Error(
      await invokeErrorMessage(
        error,
        data,
        'No pudimos borrar la imagen anterior en Cloudinary.',
      ),
    )
  }
  const payload = data as { ok?: boolean; error?: string } | null
  if (!payload?.ok) {
    throw new Error(
      payload?.error || 'No pudimos borrar la imagen anterior en Cloudinary.',
    )
  }
}

function stripExistingTransform(rest: string): string {
  const segments = rest.split('/')
  if (
    segments[0] &&
    !/^v\d+$/.test(segments[0]) &&
    segments[0] !== MEDIA_FOLDER &&
    /[,_]/.test(segments[0])
  ) {
    return segments.slice(1).join('/')
  }
  return rest
}

export function cloudinaryTransformUrl(
  url: string,
  options: { width?: number; quality?: string } = {},
): string {
  if (!url.includes('res.cloudinary.com')) return url
  const marker = '/upload/'
  const idx = url.indexOf(marker)
  if (idx === -1) return url
  const { width = DELIVERY_DEFAULT_WIDTH, quality = 'auto' } = options
  const transform = `f_auto,q_${quality},c_limit,w_${width}`
  const prefix = url.slice(0, idx + marker.length)
  const rest = stripExistingTransform(url.slice(idx + marker.length))
  return `${prefix}${transform}/${rest}`
}

export function cloudinarySrcSet(
  url: string,
  widths: number[],
): string | undefined {
  if (!url.includes('res.cloudinary.com') || widths.length === 0) return undefined
  return widths
    .map((width) => `${cloudinaryTransformUrl(url, { width })} ${width}w`)
    .join(', ')
}

export const cloudinaryUploadMaxEdge = UPLOAD_MAX_EDGE
