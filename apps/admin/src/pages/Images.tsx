import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import {
  mergeSitePhotos,
  placeholderSrc,
  SITE_PHOTO_SLOTS,
  validateSitePhotoUrl,
  type SitePhotoSlot,
  type SitePhotoSlotId,
  type SitePhotos,
} from '@jardin-amores/core'
import {
  cloudinaryTransformUrl,
  deleteOwnedCloudinaryAsset,
  isOwnedCloudinaryUrl,
  uploadTributePhoto,
} from '@jardin-amores/media'
import { Button, buttonStyles, TextField } from '@jardin-amores/ui'
import { useRepoOutlet } from '../data/context'
import { releaseUnusedCloudinaryUrl } from '../media-cleanup'

const PUBLIC_SITE = 'http://localhost:5173'

async function preparePhoto(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height))
  if (scale >= 1) return file
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', 0.85),
  )
  if (!blob) return file
  return new File([blob], file.name.replace(/\.\w+$/, '.jpg'), { type: 'image/jpeg' })
}

function previewSrc(url: string, slot: SitePhotoSlotId): string {
  const value = url.trim() || placeholderSrc(slot)
  if (value.startsWith('http') || value.startsWith('blob:') || value.startsWith('data:')) {
    return cloudinaryTransformUrl(value, { width: 800 })
  }
  if (value.startsWith('/')) return `${PUBLIC_SITE}${value}`
  return value
}

export function Images() {
  const { repos, reload } = useRepoOutlet()
  const [photos, setPhotos] = useState<SitePhotos | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    void repos.sitePhotos.get().then((value) => setPhotos(mergeSitePhotos(value)))
  }, [repos])

  if (!photos) {
    return <p className="text-tinta-suave">Cargando imágenes…</p>
  }

  return (
    <>
      <h1 className="text-h2">Imágenes</h1>
      <p className="mt-2 max-w-[60ch] text-tinta-suave">
        Fotos del sitio público. Cada bloque indica dónde aparece esa imagen. Si
        no cargás una propia, se sigue usando la foto de ejemplo.
      </p>
      {error && (
        <p className="mt-4 rounded-lg bg-fruto/40 px-4 py-3 text-small" role="alert">
          {error}
        </p>
      )}
      <ul className="mt-8 flex flex-col gap-8">
        {SITE_PHOTO_SLOTS.map((slot) => (
          <li key={slot.id}>
            <SlotEditor
              slot={slot}
              photo={photos[slot.id]}
              onSaved={(next) => {
                setPhotos(next)
                setError(null)
                reload()
              }}
              onError={setError}
              repos={repos}
            />
          </li>
        ))}
      </ul>
    </>
  )
}

function SlotEditor({
  slot,
  photo,
  repos,
  onSaved,
  onError,
}: {
  slot: SitePhotoSlot
  photo: SitePhotos[SitePhotoSlotId]
  repos: ReturnType<typeof useRepoOutlet>['repos']
  onSaved: (photos: SitePhotos) => void
  onError: (message: string | null) => void
}) {
  const [imageUrl, setImageUrl] = useState(photo.imageUrl)
  const [imageAlt, setImageAlt] = useState(photo.imageAlt)
  const [saved, setSaved] = useState(false)
  const [pendingUpload, setPendingUpload] = useState('')
  const custom = Boolean(photo.imageUrl.trim())

  useEffect(() => {
    setImageUrl(photo.imageUrl)
    setImageAlt(photo.imageAlt)
    setPendingUpload('')
  }, [photo.imageUrl, photo.imageAlt])

  async function persist(nextUrl: string, nextAlt: string) {
    const validated = validateSitePhotoUrl(nextUrl)
    if (typeof validated !== 'string') {
      onError(validated.error)
      return
    }
    const current = mergeSitePhotos(await repos.sitePhotos.get())
    const previousUrl = current[slot.id].imageUrl.trim()
    const next = mergeSitePhotos({
      ...current,
      [slot.id]: { imageUrl: validated, imageAlt: nextAlt.trim() },
    })
    try {
      await repos.sitePhotos.update(next)
    } catch (cause) {
      if (pendingUpload && pendingUpload === validated) {
        try {
          await deleteOwnedCloudinaryAsset(pendingUpload)
        } catch {
          // El archivo nuevo queda huérfano; el error principal es el guardado.
        }
      }
      throw cause
    }

    onSaved(next)
    setPendingUpload('')
    setSaved(true)

    try {
      if (
        pendingUpload &&
        pendingUpload !== validated &&
        pendingUpload !== previousUrl
      ) {
        await deleteOwnedCloudinaryAsset(pendingUpload)
      }
      await releaseUnusedCloudinaryUrl(repos, previousUrl, validated)
    } catch {
      onError(
        'La foto se guardó, pero no pudimos borrar la imagen anterior en Cloudinary.',
      )
      setSaved(false)
    }
  }

  async function onPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      const prepared = await preparePhoto(file)
      const url = await uploadTributePhoto(prepared)
      let cleanupWarning: string | null = null
      if (
        pendingUpload &&
        pendingUpload !== photo.imageUrl.trim() &&
        isOwnedCloudinaryUrl(pendingUpload)
      ) {
        try {
          await deleteOwnedCloudinaryAsset(pendingUpload)
        } catch {
          cleanupWarning =
            'Subimos la foto nueva, pero no pudimos borrar el archivo anterior que todavía no estaba guardado.'
        }
      }
      setPendingUpload(url)
      setImageUrl(url)
      onError(cleanupWarning)
      setSaved(false)
    } catch {
      onError('No pudimos subir esa imagen. Probá con un JPG o PNG.')
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(false)
    try {
      await persist(imageUrl, imageAlt)
    } catch {
      onError('No pudimos guardar esta imagen. Probá de nuevo.')
    }
  }

  async function restore() {
    setSaved(false)
    try {
      setImageUrl('')
      setImageAlt('')
      await persist('', '')
    } catch {
      onError('No pudimos restaurar la foto de ejemplo.')
    }
  }

  const fileId = `site-photo-${slot.id}`
  const labelId = `site-photo-label-${slot.id}`

  return (
    <article className="rounded-xl border border-borde-suave bg-blanco p-6">
      <h2 className="text-h3">{slot.label}</h2>
      <p className="mt-2 max-w-[60ch] text-tinta-suave">{slot.appearsOn}</p>
      <p className="mt-2 text-small text-tinta-suave">
        {custom ? 'Ahora se usa una foto propia.' : 'Ahora se usa la foto de ejemplo.'}
      </p>

      <form
        onSubmit={(event) => void onSubmit(event)}
        className="mt-6 grid gap-8 lg:grid-cols-[16rem_1fr]"
      >
        <div>
          <div className="aspect-[16/10] overflow-hidden rounded-xl bg-salvia-clara">
            <img
              src={previewSrc(imageUrl, slot.id)}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-4 flex flex-col gap-1.5">
            <span className="font-semibold text-bosque" id={labelId}>
              Reemplazar {slot.label}
            </span>
            <span className="text-small text-tinta-suave">JPG o PNG. Horizontal.</span>
            <label
              htmlFor={fileId}
              className={buttonStyles({
                variant: 'secondary',
                className: 'mt-1 w-fit cursor-pointer',
              })}
            >
              Subir foto
            </label>
            <input
              id={fileId}
              type="file"
              accept="image/*"
              onChange={(event) => void onPhoto(event)}
              aria-labelledby={labelId}
              className="sr-only"
            />
          </div>
        </div>

        <div className="flex max-w-2xl flex-col gap-5">
          <TextField
            label="URL de imagen"
            name={`imageUrl-${slot.id}`}
            value={imageUrl}
            onChange={(event) => {
              setImageUrl(event.target.value)
              setSaved(false)
            }}
            hint="Opcional. Si no subís archivo, podés pegar una URL. Vacío usa la foto de ejemplo."
            optional
          />
          <TextField
            label="Texto alternativo"
            name={`imageAlt-${slot.id}`}
            value={imageAlt}
            onChange={(event) => {
              setImageAlt(event.target.value)
              setSaved(false)
            }}
            hint={`Describe la imagen para accesibilidad. Si lo dejás vacío: ${slot.defaultAlt}`}
            optional
          />
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" size="sm">
              Guardar {slot.label}
            </Button>
            <Button type="button" variant="quiet" onClick={() => void restore()}>
              Restaurar foto de ejemplo
            </Button>
            <p role="status" className="text-small font-semibold text-musgo">
              {saved ? 'Cambios guardados.' : ''}
            </p>
          </div>
        </div>
      </form>
    </article>
  )
}
