-- Catalogue Excel — Bulk Catalogue Management via Excel (Owner-approved 2026-12-06, Step 2).
-- NOT YET APPLIED to any remote database (remote execution needs separate Owner approval).
--
-- Additive only. Adds two audit tables and Owner-only wrapper functions. No existing table, column, constraint, policy,
-- trigger, grant or function is changed, and this migration writes no catalog row.
--
-- Every catalog write of the Catalogue Excel page goes through ONE wrapper call, and every wrapper:
--   * is Owner only (public.is_site_owner()) and needs a "running" batch the same Owner started;
--   * reuses the existing approved write path unchanged:
--       catalog_excel_apply_variant_edits -> public.apply_product_variant_edits (price, stock, warranty, visibility,
--                                            new colours, new RAM / storage; stale-data refusal, duplicates,
--                                            published products kept publishable, own read-back — all unchanged)
--       catalog_excel_create_product      -> public.apply_catalog_bulk_import_v2, ONE product, action "Create" only
--                                            (always a real Draft with server SKUs)
--       catalog_excel_set_publication     -> products.publication_status draft <-> published (the existing
--                                            products_enforce_publication trigger still validates publishing)
--       catalog_excel_create_brand        -> one new real, active brand (refused when the name or web address exists)
--       catalog_excel_deactivate_brand    -> Undo only: is_active = false for a brand this tool created
--   * records the before / after state in catalog_excel_changes IN THE SAME TRANSACTION as the write. When the write
--     fails it is rolled back completely (sub-transaction) and the failure is still recorded, so a partial batch is
--     always visible in the history.
-- Undo is a new batch (kind 'undo') that sends the opposite changes through the same wrappers, one per original change,
-- each refused if the product changed since. Nothing is ever deleted: undoing a new variant / product hides it, undoing
-- a new brand deactivates it.

begin;

create table public.catalog_excel_batches (
  id uuid primary key default extensions.gen_random_uuid(),
  kind text not null check (kind in ('apply', 'undo')),
  undo_of uuid references public.catalog_excel_batches(id) on delete restrict,
  file_name text check (file_name is null or char_length(file_name) <= 200),
  status text not null default 'running' check (status in ('running', 'completed', 'partial', 'failed')),
  summary jsonb not null default '{}'::jsonb,
  created_by uuid not null,
  created_at timestamptz not null default now(),
  finished_at timestamptz,
  constraint catalog_excel_batches_undo_shape check ((kind = 'undo') = (undo_of is not null))
);

-- product_id / brand_id / created_by are plain uuids (no foreign key), so audit rows never block or change any existing
-- delete behaviour of products, brands or users.
create table public.catalog_excel_changes (
  id bigint generated always as identity primary key,
  batch_id uuid not null references public.catalog_excel_batches(id) on delete restrict,
  kind text not null check (kind in ('create_brand', 'create_product', 'variant_edits', 'publication', 'deactivate_brand')),
  label text not null check (char_length(label) between 1 and 300),
  product_id uuid,
  brand_id uuid,
  undoes_change_id bigint references public.catalog_excel_changes(id) on delete restrict,
  status text not null check (status in ('applied', 'failed')),
  request jsonb not null,
  before_state jsonb,
  after_state jsonb,
  result jsonb,
  error text,
  created_by uuid not null,
  created_at timestamptz not null default now()
);

create index catalog_excel_batches_created_idx on public.catalog_excel_batches (created_at desc);
create index catalog_excel_changes_batch_idx on public.catalog_excel_changes (batch_id, id);
create index catalog_excel_changes_undoes_idx on public.catalog_excel_changes (undoes_change_id) where undoes_change_id is not null;

-- Read: the Owner only. Write: no policy at all — rows are only ever inserted by the wrappers below.
alter table public.catalog_excel_batches enable row level security;
alter table public.catalog_excel_changes enable row level security;
revoke all on public.catalog_excel_batches from public, anon, authenticated;
revoke all on public.catalog_excel_changes from public, anon, authenticated;
grant select on public.catalog_excel_batches to authenticated;
grant select on public.catalog_excel_changes to authenticated;
create policy catalog_excel_batches_owner_read on public.catalog_excel_batches for select to authenticated using ((select public.is_site_owner()));
create policy catalog_excel_changes_owner_read on public.catalog_excel_changes for select to authenticated using ((select public.is_site_owner()));

comment on table public.catalog_excel_batches is 'Catalogue Excel: one row per Apply or Undo run (Owner only; written only by the catalog_excel_* functions).';
comment on table public.catalog_excel_changes is 'Catalogue Excel audit: one row per write call with before / after state; failed calls are recorded with nothing written.';

-- ---------------------------------------------------------------------------------------------------------------
-- Internal helpers (no execute grant to anyone; only called by the wrappers, which run as the function owner)
-- ---------------------------------------------------------------------------------------------------------------

-- The product and every variant as the audit stores it (the fields this tool can change + identity + stock).
create or replace function public.catalog_excel_product_state(p_product_id uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'product_id', p.id,
    'title', p.title,
    'publication_status', p.publication_status::text,
    'variants', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', v.id, 'sku', v.sku, 'ram_display', v.ram_display, 'storage_display', v.storage_display,
        'color_finish', v.color_finish, 'price_minor', v.price_minor, 'compare_at_price_minor', v.compare_at_price_minor,
        'pta_status', v.pta_status::text, 'condition', v.condition::text, 'warranty_override', v.warranty_override,
        'delivery_scope', v.delivery_scope::text, 'is_active', v.is_active, 'stock', public.current_inventory(v.id)
      ) order by v.sku)
      from public.product_variants v where v.product_id = p.id
    ), '[]'::jsonb)
  )
  from public.products p
  where p.id = p_product_id;
$$;

-- Owner + running batch of this Owner + allowed change kind for the batch + a valid Undo target.
-- Returns the original change being undone (null for Apply batches).
create or replace function public.catalog_excel_require_batch(
  p_batch_id uuid,
  p_kind text,
  p_undoes_change_id bigint,
  p_product_id uuid,
  p_brand_id uuid
)
returns public.catalog_excel_changes
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_batch public.catalog_excel_batches;
  v_original public.catalog_excel_changes;
begin
  if not public.is_site_owner() then
    raise exception 'catalog_excel_owner_required: only the Owner can use Catalogue Excel';
  end if;
  select * into v_batch from public.catalog_excel_batches where id = p_batch_id;
  if not found or v_batch.created_by is distinct from auth.uid() then
    raise exception 'catalog_excel_batch_invalid: start a new run from the Catalogue Excel page';
  end if;
  if v_batch.status <> 'running' then
    raise exception 'catalog_excel_batch_finished: this run is already finished';
  end if;

  if v_batch.kind = 'apply' then
    if p_undoes_change_id is not null or p_kind = 'deactivate_brand' then
      raise exception 'catalog_excel_batch_invalid: % is only allowed in an Undo run', p_kind;
    end if;
    return null;
  end if;

  -- Undo run: only the opposite of one applied change of the batch being undone, and only once.
  if p_kind not in ('variant_edits', 'publication', 'deactivate_brand') or p_undoes_change_id is null then
    raise exception 'catalog_excel_undo_invalid: an Undo run can only reverse recorded changes';
  end if;
  select * into v_original from public.catalog_excel_changes
  where id = p_undoes_change_id and batch_id = v_batch.undo_of and status = 'applied';
  if not found then
    raise exception 'catalog_excel_undo_invalid: the change to undo was not found in that run';
  end if;
  if exists (select 1 from public.catalog_excel_changes where undoes_change_id = p_undoes_change_id and status = 'applied') then
    raise exception 'catalog_excel_undo_done: this change was already undone';
  end if;
  if (v_original.kind in ('variant_edits', 'create_product') and (p_kind <> 'variant_edits' or p_product_id is distinct from v_original.product_id))
     or (v_original.kind = 'publication' and (p_kind <> 'publication' or p_product_id is distinct from v_original.product_id))
     or (v_original.kind = 'create_brand' and (p_kind <> 'deactivate_brand' or p_brand_id is distinct from v_original.brand_id))
     or v_original.kind = 'deactivate_brand' then
    raise exception 'catalog_excel_undo_invalid: this is not the opposite of the recorded change';
  end if;
  return v_original;
end;
$$;

create or replace function public.catalog_excel_log(
  p_batch_id uuid, p_kind text, p_label text, p_product_id uuid, p_brand_id uuid, p_undoes_change_id bigint,
  p_error text, p_request jsonb, p_before jsonb, p_after jsonb, p_result jsonb
)
returns bigint
language sql
security definer
set search_path = ''
as $$
  insert into public.catalog_excel_changes
    (batch_id, kind, label, product_id, brand_id, undoes_change_id, status, request, before_state, after_state, result, error, created_by)
  values
    (p_batch_id, p_kind, left(coalesce(nullif(btrim(p_label), ''), p_kind), 300), p_product_id, p_brand_id, p_undoes_change_id,
     case when p_error is null then 'applied' else 'failed' end, coalesce(p_request, '{}'::jsonb),
     p_before, case when p_error is null then p_after end, case when p_error is null then p_result end, p_error, auth.uid())
  returning id;
$$;

revoke all on function public.catalog_excel_product_state(uuid) from public, anon, authenticated;
revoke all on function public.catalog_excel_require_batch(uuid, text, bigint, uuid, uuid) from public, anon, authenticated;
revoke all on function public.catalog_excel_log(uuid, text, text, uuid, uuid, bigint, text, jsonb, jsonb, jsonb, jsonb) from public, anon, authenticated;

-- ---------------------------------------------------------------------------------------------------------------
-- Batches
-- ---------------------------------------------------------------------------------------------------------------

create or replace function public.catalog_excel_start_batch(p_kind text, p_file_name text, p_summary jsonb, p_undo_of uuid default null)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
begin
  if not public.is_site_owner() then
    raise exception 'catalog_excel_owner_required: only the Owner can use Catalogue Excel';
  end if;
  if p_kind not in ('apply', 'undo') or (p_kind = 'undo') <> (p_undo_of is not null) then
    raise exception 'catalog_excel_batch_invalid: unknown run type';
  end if;
  if p_kind = 'undo' and not exists (select 1 from public.catalog_excel_batches where id = p_undo_of and kind = 'apply' and status <> 'running') then
    raise exception 'catalog_excel_undo_invalid: only a finished Apply run can be undone';
  end if;
  insert into public.catalog_excel_batches (kind, undo_of, file_name, summary, created_by)
  values (p_kind, p_undo_of, left(nullif(btrim(coalesce(p_file_name, '')), ''), 200),
          case when jsonb_typeof(p_summary) = 'object' then p_summary else '{}'::jsonb end, auth.uid())
  returning id into v_id;
  return v_id;
end;
$$;

-- Status from what was recorded: all applied = completed, none applied = failed (or completed when nothing was sent),
-- otherwise partial.
create or replace function public.catalog_excel_finish_batch(p_batch_id uuid, p_summary jsonb default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_applied integer;
  v_failed integer;
  v_status text;
begin
  if not public.is_site_owner() then
    raise exception 'catalog_excel_owner_required: only the Owner can use Catalogue Excel';
  end if;
  if not exists (select 1 from public.catalog_excel_batches where id = p_batch_id and created_by = auth.uid() and status = 'running') then
    raise exception 'catalog_excel_batch_invalid: this run is not open';
  end if;
  select count(*) filter (where status = 'applied'), count(*) filter (where status = 'failed')
  into v_applied, v_failed from public.catalog_excel_changes where batch_id = p_batch_id;
  v_status := case when v_failed = 0 then 'completed' when v_applied = 0 then 'failed' else 'partial' end;
  update public.catalog_excel_batches
  set status = v_status,
      finished_at = now(),
      summary = summary || coalesce(case when jsonb_typeof(p_summary) = 'object' then p_summary end, '{}'::jsonb)
                || jsonb_build_object('applied', v_applied, 'failed', v_failed)
  where id = p_batch_id;
  return jsonb_build_object('status', v_status, 'applied', v_applied, 'failed', v_failed);
end;
$$;

-- ---------------------------------------------------------------------------------------------------------------
-- Write wrappers (each: one audited, all-or-nothing call)
-- ---------------------------------------------------------------------------------------------------------------

create or replace function public.catalog_excel_apply_variant_edits(p_batch_id uuid, p_label text, p_edit jsonb, p_undoes_change_id bigint default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_product uuid;
  v_before jsonb;
  v_after jsonb;
  v_result jsonb;
  v_error text;
  v_change bigint;
begin
  begin
    v_product := (p_edit ->> 'product_id')::uuid;
  exception when others then
    v_product := null;
  end;
  if v_product is null then
    raise exception 'catalog_excel_invalid: product_id is required';
  end if;
  perform public.catalog_excel_require_batch(p_batch_id, 'variant_edits', p_undoes_change_id, v_product, null);
  v_before := public.catalog_excel_product_state(v_product);
  begin
    v_result := public.apply_product_variant_edits(p_edit);
    v_after := public.catalog_excel_product_state(v_product);
  exception when others then
    v_error := sqlerrm;
  end;
  v_change := public.catalog_excel_log(p_batch_id, 'variant_edits', p_label, v_product, null, p_undoes_change_id, v_error, p_edit, v_before, v_after, v_result);
  return jsonb_build_object('ok', v_error is null, 'change_id', v_change, 'error', v_error, 'result', v_result, 'after', v_after);
end;
$$;

create or replace function public.catalog_excel_create_product(p_batch_id uuid, p_label text, p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_product uuid;
  v_after jsonb;
  v_result jsonb;
  v_error text;
  v_change bigint;
begin
  perform public.catalog_excel_require_batch(p_batch_id, 'create_product', null, null, null);
  if jsonb_typeof(p_payload -> 'products') is distinct from 'array' or jsonb_array_length(p_payload -> 'products') <> 1
     or (p_payload -> 'products' -> 0 ->> 'action') is distinct from 'Create' then
    raise exception 'catalog_excel_invalid: exactly one product with action Create is required';
  end if;
  begin
    v_result := public.apply_catalog_bulk_import_v2(p_payload);
    v_product := (v_result -> 'products' -> 0 ->> 'id')::uuid;
    if v_product is null or (select publication_status from public.products where id = v_product) is distinct from 'draft' then
      raise exception 'catalog_excel_create_unexpected: the new product was not created as a Draft';
    end if;
    v_after := public.catalog_excel_product_state(v_product);
  exception when others then
    v_error := sqlerrm;
    v_product := null;
  end;
  v_change := public.catalog_excel_log(p_batch_id, 'create_product', p_label, v_product, null, null, v_error, p_payload, null, v_after, v_result);
  return jsonb_build_object('ok', v_error is null, 'change_id', v_change, 'error', v_error, 'product_id', v_product, 'after', v_after);
end;
$$;

create or replace function public.catalog_excel_set_publication(
  p_batch_id uuid, p_label text, p_product_id uuid, p_from text, p_to text, p_undoes_change_id bigint default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_now text;
  v_before jsonb;
  v_after jsonb;
  v_error text;
  v_change bigint;
  v_request jsonb := jsonb_build_object('product_id', p_product_id, 'from', p_from, 'to', p_to);
begin
  perform public.catalog_excel_require_batch(p_batch_id, 'publication', p_undoes_change_id, p_product_id, null);
  if p_product_id is null or p_from not in ('draft', 'published') or p_to not in ('draft', 'published') or p_from = p_to then
    raise exception 'catalog_excel_invalid: publication changes are Draft <-> Published only';
  end if;
  v_before := public.catalog_excel_product_state(p_product_id);
  begin
    select publication_status::text into v_now from public.products where id = p_product_id and data_class = 'real' for update nowait;
    if not found then
      raise exception 'catalog_excel_not_found: product not found in the real catalog';
    end if;
    if v_now <> p_from then
      raise exception 'catalog_excel_changed_since_load: the product is now %, not % — download a fresh catalogue', v_now, p_from;
    end if;
    -- The existing products_enforce_publication trigger validates publishing exactly as everywhere else.
    update public.products set publication_status = p_to::public.product_publication_status where id = p_product_id;
    v_after := public.catalog_excel_product_state(p_product_id);
  exception
    when lock_not_available then
      v_error := 'catalog_excel_busy: this product is being changed right now; nothing was saved, try again';
    when others then
      v_error := sqlerrm;
  end;
  v_change := public.catalog_excel_log(p_batch_id, 'publication', p_label, p_product_id, null, p_undoes_change_id, v_error, v_request, v_before, v_after, null);
  return jsonb_build_object('ok', v_error is null, 'change_id', v_change, 'error', v_error, 'after', v_after);
end;
$$;

create or replace function public.catalog_excel_create_brand(p_batch_id uuid, p_label text, p_name text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_name text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
  v_slug text;
  v_brand uuid;
  v_after jsonb;
  v_error text;
  v_change bigint;
begin
  perform public.catalog_excel_require_batch(p_batch_id, 'create_brand', null, null, null);
  if char_length(v_name) not between 1 and 80 or v_name ~ '[[:cntrl:]]' then
    raise exception 'catalog_excel_invalid: a brand name of 1 to 80 characters is required';
  end if;
  -- Same web-address rule as catalogSlug() in src/lib/catalogSheet.ts ("+" becomes "plus").
  v_slug := btrim(regexp_replace(lower(replace(v_name, '+', ' plus ')), '[^a-z0-9]+', '-', 'g'), '-');
  if v_slug = '' then
    raise exception 'catalog_excel_invalid: the brand name must contain letters or digits';
  end if;
  begin
    if exists (select 1 from public.brands where lower(btrim(name)) = lower(v_name) or slug = v_slug) then
      raise exception 'catalog_excel_brand_exists: a brand named "%" (or with the web address "%") already exists — activate or rename it in Catalog', v_name, v_slug;
    end if;
    insert into public.brands (name, slug, is_active, data_class) values (v_name, v_slug, true, 'real') returning id into v_brand;
    select to_jsonb(b) into v_after from public.brands b where b.id = v_brand;
  exception when others then
    v_error := sqlerrm;
    v_brand := null;
  end;
  v_change := public.catalog_excel_log(p_batch_id, 'create_brand', p_label, null, v_brand, null, v_error, jsonb_build_object('name', v_name), null, v_after, null);
  return jsonb_build_object('ok', v_error is null, 'change_id', v_change, 'error', v_error, 'brand_id', v_brand, 'name', v_name);
end;
$$;

create or replace function public.catalog_excel_deactivate_brand(p_batch_id uuid, p_label text, p_brand_id uuid, p_undoes_change_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_before jsonb;
  v_after jsonb;
  v_error text;
  v_change bigint;
begin
  perform public.catalog_excel_require_batch(p_batch_id, 'deactivate_brand', p_undoes_change_id, null, p_brand_id);
  select to_jsonb(b) into v_before from public.brands b where b.id = p_brand_id;
  begin
    if exists (select 1 from public.products where brand_id = p_brand_id and publication_status = 'published') then
      raise exception 'catalog_excel_brand_in_use: published products use this brand; unpublish them first';
    end if;
    update public.brands set is_active = false where id = p_brand_id and data_class = 'real';
    if not found then
      raise exception 'catalog_excel_not_found: brand not found';
    end if;
    select to_jsonb(b) into v_after from public.brands b where b.id = p_brand_id;
  exception when others then
    v_error := sqlerrm;
  end;
  v_change := public.catalog_excel_log(p_batch_id, 'deactivate_brand', p_label, null, p_brand_id, p_undoes_change_id, v_error, jsonb_build_object('brand_id', p_brand_id), v_before, v_after, null);
  return jsonb_build_object('ok', v_error is null, 'change_id', v_change, 'error', v_error);
end;
$$;

revoke all on function public.catalog_excel_start_batch(text, text, jsonb, uuid) from public, anon;
revoke all on function public.catalog_excel_finish_batch(uuid, jsonb) from public, anon;
revoke all on function public.catalog_excel_apply_variant_edits(uuid, text, jsonb, bigint) from public, anon;
revoke all on function public.catalog_excel_create_product(uuid, text, jsonb) from public, anon;
revoke all on function public.catalog_excel_set_publication(uuid, text, uuid, text, text, bigint) from public, anon;
revoke all on function public.catalog_excel_create_brand(uuid, text, text) from public, anon;
revoke all on function public.catalog_excel_deactivate_brand(uuid, text, uuid, bigint) from public, anon;
grant execute on function public.catalog_excel_start_batch(text, text, jsonb, uuid) to authenticated;
grant execute on function public.catalog_excel_finish_batch(uuid, jsonb) to authenticated;
grant execute on function public.catalog_excel_apply_variant_edits(uuid, text, jsonb, bigint) to authenticated;
grant execute on function public.catalog_excel_create_product(uuid, text, jsonb) to authenticated;
grant execute on function public.catalog_excel_set_publication(uuid, text, uuid, text, text, bigint) to authenticated;
grant execute on function public.catalog_excel_create_brand(uuid, text, text) to authenticated;
grant execute on function public.catalog_excel_deactivate_brand(uuid, text, uuid, bigint) to authenticated;

comment on function public.catalog_excel_apply_variant_edits(uuid, text, jsonb, bigint) is
  'Catalogue Excel: one audited call of apply_product_variant_edits (unchanged rules). Owner only; failure = nothing written, failure recorded.';
comment on function public.catalog_excel_create_product(uuid, text, jsonb) is
  'Catalogue Excel: one audited apply_catalog_bulk_import_v2 Create (one product, always Draft). Owner only.';
comment on function public.catalog_excel_set_publication(uuid, text, uuid, text, text, bigint) is
  'Catalogue Excel: one audited Draft <-> Published change, refused when the status changed since download; publishing still validated by products_enforce_publication. Owner only.';
comment on function public.catalog_excel_create_brand(uuid, text, text) is
  'Catalogue Excel: one audited new real, active brand; refused when the name or web address already exists. Owner only.';
comment on function public.catalog_excel_deactivate_brand(uuid, text, uuid, bigint) is
  'Catalogue Excel Undo only: deactivates a brand this tool created (never deletes); refused while published products use it. Owner only.';

commit;
