create table if not exists public.hero_banners (
  id bigint generated always as identity primary key,
  badge text,
  title text not null,
  subtitle text,
  image_url text not null,
  cta_text text not null default 'Shop Now',
  cta_link text not null default '/products',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists hero_banners_active_sort_idx
  on public.hero_banners (sort_order, id) where is_active = true;

create trigger set_hero_banners_updated_at
  before update on public.hero_banners
  for each row execute function public.set_updated_at();

grant select on table public.hero_banners to anon;
grant select, insert, update, delete on table public.hero_banners to authenticated, service_role;

alter table public.hero_banners enable row level security;

create policy "Public can read active banners and admins read all"
  on public.hero_banners for select
  to anon, authenticated
  using (
    is_active = true
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can insert banners"
  on public.hero_banners for insert
  to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update banners"
  on public.hero_banners for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete banners"
  on public.hero_banners for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
