/**
 * Catalog → Quick Stock Edit: price, stock and colour-wise visibility of EXISTING variants across several products, in
 * one compact table grouped by product and RAM / storage. No supplier list, no matching, no automatic hiding.
 *
 * Every product is validated and saved exactly like Variants & Pricing (VariantManager): its edits become the same
 * RowInputs, go through the same buildVariantEditPlan (same rules: whole-rupee price, compare-at above price, stock
 * 0–100,000, published products never left unpublishable on the server), and are saved by the same ONE Owner-only,
 * all-or-nothing call per product (apply_product_variant_edits) and checked with the same verifyVariantEdit. On top,
 * Quick Stock Edit only ever sends what the Owner explicitly changed here: price, stock or visibility of a touched
 * variant — anything else in a plan is refused before saving. Pure functions only (no database access here).
 */
import { normalizeCapacity } from "./bulkCatalog.ts";
import { pkrMajorInputFromMinor } from "./money.ts";
import { FIELD_LABEL, applyPricingEdit, buildVariantEditPlan, rowFromVariant, type EditField, type EditPlan, type EditorVariant, type RowInput } from "./variantEditor.ts";

/** The Owner's edits of one variant (absent = untouched). Text as typed. */
export type QuickCell = { price?: string; stock?: string; is_active?: boolean };
export type QuickEdits = Readonly<Record<string, QuickCell>>;

export type QuickProduct = { id: string; title: string; mobilePhone: boolean; variants: readonly EditorVariant[] };
export type QuickGroup = { key: string; label: string; variants: EditorVariant[] };

const capacity = (value: string | null) => (value && value.trim() ? normalizeCapacity(value.trim()) ?? value.trim().replace(/\s+/g, " ") : "");
const capacityKey = (value: string | null) => capacity(value).replace(/\s+/g, "").toLowerCase();
const sizeOf = (value: string) => {
  const match = /^([\d.]+)\s*(GB|TB)$/i.exec(value);
  return match ? Number(match[1]) * (match[2].toUpperCase() === "TB" ? 1024 : 1) : Number.POSITIVE_INFINITY;
};

/** "12 GB / 256 GB", or one of them, or "No RAM / storage". */
export const groupLabel = (variant: Pick<EditorVariant, "ram_display" | "storage_display">) =>
  [capacity(variant.ram_display), capacity(variant.storage_display)].filter(Boolean).join(" / ") || "No RAM / storage";

/** A product's variants grouped by RAM / storage (smallest first), colours in their loaded order. */
export function groupVariants(variants: readonly EditorVariant[]): QuickGroup[] {
  const groups = new Map<string, QuickGroup>();
  for (const variant of variants) {
    const key = `${capacityKey(variant.ram_display)}|${capacityKey(variant.storage_display)}`;
    const group = groups.get(key) ?? { key, label: groupLabel(variant), variants: [] };
    group.variants.push(variant);
    groups.set(key, group);
  }
  return [...groups.values()].sort((a, b) => {
    const [ar, as] = [sizeOf(capacity(a.variants[0].ram_display)), sizeOf(capacity(a.variants[0].storage_display))];
    const [br, bs] = [sizeOf(capacity(b.variants[0].ram_display)), sizeOf(capacity(b.variants[0].storage_display))];
    return ar - br || as - bs || a.label.localeCompare(b.label);
  });
}

/** The box values a variant shows: the Owner's edit, else the loaded value. */
export const shownPrice = (variant: EditorVariant, edits: QuickEdits) => edits[variant.id]?.price ?? pkrMajorInputFromMinor(variant.price_minor);
export const shownStock = (variant: EditorVariant, edits: QuickEdits) => edits[variant.id]?.stock ?? String(variant.stock);
export const shownVisible = (variant: EditorVariant, edits: QuickEdits) => edits[variant.id]?.is_active ?? variant.is_active;

/** One cell typed by the Owner. A value typed back to the loaded value is no longer an edit. */
export function setQuickCell(edits: QuickEdits, variant: EditorVariant, key: keyof QuickCell, value: string | boolean): Record<string, QuickCell> {
  const loaded: Required<QuickCell> = { price: pkrMajorInputFromMinor(variant.price_minor), stock: String(variant.stock), is_active: variant.is_active };
  const cell: QuickCell = { ...edits[variant.id], [key]: value };
  const same = typeof value === "string" ? value.trim().replaceAll(",", "") === String(loaded[key]).replaceAll(",", "") : value === loaded[key];
  if (same) delete cell[key];
  const next: Record<string, QuickCell> = { ...edits };
  if (Object.keys(cell).length) next[variant.id] = cell;
  else delete next[variant.id];
  return next;
}

/** "Apply to all colours": the same price or stock typed into every colour of one RAM / storage group. */
export function applyToGroup(edits: QuickEdits, group: Pick<QuickGroup, "variants">, key: "price" | "stock", value: string): Record<string, QuickCell> {
  let next: Record<string, QuickCell> = { ...edits };
  for (const variant of group.variants) next = setQuickCell(next, variant, key, value);
  return next;
}

/** True when the Owner changed this cell. */
export const isEditedCell = (edits: QuickEdits, variantId: string, key: keyof QuickCell) => edits[variantId]?.[key] !== undefined;

/** The Variants & Pricing rows for one product: every variant as loaded, touched ones with the Owner's price / stock / visibility. */
export function rowsForProduct(product: QuickProduct, edits: QuickEdits): Record<string, RowInput> {
  return Object.fromEntries(
    product.variants.map((variant) => {
      let row = rowFromVariant(variant);
      const cell = edits[variant.id];
      if (cell?.price !== undefined) row = applyPricingEdit(row, "price", cell.price);
      if (cell?.stock !== undefined) row = { ...row, stock: cell.stock };
      if (cell?.is_active !== undefined) row = { ...row, is_active: cell.is_active };
      return [variant.id, row];
    }),
  );
}

export type QuickProductPlan = { productId: string; title: string; plan: EditPlan; problems: string[] };
export type QuickPlan = { products: QuickProductPlan[]; changeCount: number; problemCount: number };

/**
 * The Owner's edits → one Variants & Pricing plan per edited product (products without an edit are left out entirely).
 * Any change the Owner did not make here (another field, or an untouched variant) blocks that product.
 */
export function buildQuickStockPlan(products: readonly QuickProduct[], edits: QuickEdits): QuickPlan {
  const out: QuickProductPlan[] = [];
  for (const product of products) {
    const touched = product.variants.filter((variant) => edits[variant.id]);
    if (!touched.length) continue;
    const plan = buildVariantEditPlan({ productId: product.id, mobilePhone: product.mobilePhone, variants: product.variants, rows: rowsForProduct(product, edits), newRows: [] });
    const problems = [...plan.problems];
    const skuOf = (id: string) => product.variants.find((variant) => variant.id === id)?.sku ?? id;
    for (const update of plan.updates) {
      const cell = edits[update.variantId];
      for (const field of Object.keys(update.changes) as EditField[]) {
        const asked = (field === "price_minor" && cell?.price !== undefined) || (field === "is_active" && cell?.is_active !== undefined);
        if (!asked) problems.push(`${skuOf(update.variantId)}: ${FIELD_LABEL[field]} would change although it was not edited here — use the Product Editor for this product`);
      }
    }
    for (const change of plan.stock) if (edits[change.variantId]?.stock === undefined) problems.push(`${change.sku}: stock would change although it was not edited here — use the Product Editor for this product`);
    if (plan.adds.length) problems.push("Quick Stock Edit never adds variants");
    out.push({ productId: product.id, title: product.title, plan: problems.length === plan.problems.length ? plan : { ...plan, payload: null }, problems });
  }
  return {
    products: out,
    changeCount: out.reduce((sum, item) => sum + item.plan.changeCount, 0),
    problemCount: out.reduce((sum, item) => sum + item.problems.length, 0),
  };
}

export const quickConfirmationText = (plan: Pick<QuickPlan, "changeCount" | "products">) =>
  `Save ${plan.changeCount} change${plan.changeCount === 1 ? "" : "s"} on ${plan.products.length} product${plan.products.length === 1 ? "" : "s"}?`;

/** Filters: category, brand and model (product). "" = all. */
export type QuickFilter = { categoryId: string; brandId: string; productId: string };
export type QuickListProduct = { id: string; title: string; categoryId: string | null; brandId: string | null };
export const NO_QUICK_FILTER: QuickFilter = { categoryId: "", brandId: "", productId: "" };

export function matchesQuickFilter(product: QuickListProduct, filter: QuickFilter): boolean {
  return (!filter.categoryId || product.categoryId === filter.categoryId) && (!filter.brandId || product.brandId === filter.brandId) && (!filter.productId || product.id === filter.productId);
}

/** Changing a filter clears the narrower ones that may no longer fit. */
export function withQuickFilter(current: QuickFilter, key: keyof QuickFilter, value: string): QuickFilter {
  if (key === "categoryId") return { categoryId: value, brandId: current.brandId, productId: "" };
  if (key === "brandId") return { ...current, brandId: value, productId: "" };
  return { ...current, productId: value };
}

/** At most this many products are loaded into the table at once (narrow the filters for more). */
export const QUICK_MAX_PRODUCTS = 60;
