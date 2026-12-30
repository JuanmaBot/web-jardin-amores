-- Mensajes del formulario de contacto de la web pública.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now(),
  constraint contact_messages_name_len
    check (char_length(trim(name)) between 1 and 120),
  constraint contact_messages_contact_len
    check (char_length(trim(contact)) between 1 and 200),
  constraint contact_messages_message_len
    check (char_length(trim(message)) between 1 and 4000)
);

comment on table public.contact_messages is
  'Consultas enviadas desde /contacto. El público puede insertar; solo el staff lee y marca como leídos.';

create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

alter table public.contact_messages enable row level security;

drop policy if exists "public insert contact messages" on public.contact_messages;
create policy "public insert contact messages"
on public.contact_messages
for insert
to anon, authenticated
with check (
  is_read = false
  and char_length(trim(name)) between 1 and 120
  and char_length(trim(contact)) between 1 and 200
  and char_length(trim(message)) between 1 and 4000
);

drop policy if exists "staff read contact messages" on public.contact_messages;
create policy "staff read contact messages"
on public.contact_messages
for select
to authenticated
using (public.is_staff ());

drop policy if exists "staff update contact messages" on public.contact_messages;
create policy "staff update contact messages"
on public.contact_messages
for update
to authenticated
using (public.is_staff ())
with check (public.is_staff ());

grant insert on public.contact_messages to anon, authenticated;
grant select, update on public.contact_messages to authenticated;
