import { site } from './site'

export const LEGAL_PAGE_IDS = ['terminos', 'privacidad'] as const

export type LegalPageId = (typeof LEGAL_PAGE_IDS)[number]

export type LegalSection = {
  title: string
  paragraphs: string[]
}

export type LegalPage = {
  id: LegalPageId
  title: string
  notice: string
  sections: LegalSection[]
}

export const LEGAL_PAGE_LABELS: Record<LegalPageId, string> = {
  terminos: 'Términos y condiciones',
  privacidad: 'Política de privacidad',
}

/** Marcador que la web reemplaza por el email de contacto de Configuración. */
export const LEGAL_EMAIL_PLACEHOLDER = '{{email}}'

/**
 * Borradores actuales de las páginas legales (mismo texto que tenía la web).
 * El email queda como {{email}} para que siga el de Configuración.
 */
export const defaultLegalPages: Record<LegalPageId, LegalPage> = {
  terminos: {
    id: 'terminos',
    title: 'Términos y condiciones',
    notice:
      'Este texto es provisorio, para mostrar las condiciones que nos pasó el cliente. Todavía no lo revisó un abogado.',
    sections: [
      {
        title: 'Quiénes somos',
        paragraphs: [
          `${site.legalName} presta servicios de inhumación y cremación de mascotas en su predio de ${site.locality}, ${site.city}, provincia de ${site.province}.`,
        ],
      },
      {
        title: 'Contratación y pago',
        paragraphs: [
          'Los servicios se contratan desde este sitio y se pagan a través de Mercado Pago. El precio publicado es final y no incluye el traslado, que se cotiza aparte.',
          'La contratación queda confirmada cuando se acredita el pago.',
        ],
      },
      {
        title: 'Planes previsionales',
        paragraphs: [
          'Los planes se comercializan mediante un solo pago anual. Sólo aplican para CABA.',
          'Plan Individual: $50.000 por año. Cubre el servicio de sepultura del plan económico o cremación sin devolución de cenizas hasta 20 kilos, sin límite de edad.',
          'Plan Familiar, para más de dos mascotas: $300.000 en un solo pago. Cubre el servicio de sepultura del plan premium o cremación sin devolución de cenizas hasta 20 kilos, por un año y medio. Si fallece una mascota de menos de 10 kilos, se cubre adicional otra mascota con el plan previsional anterior, sin límite de edad y por un año, sin carencia.',
          'La mascota afiliada debe estar viva. No hay exclusión por salud, peso ni edad.',
          'El contrato se formaliza en 72 horas hábiles. Después se pueden solicitar los servicios.',
          'La carencia rige solo el primer año. Si el fallecimiento ocurre en el primer semestre, se abona un extra equivalente a dos veces el valor anual. Si ocurre en el segundo semestre, se abona un extra equivalente a una vez el valor anual. En ambos casos, ese extra se suma al pago inicial del plan.',
          'Se puede renovar y pagar cada año para mantener la continuidad y superar las carencias del primer año.',
          'Desde la renovación del segundo año de afiliación, si el contrato está vigente, no hay carencias: el servicio se cumple al 100 % sin pagos adicionales.',
          'El pago puede ser electrónico o en efectivo en las oficinas.',
          'El plan no es transferible. El contrato va a nombre del propietario y de la mascota.',
          'El servicio funerario está garantizado y respaldado por el contrato.',
        ],
      },
      {
        title: 'Cancelaciones',
        paragraphs: [
          'Podés arrepentirte de la contratación dentro de los 10 días corridos, siempre que el servicio no se haya prestado, desde el botón de arrepentimiento.',
        ],
      },
      {
        title: 'Consultas y reclamos',
        paragraphs: [
          `Escribinos a ${LEGAL_EMAIL_PLACEHOLDER}. También podés acudir a la Dirección Nacional de Defensa del Consumidor.`,
        ],
      },
    ],
  },
  privacidad: {
    id: 'privacidad',
    title: 'Política de privacidad',
    notice: '',
    sections: [
      {
        title: 'Qué datos pedimos',
        paragraphs: [
          'Tu nombre, email y teléfono, y los datos de tu mascota que nos des al contratar un servicio o al escribirnos.',
        ],
      },
      {
        title: 'Para qué los usamos',
        paragraphs: [
          'Para prestar el servicio, coordinar el traslado y la despedida, y enviarte el comprobante. No los compartimos con terceros, salvo con el procesador de pagos.',
        ],
      },
      {
        title: 'Homenajes',
        paragraphs: [
          'Las fotos y los textos de un homenaje se publican solo con tu autorización. Podés pedir que lo modifiquemos o lo quitemos cuando quieras.',
        ],
      },
      {
        title: 'Tus derechos',
        paragraphs: [
          `Podés pedir acceso, corrección o eliminación de tus datos escribiendo a ${LEGAL_EMAIL_PLACEHOLDER}, según la Ley 25.326 de Protección de Datos Personales.`,
        ],
      },
    ],
  },
}

export function isLegalPageId(value: string): value is LegalPageId {
  return (LEGAL_PAGE_IDS as readonly string[]).includes(value)
}

function coerceParagraphs(value: unknown): string[] {
  if (typeof value === 'string') {
    return value
      .split(/\n\s*\n/)
      .map((item) => item.trim())
      .filter(Boolean)
  }
  if (!Array.isArray(value)) return []
  return value
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter(Boolean)
}

function coerceSection(value: unknown): LegalSection | null {
  if (!value || typeof value !== 'object') return null
  const record = value as Record<string, unknown>
  const title = String(record.title ?? '').trim()
  const paragraphs = coerceParagraphs(record.paragraphs ?? record.body)
  if (!title || paragraphs.length === 0) return null
  return { title, paragraphs }
}

export function mergeLegalPage(
  id: LegalPageId,
  partial: Partial<LegalPage> | null | undefined,
): LegalPage {
  const fallback = defaultLegalPages[id]
  if (!partial) {
    return {
      ...fallback,
      sections: fallback.sections.map((section) => ({
        ...section,
        paragraphs: [...section.paragraphs],
      })),
    }
  }
  const title = partial.title?.trim() || fallback.title
  const notice = typeof partial.notice === 'string' ? partial.notice.trim() : fallback.notice
  const sections = Array.isArray(partial.sections)
    ? partial.sections.map(coerceSection).filter((item): item is LegalSection => item !== null)
    : []
  return {
    id,
    title,
    notice,
    sections:
      sections.length > 0
        ? sections
        : fallback.sections.map((section) => ({
            ...section,
            paragraphs: [...section.paragraphs],
          })),
  }
}

export function validateLegalPage(
  input: Partial<LegalPage> & { id?: string },
): LegalPage | { error: string } {
  const idRaw = String(input.id ?? '')
  if (!isLegalPageId(idRaw)) {
    return { error: 'Elegí un texto legal válido.' }
  }
  const title = String(input.title ?? '').trim()
  if (!title) {
    return { error: 'Indicá el título de la página.' }
  }
  if (title.length > 120) {
    return { error: 'El título es demasiado largo.' }
  }
  const notice = String(input.notice ?? '').trim()
  if (notice.length > 600) {
    return { error: 'El aviso es demasiado largo.' }
  }
  if (!Array.isArray(input.sections) || input.sections.length === 0) {
    return { error: 'Agregá al menos una sección con título y texto.' }
  }
  const sections: LegalSection[] = []
  for (const [index, item] of input.sections.entries()) {
    const section = coerceSection(item)
    if (!section) {
      return {
        error: `La sección ${index + 1} necesita un título y al menos un párrafo.`,
      }
    }
    if (section.title.length > 160) {
      return { error: `El título de la sección ${index + 1} es demasiado largo.` }
    }
    sections.push(section)
  }
  return { id: idRaw, title, notice, sections }
}

export function interpolateLegalEmail(text: string, email: string): string {
  return text.split(LEGAL_EMAIL_PLACEHOLDER).join(email)
}

export function interpolateLegalPage(page: LegalPage, email: string): LegalPage {
  return {
    ...page,
    notice: interpolateLegalEmail(page.notice, email),
    sections: page.sections.map((section) => ({
      title: section.title,
      paragraphs: section.paragraphs.map((paragraph) =>
        interpolateLegalEmail(paragraph, email),
      ),
    })),
  }
}

export function paragraphsToText(paragraphs: string[]): string {
  return paragraphs.join('\n\n')
}

export function textToParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((item) => item.trim())
    .filter(Boolean)
}
