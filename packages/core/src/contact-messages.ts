export interface ContactMessage {
  id: string
  name: string
  contact: string
  message: string
  read: boolean
  createdAt: string
}

export type NewContactMessage = Pick<ContactMessage, 'name' | 'contact' | 'message'>

export const CONTACT_MESSAGE_LIMITS = {
  name: 120,
  contact: 200,
  message: 4000,
} as const

export function validateContactMessage(input: {
  name?: unknown
  contact?: unknown
  message?: unknown
}): NewContactMessage | { error: string } {
  const name = String(input.name ?? '').trim()
  const contact = String(input.contact ?? '').trim()
  const message = String(input.message ?? '').trim()

  if (!name) return { error: 'Ingresá tu nombre.' }
  if (name.length > CONTACT_MESSAGE_LIMITS.name) {
    return { error: 'El nombre es demasiado largo.' }
  }
  if (!contact) return { error: 'Ingresá un email o teléfono.' }
  if (contact.length > CONTACT_MESSAGE_LIMITS.contact) {
    return { error: 'El email o teléfono es demasiado largo.' }
  }
  if (!message) return { error: 'Escribí un mensaje.' }
  if (message.length > CONTACT_MESSAGE_LIMITS.message) {
    return { error: 'El mensaje es demasiado largo.' }
  }

  return { name, contact, message }
}
