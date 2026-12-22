import { site } from '@jardin-amores/core'
import { useSiteContact } from '~/site-contact'
import { buttonStyles } from '@jardin-amores/ui'
import { IconoWhatsApp } from './iconos'

/** Cierre de página: invitación a hablar, con los datos de contacto a la vista. */
export function CierreContacto({
  title = 'Estamos para acompañarte.',
  text = 'Si tu mascota falleció o querés dejar todo previsto, hablá directamente con nosotros. Te respondemos el mismo día.',
}: {
  title?: string
  text?: string
}) {
  const contact = useSiteContact()
  return (
    <section className="bg-salvia-clara">
      <div className="pagina grid gap-10 py-20 lg:grid-cols-12 lg:items-end lg:py-28">
        <div className="lg:col-span-7">
          <h2 className="text-h1">{title}</h2>
          <p className="mt-6 max-w-[48ch] text-lead text-tinta-suave">{text}</p>
        </div>
        <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
          <a
            href={contact.whatsappUrl('Hola, necesito ayuda con mi mascota.')}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles()}
          >
            <IconoWhatsApp />
            Escribinos por WhatsApp
          </a>
          <p className="text-tinta-suave lg:text-right">
            O llamanos al{' '}
            <a href={contact.telHref} className="enlace font-semibold">
              {contact.phoneDisplay}
            </a>
            <br />
            {site.hours}
          </p>
        </div>
      </div>
    </section>
  )
}
