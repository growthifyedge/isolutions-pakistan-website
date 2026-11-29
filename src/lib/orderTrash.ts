// Orders Trash / Restore / Permanent Delete (Owner-approved 2026-11-29; migration 202611300001_order_trash).
// UI rules mirror the server functions, which are the only way to write (and re-check everything):
//   admin_trash_order · admin_restore_order · owner_permanently_delete_order.
// Moving to Trash never changes the order status, stock or money; Restore brings back the original status.
import type { OrderStatus } from "./orderRules.ts";

export type TrashableOrder = {
  id: string;
  order_number: string;
  status: OrderStatus;
  trashed_at?: string | null;
  order_fulfilments?: { status: string }[];
};

export const TRASHABLE_STATUSES: readonly OrderStatus[] = ["cancelled", "completed"];
const OPEN_PART_STATUSES = new Set(["confirmed", "processing", "in_transit"]);

export const isTrashed = (order: Pick<TrashableOrder, "trashed_at">) => Boolean(order.trashed_at);

/** Move to Trash: Cancelled or Completed, not already in Trash, no vendor part still open. */
export function trashEligibility(order: TrashableOrder): { ok: true } | { ok: false; reason: string } {
  if (isTrashed(order)) return { ok: false, reason: "This order is already in Trash." };
  if (!TRASHABLE_STATUSES.includes(order.status)) {
    return { ok: false, reason: "Only Cancelled or Completed orders can be moved to Trash. Cancel the order first." };
  }
  if ((order.order_fulfilments ?? []).some((part) => OPEN_PART_STATUSES.has(part.status))) {
    return { ok: false, reason: "A vendor part of this order is still open." };
  }
  return { ok: true };
}

/** Permanent Delete: Owner only, order in Trash and Cancelled (the server also checks stock, coupons and emails). */
export function permanentDeleteEligibility(order: TrashableOrder, isOwner: boolean): { ok: true } | { ok: false; reason: string } {
  if (!isOwner) return { ok: false, reason: "Only the Owner can permanently delete orders." };
  if (!isTrashed(order)) return { ok: false, reason: "Move the order to Trash first." };
  if (order.status !== "cancelled") {
    return { ok: false, reason: "Only Cancelled orders can be permanently deleted. Completed orders stay as sales records." };
  }
  return { ok: true };
}

/** Active / Trash tab split (before the migration no order has trashed_at, so everything is Active). */
export function splitByTrash<T extends Pick<TrashableOrder, "trashed_at">>(orders: readonly T[]) {
  const active: T[] = [];
  const trash: T[] = [];
  for (const order of orders) (isTrashed(order) ? trash : active).push(order);
  return { active, trash };
}

const SERVER_MESSAGES: Record<string, string> = {
  catalog_admin_required: "Only the Owner or an Admin can do this.",
  owner_required: "Only the Owner can permanently delete orders.",
  acknowledgement_required: "Tick the confirmation box first.",
  order_not_found: "This order no longer exists. Refresh the list.",
  order_number_mismatch: "The order changed. Refresh and try again.",
  order_already_in_trash: "This order is already in Trash.",
  order_not_in_trash: "This order is not in Trash. Refresh the list.",
  order_not_final: "Only Cancelled or Completed orders can be moved to Trash. Cancel the order first.",
  order_has_open_fulfilments: "A vendor part of this order is still open.",
  trash_reason_too_long: "The reason can be at most 500 characters.",
  only_cancelled_orders_can_be_deleted: "Only Cancelled orders can be permanently deleted.",
  order_stock_not_restored: "This order's stock has not been fully returned, so it cannot be deleted.",
  order_has_coupon_redemption: "This order used a coupon, so it cannot be permanently deleted.",
  order_notification_in_progress: "An email for this order is still being sent. Try again later.",
  order_in_trash: "This order is in Trash; restore it first.",
};

/** Readable message for a server error (the stable message code is shown in brackets). */
export function trashErrorMessage(error: { message?: string } | null | undefined) {
  const code = String(error?.message ?? "").trim();
  if (!code) return "The request failed. Refresh and try again.";
  if (/could not find the function|schema cache/i.test(code)) {
    return "Order Trash is not available yet (database migration 202611300001 not applied).";
  }
  return SERVER_MESSAGES[code] ? `${SERVER_MESSAGES[code]} (${code})` : code;
}

type RpcClient = {
  rpc: (fn: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown; error: { message?: string } | null }>;
};
export type TrashResult = { ok: true } | { ok: false; message: string };

const run = async (client: RpcClient, fn: string, args: Record<string, unknown>, expectKey: string): Promise<TrashResult> => {
  const { data, error } = await client.rpc(fn, args);
  if (error) return { ok: false, message: trashErrorMessage(error) };
  // Success only when the server confirms it (never assumed).
  if (!data || typeof data !== "object" || (data as Record<string, unknown>)[expectKey] !== true) {
    return { ok: false, message: "The server did not confirm the change. Refresh and check the order." };
  }
  return { ok: true };
};

export const moveOrderToTrash = (client: RpcClient, orderId: string, reason: string) =>
  run(client, "admin_trash_order", { p_order_id: orderId, p_reason: reason.trim() || null }, "trashed");

export const restoreOrderFromTrash = (client: RpcClient, orderId: string) =>
  run(client, "admin_restore_order", { p_order_id: orderId }, "restored");

export const permanentlyDeleteOrder = (client: RpcClient, order: Pick<TrashableOrder, "id" | "order_number">, acknowledged: boolean) =>
  run(client, "owner_permanently_delete_order", { p_order_id: order.id, p_order_number: order.order_number, p_acknowledged: acknowledged }, "deleted");

// ---- Bulk actions (Owner-approved 2026-11-29): the same per-order rules and server functions, one order at a time. ----

export type BulkTrashKind = "trash" | "restore" | "delete";
type Eligibility = { ok: true } | { ok: false; reason: string };

/** Restore: only orders that are in Trash. */
export function restoreEligibility(order: TrashableOrder): Eligibility {
  return isTrashed(order) ? { ok: true } : { ok: false, reason: "This order is not in Trash." };
}

export const bulkTrashEligibility = (order: TrashableOrder, kind: BulkTrashKind, isOwner: boolean): Eligibility =>
  kind === "trash" ? trashEligibility(order) : kind === "restore" ? restoreEligibility(order) : permanentDeleteEligibility(order, isOwner);

export type BulkTrashPlan<T> = { eligible: T[]; skipped: { order: T; reason: string }[] };

/** Splits a selection into orders the action will be sent for and orders skipped (with the reason), before confirmation. */
export function planBulkTrash<T extends TrashableOrder>(orders: readonly T[], kind: BulkTrashKind, isOwner: boolean): BulkTrashPlan<T> {
  const plan: BulkTrashPlan<T> = { eligible: [], skipped: [] };
  for (const order of orders) {
    const check = bulkTrashEligibility(order, kind, isOwner);
    if (check.ok) plan.eligible.push(order); else plan.skipped.push({ order, reason: check.reason });
  }
  return plan;
}

export type BulkTrashOutcome<T> = { succeeded: T[]; failed: { order: T; message: string }[] };

/**
 * Sends the action for each eligible order, one at a time, through the same server function as the single action
 * (the server re-checks every rule). One order failing never stops the others; each result is reported.
 */
export async function runBulkTrash<T extends TrashableOrder>(
  client: RpcClient,
  kind: BulkTrashKind,
  orders: readonly T[],
  options: { reason?: string; acknowledged?: boolean; onProgress?: (done: number, total: number) => void } = {},
): Promise<BulkTrashOutcome<T>> {
  const outcome: BulkTrashOutcome<T> = { succeeded: [], failed: [] };
  if (kind === "delete" && options.acknowledged !== true) {
    return { succeeded: [], failed: orders.map((order) => ({ order, message: trashErrorMessage({ message: "acknowledgement_required" }) })) };
  }
  for (let index = 0; index < orders.length; index += 1) {
    const order = orders[index];
    let result: TrashResult;
    try {
      result = kind === "trash"
        ? await moveOrderToTrash(client, order.id, options.reason ?? "")
        : kind === "restore"
          ? await restoreOrderFromTrash(client, order.id)
          : await permanentlyDeleteOrder(client, order, true);
    } catch (error) {
      result = { ok: false, message: error instanceof Error ? error.message : "The request failed." };
    }
    if (result.ok) outcome.succeeded.push(order); else outcome.failed.push({ order, message: result.message });
    options.onProgress?.(index + 1, orders.length);
  }
  return outcome;
}
