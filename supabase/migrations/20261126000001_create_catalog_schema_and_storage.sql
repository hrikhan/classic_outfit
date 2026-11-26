-- Shared updated_at trigger function with locked search_path
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Categories table
create table if not exists public.categories (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  gender text not null check (gender in ('women', 'men')),
  image_url text not null,
  item_count integer not null default 0 check (item_count >= 0),
  description text,
  tagline text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists categories_gender_sort_idx
  on public.categories (gender, sort_order, id);

create trigger set_categories_updated_at
  before update on public.categories
  for each row execute function public.set_updated_at();

-- Products table
create table if not exists public.products (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  category_id bigint not null references public.categories(id) on delete restrict,
  gender text not null check (gender in ('women', 'men')),
  price numeric(10,2) not null check (price >= 0),
  old_price numeric(10,2) check (old_price is null or old_price >= 0),
  image_url text not null,
  images text[] not null default '{}',
  description text not null,
  fabric text,
  work text,
  sizes text[] not null default '{}',
  colors text[] not null default '{}',
  featured boolean not null default false,
  best_seller boolean not null default false,
  is_new_arrival boolean not null default false,
  in_stock boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_id_idx
  on public.products (category_id);

create index if not exists products_gender_idx
  on public.products (gender);

create index if not exists products_featured_idx
  on public.products (id) where featured = true and is_active = true;

create index if not exists products_best_seller_idx
  on public.products (id) where best_seller = true and is_active = true;

create index if not exists products_new_arrival_idx
  on public.products (id) where is_new_arrival = true and is_active = true;

create trigger set_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- Customer reviews table
create table if not exists public.customer_reviews (
  id bigint generated always as identity primary key,
  product_id bigint references public.products(id) on delete set null,
  author text not null,
  location text not null,
  rating smallint not null check (rating between 1 and 5),
  comment text not null,
  product_name text not null,
  display_date text not null,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists customer_reviews_product_id_idx
  on public.customer_reviews (product_id);

-- Explicit Data API grants (least privilege)
grant select on table public.categories, public.products, public.customer_reviews to anon;
grant select, insert, update, delete on table public.categories, public.products, public.customer_reviews to authenticated, service_role;

-- Row Level Security
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.customer_reviews enable row level security;

create policy "Public can read active categories and admins read all"
  on public.categories for select
  to anon, authenticated
  using (
    is_active = true
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can insert categories"
  on public.categories for insert
  to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update categories"
  on public.categories for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete categories"
  on public.categories for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create policy "Public can read active products and admins read all"
  on public.products for select
  to anon, authenticated
  using (
    is_active = true
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can insert products"
  on public.products for insert
  to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update products"
  on public.products for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete products"
  on public.products for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create policy "Public can read published reviews and admins read all"
  on public.customer_reviews for select
  to anon, authenticated
  using (
    is_published = true
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can insert reviews"
  on public.customer_reviews for insert
  to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update reviews"
  on public.customer_reviews for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete reviews"
  on public.customer_reviews for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- Public product images bucket (public URLs work automatically; admin manages files)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do nothing;

create policy "Admins can view product images in storage"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'product-images'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can upload product images"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'product-images'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can update product images"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'product-images'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  )
  with check (
    bucket_id = 'product-images'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can delete product images"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'product-images'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );
