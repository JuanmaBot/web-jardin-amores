import { createContext, useContext, useMemo } from 'react'
import {
  defaultSiteSettings,
  getRepositories,
  mergeSiteSettings,
  type SiteSettings,
  whatsappUrlFor,
} from '@jardin-amores/core'

export type SiteContact = SiteSettings & {
  whatsappUrl(message?: string): string
  telHref: string
  mailtoHref: string
}

function toSiteContact(settings: SiteSettings): SiteContact {
  return {
    ...settings,
    whatsappUrl(message?: string) {
      return whatsappUrlFor(settings, message)
    },
    telHref: `tel:+${settings.whatsapp}`,
    mailtoHref: `mailto:${settings.email}`,
  }
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  const repos = await getRepositories()
  return mergeSiteSettings(await repos.siteSettings.get())
}

const SiteContactContext = createContext<SiteContact>(
  toSiteContact(defaultSiteSettings),
)

export function SiteContactProvider({
  settings,
  children,
}: {
  settings: SiteSettings
  children: React.ReactNode
}) {
  const contact = useMemo(() => toSiteContact(settings), [settings])
  return (
    <SiteContactContext.Provider value={contact}>{children}</SiteContactContext.Provider>
  )
}

export function useSiteContact() {
  return useContext(SiteContactContext)
}