import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import {
  defaultSiteSettings,
  getRepositories,
  site,
  siteUrl,
} from '@jardin-amores/core'
import { fetchSiteSettings, useSiteContact } from '~/site-contact'
import { cloudinaryTransformUrl } from '@jardin-amores/media'
import { buttonStyles } from '@jardin-amores/ui'
import { CierreContacto } from '~/components/cierre-contacto'
import { SitioFoto } from '~/components/sitio-foto'
import { HomenajeTarjeta } from '~/components/homenaje-tarjeta'
import { IconoWhatsApp } from '~/components/iconos'
import { Preguntas } from '~/components/preguntas'
import { Rama } from '~/components/rama'
import { Revelar } from '~/components/revelar'
import { ServiciosLista } from '~/components/servicios-lista'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/home'

export async function loader() {
  try {
    const repos = await getRepositories()
    const [serviceList, tributeList, faqList, siteSettings] = await Promise.all([
      repos.services.list(),
      repos.tributes.list(),
      repos.faqs.list(),
      fetchSiteSettings(),
    ])
    return {
      services: serviceList,
      tributes: tributeList.filter((tribute) => tribute.featured).slice(0, 3),
      faqs: faqList.slice(0, 4),
      siteSettings,
    }
  } catch (error) {
    console.error('[home loader]', error)
    return {
      services: [],
      tributes: [],
      faqs: [],
      siteSettings: defaultSiteSettings,
    }
  }
}

export function meta({ loaderData, matches }: Route.MetaArgs) {
  const whatsapp = loaderData?.siteSettings?.whatsapp ?? site.whatsapp
  const telephone = `+${whatsapp}`
  const image = ogImageFromMatches(matches)
  return [
    ...seo({
      title: 'El Jardín de mis Amores | Parque cementerio para mascotas',
      description: site.description,
      path: '/',
      image,
    }),
    {
      'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: site.name,
        description: site.description,
        url: siteUrl('/'),
        image: siteUrl(
          cloudinaryTransformUrl(image ?? '/img/og-default.jpg', { width: 1200 }),
        ),
        telephone,
        email: loaderData?.siteSettings.email ?? site.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: `${site.locality}, ${site.city}`,
          addressRegion: site.province,
          addressCountry: site.country,
        },
        areaServed: site.serviceArea,
      },
    },
  ]
}

const TITULAR = 'Donde el amor vuelve a la tierra.'

const PASOS = [
  {
    title: 'Nos escribís o contratás online',
    text: 'Por WhatsApp, por teléfono o desde esta web. Te explicamos las opciones y resolvemos tus dudas sin apuro.',
  },
  {
    title: 'Coordinamos el traslado',
    text: 'Retiramos a tu mascota en tu casa o en la veterinaria, o la traés vos al parque. Lo que te resulte más fácil.',
  },
  {
    title: 'La despedimos en el jardín',
    text: 'Podés acompañarla con tu familia y volver a visitarla cuando quieras. Si querés, publicamos su homenaje.',
  },
]

export default function Home({ loaderData }: Route.ComponentProps) {
  const contact = useSiteContact()
  return (
    <>
      {/* Portada */}
      <section className="relative isolate flex min-h-[max(100svh,44rem)] flex-col overflow-hidden bg-papel">
        <div className="portada-paralaje absolute inset-0 -z-10">
          <div className="portada-foto grano relative h-full w-full">
            <SitioFoto
              slot="hero-parque"
              widths={[800, 1400]}
              sizes="100vw"
              width={1400}
              height={788}
              priority
              alt="El parque al amanecer: un sendero entre pastizales, talas y un ceibo en flor"
              className="object-[50%_80%]"
            />
          </div>
        </div>
        {/* El papel se funde con el cielo para que el titular se lea sobre la foto. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-papel from-12% via-papel/75 via-45% to-transparent to-72% lg:via-papel/55 lg:via-38% lg:to-60%"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden bg-[radial-gradient(ellipse_48%_62%_at_22%_38%,var(--color-papel)_0%,color-mix(in_oklch,var(--color-papel)_70%,transparent)_45%,transparent_100%)] lg:block"
        />

        <div className="pagina flex flex-1 flex-col pt-[7.5rem] lg:pt-[10rem]">
          <h1 className="max-w-[12ch] text-display">
            <span className="sr-only">{TITULAR}</span>
            <span aria-hidden="true">
              {TITULAR.split(' ').map((word, index) => (
                <span key={index}>
                  <span className="palabra">
                    <span style={{ '--i': index } as CSSProperties}>{word}</span>
                  </span>{' '}
                </span>
              ))}
            </span>
          </h1>
          <p
            className="entra mt-7 max-w-[40ch] text-lead text-tinta"
            style={{ '--i': 0 } as CSSProperties}
          >
            Un parque cementerio ecológico para mascotas en {site.locality},{' '}
            {site.city}. Cuatro hectáreas de campo propio, atendidas por sus
            dueños.
          </p>
          <div
            className="entra mt-9 flex flex-wrap items-center gap-x-5 gap-y-3"
            style={{ '--i': 1 } as CSSProperties}
          >
            <Link to="/servicios" viewTransition className={buttonStyles()}>
              Ver servicios y precios
            </Link>
            <Link
              to="/el-predio"
              viewTransition
              className={buttonStyles({ variant: 'quiet' })}
            >
              Conocer el predio
            </Link>
          </div>

          <div
            className="entra mt-auto pb-7 pt-16"
            style={{ '--i': 3 } as CSSProperties}
          >
            <a
              href={contact.whatsappUrl('Hola, mi mascota falleció y necesito ayuda.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex max-w-full items-center gap-3.5 rounded-full bg-papel/92 py-2.5 pl-3 pr-6 text-bosque no-underline shadow-suave backdrop-blur-sm transition-transform duration-150 ease-out active:scale-[0.98]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bosque text-papel">
                <IconoWhatsApp />
              </span>
              <span className="text-ui leading-snug">
                <span className="font-semibold">¿Tu mascota falleció hoy?</span>{' '}
                <span className="underline decoration-bosque/40 underline-offset-4">
                  Escribinos y te guiamos ahora
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Presentación */}
      <section className="pagina grid gap-12 py-24 lg:grid-cols-12 lg:gap-8 lg:py-40">
        <div className="lg:col-span-8">
          <p className="display text-h1 text-bosque">
            Un campo abierto, con árboles nativos y cielo de sobra, para
            despedir a quien te acompañó todos los días.
          </p>
          <dl className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
            {[
              ['Predio propio', 'Cuatro hectáreas de parque en Río Tala, pensadas solo para esto.'],
              ['Sin intermediarios', 'Te atendemos nosotros, los dueños, desde el primer mensaje hasta la despedida.'],
              ['De vuelta a la tierra', 'Inhumación en tierra y cremación, con el menor impacto posible.'],
            ].map(([term, detail]) => (
              <div key={term} className="border-t border-bosque/25 pt-5">
                <dt className="display text-h3 text-bosque">{term}</dt>
                <dd className="mt-2 text-tinta-suave">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hidden justify-end lg:col-span-4 lg:flex">
          <Rama className="h-[26rem] w-auto text-musgo" />
        </div>
      </section>

      {/* Servicios */}
      <section className="pagina grid gap-12 pb-24 lg:grid-cols-12 lg:gap-16 lg:pb-40">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-h1">Formas de despedirlos</h2>
            <p className="mt-5 max-w-[36ch] text-tinta-suave">
              Recibimos perros, gatos y otras mascotas pequeñas y medianas.
              Los precios son finales; el traslado se cotiza aparte.
            </p>
            <div className="grano relative mt-10 hidden aspect-[3/4] max-w-xs overflow-hidden rounded-xl lg:block">
              <SitioFoto
                slot="manos-plantando"
                widths={[640, 1000]}
                sizes="20rem"
                width={1000}
                height={1333}
                alt="Dos manos plantan un árbol joven en la tierra, entre flores silvestres"
              />
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
          <ServiciosLista services={loaderData.services} />
          <p className="mt-8 text-tinta-suave">
            ¿No sabés cuál elegir?{' '}
            <a
              href={contact.whatsappUrl('Hola, quiero que me asesoren sobre los servicios.')}
              target="_blank"
              rel="noreferrer"
              className="enlace font-semibold"
            >
              Hablá con nosotros
            </a>{' '}
            y te orientamos.
          </p>
        </div>
      </section>

      {/* El predio */}
      <section className="bg-bosque text-papel">
        <div className="pagina grid gap-14 py-24 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-36">
          <div className="relative lg:col-span-7">
            <Revelar className="grano relative aspect-[4/3] overflow-hidden rounded-xl lg:mr-24">
              <SitioFoto
                slot="predio-sendero"
                widths={[640, 1200]}
                sizes="(min-width: 1024px) 48vw, 92vw"
                width={1200}
                height={900}
                alt="Un sendero de pasto bajo los árboles, con un banco de madera a un costado"
              />
            </Revelar>
            <Revelar
              orden={2}
              className="grano absolute -bottom-10 right-0 hidden aspect-[4/5] w-[38%] overflow-hidden rounded-xl border-[6px] border-bosque sm:block"
            >
              <SitioFoto
                slot="predio-jardin"
                widths={[640, 1200]}
                sizes="20vw"
                width={1200}
                height={900}
                alt="Un rincón del parque con árboles jóvenes, flores silvestres y piedras de río"
              />
            </Revelar>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <h2 className="text-h1 text-papel">
              Un lugar al que dan ganas de volver
            </h2>
            <p className="mt-6 max-w-[44ch] text-papel/85">
              No hay lápidas ni pasillos de cemento. Hay senderos de pasto,
              sombra de talas y ceibos, y bancos para quedarse un rato. Cada
              mascota vuelve a la tierra y el parque sigue creciendo con ellas.
            </p>
            <p className="mt-4 max-w-[44ch] text-papel/85">
              Estamos en {site.locality}, a unas dos horas de la Ciudad de
              Buenos Aires. Podés venir a conocerlo antes de decidir.
            </p>
            <Link
              to="/el-predio"
              viewTransition
              className={buttonStyles({ variant: 'onDark', className: 'mt-9' })}
            >
              Conocer el predio
            </Link>
          </div>
        </div>
      </section>

      {/* Homenajes */}
      <section className="pagina py-24 lg:py-40">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 className="text-h1">Homenajes</h2>
            <p className="mt-4 max-w-[46ch] text-lead text-tinta-suave">
              Cada familia los recuerda a su manera. Estas son algunas de las
              historias que descansan en el jardín.
            </p>
          </div>
          <Link
            to="/homenajes"
            viewTransition
            className={buttonStyles({ variant: 'secondary' })}
          >
            Ver todos los homenajes
          </Link>
        </div>
        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-12">
          {loaderData.tributes.map((tribute, index) => (
            <li key={tribute.id} className={index === 1 ? 'lg:mt-20' : undefined}>
              <Revelar orden={index}>
                <HomenajeTarjeta tribute={tribute} />
              </Revelar>
            </li>
          ))}
        </ul>
      </section>

      {/* Cómo funciona: es una secuencia real, por eso va numerada. */}
      <section className="border-t border-borde-suave bg-papel-hondo">
        <div className="pagina py-24 lg:py-36">
          <h2 className="max-w-[18ch] text-h1">
            Cómo te acompañamos, paso a paso
          </h2>
          <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10 lg:mt-20">
            {PASOS.map((step, index) => (
              <li key={step.title} className="flex flex-col">
                <span
                  aria-hidden="true"
                  className="display text-[5.5rem] leading-none text-terracota"
                >
                  {index + 1}
                </span>
                <h3 className="mt-6 text-h3">{step.title}</h3>
                <p className="mt-3 max-w-[38ch] text-tinta-suave">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Planes previsionales */}
      <section className="relative isolate overflow-hidden bg-bosque text-papel">
        <div className="grano absolute inset-0 -z-10">
          <SitioFoto
            slot="campo-atardecer"
            widths={[800, 1400]}
            sizes="100vw"
            width={1400}
            height={788}
            alt=""
            className="object-[72%_100%] lg:object-[70%_60%]"
          />
          <div className="absolute inset-0 bg-linear-to-b from-bosque/95 from-25% via-bosque/60 via-60% to-transparent lg:bg-linear-to-r lg:from-bosque/85 lg:from-0% lg:via-bosque/45 lg:via-50%" />
        </div>
        <div className="pagina pb-72 pt-20 lg:py-48">
          <h2 className="max-w-[14ch] text-h1 text-papel">
            Dejar todo resuelto, con tiempo
          </h2>
          <p className="mt-6 max-w-[44ch] text-lead text-papel/90">
            Plan Individual a $50.000 por año y Plan Familiar a $300.000 en un
            solo pago. Sólo aplican para CABA.
          </p>
          <Link
            to="/planes-previsionales"
            viewTransition
            className={buttonStyles({ variant: 'onDark', className: 'mt-9' })}
          >
            Conocer los planes
          </Link>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="pagina grid gap-12 py-24 lg:grid-cols-12 lg:gap-16 lg:py-40">
        <div className="lg:col-span-4">
          <h2 className="text-h1">Preguntas frecuentes</h2>
          <Link
            to="/preguntas-frecuentes"
            viewTransition
            className="enlace mt-6 inline-flex min-h-12 items-center font-semibold"
          >
            Ver todas las preguntas
          </Link>
        </div>
        <div className="lg:col-span-8">
          <Preguntas items={loaderData.faqs} />
        </div>
      </section>

      <CierreContacto />
    </>
  )
}
