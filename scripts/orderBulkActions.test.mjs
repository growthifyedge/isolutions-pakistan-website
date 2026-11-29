import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { planBulkTrash, restoreEligibility, runBulkTrash } from "../src/lib/orderTrash.ts";

const text = (path) => readFileSync(new URL(path, import.meta.url), "utf8").replace(/\r\n/g, "\n");
let seq = 0;
const order = (status, extra = {}) => { seq += 1; return { id: `o${seq}`, order_number: `ISP-ORD-${String(seq).padStart(6, "0")}`, status, ...extra }; };
const T = "2026-11-29T10:00:00Z";

test("plan: Move Selected to Trash keeps the single-order rules and lists skipped orders with reasons", () => {
  const rows = [order("cancelled"), order("completed"), order("new"), order("cancelled", { trashed_at: T }),
    order("completed", { order_fulfilments: [{ status: "in_transit" }] })];
  const plan = planBulkTrash(rows, "trash", true);
  assert.deepEqual(plan.eligible.map((row) => row.status), ["cancelled", "completed"]);
  assert.equal(plan.skipped.length, 3);
  assert.match(plan.skipped[0].reason, /Cancel the order first/);
  assert.match(plan.skipped[1].reason, /already in Trash/);
  assert.match(plan.skipped[2].reason, /vendor part/);
});

test("plan: Restore Selected only for trashed orders; Permanent Delete Owner-only, trashed Cancelled only", () => {
  assert.equal(restoreEligibility(order("cancelled", { trashed_at: T })).ok, true);
  assert.equal(restoreEligibility(order("cancelled")).ok, false);
  const rows = [order("cancelled", { trashed_at: T }), order("completed", { trashed_at: T }), order("cancelled")];
  assert.equal(planBulkTrash(rows, "restore", false).eligible.length, 2);
  const ownerPlan = planBulkTrash(rows, "delete", true);
  assert.equal(ownerPlan.eligible.length, 1);
  assert.match(ownerPlan.skipped[0].reason, /Completed orders stay as sales records/);
  assert.match(ownerPlan.skipped[1].reason, /Move the order to Trash first/);
  const adminPlan = planBulkTrash(rows, "delete", false);
  assert.equal(adminPlan.eligible.length, 0, "an Admin can never delete");
  assert.ok(adminPlan.skipped.every((item) => /Only the Owner/.test(item.reason)));
});

const fakeClient = (failFor = new Map()) => {
  const calls = [];
  return { calls, rpc: async (fn, args) => {
    calls.push([fn, args]);
    const code = failFor.get(args.p_order_id);
    if (code) return { data: null, error: { message: code } };
    const key = fn === "admin_trash_order" ? "trashed" : fn === "admin_restore_order" ? "restored" : "deleted";
    return { data: { [key]: true }, error: null };
  } };
};

test("run: one existing server function per order, in order; failures reported and never stop the rest", async () => {
  const rows = [order("cancelled"), order("completed"), order("cancelled")];
  const client = fakeClient(new Map([[rows[1].id, "order_has_open_fulfilments"]]));
  const progress = [];
  const outcome = await runBulkTrash(client, "trash", rows, { reason: "  duplicates ", onProgress: (done, total) => progress.push(`${done}/${total}`) });
  assert.deepEqual(client.calls.map(([fn, args]) => [fn, args.p_order_id, args.p_reason]),
    rows.map((row) => ["admin_trash_order", row.id, "duplicates"]));
  assert.deepEqual(outcome.succeeded.map((row) => row.id), [rows[0].id, rows[2].id]);
  assert.equal(outcome.failed.length, 1);
  assert.match(outcome.failed[0].message, /vendor part of this order is still open/);
  assert.deepEqual(progress, ["1/3", "2/3", "3/3"]);
});

test("run: Restore uses admin_restore_order; Permanent Delete sends the order number and acknowledgement", async () => {
  const rows = [order("cancelled", { trashed_at: T }), order("cancelled", { trashed_at: T })];
  const restore = fakeClient();
  assert.equal((await runBulkTrash(restore, "restore", rows)).succeeded.length, 2);
  assert.deepEqual(restore.calls.map(([fn]) => fn), ["admin_restore_order", "admin_restore_order"]);

  const del = fakeClient(new Map([[rows[1].id, "order_has_coupon_redemption"]]));
  const outcome = await runBulkTrash(del, "delete", rows, { acknowledged: true });
  assert.deepEqual(del.calls[0], ["owner_permanently_delete_order", { p_order_id: rows[0].id, p_order_number: rows[0].order_number, p_acknowledged: true }]);
  assert.equal(outcome.succeeded.length, 1);
  assert.match(outcome.failed[0].message, /used a coupon/);
});

test("run: Permanent Delete without the acknowledgement sends nothing", async () => {
  const client = fakeClient();
  const outcome = await runBulkTrash(client, "delete", [order("cancelled", { trashed_at: T })], { acknowledged: false });
  assert.equal(client.calls.length, 0);
  assert.equal(outcome.failed.length, 1);
  assert.match(outcome.failed[0].message, /Tick the confirmation box/);
});

test("run: a thrown network error becomes a failed order, not a crash", async () => {
  const client = { rpc: async () => { throw new Error("network down"); } };
  const outcome = await runBulkTrash(client, "restore", [order("cancelled", { trashed_at: T })]);
  assert.equal(outcome.failed[0].message, "network down");
});

test("Admin Orders: bulk bars, counts before confirmation, checkbox for delete, latches, no typed phrases", () => {
  const page = text("../src/admin/AdminOrders.tsx");
  // Active tab: Cancel Selected reuses the existing bulk cancel flow; Move Selected to Trash uses the Trash RPC.
  assert.match(page, /const openBulkCancel = \(\) => \{ setBulkStatus\("cancelled"\); setConfirmOpen\(true\); \};/);
  assert.match(page, />Cancel selected</);
  assert.match(page, /onClick=\{\(\) => openBulkTrash\("trash"\)\}/);
  // Trash tab: checkboxes enabled, Restore Selected, Owner-only Permanently Delete Selected.
  assert.doesNotMatch(page, /disabled=\{saving \|\| view === "trash"\}/, "rows selectable in Trash");
  assert.match(page, /\{view === "trash" && checkedOrders\.length \? <div className="ao-bulkbar"/);
  assert.match(page, /onClick=\{\(\) => openBulkTrash\("restore"\)\}/);
  assert.match(page, /\{isOwner \? <button type="button" className="ao-apply danger" disabled=\{saving\} onClick=\{\(\) => openBulkTrash\("delete"\)\}/);
  // Eligible / not eligible counts in both confirmation dialogs.
  assert.equal((page.match(/className="ao-bulk-counts"/g) ?? []).length, 2);
  // Delete requires the acknowledgement checkbox; duplicate submissions are latched.
  assert.match(page, /disabled=\{saving \|\| !bulkTrashPlan\.eligible\.length \|\| \(bulkTrash === "delete" && !bulkDeleteAcknowledged\)\}/);
  assert.match(page, /if \(!supabase \|\| !bulkTrash \|\| !bulkTrashPlan \|\| trashRunning\.current/);
  assert.match(page, /statusRunning\.current = true;/);
  // Results report succeeded, failed and skipped orders; failed ones stay selected.
  assert.match(page, /Succeeded \(\$\{outcome\.succeeded\.length\}\)/);
  assert.match(page, /Failed: \$\{failure\.order\.order_number\}/);
  assert.match(page, /Skipped \(\$\{planned\.skipped\.length\}\)/);
  assert.match(page, /setCheckedIds\(new Set\(outcome\.failed\.map/);
  assert.doesNotMatch(page, /Type (DELETE|TRASH|RESTORE|CANCEL)/i, "no typed phrases");
});

test("no new migration for bulk actions: only the existing Trash RPCs are called", () => {
  const lib = text("../src/lib/orderTrash.ts");
  const rpcNames = [...lib.matchAll(/run\(client, "([a-z_]+)"/g)].map((match) => match[1]).sort();
  assert.deepEqual(rpcNames, ["admin_restore_order", "admin_trash_order", "owner_permanently_delete_order"]);
});
