import 'jsr:@supabase/functions-js/edge-runtime.d.ts'
import { createClient } from 'npm:@supabase/supabase-js@2'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
}

const FOLDER = 'jardin-amores/tributes'
const OWNED_PREFIX = 'jardin-amores/'
const UPLOAD_TRANSFORMATION = 'c_limit,w_2000,h_2000,q_auto:good'

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  })
}

async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input)
  const hash = await crypto.subtle.digest('SHA-1', data)
  return [...new Uint8Array(hash)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function publicIdFromUrl(url: string): string | null {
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
      rest[0] !== 'jardin-amores' &&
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

async function requireStaff(req: Request) {
  const supabaseUrl = Deno.env.get('SUPABASE_URL')!
  const supabaseAnon = Deno.env.get('SUPABASE_ANON_KEY')!
  const auth = req.headers.get('Authorization')
  if (!auth) return { error: json({ error: 'No autorizado' }, 401) }

  const supabase = createClient(supabaseUrl, supabaseAnon, {
    global: { headers: { Authorization: auth } },
  })
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { error: json({ error: 'No autorizado' }, 401) }

  const { data: staff } = await supabase
    .from('staff_profiles')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle()
  if (!staff) return { error: json({ error: 'Sin acceso al panel' }, 403) }
  return { user }
}

function cloudinaryConfig() {
  const cloud = Deno.env.get('CLOUDINARY_CLOUD_NAME')
  const apiKey = Deno.env.get('CLOUDINARY_API_KEY')
  const apiSecret = Deno.env.get('CLOUDINARY_API_SECRET')
  if (!cloud || !apiKey || !apiSecret) return null
  return { cloud, apiKey, apiSecret }
}

async function uploadImage(
  file: File,
  cloud: string,
  apiKey: string,
  apiSecret: string,
) {
  const timestamp = Math.round(Date.now() / 1000).toString()
  const paramsToSign =
    `folder=${FOLDER}&timestamp=${timestamp}&transformation=${UPLOAD_TRANSFORMATION}${apiSecret}`
  const signature = await sha1Hex(paramsToSign)

  const body = new FormData()
  body.append('file', file)
  body.append('api_key', apiKey)
  body.append('timestamp', timestamp)
  body.append('signature', signature)
  body.append('folder', FOLDER)
  body.append('transformation', UPLOAD_TRANSFORMATION)

  const upload = await fetch(
    `https://api.cloudinary.com/v1_1/${cloud}/image/upload`,
    { method: 'POST', body },
  )
  if (!upload.ok) {
    const detail = await upload.text()
    console.error('cloudinary upload', detail)
    return json({ error: 'Error al subir' }, 502)
  }

  const uploaded = (await upload.json()) as { secure_url?: string }
  if (!uploaded.secure_url) return json({ error: 'Error al subir' }, 502)
  return json({ url: uploaded.secure_url })
}

async function destroyImage(
  url: string,
  cloud: string,
  apiKey: string,
  apiSecret: string,
) {
  const publicId = publicIdFromUrl(url)
  if (!publicId || !publicId.startsWith(OWNED_PREFIX)) {
    return json({ error: 'Esa imagen no pertenece a este sitio.' }, 400)
  }

  const timestamp = Math.round(Date.now() / 1000).toString()
  const paramsToSign =
    `invalidate=true&public_id=${publicId}&timestamp=${timestamp}${apiSecret}`
  const signature = await sha1Hex(paramsToSign)

  const body = new URLSearchParams()
  body.set('public_id', publicId)
  body.set('timestamp', timestamp)
  body.set('api_key', apiKey)
  body.set('signature', signature)
  body.set('invalidate', 'true')

  const destroy = await fetch(
    `https://api.cloudinary.com/v1_1/${cloud}/image/destroy`,
    { method: 'POST', body },
  )
  const detail = await destroy.text()
  if (!destroy.ok) {
    console.error('cloudinary destroy', detail)
    return json({ error: 'Error al borrar la imagen anterior' }, 502)
  }

  let result = ''
  try {
    result = (JSON.parse(detail) as { result?: string }).result ?? ''
  } catch {
    result = ''
  }
  if (result !== 'ok' && result !== 'not found') {
    console.error('cloudinary destroy result', detail)
    return json({ error: 'Error al borrar la imagen anterior' }, 502)
  }
  return json({ ok: true, result })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: cors })
  }
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405)
  }

  const staff = await requireStaff(req)
  if ('error' in staff && staff.error) return staff.error

  const config = cloudinaryConfig()
  if (!config) return json({ error: 'Cloudinary no configurado' }, 500)

  const contentType = req.headers.get('content-type') ?? ''
  if (contentType.includes('application/json')) {
    const payload = (await req.json()) as { action?: string; url?: string }
    if (payload.action !== 'destroy' || !payload.url) {
      return json({ error: 'Pedido inválido' }, 400)
    }
    return destroyImage(
      payload.url,
      config.cloud,
      config.apiKey,
      config.apiSecret,
    )
  }

  const incoming = await req.formData()
  const file = incoming.get('file')
  if (!(file instanceof File)) {
    return json({ error: 'Archivo requerido' }, 400)
  }
  return uploadImage(file, config.cloud, config.apiKey, config.apiSecret)
})
