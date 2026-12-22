-- Exponer tablas al Data API (RLS sigue aplicando filas).
grant usage on schema public to anon, authenticated;

grant select on public.services to anon, authenticated;
grant select on public.tributes to anon, authenticated;
grant select on public.tribute_photos to anon, authenticated;

grant insert on public.orders to anon;
grant select, update on public.orders to authenticated;

grant select, insert, update, delete on public.order_charges to authenticated;
grant select, insert, update, delete on public.services to authenticated;
grant select, insert, update, delete on public.tributes to authenticated;
grant select, insert, update, delete on public.tribute_photos to authenticated;

grant select on public.staff_profiles to authenticated;