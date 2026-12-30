-- Contacto editable desde el panel (WhatsApp, teléfono visible y email).

create table public.site_settings (
  id text primary key default 'default' check (id = 'default'),
  whatsapp text not null,
  phone_display text not null,
  email text not null,
  updated_at timestamptz not null default now()
);

comment on table public.site_settings is
  'Datos de contacto publicados en la web. Una sola fila (id = default).';

comment on column public.site_settings.whatsapp is
  'Número internacional sin + ni espacios, para enlaces wa.me.';

alter table public.site_settings enable row level security;

create policy site_settings_public_read
on public.site_settings
for select
to anon, authenticated
using (true);

create policy site_settings_staff_update
on public.site_settings
for update
to authenticated
using (public.is_staff ())
with check (public.is_staff ());

insert into public.site_settings (id, whatsapp, phone_display, email)
values (
  'default',
  '5491100000000',
  '11 0000-0000',
  'hola@eljardindemisamores.example'
)
on conflict (id) do nothing;

create trigger site_settings_set_updated_at
before update on public.site_settings
for each row
execute function public.set_updated_at ();

grant select on public.site_settings to anon, authenticated;
grant update on public.site_settings to authenticated;