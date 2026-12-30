import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { type Tribute, type TributePhoto } from '@jardin-amores/core'
import {
  cloudinaryTransformUrl,
  deleteOwnedCloudinaryAsset,
  isOwnedCloudinaryUrl,
  uploadTributePhoto,
} from '@jardin-amores/media'
import { Button, buttonStyles, TextAreaField, TextField } from '@jardin-amores/ui'
import { useRepoOutlet } from '../data/context'
import { releaseUnusedCloudinaryUrl } from '../media-cleanup'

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

export function TributeEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { repos, reload } = useRepoOutlet()
  const [existing, setExisting] = useState<Tribute | null | undefined>(
    id ? undefined : null,
  )
  const [photos, setPhotos] = useState<TributePhoto[]>([])
  const [pendingUpload, setPendingUpload] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    void repos.tributes.get(id).then((tribute) => {
      setExisting(tribute ?? null)
      setPhotos(tribute?.photos ?? [])
    })
  }, [id, repos])

  if (id && existing === undefined) {
    return <p className="text-tinta-suave">Cargando homenaje…</p>
  }

  if (id && !existing) {
    return (
      <>
        <h1 className="text-h2">No encontramos ese homenaje</h1>
        <Link to="/homenajes" className="enlace mt-4 inline-block">
          Volver a los homenajes
        </Link>
      </>
    )
  }

  async function onPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      const prepared = await preparePhoto(file)
      const url = await uploadTributePhoto(prepared)
      const persisted = existing?.photos[0]?.url.trim() ?? ''
      let cleanupWarning: string | null = null
      if (
        pendingUpload &&
        pendingUpload !== persisted &&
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
      setPhotos([{ id: `ph-${Date.now()}`, url, alt: '' }])
      setError(cleanupWarning)
    } catch {
      setError('No pudimos leer esa imagen. Probá con un archivo JPG o PNG.')
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const text = (name: string) => String(form.get(name) ?? '').trim()
    const year = (name: string) => Number(text(name)) || null
    const petName = text('petName')
    const previousUrl = existing?.photos[0]?.url ?? ''
    const nextUrl = photos[0]?.url ?? ''
    try {
      await repos.tributes.save({
        id: existing?.id,
        petName,
        species: text('species'),
        yearFrom: year('yearFrom'),
        yearTo: year('yearTo'),
        epitaph: text('epitaph'),
        story: text('story')
          .split(/\n+/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean),
        family: text('family'),
        photos: photos.map((photo) => ({
          ...photo,
          alt: photo.alt || `Foto de ${petName}`,
        })),
        published: form.get('published') === 'on',
        featured: form.get('featured') === 'on',
        orderId: existing?.orderId ?? null,
      })
    } catch {
      if (pendingUpload && pendingUpload === nextUrl) {
        try {
          await deleteOwnedCloudinaryAsset(pendingUpload)
        } catch {
          // El archivo nuevo queda huérfano; el error principal es el guardado.
        }
      }
      setError(
        'No pudimos guardar el homenaje. Revisá el tamaño y formato de las fotos e intentá de nuevo.',
      )
      return
    }
    try {
      await releaseUnusedCloudinaryUrl(repos, previousUrl, nextUrl)
    } catch {
      setError(
        'El homenaje se guardó, pero no pudimos borrar la imagen anterior en Cloudinary.',
      )
      reload()
      return
    }
    reload()
    navigate('/homenajes')
  }

  function remove() {
    if (!existing) return
    if (!window.confirm(`¿Borrar el homenaje de ${existing.petName}? No se puede deshacer.`)) return
    void (async () => {
      try {
        await repos.tributes.remove(existing.id)
      } catch {
        setError('No pudimos borrar el homenaje. Probá de nuevo.')
        return
      }
      try {
        await releaseUnusedCloudinaryUrl(repos, existing.photos[0]?.url ?? '')
      } catch {
        setError(
          'El homenaje se borró, pero no pudimos borrar su imagen en Cloudinary.',
        )
        reload()
        return
      }
      reload()
      navigate('/homenajes')
    })()
  }

  return (
    <>
      <p className="text-small">
        <Link to="/homenajes" className="enlace">
          Homenajes
        </Link>
      </p>
      <h1 className="mt-3 text-h2">
        {existing ? `Homenaje de ${existing.petName}` : 'Cargar un homenaje'}
      </h1>

      <form
        key={existing?.id ?? 'new'}
        onSubmit={(event) => void onSubmit(event)}
        className="mt-8 grid gap-8 lg:grid-cols-[14rem_1fr]"
      >
        <div>
          <div className="aspect-[3/4] overflow-hidden rounded-arco bg-salvia-clara">
            {photos[0] && (
              <img
                src={cloudinaryTransformUrl(photos[0].url, { width: 800 })}
                alt=""
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <div className="mt-4 flex flex-col gap-1.5">
            <span className="font-semibold text-bosque" id="tribute-photo-label">
              Foto
            </span>
            <span className="text-small text-tinta-suave">
              JPG o PNG. Queda mejor si es vertical.
            </span>
            <label
              htmlFor="tribute-photo"
              className={buttonStyles({
                variant: 'secondary',
                className: 'mt-1 w-fit cursor-pointer',
              })}
            >
              Elegir foto
            </label>
            <input
              id="tribute-photo"
              type="file"
              accept="image/*"
              onChange={onPhoto}
              aria-labelledby="tribute-photo-label"
              className="sr-only"
            />
          </div>
        </div>

        <div className="flex max-w-xl flex-col gap-5">
          <TextField
            label="Nombre de la mascota"
            name="petName"
            defaultValue={existing?.petName}
            required
          />
          <div className="grid gap-5 sm:grid-cols-3">
            <TextField
              label="Qué mascota es"
              name="species"
              defaultValue={existing?.species}
              hint="Perra, gato…"
              required
            />
            <TextField
              label="Año en que nació"
              name="yearFrom"
              inputMode="numeric"
              defaultValue={existing?.yearFrom ?? ''}
              hint="Si se sabe."
              optional
            />
            <TextField
              label="Año en que falleció"
              name="yearTo"
              inputMode="numeric"
              defaultValue={existing?.yearTo ?? ''}
              hint="Cuatro cifras."
              required
            />
          </div>
          <TextField
            label="Frase"
            name="epitaph"
            defaultValue={existing?.epitaph}
            hint="Una línea que la recuerde. Aparece destacada."
            required
          />
          <TextAreaField
            label="Texto de la familia"
            name="story"
            rows={7}
            defaultValue={existing?.story.join('\n\n')}
            hint="Dejá una línea en blanco entre párrafos."
            required
          />
          <TextField
            label="Firma"
            name="family"
            defaultValue={existing?.family}
            hint="Por ejemplo: Familia Benítez."
            required
          />
          <div className="flex flex-col">
            <label className="flex min-h-11 items-center gap-3">
              <input
                type="checkbox"
                name="published"
                defaultChecked={existing?.published ?? true}
                className="h-5 w-5 accent-bosque"
              />
              Publicar en la web
            </label>
            <label className="flex min-h-11 items-center gap-3">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={existing?.featured ?? false}
                className="h-5 w-5 accent-bosque"
              />
              Mostrar en la portada
            </label>
          </div>

          {error && (
            <p role="alert" className="font-semibold text-error">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit">
              {existing ? 'Guardar cambios' : 'Guardar homenaje'}
            </Button>
            {existing && (
              <Button type="button" variant="quiet" onClick={remove} className="ml-auto text-error">
                Borrar homenaje
              </Button>
            )}
          </div>
        </div>
      </form>
    </>
  )
}