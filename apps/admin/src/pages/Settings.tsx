import { useEffect, useState, type FormEvent } from 'react'
import { validateSiteSettings } from '@jardin-amores/core'
import { Button, TextField } from '@jardin-amores/ui'
import { useRepoOutlet } from '../data/context'

export function Settings() {
  const { repos, reload } = useRepoOutlet()
  const [whatsapp, setWhatsapp] = useState('')
  const [phoneDisplay, setPhoneDisplay] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    void repos.siteSettings.get().then((settings) => {
      setWhatsapp(settings.whatsapp)
      setPhoneDisplay(settings.phoneDisplay)
      setContactEmail(settings.email)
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
    })
    if ('error' in result) {
      setError(result.error)
      return
    }
    await repos.siteSettings.update(result)
    setWhatsapp(result.whatsapp)
    setPhoneDisplay(result.phoneDisplay)
    setContactEmail(result.email)
    setSaved(true)
    reload()
  }

  return (
    <>
      <h1 className="text-h2">Configuración</h1>
      <p className="mt-2 max-w-[60ch] text-tinta-suave">
        WhatsApp, teléfono y email de contacto que ven las familias en la web.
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