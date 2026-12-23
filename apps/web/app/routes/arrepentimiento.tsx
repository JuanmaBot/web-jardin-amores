import { useState, type FormEvent } from 'react'
import { site } from '@jardin-amores/core'
import { Button, TextAreaField, TextField } from '@jardin-amores/ui'
import { Legal } from '~/components/legal'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/arrepentimiento'

export function meta({ matches }: Route.MetaArgs) {
  return seo({
    title: 'Botón de arrepentimiento',
    description: `Pedí la cancelación de una contratación hecha en ${site.name} dentro de los 10 días corridos.`,
    path: '/arrepentimiento',
    image: ogImageFromMatches(matches),
  })
}

export default function Arrepentimiento() {
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Demo: todavía no se envía a ningún lado.
    setSent(true)
  }

  return (
    <Legal
      title="Botón de arrepentimiento"
      sections={[
        {
          title: 'Cómo funciona',
          paragraphs: [
            'Si contrataste un servicio desde esta web, podés cancelarlo dentro de los 10 días corridos, siempre que todavía no se haya prestado. Te devolvemos el importe por el mismo medio de pago.',
          ],
        },
      ]}
    >
      {sent ? (
        <div role="status" className="rounded-2xl bg-salvia-clara p-8">
          <h2 className="text-h3">Recibimos tu pedido.</h2>
          <p className="mt-2 text-tinta-suave">
            Te enviamos por email el código de trámite dentro de las 24 horas.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-6">
          <h2 className="text-h3">Pedir la cancelación</h2>
          <TextField label="Nombre y apellido" name="name" autoComplete="name" required />
          <TextField label="Email" name="email" type="email" autoComplete="email" required />
          <TextField
            label="Número de orden"
            name="order"
            hint="Lo encontrás en el comprobante, por ejemplo JA-0042."
            required
            className="max-w-48"
          />
          <TextAreaField label="Motivo" name="reason" optional />
          <div>
            <Button type="submit">Pedir la cancelación</Button>
          </div>
        </form>
      )}
    </Legal>
  )
}
