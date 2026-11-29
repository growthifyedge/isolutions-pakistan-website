-- Orders: Trash / Restore / Permanent Delete (Owner-approved 2026-11-29; DEV first).
--
-- Design (soft delete):
--   * Move to Trash  — Owner/Admin; only Cancelled or Completed orders with no open vendor part. The order's status is
--                      NEVER changed, so stock and money are untouched (cancelling already returned the stock).
--   * Restore        — Owner/Admin; clears the Trash fields, so the order is back with exactly its original status.
--   * Permanent Delete — Owner only; only a Cancelled order that is in Trash, whose stock is fully returned, with no
--                      coupon redemption and no email still pending/sending, after an explicit acknowledgement.
--                      A full snapshot is written to the append-only order_deletion_log first; the order and its own
--                      rows are then removed in the same transaction. inventory_movements are NEVER deleted (their
--                      'order:<id>' text reference stays), so stock history and current stock remain correct.
--   * While an order is in Trash nothing else may change it (status, release, vendor parts, items), staff/vendor
--     screens do not show it, and no email job for it is claimed. There is no automatic Trash cleanup.
--   * The Trash columns can only be written by these functions (session flag), never by a direct Admin update.

begin;

-- ---- 1. Trash columns ------------------------------------------------------------------------------------------------
alter table public.orders
  add column if not exists trashed_at timestamptz,
  add column if not exists trashed_by uuid references auth.users(id) on delete set null,
  add column if not exists trash_reason text;
alter table public.orders drop constraint if exists orders_trash_reason_length;
alter table public.orders add constraint orders_trash_reason_length check (trash_reason is null or char_length(trash_reason) <= 500);
alter table public.orders drop constraint if exists orders_trash_consistent;
alter table public.orders add constraint orders_trash_consistent check (trashed_at is not null or (trashed_by is null and trash_reason is null));
create index if not exists orders_trashed_idx on public.orders (trashed_at desc) where trashed_at is not null;
comment on column public.orders.trashed_at is 'Set = order is in Trash (hidden from active views). Status is unchanged; Restore clears it.';

-- ---- 2. History events -----------------------------------------------------------------------------------------------
alter table public.order_status_events drop constraint if exists order_status_events_event_check;
alter table public.order_status_events add constraint order_status_events_event_check
  check (event in ('status_changed', 'released', 'item_reassigned', 'trashed', 'restored'));

-- ---- 3. Permanent deletion audit (append-only, Owner-readable) ------------------------------------------------------
create table if not exists public.order_deletion_log (
  id bigint generated always as identity primary key,
  order_id uuid not null,
  order_number text not null,
  order_status text not null,
  order_created_at timestamptz not null,
  total_minor bigint not null,
  payment_method text not null,
  trashed_at timestamptz,
  trashed_by uuid,
  trash_reason text,
  stock_reference text not null,
  deleted_at timestamptz not null default now(),
  deleted_by uuid references auth.users(id) on delete set null,
  snapshot jsonb not null
);
comment on table public.order_deletion_log is
  'Permanent order deletions: full snapshot (order, items, vendor parts, history, stock movements). Append-only; written only by owner_permanently_delete_order.';
alter table public.order_deletion_log enable row level security;
revoke all on public.order_deletion_log from anon, authenticated;
grant select on public.order_deletion_log to authenticated;
drop policy if exists order_deletion_log_owner_select on public.order_deletion_log;
create policy order_deletion_log_owner_select on public.order_deletion_log for select to authenticated
  using ((select public.is_catalog_owner()));

create or replace function public.order_deletion_log_append_only()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  raise exception using errcode = 'check_violation', message = 'order_deletion_log_is_append_only';
end;
$$;
drop trigger if exists order_deletion_log_append_only on public.order_deletion_log;
create trigger order_deletion_log_append_only before update or delete on public.order_deletion_log
  for each row execute function public.order_deletion_log_append_only();

-- ---- 4. Guards -------------------------------------------------------------------------------------------------------
-- Orders: Trash columns only through the functions below; a trashed order cannot be changed in any other way.
create or replace function public.guard_order_trash()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (new.trashed_at is distinct from old.trashed_at or new.trashed_by is distinct from old.trashed_by
      or new.trash_reason is distinct from old.trash_reason)
     and coalesce(current_setting('app.order_trash_op', true), '') <> 'on' then
    raise exception using errcode = 'insufficient_privilege', message = 'order_trash_function_required',
      detail = 'Use Move to Trash / Restore.';
  end if;
  if old.trashed_at is not null and new.trashed_at is not null
     and (to_jsonb(new) - 'updated_at') is distinct from (to_jsonb(old) - 'updated_at') then
    raise exception using errcode = 'check_violation', message = 'order_in_trash',
      detail = format('Order %s is in Trash; restore it first.', old.order_number);
  end if;
  return new;
end;
$$;
drop trigger if exists orders_guard_trash on public.orders;
create trigger orders_guard_trash before update on public.orders
  for each row execute function public.guard_order_trash();

-- Vendor parts and items of a trashed order cannot be inserted or changed.
create or replace function public.guard_trashed_order_children()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if exists (select 1 from public.orders o where o.id = new.order_id and o.trashed_at is not null) then
    raise exception using errcode = 'check_violation', message = 'order_in_trash',
      detail = 'This order is in Trash; restore it first.';
  end if;
  return new;
end;
$$;
drop trigger if exists order_fulfilments_guard_trash on public.order_fulfilments;
create trigger order_fulfilments_guard_trash before insert or update on public.order_fulfilments
  for each row execute function public.guard_trashed_order_children();
drop trigger if exists order_items_guard_trash on public.order_items;
create trigger order_items_guard_trash before update on public.order_items
  for each row execute function public.guard_trashed_order_children();

-- ---- 5. Move to Trash / Restore (Owner + Admin) ----------------------------------------------------------------------
create or replace function public.admin_trash_order(p_order_id uuid, p_reason text default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders%rowtype;
  v_role text;
begin
  if not public.is_catalog_admin() then
    raise exception using errcode = 'insufficient_privilege', message = 'catalog_admin_required';
  end if;
  select * into v_order from public.orders where id = p_order_id for update;
  if not found then raise exception using errcode = 'no_data_found', message = 'order_not_found'; end if;
  if v_order.trashed_at is not null then
    raise exception using errcode = 'check_violation', message = 'order_already_in_trash';
  end if;
  if v_order.status not in ('cancelled', 'completed') then
    raise exception using errcode = 'check_violation', message = 'order_not_final',
      detail = 'Only Cancelled or Completed orders can be moved to Trash. Cancel the order first.';
  end if;
  if exists (select 1 from public.order_fulfilments f where f.order_id = p_order_id and f.status in ('confirmed', 'processing', 'in_transit')) then
    raise exception using errcode = 'check_violation', message = 'order_has_open_fulfilments';
  end if;
  if p_reason is not null and char_length(trim(p_reason)) > 500 then
    raise exception using errcode = 'check_violation', message = 'trash_reason_too_long';
  end if;

  perform set_config('app.order_trash_op', 'on', true);
  update public.orders
  set trashed_at = now(), trashed_by = (select auth.uid()), trash_reason = nullif(trim(coalesce(p_reason, '')), '')
  where id = p_order_id;
  perform set_config('app.order_trash_op', '', true);

  select p.role::text into v_role from public.profiles p where p.id = (select auth.uid());
  insert into public.order_status_events (order_id, event, from_status, to_status, actor_id, actor_role)
  values (p_order_id, 'trashed', v_order.status, v_order.status, (select auth.uid()), v_role);

  return jsonb_build_object('order_id', p_order_id, 'order_number', v_order.order_number, 'status', v_order.status, 'trashed', true);
end;
$$;

create or replace function public.admin_restore_order(p_order_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders%rowtype;
  v_role text;
begin
  if not public.is_catalog_admin() then
    raise exception using errcode = 'insufficient_privilege', message = 'catalog_admin_required';
  end if;
  select * into v_order from public.orders where id = p_order_id for update;
  if not found then raise exception using errcode = 'no_data_found', message = 'order_not_found'; end if;
  if v_order.trashed_at is null then
    raise exception using errcode = 'check_violation', message = 'order_not_in_trash';
  end if;

  perform set_config('app.order_trash_op', 'on', true);
  update public.orders set trashed_at = null, trashed_by = null, trash_reason = null where id = p_order_id;
  perform set_config('app.order_trash_op', '', true);

  select p.role::text into v_role from public.profiles p where p.id = (select auth.uid());
  insert into public.order_status_events (order_id, event, from_status, to_status, actor_id, actor_role)
  values (p_order_id, 'restored', v_order.status, v_order.status, (select auth.uid()), v_role);

  return jsonb_build_object('order_id', p_order_id, 'order_number', v_order.order_number, 'status', v_order.status, 'restored', true);
end;
$$;

-- ---- 6. Permanent Delete (Owner only) --------------------------------------------------------------------------------
create or replace function public.owner_permanently_delete_order(p_order_id uuid, p_order_number text, p_acknowledged boolean)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders%rowtype;
  v_reference text;
  v_snapshot jsonb;
  v_log_id bigint;
begin
  if not public.is_catalog_owner() then
    raise exception using errcode = 'insufficient_privilege', message = 'owner_required';
  end if;
  if p_acknowledged is not true then
    raise exception using errcode = 'check_violation', message = 'acknowledgement_required';
  end if;
  select * into v_order from public.orders where id = p_order_id for update;
  if not found then raise exception using errcode = 'no_data_found', message = 'order_not_found'; end if;
  if v_order.order_number is distinct from p_order_number then
    raise exception using errcode = 'check_violation', message = 'order_number_mismatch';
  end if;
  if v_order.trashed_at is null then
    raise exception using errcode = 'check_violation', message = 'order_not_in_trash';
  end if;
  if v_order.status <> 'cancelled' then
    raise exception using errcode = 'check_violation', message = 'only_cancelled_orders_can_be_deleted';
  end if;
  v_reference := 'order:' || p_order_id::text;
  if exists (
    select 1 from public.inventory_movements m
    where m.reference = v_reference and m.reason in ('sale', 'return')
    group by m.variant_id having sum(m.quantity_delta) <> 0
  ) then
    raise exception using errcode = 'check_violation', message = 'order_stock_not_restored';
  end if;
  if exists (select 1 from public.coupon_redemptions r where r.order_id = p_order_id) then
    raise exception using errcode = 'check_violation', message = 'order_has_coupon_redemption';
  end if;
  if exists (select 1 from public.admin_order_notifications n where n.order_id = p_order_id and n.status in ('pending', 'sending'))
     or exists (select 1 from public.vendor_order_notifications n where n.order_id = p_order_id and n.status in ('pending', 'sending')) then
    raise exception using errcode = 'check_violation', message = 'order_notification_in_progress';
  end if;

  v_snapshot := jsonb_build_object(
    'order', to_jsonb(v_order),
    'items', coalesce((select jsonb_agg(to_jsonb(oi) order by oi.created_at, oi.id) from public.order_items oi where oi.order_id = p_order_id), '[]'::jsonb),
    'fulfilments', coalesce((select jsonb_agg(to_jsonb(f) order by f.created_at, f.id) from public.order_fulfilments f where f.order_id = p_order_id), '[]'::jsonb),
    'status_events', coalesce((select jsonb_agg(to_jsonb(e) order by e.id) from public.order_status_events e where e.order_id = p_order_id), '[]'::jsonb),
    'stock_movements', coalesce((select jsonb_agg(jsonb_build_object('id', m.id, 'variant_id', m.variant_id, 'quantity_delta', m.quantity_delta,
        'reason', m.reason, 'created_at', m.created_at) order by m.id) from public.inventory_movements m where m.reference = v_reference), '[]'::jsonb),
    'admin_notifications', coalesce((select jsonb_agg(jsonb_build_object('id', n.id, 'status', n.status, 'attempts', n.attempts, 'created_at', n.created_at))
        from public.admin_order_notifications n where n.order_id = p_order_id), '[]'::jsonb),
    'vendor_notifications', coalesce((select jsonb_agg(jsonb_build_object('id', n.id, 'vendor_id', n.vendor_id, 'status', n.status, 'attempts', n.attempts, 'created_at', n.created_at))
        from public.vendor_order_notifications n where n.order_id = p_order_id), '[]'::jsonb)
  );

  insert into public.order_deletion_log (order_id, order_number, order_status, order_created_at, total_minor, payment_method,
    trashed_at, trashed_by, trash_reason, stock_reference, deleted_by, snapshot)
  values (v_order.id, v_order.order_number, v_order.status, v_order.created_at, v_order.total_minor, v_order.payment_method,
    v_order.trashed_at, v_order.trashed_by, v_order.trash_reason, v_reference, (select auth.uid()), v_snapshot)
  returning id into v_log_id;

  -- The order's own rows, children first (all reference the order with ON DELETE RESTRICT). Stock movements stay.
  delete from public.vendor_order_notifications where order_id = p_order_id;
  delete from public.admin_order_notifications where order_id = p_order_id;
  delete from public.order_fulfilment_seen s using public.order_fulfilments f where s.fulfilment_id = f.id and f.order_id = p_order_id;
  delete from public.order_status_events where order_id = p_order_id;
  delete from public.order_staff_seen where order_id = p_order_id;
  delete from public.order_items where order_id = p_order_id;
  delete from public.order_fulfilments where order_id = p_order_id;
  delete from public.orders where id = p_order_id;

  return jsonb_build_object('order_id', p_order_id, 'order_number', v_order.order_number, 'deleted', true, 'log_id', v_log_id);
end;
$$;

revoke all on function public.admin_trash_order(uuid, text) from public, anon;
revoke all on function public.admin_restore_order(uuid) from public, anon;
revoke all on function public.owner_permanently_delete_order(uuid, text, boolean) from public, anon;
grant execute on function public.admin_trash_order(uuid, text) to authenticated;
grant execute on function public.admin_restore_order(uuid) to authenticated;
grant execute on function public.owner_permanently_delete_order(uuid, text, boolean) to authenticated;

-- ---- 7. Staff / vendor workflows: trashed orders are not shown ------------------------------------------------------
create or replace function public.staff_list_fulfilments()
returns table (
  fulfilment_id uuid, order_id uuid, order_number text, status text, released_at timestamptz, updated_at timestamptz,
  order_created_at timestamptz, customer_name text, phone text, email text, city text, other_city text,
  full_delivery_address text, area_landmark text, order_notes text, payment_method text, shipping_method text,
  items jsonb, vendor_subtotal_minor bigint, is_seen boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_vendor uuid := public.current_staff_vendor();
begin
  if v_vendor is null then
    raise exception using errcode = 'insufficient_privilege', message = 'staff_access_required';
  end if;
  return query
  select f.id, o.id, o.order_number, f.status, f.released_at, f.updated_at, o.created_at,
    o.customer_name, o.phone, o.email, o.city, o.other_city, o.full_delivery_address, o.area_landmark, o.order_notes,
    o.payment_method, o.shipping_method, lines.items, lines.subtotal,
    exists (select 1 from public.order_fulfilment_seen s where s.fulfilment_id = f.id and s.staff_id = (select auth.uid()))
  from public.order_fulfilments f
  join public.orders o on o.id = f.order_id
  join lateral (
    select jsonb_agg(jsonb_build_object(
        'id', oi.id, 'product_title_snapshot', oi.product_title_snapshot, 'sku_snapshot', oi.sku_snapshot,
        'variant_attributes_snapshot', oi.variant_attributes_snapshot, 'quantity', oi.quantity,
        'unit_price_minor', oi.unit_price_minor, 'line_total_minor', oi.line_total_minor
      ) order by oi.created_at, oi.id) as items,
      sum(oi.line_total_minor)::bigint as subtotal
    from public.order_items oi
    where oi.order_id = f.order_id and oi.vendor_id = f.vendor_id
  ) lines on lines.items is not null
  where f.vendor_id = v_vendor and o.trashed_at is null
  order by f.released_at desc, f.id;
end;
$$;

create or replace function public.staff_fulfilment_history(p_fulfilment_id uuid)
returns table (id bigint, event text, from_status text, to_status text, actor_role text, created_at timestamptz)
language plpgsql
stable
security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_vendor uuid := public.current_staff_vendor();
begin
  if v_vendor is null then
    raise exception using errcode = 'insufficient_privilege', message = 'staff_access_required';
  end if;
  if not exists (
    select 1 from public.order_fulfilments f join public.orders o on o.id = f.order_id
    where f.id = p_fulfilment_id and f.vendor_id = v_vendor and o.trashed_at is null
  ) then
    raise exception using errcode = 'no_data_found', message = 'order_not_available';
  end if;
  return query
  select e.id, e.event, e.from_status, e.to_status, e.actor_role, e.created_at
  from public.order_status_events e
  where e.fulfilment_id = p_fulfilment_id and e.vendor_id = v_vendor and e.event in ('released', 'status_changed')
  order by e.id;
end;
$$;

-- ---- 8. Email jobs: never claimed for a trashed order ----------------------------------------------------------------
create or replace function public.admin_claim_admin_order_notifications(p_limit integer default 10)
returns table (id uuid, lease_id uuid, recipient text, payload jsonb, attempts integer)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  if not public.can_send_vendor_notifications() then
    raise exception using errcode = 'insufficient_privilege', message = 'catalog_admin_required';
  end if;
  return query
  with due as (
    select n.id from public.admin_order_notifications n
    where ((n.status = 'pending' and n.next_attempt_at <= now())
       or (n.status = 'sending' and n.locked_until < now()))
      and not exists (select 1 from public.orders o where o.id = n.order_id and o.trashed_at is not null)
    order by n.next_attempt_at, n.created_at
    limit greatest(1, least(coalesce(p_limit, 10), 50))
    for update skip locked
  )
  update public.admin_order_notifications n
  set status = 'sending', attempts = n.attempts + 1, lease_id = extensions.gen_random_uuid(),
      locked_until = now() + interval '5 minutes', updated_at = now()
  from due where n.id = due.id
  returning n.id, n.lease_id, n.recipient, n.payload, n.attempts;
end;
$$;

create or replace function public.admin_has_due_admin_order_notifications()
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.can_send_vendor_notifications() then
    raise exception using errcode = 'insufficient_privilege', message = 'catalog_admin_required';
  end if;
  return exists (
    select 1 from public.admin_order_notifications n
    where ((n.status = 'pending' and n.next_attempt_at <= now()) or (n.status = 'sending' and n.locked_until < now()))
      and not exists (select 1 from public.orders o where o.id = n.order_id and o.trashed_at is not null));
end;
$$;

create or replace function public.admin_claim_vendor_notifications(p_limit integer default 10)
returns table (id uuid, lease_id uuid, recipient text, payload jsonb, attempts integer)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  if not public.can_send_vendor_notifications() then
    raise exception using errcode = 'insufficient_privilege', message = 'catalog_admin_required';
  end if;
  return query
  with due as (
    select n.id from public.vendor_order_notifications n
    where ((n.status = 'pending' and n.next_attempt_at <= now())
       or (n.status = 'sending' and n.locked_until < now()))
      and not exists (select 1 from public.orders o where o.id = n.order_id and o.trashed_at is not null)
    order by n.next_attempt_at, n.created_at
    limit greatest(1, least(coalesce(p_limit, 10), 50))
    for update skip locked
  )
  update public.vendor_order_notifications n
  set status = 'sending', attempts = n.attempts + 1, lease_id = extensions.gen_random_uuid(),
      locked_until = now() + interval '5 minutes', updated_at = now()
  from due where n.id = due.id
  returning n.id, n.lease_id, n.recipient, n.payload, n.attempts;
end;
$$;

commit;
