import { Link } from 'react-router'
import { site } from '@jardin-amores/core'
import { useSiteContact } from '~/site-contact'
import { TalaMark } from '@jardin-amores/ui'

const enlace =
  'inline-flex min-h-11 items-center text-papel/85 underline decoration-papel/30 underline-offset-4 transition-colors [@media(hover:hover)]:hover:text-papel [@media(hover:hover)]:hover:decoration-papel'

export function Pie() {
  const contact = useSiteContact()
  return (
    <footer className="bg-bosque text-papel">
      <div className="pagina grid gap-14 pb-10 pt-20 lg:grid-cols-12 lg:pt-28">
        <div className="lg:col-span-5">
          <TalaMark className="h-14 w-14 text-salvia" />
          <p className="display mt-6 max-w-[14ch] text-h1 text-papel">
            El Jardín de mis Amores
          </p>
          <p className="mt-6 max-w-[38ch] text-papel/80">
            Parque cementerio ecológico para mascotas en {site.locality},{' '}
            {site.city}. Recibimos a familias de la {site.serviceArea}.
          </p>
        </div>

        <nav aria-label="Secciones" className="lg:col-span-3">
          <h2 className="text-ui font-semibold text-salvia [font-family:var(--font-sans)]">
            El parque
          </h2>
          <ul className="mt-3 flex flex-col">
            <li><Link to="/servicios" className={enlace}>Servicios y precios</Link></li>
            <li><Link to="/el-predio" className={enlace}>El predio</Link></li>
            <li><Link to="/homenajes" className={enlace}>Homenajes</Link></li>
            <li><Link to="/planes-previsionales" className={enlace}>Planes previsionales</Link></li>
            <li><Link to="/preguntas-frecuentes" className={enlace}>Preguntas frecuentes</Link></li>
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="text-ui font-semibold text-salvia [font-family:var(--font-sans)]">
            Contacto
          </h2>
          <ul className="mt-3 flex flex-col">
            <li>
              <a href={contact.whatsappUrl()} target="_blank" rel="noreferrer" className={enlace}>
                WhatsApp {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={contact.mailtoHref} className={`${enlace} break-all`}>
                {contact.email}
              </a>
            </li>
            <li className="flex min-h-11 items-center text-papel/85">{site.hours}</li>
            <li><Link to="/el-predio#como-llegar" className={enlace}>Cómo llegar</Link></li>
          </ul>
        </div>
      </div>

      <div className="pagina flex flex-col gap-x-8 gap-y-1 border-t border-papel/15 py-6 text-small text-papel/70 md:flex-row md:items-center">
        <p className="md:mr-auto">
          © {new Date().getFullYear()} {site.legalName}
        </p>
        <Link to="/terminos" className={enlace}>Términos y condiciones</Link>
        <Link to="/privacidad" className={enlace}>Privacidad</Link>
        <Link to="/arrepentimiento" className={enlace}>Botón de arrepentimiento</Link>
      </div>
    </footer>
  )
}
