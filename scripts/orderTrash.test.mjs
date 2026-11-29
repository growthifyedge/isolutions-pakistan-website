import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  isTrashed,
  moveOrderToTrash,
  permanentDeleteEligibility,
  permanentlyDeleteOrder,
  restoreOrderFromTrash,
  splitByTrash,
  trashEligibility,
  trashErrorMessage,
} from "../src/lib/orderTrash.ts";

const text = (path) => readFileSync(new URL(path, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const order = (status, extra = {}) => ({ id: `o-${status}`, order_number: `ISP-${status}`, status, ...extra });

test("Move to Trash: only Cancelled or Completed, not already trashed, no open vendor part", () => {
  assert.equal(trashEligibility(order("cancelled")).ok, true);
  assert.equal(trashEligibility(order("completed")).ok, true);
  for (const status of ["new", "confirmed", "processing", "in_transit"]) {
    const result = trashEligibility(order(status));
    assert.equal(result.ok, false, status);
    assert.match(result.reason, /Cancel the order first/);
  }
  assert.equal(trashEligibility(order("cancelled", { trashed_at: "2026-11-29T10:00:00Z" })).ok, false);
  assert.equal(trashEligibility(order("completed", { order_fulfilments: [{ status: "in_transit" }] })).ok, false);
  assert.equal(trashEligibility(order("completed", { order_fulfilments: [{ status: "completed" }, { status: "cancelled" }] })).ok, true);
});

test("Permanent Delete: Owner only, in Trash, Cancelled only (Completed stays as a sales record)", () => {
  const trashedCancelled = order("cancelled", { trashed_at: "2026-11-29T10:00:00Z" });
  assert.equal(permanentDeleteEligibility(trashedCancelled, true).ok, true);
  assert.match(permanentDeleteEligibility(trashedCancelled, false).reason, /Only the Owner/);
  assert.match(permanentDeleteEligibility(order("cancelled"), true).reason, /Move the order to Trash first/);
  assert.match(permanentDeleteEligibility(order("completed", { trashed_at: "x" }), true).reason, /Completed orders stay as sales records/);
});

test("Active / Trash split; before the migration everything is Active", () => {
  const rows = [order("new"), order("cancelled", { trashed_at: "t" }), order("completed", { trashed_at: null }), order("completed")];
  const { active, trash } = splitByTrash(rows);
  assert.equal(active.length, 3);
  assert.deepEqual(trash.map((row) => row.status), ["cancelled"]);
  assert.equal(isTrashed({}), false);
});

test("server errors become readable messages; missing migration is explained", () => {
  assert.match(trashErrorMessage({ message: "order_not_final" }), /Cancel the order first\. \(order_not_final\)/);
  assert.match(trashErrorMessage({ message: "owner_required" }), /Only the Owner/);
  assert.match(trashErrorMessage({ message: "order_stock_not_restored" }), /stock has not been fully returned/);
  assert.match(trashErrorMessage({ message: "Could not find the function public.admin_trash_order" }), /202611300001 not applied/);
  assert.equal(trashErrorMessage({ message: "something else" }), "something else");
});

test("RPC adapters: exact functions and arguments; success only when the server confirms", async () => {
  const calls = [];
  const client = (data, error = null) => ({ rpc: async (fn, args) => { calls.push([fn, args]); return { data, error }; } });
  assert.deepEqual(await moveOrderToTrash(client({ trashed: true }), "o1", "  duplicate  "), { ok: true });
  assert.deepEqual(calls.at(-1), ["admin_trash_order", { p_order_id: "o1", p_reason: "duplicate" }]);
  await moveOrderToTrash(client({ trashed: true }), "o1", "   ");
  assert.equal(calls.at(-1)[1].p_reason, null);
  assert.deepEqual(await restoreOrderFromTrash(client({ restored: true }), "o2"), { ok: true });
  assert.deepEqual(calls.at(-1), ["admin_restore_order", { p_order_id: "o2" }]);
  assert.deepEqual(await permanentlyDeleteOrder(client({ deleted: true }), { id: "o3", order_number: "ISP-ORD-000003" }, true), { ok: true });
  assert.deepEqual(calls.at(-1), ["owner_permanently_delete_order", { p_order_id: "o3", p_order_number: "ISP-ORD-000003", p_acknowledged: true }]);
  assert.equal((await restoreOrderFromTrash(client(null), "o2")).ok, false, "no confirmation = failure");
  const failed = await moveOrderToTrash(client(null, { message: "order_not_final" }), "o1", "");
  assert.equal(failed.ok, false);
  assert.match(failed.message, /order_not_final/);
});

test("migration: soft delete, guards, Owner-only delete with snapshot, stock movements never deleted", () => {
  const sql = text("../supabase/migrations/202611300001_order_trash.sql");
  assert.match(sql, /add column if not exists trashed_at timestamptz/);
  assert.match(sql, /check \(event in \('status_changed', 'released', 'item_reassigned', 'trashed', 'restored'\)\)/);
  // Trash: Owner/Admin, final statuses only, status untouched.
  const trash = sql.match(/function public\.admin_trash_order[\s\S]*?\n\$\$;/)[0];
  assert.match(trash, /is_catalog_admin\(\)/);
  assert.match(trash, /v_order\.status not in \('cancelled', 'completed'\)/);
  assert.match(trash, /order_has_open_fulfilments/);
  assert.doesNotMatch(trash, /set status|status =/i, "trash never changes the status");
  assert.doesNotMatch(trash, /inventory_movements/, "trash never touches stock");
  // Restore: clears only the trash columns.
  const restore = sql.match(/function public\.admin_restore_order[\s\S]*?\n\$\$;/)[0];
  assert.match(restore, /update public\.orders set trashed_at = null, trashed_by = null, trash_reason = null where id = p_order_id/);
  assert.doesNotMatch(restore, /inventory_movements/);
  // Permanent delete: Owner, acknowledgement, number match, trashed + cancelled, stock returned, no coupon, no email in flight.
  const del = sql.match(/function public\.owner_permanently_delete_order[\s\S]*?\n\$\$;/)[0];
  for (const guard of ["is_catalog_owner()", "acknowledgement_required", "order_number_mismatch", "order_not_in_trash",
    "only_cancelled_orders_can_be_deleted", "order_stock_not_restored", "order_has_coupon_redemption", "order_notification_in_progress"]) {
    assert.ok(del.includes(guard), guard);
  }
  assert.ok(del.indexOf("insert into public.order_deletion_log") < del.indexOf("delete from public.orders"), "snapshot written before delete");
  assert.doesNotMatch(del, /delete from public\.inventory_movements|delete from public\.coupon_redemptions/, "stock and coupon records are never deleted");
  // Append-only log, Owner-readable only.
  assert.match(sql, /create trigger order_deletion_log_append_only before update or delete on public\.order_deletion_log/);
  assert.match(sql, /create policy order_deletion_log_owner_select[\s\S]*?is_catalog_owner\(\)/);
  // Direct writes to the trash columns are refused; a trashed order cannot change.
  assert.match(sql, /order_trash_function_required/);
  assert.match(sql, /\(to_jsonb\(new\) - 'updated_at'\) is distinct from \(to_jsonb\(old\) - 'updated_at'\)/);
  assert.match(sql, /create trigger order_fulfilments_guard_trash before insert or update on public\.order_fulfilments/);
  // Staff and email jobs skip trashed orders.
  assert.match(sql, /where f\.vendor_id = v_vendor and o\.trashed_at is null/);
  assert.equal((sql.match(/and not exists \(select 1 from public\.orders o where o\.id = n\.order_id and o\.trashed_at is not null\)/g) ?? []).length, 3);
  // Execute rights: signed-in users only (the functions check roles), never anon.
  assert.match(sql, /revoke all on function public\.owner_permanently_delete_order\(uuid, text, boolean\) from public, anon;/);
});

test("Admin Orders: Active / Trash tabs, dialogs without typed phrases, checkbox for Permanent Delete", () => {
  const page = text("../src/admin/AdminOrders.tsx");
  assert.match(page, /role="tablist" aria-label="Order views"/);
  assert.match(page, /onClick=\{\(\) => switchView\("trash"\)\}/);
  assert.match(page, /const viewOrders = view === "trash" \? split\.trash : split\.active;/);
  assert.match(page, /\{view === "active" && checkedOrders\.length \? <div className="ao-bulkbar"/, "no bulk status changes in Trash");
  assert.match(page, /disabled=\{saving \|\| \(trashDialog === "delete" && !deleteAcknowledged\)\}/);
  assert.match(page, /I understand this permanently deletes \{selected\.order_number\} and cannot be undone\./);
  assert.match(page, /\{isOwner \? <button type="button" className="ao-apply danger"/, "Permanent Delete shown to the Owner only");
  assert.match(page, /if \(!supabase \|\| !selected \|\| !trashDialog \|\| trashRunning\.current\) return;/, "single-run latch");
  assert.doesNotMatch(page, /Type (DELETE|TRASH|RESTORE)/i, "no typed phrases");
  const dashboard = text("../src/admin/AdminDashboard.tsx");
  assert.equal((dashboard.match(/\.is\("trashed_at", null\)/g) ?? []).length, 4, "dashboard counts and recent orders exclude Trash");
});
