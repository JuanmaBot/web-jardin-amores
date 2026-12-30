import { site } from '@jardin-amores/core'
import { buttonStyles } from '@jardin-amores/ui'
import { CierreContacto } from '~/components/cierre-contacto'
import { MapaPredio } from '~/components/mapa-predio'
import { SitioFoto } from '~/components/sitio-foto'
import { IconoLugar, IconoReloj } from '~/components/iconos'
import { Rama } from '~/components/rama'
import { Revelar } from '~/components/revelar'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/el-predio'

export function meta({ matches }: Route.MetaArgs) {
  return seo({
    title: 'El predio en Río Tala, San Pedro',
    description:
      'Cuatro hectáreas de parque con árboles nativos en Río Tala, San Pedro, a unas dos horas de la Ciudad de Buenos Aires. Conocé el lugar y cómo llegar.',
    path: '/el-predio',
    image: ogImageFromMatches(matches),
  })
}

/** Enlace corto que compartió el cliente. */
const MAPA = 'https://maps.app.goo.gl/4fJcZyuphM89Brns6'

/**
 * Embed oficial de Google Maps sin clave de API.
 * El pin resuelto es Finca Santa María Reina, 68Q6+V2W, B2930 Río Tala.
 */
const MAPA_EMBED =
  'https://www.google.com/maps?q=68Q6%2BV2W+Finca+Santa+Mar%C3%ADa+Reina%2C+B2930+R%C3%ADo+Tala%2C+Provincia+de+Buenos+Aires&hl=es&z=15&output=embed'

export default function ElPredio() {
  return (
    <>
      <header className="pagina pb-12 pt-36 lg:pb-20 lg:pt-48">
        <h1 className="max-w-[14ch] text-display">
          Cuatro hectáreas de campo y cielo
        </h1>
        <p className="mt-7 max-w-[52ch] text-lead text-tinta-suave">
          El parque está en {site.locality}, partido de {site.city}, en un
          predio propio que cuidamos nosotros mismos todos los días.
        </p>
      </header>

      <div className="pagina">
        <div className="grano relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[21/9]">
          <SitioFoto
            slot="hero-parque"
            widths={[800, 1400]}
            sizes="(min-width: 1312px) 76rem, 92vw"
            width={1400}
            height={788}
            priority
            alt="El parque al amanecer: un sendero entre pastizales, talas y un ceibo en flor"
            className="object-[50%_70%]"
          />
        </div>
      </div>

      <section className="pagina grid gap-12 py-24 lg:grid-cols-12 lg:gap-8 lg:py-36">
        <div className="lg:col-span-7 lg:col-start-1">
          <h2 className="text-h1">Un parque, antes que un cementerio</h2>
          <div className="mt-8 flex max-w-[58ch] flex-col gap-5">
            <p className="text-lead text-tinta">
              Quisimos un lugar donde la despedida se pareciera a un paseo por
              el campo: senderos de pasto, sombra, pájaros y silencio.
            </p>
            <p className="text-tinta-suave">
              Por eso no vas a encontrar lápidas ni construcciones. Las
              parcelas se señalan de forma discreta y el paisaje manda. Los
              árboles son nativos de la zona, sobre todo talas y ceibos, y cada
              año plantamos más.
            </p>
            <p className="text-tinta-suave">
              El predio es nuestro y lo atendemos nosotros. No trabajamos con
              intermediarios: quien te responde el primer mensaje es quien te
              recibe en el parque.
            </p>
          </div>
        </div>
        <div className="hidden justify-end lg:col-span-4 lg:col-start-9 lg:flex">
          <Rama className="h-[26rem] w-auto text-musgo" />
        </div>
      </section>

      <section className="pagina grid gap-6 pb-24 sm:grid-cols-12 lg:gap-8 lg:pb-36">
        <Revelar className="grano relative aspect-[4/3] overflow-hidden rounded-xl sm:col-span-7">
          <SitioFoto
            slot="predio-sendero"
            widths={[640, 1200]}
            sizes="(min-width: 640px) 55vw, 92vw"
            width={1200}
            height={900}
            alt="Un sendero de pasto bajo los árboles, con un banco de madera a un costado"
          />
        </Revelar>
        <Revelar
          orden={1}
          className="grano relative aspect-[4/3] overflow-hidden rounded-xl sm:col-span-5 sm:mt-24 sm:aspect-auto"
        >
          <SitioFoto
            slot="predio-jardin"
            widths={[640, 1200]}
            sizes="(min-width: 640px) 38vw, 92vw"
            width={1200}
            height={900}
            alt="Un rincón del parque con árboles jóvenes, flores silvestres y piedras de río"
          />
        </Revelar>
      </section>

      <section className="bg-bosque text-papel">
        <div className="pagina grid gap-12 py-24 lg:grid-cols-12 lg:gap-8 lg:py-32">
          <div className="lg:col-span-6">
            <h2 className="text-h1 text-papel">Lo que viene: compostaje</h2>
            <p className="mt-6 max-w-[48ch] text-lead text-papel/90">
              El compostaje ecológico estará disponible más adelante, por
              permisos legales. Es un proceso natural que devuelve a la tierra
              lo que la tierra dio.
            </p>
            <p className="mt-4 max-w-[48ch] text-papel/80">
              Hoy ofrecemos inhumación en tierra y cremación. Cuando el
              compostaje esté disponible, lo vas a ver acá.
            </p>
          </div>
          <div className="grano relative aspect-[4/3] overflow-hidden rounded-xl lg:col-span-5 lg:col-start-8">
            <SitioFoto
              slot="manos-plantando"
              widths={[640, 1000]}
              sizes="(min-width: 1024px) 36vw, 92vw"
              width={1000}
              height={1333}
              alt="Dos manos plantan un árbol joven en la tierra, entre flores silvestres"
              className="object-[50%_60%]"
            />
          </div>
        </div>
      </section>

      <section id="como-llegar" className="pagina grid gap-12 py-24 lg:grid-cols-12 lg:gap-8 lg:py-36">
        <div className="lg:col-span-6">
          <h2 className="text-h1">Cómo llegar</h2>
          <p className="mt-6 max-w-[50ch] text-lead text-tinta-suave">
            Desde la Ciudad de Buenos Aires son unas dos horas por la Ruta
            Nacional 9. Te pasamos la ubicación exacta cuando coordinamos tu
            visita.
          </p>
          <a
            href={MAPA}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({ variant: 'secondary', className: 'mt-8' })}
          >
            <IconoLugar />
            Abrir en Google Maps
          </a>
        </div>
        <dl className="grid content-start gap-8 lg:col-span-5 lg:col-start-8">
          <div className="flex gap-4 border-t border-bosque/25 pt-5">
            <IconoLugar className="mt-1 shrink-0 text-musgo" />
            <div>
              <dt className="display text-h3 text-bosque">Dónde estamos</dt>
              <dd className="mt-1 text-tinta-suave">
                {site.locality}, partido de {site.city}, provincia de{' '}
                {site.province}.
              </dd>
            </div>
          </div>
          <div className="flex gap-4 border-t border-bosque/25 pt-5">
            <IconoReloj className="mt-1 shrink-0 text-musgo" />
            <div>
              <dt className="display text-h3 text-bosque">Visitas</dt>
              <dd className="mt-1 text-tinta-suave">
                {site.hours}. Avisanos antes de venir así te recibimos.
              </dd>
            </div>
          </div>
        </dl>
        <MapaPredio embedSrc={MAPA_EMBED} mapsHref={MAPA} />
      </section>

      <CierreContacto
        title="Vení a conocerlo."
        text="Podés visitar el parque antes de decidir. Escribinos y coordinamos un día."
      />
    </>
  )
}
