-- Product image Hide/Show (Task 02). Additive: existing images stay visible (is_hidden = false).
-- Hidden images stay in product_media, in Cloudinary and keep their colour associations; they are excluded from the
-- storefront RPCs, the customer read policy and the checkout image snapshot. Function bodies below are the DEV
-- definitions (pg_get_functiondef, 2026-12-03) with only the visibility filter added.
begin;

alter table public.product_media add column if not exists is_hidden boolean not null default false;

alter table public.product_media drop constraint if exists product_media_primary_visible;
alter table public.product_media add constraint product_media_primary_visible check (not (is_primary and is_hidden));

-- Customer read policy: published real products, visible images only (admins keep admins_read_all_media).
drop policy if exists public_read_published_real_media on public.product_media;
create policy public_read_published_real_media on public.product_media for select to anon, authenticated
using (
  not is_hidden and exists (
    select 1 from public.products p where p.id = product_id
      and p.data_class = 'real' and p.publication_status = 'published' and p.published_at is not null
  )
);

-- Why a delete is not allowed (null = allowed): the last visible image of a published product must stay.
-- Read by the Admin and the cloudinary-delete-media Edge Function BEFORE the irreversible Cloudinary destroy.
create or replace function public.product_media_delete_blocker(p_media_id uuid)
returns text language plpgsql stable security invoker set search_path = '' as $$
declare v_media public.product_media%rowtype;
begin
  if not public.is_catalog_admin() then raise exception 'admin_required'; end if;
  select * into v_media from public.product_media where id = p_media_id;
  if not found then return 'media_not_found'; end if;
  if not v_media.is_hidden
    and exists (select 1 from public.products p where p.id = v_media.product_id and p.publication_status = 'published')
    and not exists (
      select 1 from public.product_media m
      where m.product_id = v_media.product_id and m.id <> v_media.id and not m.is_hidden and m.secure_url is not null
    )
  then return 'last_visible_media_of_published_product'; end if;
  return null;
end;
$$;
revoke all on function public.product_media_delete_blocker(uuid) from public;
grant execute on function public.product_media_delete_blocker(uuid) to authenticated;

-- Database backstop for any other delete path (a product delete cascades after the product row is gone: allowed).
create or replace function public.guard_last_visible_media_delete()
returns trigger language plpgsql set search_path = '' as $$
begin
  if not old.is_hidden
    and exists (select 1 from public.products p where p.id = old.product_id and p.publication_status = 'published')
    and not exists (
      select 1 from public.product_media m
      where m.product_id = old.product_id and m.id <> old.id and not m.is_hidden and m.secure_url is not null
    )
  then raise exception 'last_visible_media_of_published_product'; end if;
  return old;
end;
$$;
drop trigger if exists product_media_guard_last_visible on public.product_media;
create trigger product_media_guard_last_visible before delete on public.product_media
  for each row execute function public.guard_last_visible_media_delete();

CREATE OR REPLACE FUNCTION public.ensure_primary_media_after_delete()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
begin
  if old.is_primary then
    update public.product_media set is_primary = true
    where id = (
      select id from public.product_media where product_id = old.product_id and not is_hidden
      order by sort_order, created_at, id limit 1
    );
  end if;
  return old;
end;
$function$;

CREATE OR REPLACE FUNCTION public.set_product_media_primary(p_media_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare v_product_id uuid;
begin
  if not public.is_catalog_admin() then raise exception 'admin_required'; end if;
  select product_id into v_product_id from public.product_media where id = p_media_id for update;
  if v_product_id is null then raise exception 'media_not_found'; end if;
  if exists (select 1 from public.product_media where id = p_media_id and is_hidden) then raise exception 'media_hidden_cannot_be_primary'; end if;
  update public.product_media set is_primary = false where product_id = v_product_id and is_primary;
  update public.product_media set is_primary = true where id = p_media_id;
end;
$function$;

CREATE OR REPLACE FUNCTION public.search_public_catalog(p_search text DEFAULT NULL::text, p_slug text DEFAULT NULL::text, p_category_slugs text[] DEFAULT NULL::text[], p_brand_slugs text[] DEFAULT NULL::text[], p_price_min bigint DEFAULT NULL::bigint, p_price_max bigint DEFAULT NULL::bigint, p_storage text[] DEFAULT NULL::text[], p_ram text[] DEFAULT NULL::text[], p_pta_status pta_status[] DEFAULT NULL::pta_status[], p_in_stock boolean DEFAULT NULL::boolean, p_delivery_scope delivery_scope[] DEFAULT NULL::delivery_scope[], p_limit integer DEFAULT 48, p_offset integer DEFAULT 0, p_subcategory_slugs text[] DEFAULT NULL::text[])
 RETURNS TABLE(id uuid, slug text, title text, short_description text, content text, default_warranty text, published_at timestamp with time zone, is_flash_sale boolean, is_featured boolean, is_best_seller boolean, brand jsonb, category jsonb, variants jsonb, media jsonb, specifications jsonb, subcategory jsonb)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  with inventory as (
    select v.id as variant_id, coalesce(sum(m.quantity_delta), 0)::bigint as quantity
    from public.product_variants v left join public.inventory_movements m on m.variant_id = v.id
    group by v.id
  ), eligible as (
    select p.* from public.products p
    left join public.brands b on b.id = p.brand_id
    join public.categories c on c.id = p.category_id
    where p.data_class = 'real' and p.publication_status = 'published' and p.published_at is not null
      and (p.brand_id is null or (b.data_class = 'real' and b.is_active))
      and c.data_class = 'real' and c.is_active
      and (p_slug is null or p.slug = p_slug)
      and (p_search is null or btrim(p_search) = '' or p.title ilike '%' || btrim(p_search) || '%' or b.name ilike '%' || btrim(p_search) || '%' or c.name ilike '%' || btrim(p_search) || '%')
      and (p_category_slugs is null or c.slug = any(p_category_slugs))
      and (p_brand_slugs is null or b.slug = any(p_brand_slugs))
      and (p_subcategory_slugs is null or exists (
        select 1 from public.product_subcategories sc
        where sc.id = p.subcategory_id and sc.category_id = p.category_id and sc.is_active and sc.slug = any(p_subcategory_slugs)
      ))
      and exists (
        select 1 from public.product_variants v left join inventory i on i.variant_id = v.id
        where v.product_id = p.id and v.is_active
          and (p_price_min is null or v.price_minor >= p_price_min)
          and (p_price_max is null or v.price_minor <= p_price_max)
          and (p_storage is null or v.storage_display = any(p_storage))
          and (p_ram is null or v.ram_display = any(p_ram))
          and (p_pta_status is null or v.pta_status = any(p_pta_status))
          and (p_delivery_scope is null or coalesce(v.delivery_scope, p.default_delivery_scope) = any(p_delivery_scope))
          and (p_in_stock is null or not p_in_stock or coalesce(i.quantity, 0) > 0)
      )
    order by p.published_at desc, p.id
    limit least(greatest(coalesce(p_limit, 48), 1), 100) offset greatest(coalesce(p_offset, 0), 0)
  )
  select p.id, p.slug, p.title, p.short_description, p.content, p.default_warranty, p.published_at,
    p.is_flash_sale, p.is_featured, p.is_best_seller,
    case when b.id is null then null else jsonb_build_object('id', b.id, 'name', b.name, 'slug', b.slug) end as brand,
    jsonb_build_object('id', c.id, 'name', c.name, 'slug', c.slug) as category,
    coalesce((select jsonb_agg(jsonb_build_object(
      'id', v.id, 'sku', v.sku, 'ram', v.ram_display, 'storage', v.storage_display,
      'color', v.color_finish, 'priceMinor', v.price_minor,
      'compareAtPriceMinor', case when v.compare_at_price_minor > v.price_minor then v.compare_at_price_minor else null end,
      'ptaStatus', v.pta_status, 'condition', v.condition,
      'warranty', coalesce(v.warranty_override, p.default_warranty), 'carrierJv', v.carrier_jv,
      'deliveryScope', coalesce(v.delivery_scope, p.default_delivery_scope), 'quantity', coalesce(i.quantity, 0),
      'simConfiguration', v.sim_configuration, 'batteryHealthPercent', v.battery_health_percent
    ) order by v.sort_order, v.id) from public.product_variants v left join inventory i on i.variant_id = v.id where v.product_id = p.id and v.is_active), '[]'::jsonb) as variants,
    coalesce((select jsonb_agg(jsonb_build_object(
      'id', m.id, 'variantId', m.variant_id,
      'variantIds', coalesce((select jsonb_agg(a.variant_id order by a.variant_id) from public.product_media_variant_assignments a where a.media_id = m.id), '[]'::jsonb),
      'publicId', m.cloudinary_public_id, 'url', m.secure_url, 'alt', m.alt_text,
      'width', m.width, 'height', m.height, 'format', m.format, 'isPrimary', m.is_primary
    ) order by m.is_primary desc, m.sort_order, m.id) from public.product_media m where m.product_id = p.id and m.secure_url is not null and not m.is_hidden), '[]'::jsonb) as media,
    coalesce((select jsonb_agg(jsonb_build_object('group', s.specification_group, 'label', s.label, 'value', s.value)
      order by s.sort_order, s.id) from public.product_specifications s where s.product_id = p.id), '[]'::jsonb) as specifications,
    case when sc.id is null then null else jsonb_build_object('id', sc.id, 'name', sc.name, 'slug', sc.slug) end as subcategory
  from eligible p left join public.brands b on b.id = p.brand_id join public.categories c on c.id = p.category_id
  left join public.product_subcategories sc on sc.id = p.subcategory_id and sc.category_id = p.category_id and sc.is_active
  order by p.published_at desc, p.id;
$function$;

CREATE OR REPLACE FUNCTION public.homepage_featured_products(p_limit integer DEFAULT 4)
 RETURNS TABLE(id uuid, slug text, title text, short_description text, content text, default_warranty text, published_at timestamp with time zone, is_flash_sale boolean, is_featured boolean, is_best_seller boolean, brand jsonb, category jsonb, variants jsonb, media jsonb, specifications jsonb)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  with featured as (
    select p.* from public.products p
    left join public.brands b on b.id = p.brand_id
    join public.categories c on c.id = p.category_id
    where p.data_class = 'real' and p.publication_status = 'published' and p.published_at is not null
      and p.is_featured
      and (p.brand_id is null or (b.data_class = 'real' and b.is_active))
      and c.data_class = 'real' and c.is_active
      and exists (
        select 1 from public.product_media m
        where m.product_id = p.id and m.is_primary and not m.is_hidden
          and m.cloudinary_public_id is not null and m.secure_url is not null
      )
      and exists (
        select 1 from public.product_variants v
        where v.product_id = p.id and v.is_active and v.price_minor > 0
          and (select coalesce(sum(im.quantity_delta), 0) from public.inventory_movements im where im.variant_id = v.id) > 0
      )
    order by p.published_at desc, p.id
    limit least(greatest(coalesce(p_limit, 4), 1), 12)
  ), inventory as (
    select v.id as variant_id, coalesce(sum(m.quantity_delta), 0)::bigint as quantity
    from featured p
    join public.product_variants v on v.product_id = p.id and v.is_active
    left join public.inventory_movements m on m.variant_id = v.id
    group by v.id
  )
  select p.id, p.slug, p.title, p.short_description, p.content, p.default_warranty, p.published_at,
    p.is_flash_sale, p.is_featured, p.is_best_seller,
    case when b.id is null then null else jsonb_build_object('id', b.id, 'name', b.name, 'slug', b.slug) end as brand,
    jsonb_build_object('id', c.id, 'name', c.name, 'slug', c.slug) as category,
    coalesce((select jsonb_agg(jsonb_build_object(
      'id', v.id, 'sku', v.sku, 'ram', v.ram_display, 'storage', v.storage_display,
      'color', v.color_finish, 'priceMinor', v.price_minor,
      'compareAtPriceMinor', case when v.compare_at_price_minor > v.price_minor then v.compare_at_price_minor else null end,
      'ptaStatus', v.pta_status, 'condition', v.condition,
      'warranty', coalesce(v.warranty_override, p.default_warranty), 'carrierJv', v.carrier_jv,
      'deliveryScope', coalesce(v.delivery_scope, p.default_delivery_scope), 'quantity', coalesce(i.quantity, 0)
    ) order by v.sort_order, v.id) from public.product_variants v left join inventory i on i.variant_id = v.id
      where v.product_id = p.id and v.is_active and v.price_minor > 0), '[]'::jsonb) as variants,
    coalesce((select jsonb_agg(jsonb_build_object(
      'id', m.id, 'variantId', m.variant_id,
      'variantIds', coalesce((select jsonb_agg(a.variant_id order by a.variant_id) from public.product_media_variant_assignments a where a.media_id = m.id), '[]'::jsonb),
      'publicId', m.cloudinary_public_id, 'url', m.secure_url, 'alt', m.alt_text,
      'width', m.width, 'height', m.height, 'format', m.format, 'isPrimary', m.is_primary
    ) order by m.is_primary desc, m.sort_order, m.id) from public.product_media m where m.product_id = p.id and m.secure_url is not null and not m.is_hidden), '[]'::jsonb) as media,
    coalesce((select jsonb_agg(jsonb_build_object('group', s.specification_group, 'label', s.label, 'value', s.value)
      order by s.sort_order, s.id) from public.product_specifications s where s.product_id = p.id), '[]'::jsonb) as specifications
  from featured p left join public.brands b on b.id = p.brand_id join public.categories c on c.id = p.category_id
  order by p.published_at desc, p.id;
$function$;

CREATE OR REPLACE FUNCTION public.homepage_bundles(p_limit integer DEFAULT 4)
 RETURNS TABLE(id uuid, title text, slug text, description text, bundle_price_minor bigint, bundle_image_url text, bundle_image_public_id text, items jsonb)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select b.id, b.title, b.slug, b.description, b.bundle_price_minor,
    b.bundle_image_url, b.bundle_image_public_id,
    jsonb_agg(jsonb_build_object(
      'id', bi.id, 'quantity', bi.quantity,
      'product', jsonb_build_object(
        'id', p.id, 'title', p.title, 'slug', p.slug,
        'media', case when m.id is null then null else jsonb_build_object(
          'id', m.id, 'publicId', m.cloudinary_public_id, 'url', m.secure_url,
          'alt', m.alt_text, 'width', m.width, 'height', m.height, 'format', m.format
        ) end
      )
    ) order by bi.sort_order, bi.id) as items
  from public.bundles b
  join public.bundle_items bi on bi.bundle_id = b.id
  join public.products p on p.id = bi.product_id
    and p.data_class = 'real' and p.publication_status = 'published' and p.published_at is not null
  join public.categories c on c.id = p.category_id and c.data_class = 'real' and c.is_active
  left join public.brands br on br.id = p.brand_id
  left join lateral (
    select pm.* from public.product_media pm where pm.product_id = p.id and pm.secure_url is not null and not pm.is_hidden
    order by pm.is_primary desc, pm.sort_order, pm.id limit 1
  ) m on true
  where b.is_active and b.is_featured and (p.brand_id is null or (br.data_class = 'real' and br.is_active))
  group by b.id
  having count(*) >= 2
  order by b.updated_at desc, b.id
  limit least(greatest(coalesce(p_limit, 4), 1), 12);
$function$;

CREATE OR REPLACE FUNCTION public.frequently_bought_together(p_product_id uuid, p_limit integer DEFAULT 4)
 RETURNS TABLE(id uuid, slug text, title text, brand jsonb, variants jsonb, media jsonb)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  with inventory as (
    select v.id as variant_id, coalesce(sum(im.quantity_delta), 0)::bigint as quantity
    from public.product_variants v
    left join public.inventory_movements im on im.variant_id = v.id
    group by v.id
  )
  select
    p.id,
    p.slug,
    p.title,
    case when b.id is null then null else jsonb_build_object(
      'id', b.id, 'name', b.name, 'slug', b.slug
    ) end as brand,
    coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', v.id,
        'sku', v.sku,
        'ram', v.ram_display,
        'storage', v.storage_display,
        'color', v.color_finish,
        'priceMinor', v.price_minor,
        'compareAtPriceMinor', case when v.compare_at_price_minor > v.price_minor then v.compare_at_price_minor else null end,
        'ptaStatus', v.pta_status,
        'condition', v.condition,
        'warranty', coalesce(v.warranty_override, p.default_warranty),
        'carrierJv', v.carrier_jv,
        'deliveryScope', coalesce(v.delivery_scope, p.default_delivery_scope),
        'quantity', coalesce(i.quantity, 0)
      ) order by v.sort_order, v.id)
      from public.product_variants v
      left join inventory i on i.variant_id = v.id
      where v.product_id = p.id and v.is_active
    ), '[]'::jsonb) as variants,
    coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', m.id,
        'variantId', m.variant_id,
        'publicId', m.cloudinary_public_id,
        'url', m.secure_url,
        'alt', m.alt_text,
        'width', m.width,
        'height', m.height,
        'format', m.format,
        'isPrimary', m.is_primary
      ) order by m.is_primary desc, m.sort_order, m.id)
      from public.product_media m
      where m.product_id = p.id and m.secure_url is not null and not m.is_hidden
    ), '[]'::jsonb) as media
  from public.product_recommendations r
  join public.products p on p.id = r.recommended_product_id
  left join public.brands b on b.id = p.brand_id
  join public.categories c on c.id = p.category_id
  where r.source_product_id = p_product_id
    and r.relation_type = 'frequently_bought_together'
    and r.is_active
    and r.recommended_product_id <> p_product_id
    and p.data_class = 'real'
    and p.publication_status = 'published'
    and p.published_at is not null
    and (p.brand_id is null or (b.data_class = 'real' and b.is_active))
    and c.data_class = 'real'
    and c.is_active
    and exists (select 1 from public.product_variants v where v.product_id = p.id and v.is_active)
  order by r.sort_order, r.id
  limit least(greatest(coalesce(p_limit, 4), 1), 4);
$function$;

CREATE OR REPLACE FUNCTION public.create_storefront_order(p_customer_name text, p_phone text, p_email text, p_city text, p_other_city text, p_full_delivery_address text, p_area_landmark text, p_order_notes text, p_payment_method text, p_shipping_method text, p_items jsonb, p_coupon_code text DEFAULT NULL::text)
 RETURNS TABLE(order_id uuid, order_number text, payment_method text, shipping_method text, subtotal_minor bigint, delivery_fee_minor bigint, shipping_surcharge_minor bigint, total_minor bigint, coupon_code text, discount_minor bigint, shipping_discount_minor bigint)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_customer_name text := nullif(trim(p_customer_name), '');
  v_phone text := nullif(trim(p_phone), '');
  v_email text := nullif(trim(p_email), '');
  v_city text := nullif(trim(p_city), '');
  v_other_city text := nullif(trim(p_other_city), '');
  v_address text := nullif(trim(p_full_delivery_address), '');
  v_landmark text := nullif(trim(p_area_landmark), '');
  v_notes text := nullif(trim(p_order_notes), '');
  v_shipping_method text := nullif(trim(p_shipping_method), '');
  v_coupon_input text := nullif(upper(btrim(coalesce(p_coupon_code, ''))), '');
  v_order_id uuid;
  v_order_number text;
  v_subtotal bigint := 0;
  v_has_karachi_only boolean := false;
  v_has_nationwide boolean := false;
  v_delivery_classification text;
  v_line record;
  v_variant record;
  v_image_url text;
  v_fast_surcharge_minor constant bigint := 20000; -- Rs 200
  v_shipping_surcharge_minor bigint := 0;
  v_delivery_fee_minor bigint;
  v_coupon record;
  v_coupon_id uuid;
  v_coupon_code text;
  v_customer_hash text;
  v_discount_minor bigint := 0;
  v_shipping_discount_minor bigint := 0;
  v_total_minor bigint;
begin
  if v_customer_name is null or char_length(v_customer_name) > 160 then
    raise exception 'customer_name_required';
  end if;
  if v_phone is null then
    raise exception 'phone_required';
  end if;
  if char_length(v_phone) > 40
    or v_phone !~ '^[0-9+() -]+$'
    or char_length(regexp_replace(v_phone, '[^0-9]', '', 'g')) not between 10 and 15 then
    raise exception 'phone_invalid';
  end if;
  if v_email is not null and (char_length(v_email) > 254 or position('@' in v_email) <= 1) then
    raise exception 'email_invalid';
  end if;
  if v_address is null or char_length(v_address) > 1000 then
    raise exception 'delivery_address_required';
  end if;
  if coalesce(p_payment_method, '') not in ('cash_on_delivery', 'bank_transfer') then
    raise exception 'payment_method_unsupported';
  end if;
  if coalesce(v_shipping_method, '') not in ('standard', 'fast') then
    raise exception 'shipping_method_unsupported';
  end if;
  if p_items is null
    or jsonb_typeof(p_items) <> 'array'
    or jsonb_array_length(p_items) = 0
    or jsonb_array_length(p_items) > 20 then
    raise exception 'order_items_invalid';
  end if;
  if exists (
    select 1
    from jsonb_to_recordset(p_items) as requested(variant_id uuid, quantity integer)
    where variant_id is null or quantity is null or quantity < 1 or quantity > 20
  ) then
    raise exception 'order_item_quantity_invalid';
  end if;
  if exists (
    select 1
    from jsonb_to_recordset(p_items) as requested(variant_id uuid, quantity integer)
    group by variant_id having count(*) > 1
  ) then
    raise exception 'order_item_duplicate_variant';
  end if;

  -- Anti-abuse (202610020001): checked before any variant is locked or stock is taken. A blocked
  -- request raises here, so it creates no order, no items and no inventory movement.
  perform public.enforce_request_rate_limit('order_phone', public.normalize_rate_limit_phone(v_phone), 5, interval '15 minutes');
  perform public.enforce_request_rate_limit('order_ip', public.request_client_ip(), 20, interval '15 minutes');

  -- Lock every requested variant (in id order, so concurrent orders queue without deadlocks).
  -- The stock checks below run after the lock, so they see stock taken by any order that
  -- committed while this one waited.
  perform 1
  from public.product_variants v
  where v.id in (select requested.variant_id from jsonb_to_recordset(p_items) as requested(variant_id uuid, quantity integer))
  order by v.id
  for update;

  for v_line in
    select requested.variant_id, requested.quantity
    from jsonb_to_recordset(p_items) as requested(variant_id uuid, quantity integer)
  loop
    select
      v.id as variant_id,
      v.product_id,
      v.sku,
      v.ram_display,
      v.storage_display,
      v.color_finish,
      v.pta_status,
      v.condition,
      coalesce(v.warranty_override, p.default_warranty) as warranty,
      v.price_minor,
      coalesce(v.delivery_scope, p.default_delivery_scope) as delivery_scope,
      coalesce(sum(m.quantity_delta), 0)::bigint as quantity_on_hand,
      p.title as product_title
    into v_variant
    from public.product_variants v
    join public.products p on p.id = v.product_id
    left join public.brands b on b.id = p.brand_id
    join public.categories c on c.id = p.category_id
    left join public.inventory_movements m on m.variant_id = v.id
    where v.id = v_line.variant_id
      and v.is_active
      and p.data_class = 'real'
      and p.publication_status = 'published'
      and p.published_at is not null
      and (
        p.brand_id is null
        or (
          b.id is not null
          and b.data_class = 'real'
          and b.is_active
        )
      )
      and c.data_class = 'real' and c.is_active
    group by v.id, p.id;

    if not found or v_variant.price_minor <= 0 or v_variant.delivery_scope is null then
      raise exception 'variant_not_orderable';
    end if;
    if v_variant.quantity_on_hand < v_line.quantity then
      raise exception 'variant_out_of_stock';
    end if;

    v_subtotal := v_subtotal + (v_variant.price_minor * v_line.quantity);
    v_has_karachi_only := v_has_karachi_only or v_variant.delivery_scope = 'karachi_only'::public.delivery_scope;
    v_has_nationwide := v_has_nationwide or v_variant.delivery_scope = 'nationwide'::public.delivery_scope;
  end loop;

  if v_city is null
    or v_city not in ('Karachi', 'Other city in Pakistan') then
    raise exception 'delivery_city_invalid';
  end if;
  if v_has_karachi_only and v_city <> 'Karachi' then
    raise exception 'karachi_delivery_required';
  end if;
  if v_city = 'Karachi' then
    v_other_city := null;
  elsif v_other_city is null or char_length(v_other_city) > 120 then
    raise exception 'other_city_required';
  end if;

  v_delivery_classification := case
    when v_has_karachi_only and v_has_nationwide then 'mixed'
    when v_has_karachi_only then 'karachi_only'
    else 'nationwide'
  end;

  -- Shipping (authoritative, server-side only), always from the PRE-DISCOUNT subtotal:
  -- Rs 200 below Rs 10,000, free at/above; Fast Delivery adds a Rs 200 surcharge.
  v_shipping_surcharge_minor := case when v_shipping_method = 'fast' then v_fast_surcharge_minor else 0 end;
  v_delivery_fee_minor := public.storefront_delivery_fee(v_subtotal, v_shipping_method);

  -- Coupon (authoritative): the coupon row is locked so usage limits hold under concurrency;
  -- any failure aborts the whole order (nothing is created, no stock taken, no usage recorded).
  if v_coupon_input is not null then
    v_customer_hash := public.coupon_customer_hash(v_phone);
    select * into v_coupon
    from public.evaluate_storefront_coupon(v_coupon_input, p_items, v_shipping_method, v_customer_hash, true);
    if v_coupon.r_reason is distinct from 'ok' then
      raise exception using errcode = 'P0001', message = coalesce(v_coupon.r_reason, 'coupon_invalid');
    end if;
    if v_coupon.r_subtotal_minor <> v_subtotal or v_coupon.r_delivery_fee_minor <> v_delivery_fee_minor then
      raise exception 'order_pricing_mismatch';
    end if;
    v_coupon_id := v_coupon.r_coupon_id;
    v_coupon_code := v_coupon.r_code;
    v_discount_minor := v_coupon.r_discount_minor;
    v_shipping_discount_minor := v_coupon.r_shipping_discount_minor;
  end if;

  v_total_minor := v_subtotal - v_discount_minor + v_delivery_fee_minor - v_shipping_discount_minor;
  if v_total_minor < 0 then
    raise exception 'order_total_invalid';
  end if;

  v_order_number := 'ISP-ORD-' || lpad(nextval('public.storefront_order_number_seq')::text, 6, '0');

  insert into public.orders (
    order_number, customer_name, phone, email, city, other_city,
    full_delivery_address, area_landmark, order_notes, payment_method,
    shipping_method, shipping_surcharge_minor,
    delivery_classification, subtotal_minor, delivery_fee_minor, total_minor, status,
    coupon_id, coupon_code_snapshot, discount_minor, shipping_discount_minor
  ) values (
    v_order_number, v_customer_name, v_phone, v_email, v_city, v_other_city,
    v_address, v_landmark, v_notes, p_payment_method,
    v_shipping_method, v_shipping_surcharge_minor,
    v_delivery_classification, v_subtotal, v_delivery_fee_minor, v_total_minor, 'new',
    v_coupon_id, v_coupon_code, v_discount_minor, v_shipping_discount_minor
  ) returning id into v_order_id;

  if v_coupon_id is not null then
    insert into public.coupon_redemptions (coupon_id, order_id, customer_phone_hash, discount_minor, shipping_discount_minor)
    values (v_coupon_id, v_order_id, v_customer_hash, v_discount_minor, v_shipping_discount_minor);
  end if;

  for v_line in
    select requested.variant_id, requested.quantity
    from jsonb_to_recordset(p_items) as requested(variant_id uuid, quantity integer)
  loop
    select
      v.id as variant_id,
      v.product_id,
      v.sku,
      v.ram_display,
      v.storage_display,
      v.color_finish,
      v.pta_status,
      v.condition,
      coalesce(v.warranty_override, p.default_warranty) as warranty,
      v.price_minor,
      coalesce(v.delivery_scope, p.default_delivery_scope) as delivery_scope,
      p.title as product_title
    into v_variant
    from public.product_variants v
    join public.products p on p.id = v.product_id
    where v.id = v_line.variant_id;

    select pm.secure_url into v_image_url
    from public.product_media pm
    where pm.product_id = v_variant.product_id and pm.secure_url is not null and not pm.is_hidden
    order by (pm.variant_id = v_variant.variant_id) desc, pm.is_primary desc, pm.sort_order, pm.id
    limit 1;

    insert into public.order_items (
      order_id, product_id, variant_id, product_title_snapshot, sku_snapshot,
      variant_attributes_snapshot, quantity, unit_price_minor, line_total_minor,
      delivery_scope_snapshot, image_url_snapshot
    ) values (
      v_order_id, v_variant.product_id, v_variant.variant_id, v_variant.product_title, v_variant.sku,
      jsonb_strip_nulls(jsonb_build_object(
        'ram', v_variant.ram_display,
        'storage', v_variant.storage_display,
        'color', v_variant.color_finish,
        'ptaStatus', v_variant.pta_status::text,
        'condition', v_variant.condition::text,
        'warranty', v_variant.warranty
      )),
      v_line.quantity, v_variant.price_minor, v_variant.price_minor * v_line.quantity,
      v_variant.delivery_scope, v_image_url
    );

    -- Take the stock: one outgoing movement per order line.
    insert into public.inventory_movements (variant_id, quantity_delta, reason, reference, note, actor_id)
    values (v_line.variant_id, -v_line.quantity, 'sale', 'order:' || v_order_id::text,
      'Storefront order ' || v_order_number, auth.uid());
  end loop;

  -- Defence in depth: stock can never end below zero.
  if exists (
    select 1
    from jsonb_to_recordset(p_items) as requested(variant_id uuid, quantity integer)
    where (select coalesce(sum(m.quantity_delta), 0) from public.inventory_movements m where m.variant_id = requested.variant_id) < 0
  ) then
    raise exception 'variant_out_of_stock';
  end if;

  return query
  select v_order_id, v_order_number, p_payment_method, v_shipping_method, v_subtotal,
    v_delivery_fee_minor, v_shipping_surcharge_minor, v_total_minor,
    v_coupon_code, v_discount_minor, v_shipping_discount_minor;
end;
$function$;

comment on column public.product_media.is_hidden is 'Hidden from the storefront (Admin keeps it; never deleted from Cloudinary). A primary image cannot be hidden.';

commit;
