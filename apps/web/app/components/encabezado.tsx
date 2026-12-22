import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { site } from '@jardin-amores/core'
import { useSiteContact } from '~/site-contact'
import { buttonStyles, cx, Wordmark } from '@jardin-amores/ui'
import { IconoCerrar, IconoMenu, IconoWhatsApp } from './iconos'

const NAV = [
  { to: '/servicios', label: 'Servicios' },
  { to: '/el-predio', label: 'El predio' },
  { to: '/homenajes', label: 'Homenajes' },
  { to: '/planes-previsionales', label: 'Planes' },
  { to: '/contacto', label: 'Contacto' },
]

/** Páginas cuya portada es una foto oscura a sangre. */
const PORTADAS_OSCURAS = ['/planes-previsionales']

export function Encabezado() {
  const contact = useSiteContact()
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)
  const location = useLocation()
  // Sobre una portada oscura, el encabezado va en claro hasta que se hace scroll.
  const sobreOscuro = PORTADAS_OSCURAS.includes(location.pathname) && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Al navegar se cierra el menú móvil.
  useEffect(() => {
    menu.current?.close()
  }, [location.pathname])

  return (
    <header
      data-scrolled={scrolled}
      className={cx(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,color] duration-300',
        sobreOscuro ? 'text-papel' : 'text-bosque',
        'data-[scrolled=true]:bg-papel/85 data-[scrolled=true]:shadow-[0_1px_0_0_var(--color-borde-suave)] data-[scrolled=true]:backdrop-blur-md',
      )}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-bosque focus:px-5 focus:py-3 focus:text-papel"
      >
        Saltar al contenido
      </a>
      <div className="pagina flex h-[4.75rem] items-center justify-between gap-6 lg:h-[5.5rem]">
        <Link
          to="/"
          viewTransition
          aria-label={`${site.name}, ir al inicio`}
          className="-ml-1 rounded-lg p-1 text-inherit no-underline"
        >
          <Wordmark />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  viewTransition
                  className={({ isActive }) =>
                    cx(
                      'relative flex min-h-12 items-center px-4 text-ui font-semibold text-inherit no-underline',
                      'after:absolute after:inset-x-4 after:bottom-2.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out',
                      isActive
                        ? 'after:scale-x-100'
                        : 'after:scale-x-0 [@media(hover:hover)]:hover:after:scale-x-100',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <a
              href={contact.whatsappUrl('Hola, quiero hacer una consulta.')}
              target="_blank"
              rel="noreferrer"
              className={buttonStyles({
                variant: sobreOscuro ? 'onDark' : 'secondary',
                size: 'sm',
              })}
            >
              <IconoWhatsApp />
              Escribinos
            </a>
          </div>
          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            className="-mr-2 inline-flex h-12 w-12 items-center justify-center rounded-full text-inherit lg:hidden"
            aria-label="Abrir el menú"
          >
            <IconoMenu width="1.75em" height="1.75em" />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menú"
        className="menu-movil m-0 h-dvh max-h-none w-screen max-w-none bg-papel text-bosque lg:hidden"
      >
        <div className="pagina flex h-full flex-col pb-8">
          <div className="flex h-[4.75rem] items-center justify-between">
            <Wordmark />
            <button
              type="button"
              onClick={() => menu.current?.close()}
              className="-mr-2 inline-flex h-12 w-12 items-center justify-center rounded-full"
              aria-label="Cerrar el menú"
            >
              <IconoCerrar width="1.75em" height="1.75em" />
            </button>
          </div>
          <nav aria-label="Principal" className="mt-6 flex-1">
            <ul className="flex flex-col">
              {NAV.map((item) => (
                <li key={item.to} className="border-b border-borde-suave">
                  <Link
                    to={item.to}
                    className="display flex min-h-16 items-center text-[2rem] tracking-[-0.02em] no-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={contact.whatsappUrl('Hola, quiero hacer una consulta.')}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({ className: 'w-full' })}
          >
            <IconoWhatsApp />
            Escribinos por WhatsApp
          </a>
        </div>
      </dialog>
    </header>
  )
}
