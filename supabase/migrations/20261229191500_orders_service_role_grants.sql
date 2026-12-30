-- El webhook y la sincronización de Mercado Pago usan service_role.
-- Sin GRANT, PostgREST responde permission denied aunque RLS se bypasee.
grant select, update on table public.orders to service_role;
