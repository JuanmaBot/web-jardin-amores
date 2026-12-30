export type SendEmailInput = {
  to: string[]
  subject: string
  html: string
  text: string
  idempotencyKey?: string
}

function resendFrom(): string {
  const from = Deno.env.get('RESEND_FROM')?.trim()
  if (from) return from
  return 'El Jardín de mis Ángeles <hola@ordenes.jardindeangeles.com>'
}

export function resendConfigured(): boolean {
  return Boolean(Deno.env.get('RESEND_API_KEY')?.trim())
}

export async function sendEmail(input: SendEmailInput): Promise<void> {
  const apiKey = Deno.env.get('RESEND_API_KEY')?.trim()
  if (!apiKey) {
    console.warn('[resend] RESEND_API_KEY no configurada; se omite el envío.')
    return
  }
  if (input.to.length === 0) return

  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  }
  if (input.idempotencyKey) {
    headers['Idempotency-Key'] = input.idempotencyKey
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      from: resendFrom(),
      to: input.to,
      subject: input.subject,
      html: input.html,
      text: input.text,
    }),
  })

  if (!response.ok) {
    const body = await response.text()
    console.error('[resend] send failed', response.status, body)
    return
  }
  const payload = (await response.json()) as { id?: string }
  if (payload.id) console.info('[resend] sent', payload.id)
}