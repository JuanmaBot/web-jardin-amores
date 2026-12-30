-- Fotos del sitio editables desde el panel. Vacío = placeholder en /img.

alter table public.site_settings
add column if not exists site_photos jsonb not null default '{}'::jsonb;

comment on column public.site_settings.site_photos is
  'Fotos públicas por slot (hero-parque, predio-sendero, etc.). URL y texto alternativo. Vacío usa el archivo de /img.';
