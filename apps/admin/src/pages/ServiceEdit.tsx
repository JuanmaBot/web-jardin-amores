import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import {
  formatPrice,
  lowestCatalogPrice,
  slugify,
  type Service,
  type ServiceCatalog,
} from '@jardin-amores/core'
import {
  cloudinaryTransformUrl,
  deleteOwnedCloudinaryAsset,
  isOwnedCloudinaryUrl,
  uploadTributePhoto,
} from '@jardin-amores/media'
import { Button, buttonStyles, TextAreaField, TextField } from '@jardin-amores/ui'
import { CatalogEditor } from '../components/CatalogEditor'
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

export function ServiceEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { repos, reload } = useRepoOutlet()
  const [existing, setExisting] = useState<Service | null | undefined>(id ? undefined : null)
  const [imageUrl, setImageUrl] = useState('')
  const [pendingUpload, setPendingUpload] = useState('')
  const [slug, setSlug] = useState('')
  const [catalog, setCatalog] = useState<ServiceCatalog>({ kind: 'simple' })
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    void repos.services.get(id).then((service) => {
      setExisting(service ?? null)
      setImageUrl(service?.imageUrl ?? '')
      setSlug(service?.slug ?? '')
      setCatalog(service?.catalog ?? { kind: 'simple' })
    })
  }, [id, repos])

  if (id && existing === undefined) {
    return <p className="text-tinta-suave">Cargando servicio…</p>
  }

  if (id && !existing) {
    return (
      <>
        <h1 className="text-h2">No encontramos ese servicio</h1>
        <Link to="/servicios" className="enlace mt-4 inline-block">
          Volver a servicios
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
      let cleanupWarning: string | null = null
      if (
        pendingUpload &&
        pendingUpload !== (existing?.imageUrl ?? '').trim() &&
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
      setError(cleanupWarning)
    } catch {
      setError('No pudimos subir esa imagen. Probá con un JPG o PNG.')
    }
  }

  function onNameChange(name: string) {
    if (!existing && !slug) {
      setSlug(slugify(name))
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const text = (field: string) => String(form.get(field) ?? '').trim()
    const typedPrice = Number(text('price').replace(/\D/g, ''))
    const price = lowestCatalogPrice(catalog, typedPrice)
    if (!price && catalog.kind !== 'composting') {
      setError('Indicá un precio válido.')
      return
    }
    const nextSlug = text('slug') || slugify(text('name')) || 'servicio'
    const nextImageUrl = imageUrl || text('imageUrl')
    const previousImageUrl = existing?.imageUrl ?? ''
    try {
      await repos.services.save({
        id: existing?.id,
        slug: nextSlug,
        name: text('name'),
        summary: text('summary'),
        description: text('description')
          .split(/\n+/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean),
        includes: text('includes')
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
        imageUrl: nextImageUrl,
        imageAlt: text('imageAlt'),
        price,
        active: form.get('active') === 'on',
        position: Number(text('position')) || existing?.position || 0,
        kind: existing?.kind ?? catalog.kind,
        purchasable: existing?.purchasable ?? catalog.kind === 'simple',
        comingSoon: existing?.comingSoon ?? catalog.kind === 'composting',
        catalog,
      })
    } catch {
      if (pendingUpload && pendingUpload === nextImageUrl) {
        try {
          await deleteOwnedCloudinaryAsset(pendingUpload)
        } catch {
          // El archivo nuevo queda huérfano; el error principal es el guardado.
        }
      }
      setError(
        existing
          ? 'No pudimos guardar los cambios. Si el slug ya existe, probá con otro.'
          : 'No pudimos crear el servicio. Revisá que el slug sea único.',
      )
      return
    }
    try {
      await releaseUnusedCloudinaryUrl(repos, previousImageUrl, nextImageUrl)
    } catch {
      setError(
        'El servicio se guardó, pero no pudimos borrar la imagen anterior en Cloudinary.',
      )
      reload()
      return
    }
    reload()
    navigate('/servicios')
  }

  function remove() {
    if (!existing) return
    if (
      !window.confirm(
        `¿Borrar «${existing.name}»? Si hay órdenes vinculadas, no se va a poder eliminar.`,
      )
    ) {
      return
    }
    void (async () => {
      try {
        await repos.services.remove(existing.id)
      } catch {
        setError('No se pudo borrar: puede haber órdenes que usan este servicio.')
        return
      }
      try {
        await releaseUnusedCloudinaryUrl(repos, existing.imageUrl)
      } catch {
        setError(
          'El servicio se borró, pero no pudimos borrar su imagen en Cloudinary.',
        )
        reload()
        return
      }
      reload()
      navigate('/servicios')
    })()
  }

  const previewSrc = cloudinaryTransformUrl(imageUrl || existing?.imageUrl || '', {
    width: 800,
  })

  return (
    <>
      <p className="text-small">
        <Link to="/servicios" className="enlace">
          Servicios
        </Link>
      </p>
      <h1 className="mt-3 text-h2">
        {existing ? existing.name : 'Nuevo servicio'}
      </h1>

      <form
        key={existing?.id ?? 'new'}
        onSubmit={(event) => void onSubmit(event)}
        className="mt-8 grid gap-8 lg:grid-cols-[14rem_1fr]"
      >
        <div>
          <div className="aspect-[16/10] overflow-hidden rounded-xl bg-salvia-clara">
            {previewSrc && (
              <img src={previewSrc} alt="" className="h-full w-full object-cover" />
            )}
          </div>
          <div className="mt-4 flex flex-col gap-1.5">
            <span className="font-semibold text-bosque" id="service-photo-label">
              Foto
            </span>
            <span className="text-small text-tinta-suave">
              Horizontal, paisaje del parque. JPG o PNG.
            </span>
            <label
              htmlFor="service-photo"
              className={buttonStyles({
                variant: 'secondary',
                className: 'mt-1 w-fit cursor-pointer',
              })}
            >
              Subir foto
            </label>
            <input
              id="service-photo"
              type="file"
              accept="image/*"
              onChange={onPhoto}
              aria-labelledby="service-photo-label"
              className="sr-only"
            />
          </div>
        </div>

        <div className="flex max-w-2xl flex-col gap-5">
          <TextField
            label="Nombre"
            name="name"
            defaultValue={existing?.name}
            required
            onChange={(event) => onNameChange(event.target.value)}
          />
          <TextField
            label="URL en la web"
            name="slug"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            hint="Aparece como /servicios/este-texto. Solo letras, números y guiones."
            required
          />
          <TextAreaField
            label="Resumen corto"
            name="summary"
            rows={2}
            defaultValue={existing?.summary}
            hint="Una o dos líneas para la portada y el listado."
            required
          />
          <TextAreaField
            label="Descripción completa"
            name="description"
            rows={7}
            defaultValue={existing?.description.join('\n\n')}
            hint="Un párrafo por bloque; dejá una línea en blanco entre párrafos."
            required
          />
          <TextAreaField
            label="Qué incluye"
            name="includes"
            rows={6}
            defaultValue={existing?.includes.join('\n')}
            hint="Un ítem por línea. Aparece como lista en la ficha del servicio."
            required
          />
          <CatalogEditor catalog={catalog} onChange={setCatalog} />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              label={catalog.kind === 'simple' ? 'Precio en pesos' : 'Precio desde (referencia)'}
              name="price"
              inputMode="numeric"
              defaultValue={existing?.price}
              hint={existing ? `Hoy: ${formatPrice(existing.price)}` : undefined}
              required={catalog.kind === 'simple'}
              optional={catalog.kind !== 'simple'}
            />
            <TextField
              label="Orden en el listado"
              name="position"
              inputMode="numeric"
              defaultValue={existing?.position ?? ''}
              hint="Número menor = más arriba."
              optional
            />
          </div>
          <TextField
            label="URL de imagen (opcional)"
            name="imageUrl"
            defaultValue={existing?.imageUrl}
            hint="Si no subís archivo, podés pegar una URL. Se usa la subida si hay ambas."
            optional
          />
          <TextField
            label="Texto alternativo de la foto"
            name="imageAlt"
            defaultValue={existing?.imageAlt}
            hint="Describe la imagen para accesibilidad y buscadores."
            required
          />
          <label className="flex min-h-11 items-center gap-3">
            <input
              type="checkbox"
              name="active"
              defaultChecked={existing?.active ?? true}
              className="h-5 w-5 accent-bosque"
            />
            Visible en la web
          </label>

          {error && (
            <p role="alert" className="font-semibold text-error">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit">
              {existing ? 'Guardar cambios' : 'Crear servicio'}
            </Button>
            {existing && (
              <Button type="button" variant="quiet" onClick={remove} className="ml-auto text-error">
                Borrar servicio
              </Button>
            )}
          </div>
        </div>
      </form>
    </>
  )
}