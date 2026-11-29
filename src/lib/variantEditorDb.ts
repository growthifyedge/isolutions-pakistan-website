/**
 * Supabase adapter for variantEditor.ts. The ONLY write is one call to public.apply_product_variant_edits (Owner only,
 * all or nothing, verified by the server). Everything else is a read; the browser never writes a table directly.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import type { EditPayload, EditorVariant } from "./variantEditor.ts";

export class VariantSaveError extends Error {
  /** false = the server refused (nothing saved); "unknown" = no answer (may or may not be saved). */
  readonly saved: false | "unknown";
  constructor(message: string, saved: false | "unknown") {
    super(message);
    this.name = "VariantSaveError";
    this.saved = saved;
  }
}

const VARIANT_COLUMNS = "id,product_id,sku,ram_display,storage_display,color_finish,price_minor,compare_at_price_minor,pta_status,condition,warranty_override,delivery_scope,is_active,sort_order";

type VariantRow = {
  id: unknown;
  product_id?: unknown;
  sku: unknown;
  ram_display: string | null;
  storage_display: string | null;
  color_finish: string | null;
  price_minor: unknown;
  compare_at_price_minor: unknown;
  pta_status: unknown;
  condition: unknown;
  warranty_override: string | null;
  delivery_scope: string | null;
  is_active: unknown;
};

/** One loaded variant row + its stock → the editor's variant (the exact "expected" state the server compares). */
const toEditorVariant = (row: VariantRow, onHand: ReadonlyMap<string, number>): EditorVariant => ({
  id: String(row.id),
  sku: String(row.sku),
  ram_display: row.ram_display ?? null,
  storage_display: row.storage_display ?? null,
  color_finish: row.color_finish ?? null,
  price_minor: Number(row.price_minor),
  compare_at_price_minor: row.compare_at_price_minor === null ? null : Number(row.compare_at_price_minor),
  pta_status: String(row.pta_status),
  condition: String(row.condition),
  warranty_override: row.warranty_override ?? null,
  delivery_scope: row.delivery_scope ?? null,
  is_active: Boolean(row.is_active),
  stock: onHand.get(String(row.id)) ?? 0,
});

export async function readEditorVariants(client: SupabaseClient, productId: string): Promise<EditorVariant[]> {
  const [variants, stock] = await Promise.all([
    client.from("product_variants").select(VARIANT_COLUMNS).eq("product_id", productId).order("sort_order").order("sku"),
    client.from("admin_variant_inventory").select("variant_id,quantity_on_hand").eq("product_id", productId),
  ]);
  if (variants.error) throw new Error(`Could not read the variants: ${variants.error.message}`);
  if (stock.error) throw new Error(`Could not read the stock: ${stock.error.message}`);
  const onHand = new Map((stock.data ?? []).map((row) => [String(row.variant_id), Number(row.quantity_on_hand)]));
  return ((variants.data ?? []) as VariantRow[]).map((row) => toEditorVariant(row, onHand));
}

/** The editor variants of several products at once (Quick Stock Edit), keyed by product id; same mapping and order as above. */
export async function readEditorVariantsForProducts(client: SupabaseClient, productIds: readonly string[]): Promise<Map<string, EditorVariant[]>> {
  const out = new Map<string, EditorVariant[]>(productIds.map((id) => [id, []]));
  for (let at = 0; at < productIds.length; at += 50) {
    const chunk = productIds.slice(at, at + 50);
    const [variants, stock] = await Promise.all([
      client.from("product_variants").select(VARIANT_COLUMNS).in("product_id", chunk).order("sort_order").order("sku"),
      client.from("admin_variant_inventory").select("variant_id,quantity_on_hand").in("product_id", chunk),
    ]);
    if (variants.error) throw new Error(`Could not read the variants: ${variants.error.message}`);
    if (stock.error) throw new Error(`Could not read the stock: ${stock.error.message}`);
    const onHand = new Map((stock.data ?? []).map((row) => [String(row.variant_id), Number(row.quantity_on_hand)]));
    for (const row of (variants.data ?? []) as VariantRow[]) out.get(String(row.product_id))?.push(toEditorVariant(row, onHand));
  }
  return out;
}

/** Every stored colour name of the real catalog (one entry per variant, for the colour list). Read only. */
export async function readCatalogColourNames(client: SupabaseClient): Promise<string[]> {
  const names: string[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await client
      .from("product_variants")
      .select("color_finish,products!inner(data_class)")
      .eq("products.data_class", "real")
      .not("color_finish", "is", null)
      .order("id")
      .range(from, from + 999);
    if (error) throw new Error(`Could not read the catalog colours: ${error.message}`);
    for (const row of data ?? []) if (row.color_finish) names.push(String(row.color_finish));
    if ((data ?? []).length < 1000) return names;
  }
}

/** True only for the active Owner profile (the server checks this again on every save). */
export async function readIsOwner(client: SupabaseClient): Promise<boolean> {
  const { data, error } = await client.rpc("is_site_owner");
  return !error && data === true;
}

export async function saveVariantEdits(client: SupabaseClient, payload: EditPayload): Promise<unknown> {
  let response: { data: unknown; error: { message: string } | null };
  try {
    response = await client.rpc("apply_product_variant_edits", { p_edit: payload });
  } catch (problem) {
    throw new VariantSaveError(`No answer from the website (${problem instanceof Error ? problem.message : String(problem)})`, "unknown");
  }
  if (response.error) {
    if (/Failed to fetch|NetworkError|fetch failed/i.test(response.error.message)) throw new VariantSaveError(`No answer from the website (${response.error.message})`, "unknown");
    throw new VariantSaveError(response.error.message, false);
  }
  return response.data;
}
