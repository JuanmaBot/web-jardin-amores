import { useEffect, useState } from 'react'
import { Link, useFetcher } from 'react-router'
import { getRepositories, site, validateContactMessage } from '@jardin-amores/core'
import { notifyContactMessage } from '~/email/notify.server'
import { useSiteContact } from '~/site-contact'
import { Button, buttonStyles, TextAreaField, TextField } from '@jardin-amores/ui'
import { CabeceraPagina } from '~/components/cabecera-pagina'
import { EnlacesSociales } from '~/components/enlaces-sociales'
import {
  IconoCorreo,
  IconoLugar,
  IconoReloj,
  IconoTelefono,
  IconoWhatsApp,
} from '~/components/iconos'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/contacto'

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData()
  const validated = validateContactMessage({
    name: form.get('name'),
    contact: form.get('contact'),
    message: form.get('message'),
  })
  if ('error' in validated) {
    return { ok: false as const, error: validated.error }
  }
  try {
    const repos = await getRepositories()
    await repos.contactMessages.create(validated)
    void notifyContactMessage(validated).catch((caught) => {
      console.error('contact email', caught)
    })
    return { ok: true as const }
  } catch {
    return {
      ok: false as const,
      error: 'No pudimos enviar el mensaje. Probá de nuevo o escribinos por WhatsApp.',
    }
  }
}

export function meta({ matches }: Route.MetaArgs) {
  return seo({
    title: 'Contacto',
    description:
      'Escribinos por WhatsApp, llamanos o dejanos un mensaje. Atendemos a familias de la Ciudad de Buenos Aires y el AMBA.',
    path: '/contacto',
    image: ogImageFromMatches(matches),
  })
}

export default function Contacto() {
  const contact = useSiteContact()
  const fetcher = useFetcher<typeof action>()
  const [sent, setSent] = useState(false)
  const sending = fetcher.state !== 'idle'
  const error =
    fetcher.data && !fetcher.data.ok ? fetcher.data.error : null

  useEffect(() => {
    if (fetcher.data?.ok) setSent(true)
  }, [fetcher.data])

  return (
    <>
      <CabeceraPagina
        title="Hablemos"
        lead="Si tu mascota falleció, lo más rápido es WhatsApp o una llamada. Para todo lo demás, también podés dejarnos un mensaje."
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={contact.whatsappUrl('Hola, necesito ayuda con mi mascota.')}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles()}
          >
            <IconoWhatsApp />
            Escribinos por WhatsApp
          </a>
          <a href={contact.telHref} className={buttonStyles({ variant: 'secondary' })}>
            <IconoTelefono />
            Llamar al {contact.phoneDisplay}
          </a>
        </div>
      </CabeceraPagina>

      <section className="pagina grid gap-16 pb-24 pt-8 lg:grid-cols-12 lg:gap-8 lg:pb-36">
        <dl className="grid content-start gap-8 lg:col-span-5">
          <div className="flex gap-4 border-t border-bosque/25 pt-5">
            <IconoCorreo className="mt-1 shrink-0 text-musgo" />
            <div className="min-w-0">
              <dt className="display text-h3 text-bosque">Email</dt>
              <dd className="mt-1">
                <a href={contact.mailtoHref} className="enlace break-all">
                  {contact.email}
                </a>
              </dd>
            </div>
          </div>
          <div className="flex gap-4 border-t border-bosque/25 pt-5">
            <IconoReloj className="mt-1 shrink-0 text-musgo" />
            <div>
              <dt className="display text-h3 text-bosque">Horario</dt>
              <dd className="mt-1 text-tinta-suave">{site.hours}</dd>
            </div>
          </div>
          <div className="flex gap-4 border-t border-bosque/25 pt-5">
            <IconoLugar className="mt-1 shrink-0 text-musgo" />
            <div>
              <dt className="display text-h3 text-bosque">El parque</dt>
              <dd className="mt-1 text-tinta-suave">
                {site.locality}, {site.city}, {site.province}.{' '}
                <Link to="/el-predio#como-llegar" className="enlace">
                  Cómo llegar
                </Link>
              </dd>
            </div>
          </div>
          {contact.socials.length > 0 && (
            <div className="border-t border-bosque/25 pt-5">
              <dt className="display text-h3 text-bosque">Redes</dt>
              <dd className="mt-1">
                <EnlacesSociales linkClassName="enlace" />
              </dd>
            </div>
          )}
        </dl>

        <div className="lg:col-span-6 lg:col-start-7">
          {sent ? (
            <div role="status" className="rounded-2xl bg-salvia-clara p-8 sm:p-10">
              <h2 className="text-h2">Recibimos tu mensaje.</h2>
              <p className="mt-3 text-tinta-suave">
                Te respondemos hoy mismo. Si es urgente, escribinos por
                WhatsApp.
              </p>
            </div>
          ) : (
            <fetcher.Form method="post" className="flex max-w-lg flex-col gap-6">
              <h2 className="text-h2">Dejanos un mensaje</h2>
              {error && (
                <p role="alert" className="rounded-lg bg-fruto/40 px-4 py-3 text-small">
                  {error}
                </p>
              )}
              <TextField label="Nombre" name="name" autoComplete="name" required />
              <TextField
                label="Email o teléfono"
                name="contact"
                hint="Por donde prefieras que te respondamos."
                required
              />
              <TextAreaField label="Mensaje" name="message" rows={5} required />
              <div>
                <Button type="submit">
                  {sending ? 'Enviando…' : 'Enviar mensaje'}
                </Button>
              </div>
            </fetcher.Form>
          )}
        </div>
      </section>
    </>
  )
}
