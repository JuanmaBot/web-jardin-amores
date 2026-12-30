-- Contratación web (anon) y pago simulado sin exponer listados completos de órdenes.

create sequence if not exists public.order_code_seq start 1;

create or replace function public.next_order_code ()
returns text
language sql
volatile
security definer
set search_path = ''
as $$
  select 'JA-' || lpad(nextval('public.order_code_seq')::text, 4, '0');
$$;

revoke all on function public.next_order_code () from public;
grant execute on function public.next_order_code () to anon, authenticated, service_role;

create or replace function public.get_order_public (p_order_id uuid)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  result json;
begin
  select json_build_object(
    'order', to_jsonb(o.*),
    'charges', coalesce(
      (
        select jsonb_agg(to_jsonb(c.*) order by c.created_at)
        from public.order_charges c
        where c.order_id = o.id
      ),
      '[]'::jsonb
    )
  )
  into result
  from public.orders o
  where o.id = p_order_id;

  return result;
end;
$$;

revoke all on function public.get_order_public (uuid) from public;
grant execute on function public.get_order_public (uuid) to anon, authenticated, service_role;

create or replace function public.complete_demo_payment (
  p_order_id uuid,
  p_payment_id text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.orders
  set
    status = 'pagada',
    payment_id = p_payment_id,
    updated_at = now()
  where id = p_order_id
    and status = 'pendiente_pago';
end;
$$;

revoke all on function public.complete_demo_payment (uuid, text) from public;
grant execute on function public.complete_demo_payment (uuid, text) to anon, authenticated, service_role;

-- Anon: alta de orden (checkout); lectura/actualización vía RPC arriba.
create policy "public insert pending orders"
on public.orders
for insert
to anon
with check (status = 'pendiente_pago');
