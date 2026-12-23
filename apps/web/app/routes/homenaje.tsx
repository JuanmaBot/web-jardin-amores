import { useState } from 'react'
import { data, Link } from 'react-router'
import { getRepositories, siteUrl, tributeYears } from '@jardin-amores/core'
import { cloudinaryTransformUrl } from '@jardin-amores/media'
import { Button, buttonStyles, TalaMark } from '@jardin-amores/ui'
import { HomenajeTarjeta } from '~/components/homenaje-tarjeta'
import { IconoWhatsApp } from '~/components/iconos'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/homenaje'

export async function loader({ params }: Route.LoaderArgs) {
  const repos = await getRepositories()
  const tribute = await repos.tributes.getBySlug(params.slug)
  if (!tribute) throw data(null, { status: 404 })
  const all = await repos.tributes.list()
  return {
    tribute,
    others: all.filter((item) => item.id !== tribute.id).slice(0, 3),
  }
}

export function meta({ loaderData, matches }: Route.MetaArgs) {
  if (!loaderData) return [{ title: 'Homenaje no encontrado' }]
  const { tribute } = loaderData
  return seo({
    title: `${tribute.petName}, en nuestro recuerdo`,
    description: `${tribute.epitaph} Homenaje de ${tribute.family} a ${tribute.petName}.`,
    path: `/homenajes/${tribute.slug}`,
    image:
      cloudinaryTransformUrl(tribute.photos[0]?.url ?? '', { width: 1200 }) ||
      ogImageFromMatches(matches),
  })
}

export default function Homenaje({ loaderData }: Route.ComponentProps) {
  const { tribute, others } = loaderData
  const [copied, setCopied] = useState(false)
  const photo = tribute.photos[0]
  const url = siteUrl(`/homenajes/${tribute.slug}`)
  const years = tributeYears(tribute)

  async function copyLink() {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <>
      <article className="pagina grid gap-12 pb-24 pt-32 lg:grid-cols-12 lg:items-start lg:gap-16 lg:pb-36 lg:pt-44">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="grano relative mx-auto aspect-[3/4] max-w-md overflow-hidden rounded-arco bg-salvia-clara lg:max-w-none">
            {photo && (
              <img
                src={cloudinaryTransformUrl(photo.url, { width: 800 })}
                alt={photo.alt}
                width={800}
                height={1067}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-10">
          <p className="text-ui text-tinta-suave">
            <Link to="/homenajes" viewTransition className="enlace">
              Homenajes
            </Link>
          </p>
          <h1 className="mt-4 text-display">{tribute.petName}</h1>
          <p className="mt-3 text-lead text-tinta-suave tabular-nums">
            {[tribute.species, years].filter(Boolean).join(', ')}
          </p>

          <blockquote className="display mt-12 max-w-[22ch] text-h1 italic text-bosque">
            {tribute.epitaph}
          </blockquote>

          <div className="mt-12 flex max-w-[56ch] flex-col gap-5 text-lead text-tinta">
            {tribute.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <p className="mt-10 flex items-center gap-3 text-tinta-suave">
            <TalaMark className="h-9 w-9 text-musgo" />
            <span className="display text-h3 italic">{tribute.family}</span>
          </p>

          <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-borde-suave pt-8">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${tribute.petName}, en nuestro recuerdo: ${url}`)}`}
              target="_blank"
              rel="noreferrer"
              className={buttonStyles({ variant: 'secondary', size: 'sm' })}
            >
              <IconoWhatsApp />
              Compartir por WhatsApp
            </a>
            <Button variant="quiet" onClick={copyLink}>
              <span aria-live="polite">
                {copied ? 'Enlace copiado' : 'Copiar enlace'}
              </span>
            </Button>
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="border-t border-borde-suave bg-papel-hondo">
          <div className="pagina py-24 lg:py-32">
            <h2 className="text-h1">Otros homenajes</h2>
            <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
              {others.map((other) => (
                <li key={other.id}>
                  <HomenajeTarjeta tribute={other} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
