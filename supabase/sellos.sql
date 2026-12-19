-- Tarjeta de sellos · menú del día · Da Jiang Jin
-- Ejecutar una vez en Supabase → SQL Editor.
-- Reglas: 1 sello por persona y día; 10 sellos = 50 % en el siguiente menú del día;
-- los sellos caducan tras 182 días sin sumar ninguno; el premio caduca a los 91 días.
-- Los sellos empiezan a contar el 1 de enero de 2027 (el registro ya está abierto).
-- Nadie accede a las tablas directamente: todo pasa por las funciones de abajo.
-- Se puede volver a ejecutar entero sin perder datos.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.cards (
  id             uuid primary key default gen_random_uuid(),
  code           text unique not null,
  token          text unique not null,
  name           text not null check (char_length(name) between 1 and 40),
  phone          text unique not null check (phone ~ '^[0-9]{9}$'),
  stamps         int  not null default 0 check (stamps between 0 and 10),
  last_stamp_day date,
  completed_on   date,
  created_at     timestamptz not null default now(),
  consent_at     timestamptz not null default now()
);

create table if not exists public.stamp_log (
  id      bigint generated always as identity primary key,
  card_id uuid references public.cards(id) on delete cascade,
  action  text not null,
  stamps  int,
  at      timestamptz not null default now(),
  staff   uuid
);

create table if not exists public.staff (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.cards add column if not exists email text check (email is null or email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$');
alter table public.cards add column if not exists marketing boolean not null default false;
alter table public.cards add column if not exists marketing_at timestamptz;

alter table public.cards     enable row level security;
alter table public.stamp_log enable row level security;
alter table public.staff     enable row level security;
revoke all on public.cards, public.stamp_log, public.staff from anon, authenticated;

-- utilidades internas -------------------------------------------------------

create or replace function public._start() returns date
language sql immutable as $$ select date '2027-01-01' $$;

create or replace function public._today() returns date
language sql stable set search_path = public as
$$ select (now() at time zone 'Europe/Madrid')::date $$;

create or replace function public._is_staff() returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.staff where user_id = auth.uid()) $$;

create or replace function public._expire(cid uuid) returns void
language plpgsql security definer set search_path = public as $$
declare c public.cards;
begin
  select * into c from public.cards where id = cid for update;
  if not found then return; end if;
  if c.stamps between 1 and 9 and c.last_stamp_day < public._today() - 182 then
    update public.cards set stamps = 0 where id = cid;
    insert into public.stamp_log(card_id, action, stamps) values (cid, 'expired_stamps', 0);
  elsif c.stamps = 10 and c.completed_on < public._today() - 91 then
    update public.cards set stamps = 0, completed_on = null where id = cid;
    insert into public.stamp_log(card_id, action, stamps) values (cid, 'expired_reward', 0);
  end if;
end $$;

create or replace function public._phone(p text) returns text
language sql immutable set search_path = public as $$
  select case when length(d) = 11 and left(d, 2) = '34' then right(d, 9) else d end
  from (select regexp_replace(coalesce(p, ''), '\D', '', 'g') as d) x
$$;

create or replace function public._card_json(c public.cards, staff_view boolean) returns json
language sql stable set search_path = public as $$
  select (json_build_object(
    'name', c.name, 'code', c.code, 'stamps', c.stamps,
    'last_stamp_day', c.last_stamp_day, 'completed_on', c.completed_on,
    'reward_until', case when c.stamps = 10 then c.completed_on + 91 end,
    'stamped_today', coalesce(c.last_stamp_day = public._today(), false),
    'starts_on', public._start()
  )::jsonb
  || case when staff_view then jsonb_build_object('id', c.id,
       'phone', left(c.phone, 3) || ' ··· ' || right(c.phone, 3),
       'email_hint', case when c.email is null then null
         else left(split_part(c.email, '@', 1), 2) || '••••@' || split_part(c.email, '@', 2) end) else '{}'::jsonb end)::json
$$;

-- clientes (público) ----------------------------------------------------------

drop function if exists public.create_card(text, text, boolean);

create or replace function public.create_card(p_name text, p_phone text, p_email text, p_consent boolean, p_marketing boolean)
returns json language plpgsql security definer set search_path = public, extensions as $$
declare ph text := public._phone(p_phone); nm text := btrim(p_name); em text := lower(btrim(coalesce(p_email, '')));
        mk boolean := coalesce(p_marketing, false); cd text; tk text; c public.cards;
begin
  if not coalesce(p_consent, false) then raise exception 'consent_required'; end if;
  if nm is null or char_length(nm) not between 1 and 40 then raise exception 'bad_name'; end if;
  if ph !~ '^[6789][0-9]{8}$' then raise exception 'bad_phone'; end if;
  if char_length(em) > 120 or em !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'bad_email'; end if;
  if exists (select 1 from public.cards where phone = ph) then raise exception 'phone_exists'; end if;
  loop
    cd := 'DJJ-' || lpad((floor(random() * 1000000))::int::text, 6, '0');
    exit when not exists (select 1 from public.cards where code = cd);
  end loop;
  tk := encode(gen_random_bytes(24), 'hex');
  insert into public.cards(code, token, name, phone, email, marketing, marketing_at)
  values (cd, tk, nm, ph, em, mk, case when mk then now() end) returning * into c;
  insert into public.stamp_log(card_id, action, stamps) values (c.id, 'created', 0);
  return (public._card_json(c, false)::jsonb || jsonb_build_object('token', tk))::json;
end $$;

create or replace function public.get_card(p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare c public.cards;
begin
  select * into c from public.cards where token = p_token;
  if not found then return null; end if;
  perform public._expire(c.id);
  select * into c from public.cards where id = c.id;
  return public._card_json(c, false);
end $$;

-- abrir la tarjeta en otro aparato: móvil + el email con el que se apuntó
create table if not exists public.card_open_fail (
  phone text not null,
  at    timestamptz not null default now()
);
alter table public.card_open_fail enable row level security;
revoke all on public.card_open_fail from anon, authenticated;

create or replace function public.open_card(p_phone text, p_email text) returns json
language plpgsql security definer set search_path = public as $$
declare ph text := public._phone(p_phone); em text := lower(btrim(coalesce(p_email, ''))); c public.cards; n int;
begin
  if ph !~ '^[6789][0-9]{8}$' then raise exception 'bad_phone'; end if;
  if em !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'bad_email'; end if;
  delete from public.card_open_fail where at < now() - interval '1 hour';
  select count(*) into n from public.card_open_fail where phone = ph;
  if n >= 6 then raise exception 'too_many'; end if;
  select * into c from public.cards where phone = ph and email = em;
  if not found then
    insert into public.card_open_fail(phone) values (ph);
    return json_build_object('error', 'no_match');  -- sin raise: así el intento fallido queda guardado
  end if;
  perform public._expire(c.id);
  select * into c from public.cards where id = c.id;
  return (public._card_json(c, false)::jsonb || jsonb_build_object('token', c.token))::json;
end $$;

-- caja (solo personal con sesión iniciada) -----------------------------------

create or replace function public.staff_find(p_q text) returns json
language plpgsql security definer set search_path = public as $$
declare q text := upper(btrim(coalesce(p_q, ''))); d text := public._phone(p_q); r json;
begin
  if not public._is_staff() then raise exception 'not_staff'; end if;
  perform public._expire(id) from public.cards
   where code = q or code = 'DJJ-' || d or (length(d) >= 4 and phone like '%' || d);
  select coalesce(json_agg(public._card_json(c, true) order by c.name), '[]'::json) into r
    from (select * from public.cards
           where code = q or code = 'DJJ-' || d or (length(d) >= 4 and phone like '%' || d)
           limit 5) c;
  return r;
end $$;

create or replace function public.staff_stamp(p_id uuid) returns json
language plpgsql security definer set search_path = public as $$
declare c public.cards;
begin
  if not public._is_staff() then raise exception 'not_staff'; end if;
  perform public._expire(p_id);
  select * into c from public.cards where id = p_id for update;
  if not found then raise exception 'not_found'; end if;
  if public._today() < public._start() then raise exception 'not_started'; end if;
  if c.last_stamp_day = public._today() then raise exception 'already_today'; end if;
  if c.stamps >= 10 then raise exception 'card_full'; end if;
  update public.cards set stamps = stamps + 1, last_stamp_day = public._today(),
         completed_on = case when stamps + 1 = 10 then public._today() else completed_on end
   where id = p_id returning * into c;
  insert into public.stamp_log(card_id, action, stamps, staff) values (p_id, 'stamp', c.stamps, auth.uid());
  return public._card_json(c, true);
end $$;

create or replace function public.staff_redeem(p_id uuid) returns json
language plpgsql security definer set search_path = public as $$
declare c public.cards;
begin
  if not public._is_staff() then raise exception 'not_staff'; end if;
  perform public._expire(p_id);
  select * into c from public.cards where id = p_id for update;
  if not found then raise exception 'not_found'; end if;
  if c.stamps < 10 then raise exception 'not_full'; end if;
  update public.cards set stamps = 0, completed_on = null, last_stamp_day = public._today()
   where id = p_id returning * into c;
  insert into public.stamp_log(card_id, action, stamps, staff) values (p_id, 'redeem', 0, auth.uid());
  return public._card_json(c, true);
end $$;

create or replace function public.staff_log() returns json
language plpgsql security definer set search_path = public as $$
declare r json;
begin
  if not public._is_staff() then raise exception 'not_staff'; end if;
  select coalesce(json_agg(x order by x.at desc), '[]'::json) into r from (
    select l.action, l.stamps, l.at, c.name
      from public.stamp_log l join public.cards c on c.id = l.card_id
     where l.action <> 'created'
     order by l.at desc limit 15) x;
  return r;
end $$;

-- cambiar el email (con el cliente delante, si no se acuerda del suyo)
create or replace function public.staff_set_email(p_id uuid, p_email text) returns json
language plpgsql security definer set search_path = public as $$
declare em text := lower(btrim(coalesce(p_email, ''))); c public.cards;
begin
  if not public._is_staff() then raise exception 'not_staff'; end if;
  if char_length(em) > 120 or em !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'bad_email'; end if;
  update public.cards set email = em where id = p_id returning * into c;
  if not found then raise exception 'not_found'; end if;
  delete from public.card_open_fail where phone = c.phone;
  insert into public.stamp_log(card_id, action, stamps, staff) values (c.id, 'email_changed', c.stamps, auth.uid());
  return public._card_json(c, true);
end $$;

create or replace function public.staff_delete(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public._is_staff() then raise exception 'not_staff'; end if;
  delete from public.cards where id = p_id;
  if not found then raise exception 'not_found'; end if;
end $$;

-- permisos ------------------------------------------------------------------

revoke all on function public._start(), public._today(), public._is_staff(), public._expire(uuid), public._phone(text),
  public._card_json(public.cards, boolean) from public, anon, authenticated;
revoke all on function public.create_card(text, text, text, boolean, boolean), public.get_card(text),
  public.staff_find(text), public.staff_stamp(uuid), public.staff_redeem(uuid), public.staff_log(),
  public.staff_delete(uuid), public.staff_set_email(uuid, text) from public, anon, authenticated;
revoke all on function public.open_card(text, text) from public;
grant execute on function public.create_card(text, text, text, boolean, boolean), public.get_card(text), public.open_card(text, text) to anon, authenticated;
grant execute on function public.staff_find(text), public.staff_stamp(uuid), public.staff_redeem(uuid),
  public.staff_log(), public.staff_delete(uuid), public.staff_set_email(uuid, text) to authenticated;

-- lista para email marketing (solo quien lo aceptó): Supabase → Table Editor → vista "marketing_emails" → Export CSV
create or replace view public.marketing_emails with (security_invoker = true) as
  select name, email, marketing_at from public.cards where marketing and email is not null;
revoke all on public.marketing_emails from anon, authenticated;

-- que la API vea los cambios al momento
notify pgrst, 'reload schema';
