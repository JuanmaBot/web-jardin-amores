-- Textos legales editables desde el panel (términos y privacidad).

create table public.legal_pages (
  id text primary key check (id in ('terminos', 'privacidad')),
  title text not null,
  notice text not null default '',
  sections jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

comment on table public.legal_pages is
  'Textos legales de la web pública. Dos filas: terminos y privacidad.';

comment on column public.legal_pages.sections is
  'Secciones: [{ title, paragraphs: string[] }]. El marcador {{email}} se reemplaza por el email de contacto.';

create trigger legal_pages_set_updated_at
before update on public.legal_pages
for each row
execute function public.set_updated_at ();

alter table public.legal_pages enable row level security;

create policy legal_pages_public_read
on public.legal_pages
for select
to anon, authenticated
using (true);

create policy legal_pages_staff_update
on public.legal_pages
for update
to authenticated
using (public.is_staff ())
with check (public.is_staff ());

create policy legal_pages_staff_insert
on public.legal_pages
for insert
to authenticated
with check (public.is_staff ());

grant select on public.legal_pages to anon, authenticated;
grant select, insert, update on public.legal_pages to authenticated;

insert into public.legal_pages (id, title, notice, sections)
values
  (
    'terminos',
    'Términos y condiciones',
    'Este texto es provisorio, para mostrar las condiciones que nos pasó el cliente. Todavía no lo revisó un abogado.',
    $json$[
      {
        "title": "Quiénes somos",
        "paragraphs": [
          "El Jardín de mis Amores presta servicios de inhumación y cremación de mascotas en su predio de Río Tala, San Pedro, provincia de Buenos Aires."
        ]
      },
      {
        "title": "Contratación y pago",
        "paragraphs": [
          "Los servicios se contratan desde este sitio y se pagan a través de Mercado Pago. El precio publicado es final y no incluye el traslado, que se cotiza aparte.",
          "La contratación queda confirmada cuando se acredita el pago."
        ]
      },
      {
        "title": "Planes previsionales",
        "paragraphs": [
          "Los planes se comercializan mediante un solo pago anual. Sólo aplican para CABA.",
          "Plan Individual: $50.000 por año. Cubre el servicio de sepultura del plan económico o cremación sin devolución de cenizas hasta 20 kilos, sin límite de edad.",
          "Plan Familiar, para más de dos mascotas: $300.000 en un solo pago. Cubre el servicio de sepultura del plan premium o cremación sin devolución de cenizas hasta 20 kilos, por un año y medio. Si fallece una mascota de menos de 10 kilos, se cubre adicional otra mascota con el plan previsional anterior, sin límite de edad y por un año, sin carencia.",
          "La mascota afiliada debe estar viva. No hay exclusión por salud, peso ni edad.",
          "El contrato se formaliza en 72 horas hábiles. Después se pueden solicitar los servicios.",
          "La carencia rige solo el primer año. Si el fallecimiento ocurre en el primer semestre, se abona un extra equivalente a dos veces el valor anual. Si ocurre en el segundo semestre, se abona un extra equivalente a una vez el valor anual. En ambos casos, ese extra se suma al pago inicial del plan.",
          "Se puede renovar y pagar cada año para mantener la continuidad y superar las carencias del primer año.",
          "Desde la renovación del segundo año de afiliación, si el contrato está vigente, no hay carencias: el servicio se cumple al 100 % sin pagos adicionales.",
          "El pago puede ser electrónico o en efectivo en las oficinas.",
          "El plan no es transferible. El contrato va a nombre del propietario y de la mascota.",
          "El servicio funerario está garantizado y respaldado por el contrato."
        ]
      },
      {
        "title": "Cancelaciones",
        "paragraphs": [
          "Podés arrepentirte de la contratación dentro de los 10 días corridos, siempre que el servicio no se haya prestado, desde el botón de arrepentimiento."
        ]
      },
      {
        "title": "Consultas y reclamos",
        "paragraphs": [
          "Escribinos a {{email}}. También podés acudir a la Dirección Nacional de Defensa del Consumidor."
        ]
      }
    ]$json$::jsonb
  ),
  (
    'privacidad',
    'Política de privacidad',
    '',
    $json$[
      {
        "title": "Qué datos pedimos",
        "paragraphs": [
          "Tu nombre, email y teléfono, y los datos de tu mascota que nos des al contratar un servicio o al escribirnos."
        ]
      },
      {
        "title": "Para qué los usamos",
        "paragraphs": [
          "Para prestar el servicio, coordinar el traslado y la despedida, y enviarte el comprobante. No los compartimos con terceros, salvo con el procesador de pagos."
        ]
      },
      {
        "title": "Homenajes",
        "paragraphs": [
          "Las fotos y los textos de un homenaje se publican solo con tu autorización. Podés pedir que lo modifiquemos o lo quitemos cuando quieras."
        ]
      },
      {
        "title": "Tus derechos",
        "paragraphs": [
          "Podés pedir acceso, corrección o eliminación de tus datos escribiendo a {{email}}, según la Ley 25.326 de Protección de Datos Personales."
        ]
      }
    ]$json$::jsonb
  )
on conflict (id) do nothing;
