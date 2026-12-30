import {
  defaultLegalPages,
  getRepositories,
  interpolateLegalPage,
  mergeLegalPage,
  site,
} from '@jardin-amores/core'
import { Legal } from '~/components/legal'
import { useSiteContact } from '~/site-contact'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/privacidad'

export async function loader() {
  try {
    const repos = await getRepositories()
    return { page: await repos.legalPages.get('privacidad') }
  } catch (error) {
    console.error('[privacidad loader]', error)
    return { page: mergeLegalPage('privacidad', defaultLegalPages.privacidad) }
  }
}

export function meta({ matches }: Route.MetaArgs) {
  return seo({
    title: 'Política de privacidad',
    description: `Cómo ${site.name} usa y protege tus datos personales.`,
    path: '/privacidad',
    image: ogImageFromMatches(matches),
  })
}

export default function Privacidad({ loaderData }: Route.ComponentProps) {
  const contact = useSiteContact()
  const page = interpolateLegalPage(
    loaderData.page ?? mergeLegalPage('privacidad', defaultLegalPages.privacidad),
    contact.email,
  )
  return (
    <Legal
      title={page.title}
      notice={page.notice || undefined}
      sections={page.sections}
    />
  )
}
