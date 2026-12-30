import { Resend } from 'resend'

export type SendEmailInput = {
  to: string | string[]
  subject: string
  html: string
  text: string
  idempotencyKey?: string
}

function resendFrom(): string {
  const from = process.env.RESEND_FROM?.trim()
  if (from) return from
  return 'El Jardín de mis Ángeles <hola@ordenes.jardindeangeles.com>'
}

export function resendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim())
}

export async function sendEmail(input: SendEmailInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    console.warn('[resend] RESEND_API_KEY no configurada; se omite el envío.')
    return
  }

  const resend = new Resend(apiKey)
  const to = Array.isArray(input.to) ? input.to : [input.to]
  if (to.length === 0) return

  const { data, error } = await resend.emails.send(
    {
      from: resendFrom(),
      to,
      subject: input.subject,
      html: input.html,
      text: input.text,
    },
    input.idempotencyKey ? { idempotencyKey: input.idempotencyKey } : undefined,
  )

  if (error) {
    console.error('[resend] send failed', error)
    return
  }
  if (data?.id) {
    console.info('[resend] sent', data.id)
  }
}

export function adminRecipientsFromEnv(): string[] {
  const raw = process.env.RESEND_ADMIN_TO?.trim()
  if (!raw) return []
  return raw
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
}