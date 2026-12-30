-- Preguntas frecuentes editables desde el panel

create table public.faqs (
  id text primary key,
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.faqs is
  'Preguntas frecuentes de la web pública. Ordenadas con sort_order.';

create trigger faqs_set_updated_at
before update on public.faqs
for each row
execute function public.set_updated_at ();

alter table public.faqs enable row level security;

create policy "public read published faqs"
on public.faqs
for select
to anon, authenticated
using (published = true);

create policy "staff manage faqs"
on public.faqs
for all
to authenticated
using (public.is_staff ())
with check (public.is_staff ());

grant select on public.faqs to anon, authenticated;
grant select, insert, update, delete on public.faqs to authenticated;

-- Contenido inicial (mismo texto que packages/core/src/data/faqs.ts)
insert into public.faqs (id, question, answer, sort_order, published)
values
  (
    'que-hago-ahora',
    'Mi mascota acaba de fallecer. ¿Qué hago?',
    'Escribinos por WhatsApp o llamanos. Te explicamos cómo cuidar su cuerpo mientras tanto y coordinamos el retiro o tu llegada al parque. No hace falta que tengas nada decidido antes de hablar con nosotros.',
    1,
    true
  ),
  (
    'que-mascotas',
    '¿Qué mascotas reciben?',
    'Perros y gatos, y también otras mascotas pequeñas y medianas: conejos, cobayos, hurones, aves y otras. Si tenés dudas sobre tu caso, consultanos.',
    2,
    true
  ),
  (
    'retiro',
    '¿Retiran a mi mascota en mi casa o en la veterinaria?',
    'Sí, en la Ciudad de Buenos Aires y el AMBA. El traslado se cotiza aparte según la zona y te pasamos el valor antes de confirmar.',
    3,
    true
  ),
  (
    'diferencia',
    '¿Qué diferencia hay entre parcela individual y sector compartido?',
    'En la parcela individual tu mascota tiene un lugar propio, señalado con su nombre. En el sector compartido descansa junto a otras mascotas, sin una ubicación individual, y el costo es menor. En los dos casos podés visitar el parque.',
    4,
    true
  ),
  (
    'visitas',
    '¿Puedo visitar el parque?',
    'Sí. Podés venir a conocerlo antes de decidir y visitar a tu mascota cuando quieras dentro del horario de atención. Te pedimos que nos avises antes para recibirte.',
    5,
    true
  ),
  (
    'pago',
    '¿Cómo se paga?',
    'Podés contratar y pagar desde esta web con Mercado Pago, con tarjeta de crédito, débito o dinero en cuenta. Si necesitás otra forma de pago, escribinos.',
    6,
    true
  ),
  (
    'ecologico',
    '¿Por qué es un parque ecológico?',
    'Porque la inhumación es directamente en tierra, sin materiales que no se degraden, y el predio se mantiene como un parque con árboles nativos. Más adelante vamos a sumar compostaje ecológico como una alternativa más.',
    7,
    true
  ),
  (
    'planes',
    '¿Puedo dejar pago el servicio con anticipación?',
    'Estamos preparando planes previsionales para mascotas mayores o con problemas de salud, que se van a poder pagar en cuotas. Si te interesa, dejanos tus datos en la página de planes y te avisamos cuando estén disponibles.',
    8,
    true
  )
on conflict (id) do nothing;