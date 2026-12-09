import { useState, type FormEvent } from 'react'
import { Button, TextField } from '@jardin-amores/ui'
import { CierreContacto } from '~/components/cierre-contacto'
import { Foto } from '~/components/foto'
import { seo } from '~/seo'

export function meta() {
  return seo({
    title: 'Planes previsionales para mascotas mayores',
    description:
      'Próximamente: planes previsionales en cuotas para mascotas mayores de 12 años o con problemas de salud, con certificado digital del servicio.',
    path: '/planes-previsionales',
  })
}

const PUNTOS = [
  {
    title: 'Para quién es',
    text: 'Para mascotas mayores de 12 años o con una enfermedad diagnosticada, cuando preferís no tener que decidir en el peor momento.',
  },
  {
    title: 'Cómo se paga',
    text: 'En cuotas con tarjeta, a través de Mercado Pago. El precio queda fijo desde el día en que contratás.',
  },
  {
    title: 'Qué recibís',
    text: 'Un certificado digital a tu nombre que acredita el servicio. Lo presentás cuando lo necesites, sin pagar nada más.',
  },
]

export default function Planes() {
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Demo: todavía no se guarda en ningún lado.
    setSent(true)
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-bosque text-papel">
        <div className="grano absolute inset-x-0 bottom-0 -z-10 h-[27rem] md:inset-0 md:h-auto">
          <Foto
            name="campo-atardecer"
            widths={[800, 1400]}
            sizes="100vw"
            width={1400}
            height={788}
            priority
            alt=""
            className="object-[72%_100%] md:object-[70%_60%]"
          />
          <div className="absolute inset-0 bg-linear-to-b from-bosque via-bosque/45 via-40% to-bosque/0 md:bg-linear-to-r md:from-bosque/90 md:via-bosque/55 md:via-50% md:to-bosque/10" />
        </div>
        <div className="pagina pb-72 pt-36 md:pb-24 md:pt-40 lg:pb-40 lg:pt-56">
          <p className="inline-flex rounded-full border border-papel/50 px-4 py-1.5 text-small font-semibold">
            Próximamente
          </p>
          <h1 className="mt-6 max-w-[13ch] text-display text-papel">
            Dejar todo resuelto, con tiempo
          </h1>
          <p className="mt-7 max-w-[46ch] text-lead text-papel/90">
            Estamos preparando planes previsionales para que puedas asegurar la
            despedida de tu mascota con anticipación y pagarla en cuotas.
          </p>
        </div>
      </section>

      <section className="pagina py-24 lg:py-36">
        <h2 className="max-w-[16ch] text-h1">Cómo van a funcionar</h2>
        <dl className="mt-14 grid gap-10 md:grid-cols-3">
          {PUNTOS.map((point) => (
            <div key={point.title} className="border-t border-bosque/25 pt-5">
              <dt className="display text-h3 text-bosque">{point.title}</dt>
              <dd className="mt-2 max-w-[38ch] text-tinta-suave">{point.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-papel-hondo">
        <div className="pagina grid gap-12 py-24 lg:grid-cols-12 lg:gap-16 lg:py-32">
          <div className="lg:col-span-5">
            <h2 className="text-h1">Avisame cuando estén disponibles</h2>
            <p className="mt-6 max-w-[42ch] text-tinta-suave">
              Dejanos tus datos y te escribimos apenas abramos la contratación.
              No los usamos para nada más.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            {sent ? (
              <div role="status" className="rounded-2xl bg-salvia-clara p-8 sm:p-10">
                <h3 className="text-h2">Anotado. Gracias.</h3>
                <p className="mt-3 text-tinta-suave">
                  Te vamos a escribir cuando los planes estén disponibles.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex max-w-lg flex-col gap-6">
                <TextField label="Nombre" name="name" autoComplete="name" required />
                <TextField label="Email" name="email" type="email" autoComplete="email" required />
                <TextField
                  label="Edad de tu mascota"
                  name="age"
                  inputMode="numeric"
                  optional
                  hint="En años, aproximada."
                  className="max-w-40"
                />
                <div>
                  <Button type="submit">Quiero que me avisen</Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <CierreContacto
        title="¿Preferís hablarlo?"
        text="Si tu mascota es mayor o está enferma y querés ir viendo opciones, escribinos. Te contamos todo sin compromiso."
      />
    </>
  )
}
