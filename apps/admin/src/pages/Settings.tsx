import { useEffect, useState, type FormEvent } from 'react'
import {
  SOCIAL_NETWORK_LABELS,
  SOCIAL_NETWORKS,
  validateSiteSettings,
  type SocialLink,
  type SocialNetworkId,
} from '@jardin-amores/core'
import { Button, TextField } from '@jardin-amores/ui'
import { useRepoOutlet } from '../data/context'

const PRESET_NETWORKS = SOCIAL_NETWORKS.filter(
  (network): network is Exclude<SocialNetworkId, 'other'> => network !== 'other',
)

const PRESET_HINTS: Record<Exclude<SocialNetworkId, 'other'>, string> = {
  instagram: 'Pegá el enlace del perfil. Ejemplo: https://www.instagram.com/…',
  facebook: 'Pegá el enlace de la página. Ejemplo: https://www.facebook.com/…',
  whatsapp: 'Opcional, si querés un enlace distinto al WhatsApp de contacto.',
  tiktok: 'Pegá el enlace del perfil. Ejemplo: https://www.tiktok.com/@…',
  youtube: 'Pegá el enlace del canal. Ejemplo: https://www.youtube.com/…',
  'google-maps': 'Enlace de ubicación. Ejemplo: https://maps.app.goo.gl/…',
}

type ExtraLink = {
  id: string
  label: string
  url: string
}

function newExtraId() {
  return `other-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

function presetsFromSocials(socials: SocialLink[]) {
  const next = Object.fromEntries(PRESET_NETWORKS.map((network) => [network, ''])) as Record<
    Exclude<SocialNetworkId, 'other'>,
    string
  >
  for (const link of socials) {
    if (link.network !== 'other' && !next[link.network]) {
      next[link.network] = link.url
    }
  }
  return next
}

function extrasFromSocials(socials: SocialLink[]): ExtraLink[] {
  const usedPresets = new Set<string>()
  const extras: ExtraLink[] = []
  for (const link of socials) {
    if (link.network !== 'other' && !usedPresets.has(link.network)) {
      usedPresets.add(link.network)
      continue
    }
    extras.push({
      id: link.id,
      label: link.network === 'other' ? link.label : SOCIAL_NETWORK_LABELS[link.network],
      url: link.url,
    })
  }
  return extras
}

function socialsFromForm(
  presets: Record<Exclude<SocialNetworkId, 'other'>, string>,
  extras: ExtraLink[],
): SocialLink[] {
  const links: SocialLink[] = PRESET_NETWORKS.flatMap((network) => {
    const url = presets[network].trim()
    if (!url) return []
    return [
      {
        id: network,
        network,
        label: SOCIAL_NETWORK_LABELS[network],
        url,
      },
    ]
  })
  for (const extra of extras) {
    const url = extra.url.trim()
    const label = extra.label.trim()
    if (!url && !label) continue
    links.push({
      id: extra.id,
      network: 'other',
      label,
      url,
    })
  }
  return links
}

export function Settings() {
  const { repos, reload } = useRepoOutlet()
  const [whatsapp, setWhatsapp] = useState('')
  const [phoneDisplay, setPhoneDisplay] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [presets, setPresets] = useState(() => presetsFromSocials([]))
  const [extras, setExtras] = useState<ExtraLink[]>([])
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    void repos.siteSettings.get().then((settings) => {
      setWhatsapp(settings.whatsapp)
      setPhoneDisplay(settings.phoneDisplay)
      setContactEmail(settings.email)
      setPresets(presetsFromSocials(settings.socials))
      setExtras(extrasFromSocials(settings.socials))
    })
  }, [repos])

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setSaved(false)
    const result = validateSiteSettings({
      whatsapp,
      phoneDisplay,
      email: contactEmail,
      socials: socialsFromForm(presets, extras),
    })
    if ('error' in result) {
      setError(result.error)
      return
    }
    try {
      await repos.siteSettings.update(result)
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'No se pudieron guardar los cambios.',
      )
      return
    }
    setWhatsapp(result.whatsapp)
    setPhoneDisplay(result.phoneDisplay)
    setContactEmail(result.email)
    setPresets(presetsFromSocials(result.socials))
    setExtras(extrasFromSocials(result.socials))
    setSaved(true)
    reload()
  }

  return (
    <>
      <h1 className="text-h2">Configuración</h1>
      <p className="mt-2 max-w-[60ch] text-tinta-suave">
        WhatsApp, teléfono, email y redes que ven las familias en la web. Dejá
        vacío lo que no quieras mostrar.
      </p>

      <form
        onSubmit={(event) => void save(event)}
        className="mt-8 max-w-xl rounded-xl border border-borde-suave bg-blanco p-6"
      >
        <TextField
          label="WhatsApp (wa.me)"
          name="whatsapp"
          inputMode="numeric"
          autoComplete="tel"
          value={whatsapp}
          onChange={(event) => setWhatsapp(event.target.value)}
          hint="Formato internacional sin + ni espacios. Ejemplo: 54911… para Argentina."
          required
        />
        <TextField
          label="Teléfono visible"
          name="phoneDisplay"
          value={phoneDisplay}
          onChange={(event) => setPhoneDisplay(event.target.value)}
          hint="Cómo se muestra en la web. Ejemplo: 11 0000-0000"
          className="mt-5"
          required
        />
        <TextField
          label="Email de contacto"
          name="email"
          type="email"
          autoComplete="email"
          value={contactEmail}
          onChange={(event) => setContactEmail(event.target.value)}
          hint="Aparece en el pie, contacto y enlaces mailto."
          className="mt-5"
          required
        />

        <fieldset className="mt-8 border-t border-borde-suave pt-6">
          <legend className="text-h3">Redes y enlaces</legend>
          <p className="mt-2 text-small text-tinta-suave">
            Completá solo las redes que uses. Los campos vacíos no aparecen en
            el sitio.
          </p>
          {PRESET_NETWORKS.map((network) => (
            <TextField
              key={network}
              label={SOCIAL_NETWORK_LABELS[network]}
              name={`social-${network}`}
              type="url"
              inputMode="url"
              autoComplete="url"
              optional
              value={presets[network]}
              onChange={(event) =>
                setPresets((current) => ({
                  ...current,
                  [network]: event.target.value,
                }))
              }
              hint={PRESET_HINTS[network]}
              className="mt-5"
            />
          ))}
        </fieldset>

        <fieldset className="mt-8 border-t border-borde-suave pt-6">
          <legend className="text-h3">Otras redes</legend>
          <p className="mt-2 text-small text-tinta-suave">
            Si hace falta, agregá un enlace con el nombre que quieras mostrar.
          </p>
          {extras.map((extra, index) => (
            <div
              key={extra.id}
              className="mt-5 rounded-lg border border-borde-suave p-4"
            >
              <TextField
                label="Nombre"
                name={`extra-label-${extra.id}`}
                value={extra.label}
                onChange={(event) =>
                  setExtras((current) =>
                    current.map((item) =>
                      item.id === extra.id
                        ? { ...item, label: event.target.value }
                        : item,
                    ),
                  )
                }
                hint="Así se lee en el pie y en contacto."
                required
              />
              <TextField
                label="Enlace"
                name={`extra-url-${extra.id}`}
                type="url"
                inputMode="url"
                value={extra.url}
                onChange={(event) =>
                  setExtras((current) =>
                    current.map((item) =>
                      item.id === extra.id
                        ? { ...item, url: event.target.value }
                        : item,
                    ),
                  )
                }
                hint="Tiene que empezar con https://."
                className="mt-5"
                required
              />
              <Button
                type="button"
                size="sm"
                variant="secondary"
                className="mt-4"
                onClick={() =>
                  setExtras((current) =>
                    current.filter((item) => item.id !== extra.id),
                  )
                }
              >
                Quitar {extra.label.trim() || `enlace ${index + 1}`}
              </Button>
            </div>
          ))}
          <Button
            type="button"
            size="sm"
            variant="secondary"
            className="mt-5"
            onClick={() =>
              setExtras((current) => [
                ...current,
                { id: newExtraId(), label: '', url: '' },
              ])
            }
          >
            Agregar otra red
          </Button>
        </fieldset>

        {error && (
          <p className="mt-4 rounded-lg bg-fruto/40 px-4 py-3 text-small" role="alert">
            {error}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button type="submit" size="sm">
            Guardar cambios
          </Button>
          <p role="status" className="text-small font-semibold text-musgo">
            {saved ? 'Cambios guardados.' : ''}
          </p>
        </div>
      </form>
    </>
  )
}
