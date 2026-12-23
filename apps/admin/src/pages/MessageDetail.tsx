import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { formatDateTime, type ContactMessage } from '@jardin-amores/core'
import { Button } from '@jardin-amores/ui'
import { useRepoOutlet } from '../data/context'

export function MessageDetail() {
  const { id = '' } = useParams()
  const { repos, reload } = useRepoOutlet()
  const [item, setItem] = useState<ContactMessage | undefined | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    setItem(null)
    setError(null)
    void repos.contactMessages
      .get(id)
      .then((found) => {
        if (!cancelled) setItem(found)
      })
      .catch((cause: unknown) => {
        if (cancelled) return
        setError(
          cause instanceof Error
            ? cause.message
            : 'No pudimos cargar el mensaje.',
        )
        setItem(undefined)
      })
    return () => {
      cancelled = true
    }
  }, [repos, id])

  if (item === null) {
    return <p className="text-tinta-suave">Cargando mensaje…</p>
  }

  if (!item) {
    return (
      <>
        <h1 className="text-h2">No encontramos ese mensaje</h1>
        {error && (
          <p role="alert" className="mt-4 rounded-lg bg-fruto/40 px-4 py-3 text-small">
            {error}
          </p>
        )}
        <Link to="/mensajes" className="enlace mt-4 inline-block">
          Volver a los mensajes
        </Link>
      </>
    )
  }

  async function markRead() {
    if (!item || item.read) return
    setSaving(true)
    setError(null)
    try {
      await repos.contactMessages.markRead(item.id)
      setItem({ ...item, read: true })
      reload()
    } catch (cause: unknown) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'No pudimos marcar el mensaje como leído.',
      )
    } finally {
      setSaving(false)
    }
  }

  const contactHref = item.contact.includes('@')
    ? `mailto:${item.contact}`
    : `tel:${item.contact.replace(/\s/g, '')}`

  return (
    <>
      <p className="text-small">
        <Link to="/mensajes" className="enlace">
          Mensajes
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <h1 className="text-h2">{item.name}</h1>
        <span
          className={
            item.read
              ? 'inline-flex items-center whitespace-nowrap rounded-full border border-borde px-3 py-1 text-small font-semibold text-tinta-suave'
              : 'inline-flex items-center whitespace-nowrap rounded-full bg-salvia px-3 py-1 text-small font-semibold text-tinta'
          }
        >
          {item.read ? 'Leído' : 'Sin leer'}
        </span>
      </div>
      <p className="mt-1 text-tinta-suave">{formatDateTime(item.createdAt)}</p>

      {error && (
        <p role="alert" className="mt-6 rounded-lg bg-fruto/40 px-4 py-3 text-small">
          {error}
        </p>
      )}

      <section className="mt-8 rounded-xl border border-borde-suave bg-blanco p-6">
        <dl className="flex flex-col gap-4">
          <div>
            <dt className="text-small text-tinta-suave">Contacto</dt>
            <dd>
              <a href={contactHref} className="enlace break-all">
                {item.contact}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-small text-tinta-suave">Mensaje</dt>
            <dd className="mt-1 whitespace-pre-wrap">{item.message}</dd>
          </div>
        </dl>
      </section>

      {!item.read && (
        <div className="mt-6">
          <Button type="button" onClick={() => void markRead()}>
            {saving ? 'Guardando…' : 'Marcar como leído'}
          </Button>
        </div>
      )}
    </>
  )
}
