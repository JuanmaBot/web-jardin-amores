-- Checkout real de Mercado Pago: el pago simulado deja de ser público.

revoke execute on function public.complete_demo_payment (uuid, text) from anon, authenticated;
grant execute on function public.complete_demo_payment (uuid, text) to service_role;

create table if not exists public.mp_webhook_events (
  id text primary key,
  topic text not null default '',
  resource_id text not null default '',
  created_at timestamptz not null default now()
);

alter table public.mp_webhook_events enable row level security;

revoke all on table public.mp_webhook_events from public, anon, authenticated;
grant select, insert, update on table public.mp_webhook_events to service_role;
