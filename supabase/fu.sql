-- Juego «Busca el 福» · Da Jiang Jin
-- Ejecutar en Supabase → SQL Editor DESPUÉS de sellos.sql (usa sus funciones _today, _is_staff y _phone).
-- Se puede volver a ejecutar entero sin perder datos ni cambiar las semanas ya guardadas.
--
-- Cada semana (de lunes a domingo) el 福 aparece en un sitio de la web.
-- Para cambiarlo: Supabase → Table Editor → tabla «fu_weeks» y editar la fila de esa semana.
--   week_start : el lunes de la semana (AAAA-MM-DD)
--   place      : 'plato'   → ref = número del plato (p. ej. 95): sale dentro de su ficha
--                'seccion' → ref = bebidas | menus | historia | visitanos (pie de página)
--                'menu'    → ref = m2 (Menú para 2) u otro menú de la carta
--                'galleta' → ref vacío: sale dentro del resultado de la galleta de la suerte
--   prize      : premio en español (prize_ca y prize_en: en catalán e inglés)
--   max_prizes : códigos como máximo esa semana (vacío = sin límite)
--   active     : desmarcar para quitar el 福 esa semana
-- Un código vale desde que se consigue hasta el domingo de la semana siguiente.
-- Solo para comer en el restaurante. Los códigos se borran a los 60 días.

create table if not exists public.fu_weeks (
  week_start date primary key check (extract(isodow from week_start) = 1),
  place      text not null check (place in ('plato', 'seccion', 'menu', 'galleta')),
  ref        text,
  prize      text not null,
  prize_ca   text,
  prize_en   text,
  max_prizes int check (max_prizes is null or max_prizes > 0) default 30,
  active     boolean not null default true
);

create table if not exists public.fu_codes (
  id         uuid primary key default gen_random_uuid(),
  code       text unique not null,
  week_start date not null references public.fu_weeks(week_start) on update cascade,
  name       text not null check (char_length(name) between 1 and 40),
  phone      text not null check (phone ~ '^[0-9]{9}$'),
  prize      text not null,
  created_at timestamptz not null default now(),
  used_at    timestamptz,
  used_by    uuid,
  unique (week_start, phone)
);

alter table public.fu_weeks enable row level security;
alter table public.fu_codes enable row level security;
revoke all on public.fu_weeks, public.fu_codes from anon, authenticated;

-- las 8 primeras semanas (si ya existen no se tocan)
insert into public.fu_weeks (week_start, place, ref, prize, prize_ca, prize_en) values
  ('2027-01-18', 'plato',   '95',        'Pan chino frito',     'Pa xinès fregit',      'Fried Chinese bread'),
  ('2027-01-25', 'seccion', 'bebidas',   'Una bebida',          'Una beguda',           'A drink'),
  ('2027-02-01', 'plato',   '6',         'Rollo de primavera',  'Rotlle de primavera',  'A spring roll'),
  ('2027-02-08', 'seccion', 'historia',  'Corteza de gambas',   'Corfa de gambes',      'Prawn crackers'),
  ('2027-02-15', 'plato',   '406',       'Un café',             'Un cafè',              'A coffee'),
  ('2027-02-22', 'menu',    'm2',        'Una bola de helado',  'Una bola de gelat',    'A scoop of ice cream'),
  ('2027-03-01', 'galleta', null,        'Pan chino frito',     'Pa xinès fregit',      'Fried Chinese bread'),
  ('2027-03-08', 'seccion', 'visitanos', 'Una bebida',          'Una beguda',           'A drink')
on conflict (week_start) do nothing;

-- utilidades internas ----------------------------------------------------------

create or replace function public._fu_monday() returns date
language sql stable set search_path = public as
$$ select date_trunc('week', public._today())::date $$;

create or replace function public._fu_json(f public.fu_codes, staff_view boolean) returns json
language sql stable set search_path = public as $$
  select (jsonb_build_object(
    'code', f.code, 'prize', f.prize, 'week_start', f.week_start,
    'valid_until', f.week_start + 13
  ) || case when staff_view then jsonb_build_object(
    'id', f.id, 'name', f.name,
    'phone', left(f.phone, 3) || ' ··· ' || right(f.phone, 3),
    'used_at', f.used_at,
    'this_week', f.week_start = public._fu_monday(),
    'status', case when f.used_at is not null then 'used'
                   when public._today() > f.week_start + 13 then 'expired'
                   else 'ok' end
  ) else '{}'::jsonb end)::json
$$;

-- público ----------------------------------------------------------------------

-- dónde está el 福 esta semana (null si no hay juego)
create or replace function public.fu_current() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('week_start', w.week_start, 'place', w.place, 'ref', w.ref,
           'prize', w.prize, 'prize_ca', coalesce(w.prize_ca, w.prize), 'prize_en', coalesce(w.prize_en, w.prize),
           'valid_until', w.week_start + 13)
    from public.fu_weeks w
   where w.week_start = public._fu_monday() and w.active
$$;

-- pedir el código (si el móvil ya tiene uno esta semana, devuelve el mismo)
create or replace function public.fu_claim(p_name text, p_phone text, p_consent boolean) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare
  w public.fu_weeks; f public.fu_codes; ph text := public._phone(p_phone);
  nm text := btrim(coalesce(p_name, '')); c text; n int;
  abc constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
begin
  if not coalesce(p_consent, false) then raise exception 'consent_required'; end if;
  if char_length(nm) not between 1 and 40 then raise exception 'bad_name'; end if;
  if ph !~ '^[6789][0-9]{8}$' then raise exception 'bad_phone'; end if;
  select * into w from public.fu_weeks where week_start = public._fu_monday() and active;
  if not found then raise exception 'no_game'; end if;

  delete from public.fu_codes where created_at < now() - interval '60 days';

  select * into f from public.fu_codes where week_start = w.week_start and phone = ph;
  if found then return public._fu_json(f, false); end if;

  perform pg_advisory_xact_lock(hashtext('fu' || w.week_start::text));
  select count(*) into n from public.fu_codes where week_start = w.week_start;
  if w.max_prizes is not null and n >= w.max_prizes then raise exception 'sold_out'; end if;

  loop
    c := 'FU-';
    for i in 1..4 loop c := c || substr(abc, 1 + floor(random() * length(abc))::int, 1); end loop;
    exit when not exists (select 1 from public.fu_codes where code = c);
  end loop;

  insert into public.fu_codes (code, week_start, name, phone, prize)
  values (c, w.week_start, nm, ph, w.prize) returning * into f;
  return public._fu_json(f, false);
end $$;

-- caja ------------------------------------------------------------------------

create or replace function public.staff_fu_find(p_code text) returns json
language plpgsql security definer set search_path = public as $$
declare f public.fu_codes; c text := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
begin
  if not public._is_staff() then raise exception 'not_staff'; end if;
  if c like 'FU%' then c := substr(c, 3); end if;
  select * into f from public.fu_codes where code = 'FU-' || c;
  if not found then return null; end if;
  return public._fu_json(f, true);
end $$;

create or replace function public.staff_fu_use(p_id uuid) returns json
language plpgsql security definer set search_path = public as $$
declare f public.fu_codes;
begin
  if not public._is_staff() then raise exception 'not_staff'; end if;
  select * into f from public.fu_codes where id = p_id for update;
  if not found then raise exception 'not_found'; end if;
  if f.used_at is not null then raise exception 'fu_used'; end if;
  if public._today() > f.week_start + 13 then raise exception 'fu_expired'; end if;
  update public.fu_codes set used_at = now(), used_by = auth.uid() where id = p_id returning * into f;
  return public._fu_json(f, true);
end $$;

-- permisos ---------------------------------------------------------------------

revoke all on function public._fu_monday(), public._fu_json(public.fu_codes, boolean),
  public.fu_current(), public.fu_claim(text, text, boolean),
  public.staff_fu_find(text), public.staff_fu_use(uuid) from public, anon, authenticated;
grant execute on function public.fu_current(), public.fu_claim(text, text, boolean) to anon, authenticated;
grant execute on function public.staff_fu_find(text), public.staff_fu_use(uuid) to authenticated;

notify pgrst, 'reload schema';
