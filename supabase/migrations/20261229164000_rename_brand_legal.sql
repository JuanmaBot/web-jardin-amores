-- El nombre visible del emprendimiento pasa a El Jardín de mis Ángeles.
-- Solo actualiza el texto de “Quiénes somos” si todavía usa el nombre anterior.

update public.legal_pages
set sections = (
  select coalesce(
    jsonb_agg(
      jsonb_set(
        section,
        '{paragraphs}',
        (
          select coalesce(
            jsonb_agg(
              to_jsonb(
                replace(
                  paragraph,
                  'El Jardín de mis Amores',
                  'El Jardín de mis Ángeles'
                )
              )
            ),
            '[]'::jsonb
          )
          from jsonb_array_elements_text(section -> 'paragraphs') as paragraph
        )
      )
      order by ordinality
    ),
    sections
  )
  from jsonb_array_elements(sections) with ordinality as items(section, ordinality)
)
where sections::text like '%El Jardín de mis Amores%';
