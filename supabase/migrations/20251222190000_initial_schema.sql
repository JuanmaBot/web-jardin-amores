-- El Jardín de mis Amores — esquema inicial (local y futuro hosted)

create extension if not exists "pgcrypto";

-- Roles del panel (no confundir con roles de Postgres)
create type public.app_role as enum ('admin', 'staff');

-- ---------------------------------------------------------------------------
-- Tablas
-- ---------------------------------------------------------------------------

create table public.staff_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role public.app_role not null default 'staff',
  display_name text,
  created_at timestamptz not null default now()
);

comment on table public.staff_profiles is
  'Usuarios de Supabase Auth autorizados a usar el panel. Sin fila aquí, no hay acceso.';

create table public.services (
  id text primary key,
  slug text not null unique,
  name text not null,
  summary text not null,
  description jsonb not null default '[]'::jsonb,
  includes jsonb not null default '[]'::jsonb,
  price integer not null check (price >= 0),
  active boolean not null default true,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  service_id text not null references public.services (id),
  service_name text not null,
  amount integer not null check (amount >= 0),
  status text not null check (
    status in (
      'pendiente_pago',
      'pagada',
      'coordinada',
      'realizada',
      'cancelada'
    )
  ),
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  pet_name text not null,
  pet_species text not null,
  pickup_needed boolean not null default false,
  pickup_locality text not null default '',
  notes text not null default '',
  payment_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_charges (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  concept text not null,
  amount integer not null check (amount >= 0),
  status text not null check (status in ('pendiente', 'pagado')),
  payment_link text not null default '',
  created_at timestamptz not null default now()
);

create index order_charges_order_id_idx on public.order_charges (order_id);

create table public.tributes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  pet_name text not null,
  species text not null,
  year_from integer,
  year_to integer,
  epitaph text not null default '',
  story jsonb not null default '[]'::jsonb,
  family text not null default '',
  published boolean not null default false,
  featured boolean not null default false,
  order_id uuid references public.orders (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.tribute_photos (
  id uuid primary key default gen_random_uuid(),
  tribute_id uuid not null references public.tributes (id) on delete cascade,
  storage_path text not null,
  alt text not null default '',
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create index tribute_photos_tribute_id_idx on public.tribute_photos (tribute_id);

-- ---------------------------------------------------------------------------
-- Helpers para RLS
-- ---------------------------------------------------------------------------

create or replace function public.is_staff ()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.staff_profiles sp
    where sp.user_id = (select auth.uid ())
  );
$$;

create or replace function public.is_admin ()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.staff_profiles sp
    where sp.user_id = (select auth.uid ())
      and sp.role = 'admin'::public.app_role
  );
$$;

revoke all on function public.is_staff () from public;
revoke all on function public.is_admin () from public;
grant execute on function public.is_staff () to authenticated, service_role;
grant execute on function public.is_admin () to authenticated, service_role;

create or replace function public.set_updated_at ()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger services_set_updated_at
before update on public.services
for each row
execute function public.set_updated_at ();

create trigger orders_set_updated_at
before update on public.orders
for each row
execute function public.set_updated_at ();

create trigger tributes_set_updated_at
before update on public.tributes
for each row
execute function public.set_updated_at ();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.staff_profiles enable row level security;
alter table public.services enable row level security;
alter table public.orders enable row level security;
alter table public.order_charges enable row level security;
alter table public.tributes enable row level security;
alter table public.tribute_photos enable row level security;

-- staff_profiles: cada uno lee su fila; admins leen todas
create policy "staff read own profile"
on public.staff_profiles
for select
to authenticated
using (user_id = (select auth.uid ()));

create policy "admin manage staff profiles"
on public.staff_profiles
for all
to authenticated
using (public.is_admin ())
with check (public.is_admin ());

-- services
create policy "public read active services"
on public.services
for select
to anon, authenticated
using (active = true);

create policy "staff manage services"
on public.services
for all
to authenticated
using (public.is_staff ())
with check (public.is_staff ());

-- orders y cargos (solo panel por ahora; la web sigue en mock)
create policy "staff manage orders"
on public.orders
for all
to authenticated
using (public.is_staff ())
with check (public.is_staff ());

create policy "staff manage order charges"
on public.order_charges
for all
to authenticated
using (public.is_staff ())
with check (public.is_staff ());

-- homenajes
create policy "public read published tributes"
on public.tributes
for select
to anon, authenticated
using (published = true);

create policy "staff manage tributes"
on public.tributes
for all
to authenticated
using (public.is_staff ())
with check (public.is_staff ());

create policy "public read photos of published tributes"
on public.tribute_photos
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.tributes t
    where t.id = tribute_id
      and t.published = true
  )
);

create policy "staff manage tribute photos"
on public.tribute_photos
for all
to authenticated
using (public.is_staff ())
with check (public.is_staff ());

-- ---------------------------------------------------------------------------
-- Storage: fotos de homenajes
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'tribute-photos',
  'tribute-photos',
  false,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

create policy "staff upload tribute photos"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'tribute-photos'
  and public.is_staff ()
);

create policy "staff update tribute photos"
on storage.objects
for update
to authenticated
using (bucket_id = 'tribute-photos' and public.is_staff ())
with check (bucket_id = 'tribute-photos' and public.is_staff ());

create policy "staff delete tribute photos"
on storage.objects
for delete
to authenticated
using (bucket_id = 'tribute-photos' and public.is_staff ());

create policy "staff read tribute photos"
on storage.objects
for select
to authenticated
using (bucket_id = 'tribute-photos' and public.is_staff ());