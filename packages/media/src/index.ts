import { getSupabase } from '@jardin-amores/supabase'

const TRIBUTE_FOLDER = 'jardin-amores/tributes'

export function isCloudinaryDirectUploadConfigured(): boolean {
  return Boolean(
    import.meta.env.VITE_CLOUDINARY_CLOUD_NAME &&
      import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
  )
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
  if (error) throw error
  const payload = data as { url?: string } | null
  if (!payload?.url) throw new Error('No recibimos la URL de la imagen.')
  return payload.url
}

/**
 * Sube una foto de homenaje a Cloudinary.
 * Preferimos la función con firma; si no está desplegada, usamos upload preset en Vite.
 */
export async function uploadTributePhoto(file: File): Promise<string> {
  if (isCloudinaryDirectUploadConfigured()) {
    return uploadWithPreset(file)
  }
  return uploadWithEdgeFunction(file)
}

export function cloudinaryTransformUrl(
  url: string,
  options: { width?: number; quality?: string } = {},
): string {
  if (!url.includes('res.cloudinary.com')) return url
  const { width, quality = 'auto' } = options
  if (!width) return url
  return url.replace('/upload/', `/upload/f_auto,q_${quality},w_${width}/`)
}