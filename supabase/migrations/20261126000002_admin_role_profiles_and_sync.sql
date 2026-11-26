create schema if not exists private;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

grant select on table public.profiles to authenticated;
grant select, insert, update, delete on table public.profiles to service_role;

alter table public.profiles enable row level security;

create policy "Users can view own profile or admins view all"
  on public.profiles for select
  to authenticated
  using (
    (select auth.uid()) = id
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  initial_role text;
begin
  initial_role := case
    when (new.raw_app_meta_data ->> 'role') = 'admin' then 'admin'
    else 'customer'
  end;

  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), ''),
    initial_role
  )
  on conflict (id) do update
    set email = excluded.email;

  return new;
end;
$$;

create or replace function private.sync_profile_role_to_auth()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update auth.users
  set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || jsonb_build_object('role', new.role)
  where id = new.id;

  return new;
end;
$$;

revoke execute on function private.handle_new_user() from PUBLIC, anon, authenticated;
revoke execute on function private.sync_profile_role_to_auth() from PUBLIC, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

create trigger on_profile_role_changed
  after insert or update of role on public.profiles
  for each row execute function private.sync_profile_role_to_auth();

insert into public.profiles (id, email, full_name, role)
select
  u.id,
  coalesce(u.email, ''),
  nullif(trim(coalesce(u.raw_user_meta_data ->> 'full_name', '')), ''),
  case when (u.raw_app_meta_data ->> 'role') = 'admin' then 'admin' else 'customer' end
from auth.users u
on conflict (id) do nothing;
