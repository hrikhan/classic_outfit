-- 1) Allow video + image media on hero_banners & create banner-media bucket (25 MB)
alter table public.hero_banners
  add column if not exists media_type text not null default 'image'
  check (media_type in ('image', 'video'));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'banner-media',
  'banner-media',
  true,
  26214400,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'video/mp4', 'video/webm']
)
on conflict (id) do nothing;

create policy "Admins can view banner media in storage"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'banner-media'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can upload banner media"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'banner-media'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can update banner media"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'banner-media'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  )
  with check (
    bucket_id = 'banner-media'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can delete banner media"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'banner-media'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

-- 2) Add phone column to profiles for logged-in customer checkout convenience
alter table public.profiles
  add column if not exists phone text;

-- 3) Orders & Order Items tables
create sequence if not exists public.order_number_seq start 1001;

create table if not exists public.orders (
  id bigint generated always as identity primary key,
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_phone text not null,
  delivery_area text not null check (delivery_area in ('tangail', 'outside')),
  delivery_address text not null,
  delivery_charge numeric(10,2) not null default 0 check (delivery_charge >= 0),
  subtotal numeric(10,2) not null check (subtotal >= 0),
  total_amount numeric(10,2) not null check (total_amount >= 0),
  payment_method text not null default 'cod' check (payment_method in ('cod')),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  customer_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_user_id_idx on public.orders (user_id);
create index if not exists orders_customer_phone_idx on public.orders (customer_phone);
create index if not exists orders_created_at_idx on public.orders (created_at desc);

create trigger set_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

create table if not exists public.order_items (
  id bigint generated always as identity primary key,
  order_id bigint not null references public.orders(id) on delete cascade,
  product_id bigint references public.products(id) on delete set null,
  product_name text not null,
  product_image text not null,
  unit_price numeric(10,2) not null check (unit_price >= 0),
  size text,
  color text,
  quantity integer not null check (quantity > 0),
  line_total numeric(10,2) not null check (line_total >= 0)
);

create index if not exists order_items_order_id_idx on public.order_items (order_id);
create index if not exists order_items_product_id_idx on public.order_items (product_id);

-- Strict least-privilege table grants (no anon SELECT/INSERT on orders directly)
grant select on table public.orders, public.order_items to authenticated;
grant select, insert, update, delete on table public.orders, public.order_items to service_role;
grant update, delete on table public.orders to authenticated;

alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Customers view own orders and admins view all"
  on public.orders for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can update orders"
  on public.orders for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete orders"
  on public.orders for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create policy "Customers view own order items and admins view all"
  on public.order_items for select
  to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_id
        and (
          o.user_id = (select auth.uid())
          or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
        )
    )
  );

-- 4) Helper to normalize Bangladesh mobile numbers -> 01XXXXXXXXX
create or replace function private.normalize_bd_phone(raw_phone text)
returns text
language plpgsql
immutable
set search_path = ''
as $$
declare
  digits text;
begin
  digits := regexp_replace(coalesce(raw_phone, ''), '[^0-9]', '', 'g');
  if digits ~ '^8801[3-9][0-9]{8}$' then
    digits := substr(digits, 3);
  elsif digits ~ '^01[3-9][0-9]{8}$' then
    digits := digits;
  else
    return null;
  end if;
  return digits;
end;
$$;

revoke execute on function private.normalize_bd_phone(text) from PUBLIC, anon, authenticated;

-- 5) Secure server-validated guest/customer order placement RPC
create or replace function public.place_order(
  p_customer_name text,
  p_customer_phone text,
  p_delivery_area text,
  p_delivery_address text,
  p_customer_note text default null,
  p_items jsonb default '[]'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_phone text;
  v_name text;
  v_address text;
  v_area text;
  v_delivery_charge numeric(10,2);
  v_subtotal numeric(10,2) := 0;
  v_total numeric(10,2);
  v_order_id bigint;
  v_order_number text;
  v_item jsonb;
  v_product record;
  v_qty integer;
  v_line_total numeric(10,2);
begin
  v_name := trim(coalesce(p_customer_name, ''));
  if length(v_name) < 2 then
    raise exception 'Please enter your full name.';
  end if;

  v_phone := private.normalize_bd_phone(p_customer_phone);
  if v_phone is null then
    raise exception 'Please enter a valid 11-digit Bangladesh mobile number (01XXXXXXXXX).';
  end if;

  v_area := lower(trim(coalesce(p_delivery_area, '')));
  if v_area not in ('tangail', 'outside') then
    raise exception 'Invalid delivery area.';
  end if;

  v_address := trim(coalesce(p_delivery_address, ''));
  if length(v_address) < 5 then
    raise exception 'Please enter your full delivery address.';
  end if;

  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'Your cart is empty.';
  end if;

  v_delivery_charge := case when v_area = 'tangail' then 60 else 120 end;
  v_order_number := 'CO-' || to_char(now() at time zone 'Asia/Dhaka', 'YYMMDD') || '-' || lpad(nextval('public.order_number_seq')::text, 4, '0');

  insert into public.orders (
    order_number,
    user_id,
    customer_name,
    customer_phone,
    delivery_area,
    delivery_address,
    delivery_charge,
    subtotal,
    total_amount,
    payment_method,
    status,
    customer_note
  )
  values (
    v_order_number,
    (select auth.uid()),
    v_name,
    v_phone,
    v_area,
    v_address,
    v_delivery_charge,
    0,
    0,
    'cod',
    'pending',
    nullif(trim(coalesce(p_customer_note, '')), '')
  )
  returning id into v_order_id;

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    v_qty := coalesce((v_item ->> 'quantity')::integer, 0);
    if v_qty <= 0 or v_qty > 50 then
      raise exception 'Invalid item quantity.';
    end if;

    select id, name, image_url, price, in_stock, is_active
    into v_product
    from public.products
    where id = (v_item ->> 'productId')::bigint;

    if not found or not v_product.is_active then
      raise exception 'One of the selected products is no longer available.';
    end if;

    if not v_product.in_stock then
      raise exception 'Product "%" is currently out of stock.', v_product.name;
    end if;

    v_line_total := v_product.price * v_qty;
    v_subtotal := v_subtotal + v_line_total;

    insert into public.order_items (
      order_id,
      product_id,
      product_name,
      product_image,
      unit_price,
      size,
      color,
      quantity,
      line_total
    )
    values (
      v_order_id,
      v_product.id,
      v_product.name,
      v_product.image_url,
      v_product.price,
      nullif(trim(coalesce(v_item ->> 'size', '')), ''),
      nullif(trim(coalesce(v_item ->> 'color', '')), ''),
      v_qty,
      v_line_total
    );
  end loop;

  v_total := v_subtotal + v_delivery_charge;

  update public.orders
  set subtotal = v_subtotal,
      total_amount = v_total
  where id = v_order_id;

  return jsonb_build_object(
    'orderNumber', v_order_number,
    'subtotal', v_subtotal,
    'deliveryCharge', v_delivery_charge,
    'totalAmount', v_total,
    'status', 'pending'
  );
end;
$$;

revoke all on function public.place_order(text, text, text, text, text, jsonb) from PUBLIC;
grant execute on function public.place_order(text, text, text, text, text, jsonb) to anon, authenticated;

-- 6) Secure guest order tracking by mobile number (returns status & items, masks full address/PII)
create or replace function public.track_orders_by_phone(p_phone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_phone text;
  v_result jsonb;
begin
  v_phone := private.normalize_bd_phone(p_phone);
  if v_phone is null then
    raise exception 'Please enter a valid 11-digit mobile number (01XXXXXXXXX).';
  end if;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'orderNumber', o.order_number,
        'status', o.status,
        'deliveryArea', o.delivery_area,
        'subtotal', o.subtotal,
        'deliveryCharge', o.delivery_charge,
        'totalAmount', o.total_amount,
        'createdAt', o.created_at,
        'items', (
          select coalesce(
            jsonb_agg(
              jsonb_build_object(
                'productName', oi.product_name,
                'productImage', oi.product_image,
                'size', oi.size,
                'color', oi.color,
                'quantity', oi.quantity,
                'unitPrice', oi.unit_price,
                'lineTotal', oi.line_total
              )
            ),
            '[]'::jsonb
          )
          from public.order_items oi
          where oi.order_id = o.id
        )
      )
      order by o.created_at desc
    ),
    '[]'::jsonb
  )
  into v_result
  from public.orders o
  where o.customer_phone = v_phone;

  return v_result;
end;
$$;

revoke all on function public.track_orders_by_phone(text) from PUBLIC;
grant execute on function public.track_orders_by_phone(text) to anon, authenticated;
