/**
 * Supabase adapter for catalogExcel.ts (Catalogue Excel). Reads use the signed-in session and existing RLS. The ONLY
 * writes are the Owner-only catalog_excel_* functions (migration 202612060001), each one audited, all-or-nothing call
 * that reuses the existing approved write path (apply_product_variant_edits / apply_catalog_bulk_import_v2 / the publish
 * rules). The browser never writes a table directly.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import type { CreatePayload } from "./manualProduct.ts";
import type { EditPayload } from "./variantEditor.ts";
import { readEditorVariants, readEditorVariantsForProducts } from "./variantEditorDb.ts";
import {
  NoAnswerError,
  type ApplyDeps,
  type AuditChange,
  type BrandRecord,
  type LiveCatalog,
  type LiveProduct,
  type ProductState,
  type PublicationStatus,
  type UndoDeps,
  type WrapperResult,
} from "./catalogExcel.ts";

const PAGE = 1000;

type ProductRow = {
  id: string;
  title: string;
  slug: string;
  publication_status: PublicationStatus;
  brand_id: string | null;
  brand: { name: string } | { name: string }[] | null;
  category: { slug: string } | { slug: string }[] | null;
};
const one = <T,>(value: T | T[] | null): T | null => (Array.isArray(value) ? value[0] ?? null : value);
const toProduct = (row: ProductRow): Omit<LiveProduct, "variants"> => ({
  id: row.id,
  title: row.title,
  slug: row.slug,
  brandId: row.brand_id,
  brandName: one(row.brand)?.name ?? null,
  categorySlug: one(row.category)?.slug ?? null,
  publicationStatus: row.publication_status,
});
const PRODUCT_COLUMNS = "id,title,slug,publication_status,brand_id,brand:brands(name),category:categories(slug)";

/** Every real product with its variants and stock, and every brand (Owner / Admin read). */
export async function loadLiveCatalog(client: SupabaseClient): Promise<LiveCatalog> {
  const rows: ProductRow[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await client.from("products").select(PRODUCT_COLUMNS).eq("data_class", "real").order("id").range(from, from + PAGE - 1);
    if (error) throw new Error(`Could not read the products: ${error.message}`);
    rows.push(...((data ?? []) as unknown as ProductRow[]));
    if (!data || data.length < PAGE) break;
  }
  const variants = await readEditorVariantsForProducts(client, rows.map((row) => row.id));
  const brands = await client.from("brands").select("id,name,slug,is_active,data_class").order("name");
  if (brands.error) throw new Error(`Could not read the brands: ${brands.error.message}`);
  return {
    products: rows.map((row) => ({ ...toProduct(row), variants: variants.get(row.id) ?? [] })),
    brands: (brands.data ?? []).map((brand) => ({ id: String(brand.id), name: String(brand.name), slug: String(brand.slug), isActive: Boolean(brand.is_active), dataClass: String(brand.data_class) }) satisfies BrandRecord),
  };
}

/** One product as it is now (status + variants + stock), or null when it no longer exists. */
export async function readLiveProduct(client: SupabaseClient, productId: string): Promise<{ product: LiveProduct | null; mobilePhone: boolean }> {
  const { data, error } = await client.from("products").select(PRODUCT_COLUMNS).eq("id", productId).maybeSingle();
  if (error) throw new Error(`Could not read the product: ${error.message}`);
  if (!data) return { product: null, mobilePhone: false };
  const product = toProduct(data as unknown as ProductRow);
  return { product: { ...product, variants: await readEditorVariants(client, productId) }, mobilePhone: product.categorySlug === "mobile-phones" };
}

type RpcAnswer = { ok?: boolean; error?: string | null; change_id?: number | null; product_id?: string | null; brand_id?: string | null };
async function callRpc<T>(client: SupabaseClient, name: string, args: Record<string, unknown>): Promise<T> {
  let response: { data: unknown; error: { message: string; details?: string | null } | null };
  try {
    response = await client.rpc(name, args);
  } catch (problem) {
    throw new NoAnswerError(problem instanceof Error ? problem.message : String(problem));
  }
  if (response.error) {
    if (/Failed to fetch|NetworkError|fetch failed|Load failed/i.test(response.error.message)) throw new NoAnswerError(response.error.message);
    throw new Error([response.error.message, response.error.details].filter(Boolean).join(" — "));
  }
  return response.data as T;
}
async function wrapper(client: SupabaseClient, name: string, args: Record<string, unknown>): Promise<WrapperResult> {
  const data = await callRpc<RpcAnswer>(client, name, args);
  return { ok: data?.ok === true, error: data?.error ?? null, changeId: data?.change_id ?? null, productId: data?.product_id ?? null, brandId: data?.brand_id ?? null };
}

export function catalogExcelDeps(client: SupabaseClient): ApplyDeps & UndoDeps {
  return {
    startBatch: (kind, fileName, summary, undoOf) => callRpc<string>(client, "catalog_excel_start_batch", { p_kind: kind, p_file_name: fileName, p_summary: summary, p_undo_of: undoOf ?? null }),
    finishBatch: (batchId, summary) => callRpc<{ status: string; applied: number; failed: number }>(client, "catalog_excel_finish_batch", { p_batch_id: batchId, p_summary: summary }),
    createBrand: (batchId, label, name) => wrapper(client, "catalog_excel_create_brand", { p_batch_id: batchId, p_label: label, p_name: name }),
    createProduct: (batchId, label, payload: CreatePayload) => wrapper(client, "catalog_excel_create_product", { p_batch_id: batchId, p_label: label, p_payload: payload }),
    applyVariantEdits: (batchId, label, payload: EditPayload, undoesChangeId) =>
      wrapper(client, "catalog_excel_apply_variant_edits", { p_batch_id: batchId, p_label: label, p_edit: payload, p_undoes_change_id: undoesChangeId ?? null }),
    setPublication: (batchId, label, productId, from, to, undoesChangeId) =>
      wrapper(client, "catalog_excel_set_publication", { p_batch_id: batchId, p_label: label, p_product_id: productId, p_from: from, p_to: to, p_undoes_change_id: undoesChangeId ?? null }),
    deactivateBrand: (batchId, label, brandId, undoesChangeId) =>
      wrapper(client, "catalog_excel_deactivate_brand", { p_batch_id: batchId, p_label: label, p_brand_id: brandId, p_undoes_change_id: undoesChangeId }),
    readProduct: async (productId) => {
      const { product } = await readLiveProduct(client, productId);
      if (!product) throw new Error("the product no longer exists");
      return product;
    },
    readLiveProduct: (productId) => readLiveProduct(client, productId),
  };
}

// ---------------------------------------------------------------------------------------------------------------
// History (Owner-only read policy)
// ---------------------------------------------------------------------------------------------------------------

export type BatchRow = { id: string; kind: "apply" | "undo"; undo_of: string | null; file_name: string | null; status: string; summary: Record<string, unknown>; created_at: string; finished_at: string | null };

export async function loadBatches(client: SupabaseClient, limit = 20): Promise<BatchRow[]> {
  const { data, error } = await client.from("catalog_excel_batches").select("id,kind,undo_of,file_name,status,summary,created_at,finished_at").order("created_at", { ascending: false }).limit(limit);
  if (error) throw new Error(`Could not read the history: ${error.message}`);
  return (data ?? []) as BatchRow[];
}

type ChangeRow = { id: number; kind: AuditChange["kind"]; label: string; product_id: string | null; brand_id: string | null; status: "applied" | "failed"; request: Record<string, unknown>; before_state: unknown; after_state: unknown; error: string | null };
export type AuditChangeView = AuditChange & { error: string | null };

/** The recorded changes of one run, each marked when a later Undo run already reversed it. */
export async function loadBatchChanges(client: SupabaseClient, batchId: string): Promise<AuditChangeView[]> {
  const { data, error } = await client.from("catalog_excel_changes").select("id,kind,label,product_id,brand_id,status,request,before_state,after_state,error").eq("batch_id", batchId).order("id");
  if (error) throw new Error(`Could not read the changes: ${error.message}`);
  const rows = (data ?? []) as ChangeRow[];
  const ids = rows.map((row) => row.id);
  const undone = new Set<number>();
  for (let at = 0; at < ids.length; at += 200) {
    const chunk = ids.slice(at, at + 200);
    const reversed = await client.from("catalog_excel_changes").select("undoes_change_id").in("undoes_change_id", chunk).eq("status", "applied");
    if (reversed.error) throw new Error(`Could not read the undo history: ${reversed.error.message}`);
    for (const row of reversed.data ?? []) undone.add(Number(row.undoes_change_id));
  }
  const asState = (value: unknown) => (value && typeof value === "object" && Array.isArray((value as ProductState).variants) ? (value as ProductState) : null);
  return rows.map((row) => ({
    id: Number(row.id),
    kind: row.kind,
    label: row.label,
    productId: row.product_id,
    brandId: row.brand_id,
    status: row.status,
    request: row.request ?? {},
    before: asState(row.before_state),
    after: asState(row.after_state),
    undone: undone.has(Number(row.id)),
    error: row.error,
  }));
}
