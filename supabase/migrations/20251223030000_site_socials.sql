-- Redes y enlaces públicos editables desde el panel.

alter table public.site_settings
add column if not exists socials jsonb not null default '[]'::jsonb;

comment on column public.site_settings.socials is
  'Enlaces públicos (Instagram, Facebook, Maps, etc.). Cada ítem: id, network, label, url. Vacío = no se muestran.';

update public.site_settings
set socials = '[{"id":"google-maps","network":"google-maps","label":"Google Maps","url":"https://maps.app.goo.gl/4fJcZyuphM89Brns6"}]'::jsonb
where id = 'default'
  and socials = '[]'::jsonb;
