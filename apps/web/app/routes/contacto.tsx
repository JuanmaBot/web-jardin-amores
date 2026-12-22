import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { site } from '@jardin-amores/core'
import { useSiteContact } from '~/site-contact'
import { Button, buttonStyles, TextAreaField, TextField } from '@jardin-amores/ui'
import { CabeceraPagina } from '~/components/cabecera-pagina'
import {
  IconoCorreo,
  IconoLugar,
  IconoReloj,
  IconoTelefono,
  IconoWhatsApp,
} from '~/components/iconos'
import { seo } from '~/seo'

export function meta() {
  return seo({
    title: 'Contacto',
    description:
      'Escribinos por WhatsApp, llamanos o dejanos un mensaje. Atendemos a familias de la Ciudad de Buenos Aires y el AMBA.',
    path: '/contacto',
  })
}

export default function Contacto() {
  const contact = useSiteContact()
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Demo: todavía no se envía a ningún lado.
    setSent(true)
  }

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
            <form onSubmit={onSubmit} className="flex max-w-lg flex-col gap-6">
              <h2 className="text-h2">Dejanos un mensaje</h2>
              <TextField label="Nombre" name="name" autoComplete="name" required />
              <TextField
                label="Email o teléfono"
                name="contact"
                hint="Por donde prefieras que te respondamos."
                required
              />
              <TextAreaField label="Mensaje" name="message" rows={5} required />
              <div>
                <Button type="submit">Enviar mensaje</Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
