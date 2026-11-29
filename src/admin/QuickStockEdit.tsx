import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react";
import { supabase } from "../lib/supabase";
import { editEnvironmentBlocker, verifyVariantEdit, type EditorVariant } from "../lib/variantEditor";
import { VariantSaveError, readEditorVariantsForProducts, readIsOwner, saveVariantEdits } from "../lib/variantEditorDb";
import {
  NO_QUICK_FILTER,
  QUICK_MAX_PRODUCTS,
  applyToGroup,
  buildQuickStockPlan,
  groupVariants,
  isEditedCell,
  matchesQuickFilter,
  quickConfirmationText,
  setQuickCell,
  shownPrice,
  shownStock,
  shownVisible,
  withQuickFilter,
  type QuickCell,
  type QuickFilter,
  type QuickPlan,
  type QuickProduct,
} from "../lib/quickStockEdit";

const BUILD_MODE: string = import.meta.env.MODE;
const SUPABASE_URL: string | undefined = import.meta.env.VITE_SUPABASE_URL;

type ListProduct = {
  id: string;
  title: string;
  publication_status: "draft" | "published" | "archived";
  category_id: string | null;
  brand_id: string | null;
  category: { name: string; slug: string } | null;
  brand: { name: string } | null;
};
type Result = { ok: boolean; title: string; text: string; details: string[] };
const asQuick = (p: ListProduct) => ({ id: p.id, title: p.title, categoryId: p.category_id, brandId: p.brand_id });

/**
 * Catalog → Quick Stock Edit (Owner): price, stock and colour-wise visibility of existing variants, grouped by product
 * and RAM / storage, filtered by category, brand and model. Review → Save → one server-checked Variants & Pricing save
 * (apply_product_variant_edits) per edited product. Only the cells the Owner changed are sent; nothing is added,
 * matched or hidden automatically.
 */
export function QuickStockEdit() {
  const [list, setList] = useState<ListProduct[]>([]);
  const [filter, setFilter] = useState<QuickFilter>(NO_QUICK_FILTER);
  const [variants, setVariants] = useState<Map<string, EditorVariant[]>>(new Map());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [edits, setEdits] = useState<Record<string, QuickCell>>({});
  const [groupInputs, setGroupInputs] = useState<Record<string, { price: string; stock: string }>>({});
  const [plan, setPlan] = useState<QuickPlan | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [owner, setOwner] = useState<boolean | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const environmentBlocker = editEnvironmentBlocker(SUPABASE_URL, BUILD_MODE);

  useEffect(() => {
    if (!supabase) {
      setError("Supabase is not configured.");
      return;
    }
    void readIsOwner(supabase).then(setOwner);
    void supabase
      .from("products")
      .select("id,title,publication_status,category_id,brand_id,category:categories(name,slug),brand:brands(name)")
      .eq("data_class", "real")
      .neq("publication_status", "archived")
      .order("title")
      .then(({ data, error: readError }) => {
        if (readError) setError(readError.message);
        else setList((data ?? []) as unknown as ListProduct[]);
      });
  }, []);

  const categories = useMemo(() => uniqueOptions(list.map((p) => [p.category_id, p.category?.name])), [list]);
  const brands = useMemo(() => uniqueOptions(list.filter((p) => !filter.categoryId || p.category_id === filter.categoryId).map((p) => [p.brand_id, p.brand?.name])), [list, filter.categoryId]);
  const models = useMemo(() => list.filter((p) => matchesQuickFilter(asQuick(p), { ...filter, productId: "" })), [list, filter]);
  const shown = useMemo(() => (filter.categoryId || filter.brandId || filter.productId ? list.filter((p) => matchesQuickFilter(asQuick(p), filter)) : []), [list, filter]);
  const tooMany = shown.length > QUICK_MAX_PRODUCTS;

  const load = useCallback(async (ids: string[]) => {
    if (!supabase) return;
    setLoading(true);
    try {
      setVariants(ids.length ? await readEditorVariantsForProducts(supabase, ids) : new Map());
      setError("");
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : String(problem));
    } finally {
      setLoading(false);
    }
  }, []);
  const shownIds = tooMany ? "" : shown.map((p) => p.id).join(",");
  useEffect(() => {
    void load(shownIds ? shownIds.split(",") : []);
  }, [shownIds, load]);

  const products: QuickProduct[] = shown
    .filter((p) => variants.has(p.id))
    .map((p) => ({ id: p.id, title: p.title, mobilePhone: p.category?.slug === "mobile-phones", variants: variants.get(p.id) ?? [] }));
  const editCount = Object.keys(edits).length;

  const changeFilter = (key: keyof QuickFilter, value: string) => {
    if (editCount && !window.confirm("Changing the filter discards your unsaved changes. Continue?")) return;
    setEdits({});
    setGroupInputs({});
    setPlan(null);
    setResults([]);
    setFilter((current) => withQuickFilter(current, key, value));
  };
  const edited = (next: Record<string, QuickCell>) => {
    setEdits(next);
    setPlan(null);
    setConfirmOpen(false);
    setResults([]);
  };
  const review = () => {
    setResults([]);
    setConfirmOpen(false);
    setPlan(buildQuickStockPlan(products, edits));
  };
  const discard = () => {
    edited({});
    setGroupInputs({});
  };
  const saveBlocker =
    environmentBlocker ??
    (owner === false ? "Only the Owner can save variant changes." : null) ??
    (!plan ? "Click Review changes first." : plan.problemCount ? "Fix the problems listed above first." : plan.changeCount === 0 ? "Nothing to save — nothing was changed." : null);

  const save = async () => {
    if (!supabase || !plan || saveBlocker) return;
    setConfirmOpen(false);
    setSaving(true);
    const done: Result[] = [];
    const saved = new Set<string>();
    // One product at a time, each all or nothing on the server; one refusal never stops the others.
    for (const item of plan.products) {
      if (!item.plan.payload) continue;
      const before = products.find((p) => p.id === item.productId)?.variants ?? [];
      try {
        await saveVariantEdits(supabase, item.plan.payload);
        const after = (await readEditorVariantsForProducts(supabase, [item.productId])).get(item.productId) ?? [];
        const issues = verifyVariantEdit(item.plan, before, after);
        saved.add(item.productId);
        done.push(
          issues.length
            ? { ok: false, title: item.title, text: "Saved by the server, but the check after saving found differences — please look at this product.", details: issues }
            : { ok: true, title: item.title, text: `Saved and checked: ${item.plan.changeCount} change${item.plan.changeCount === 1 ? "" : "s"}.`, details: [] },
        );
      } catch (problem) {
        const text = problem instanceof Error ? problem.message : String(problem);
        const unknown = problem instanceof VariantSaveError && problem.saved === "unknown";
        const stale = /changed_since_load|changed since the page loaded/i.test(text);
        done.push({
          ok: false,
          title: item.title,
          text: unknown
            ? "No answer from the website — this product may or may not be saved. Reload and check before trying again."
            : stale
              ? "Nothing was saved for this product: it was changed (by someone else or an order) since this page loaded. Reload and make the change again."
              : "Nothing was saved for this product — the server refused the change.",
          details: [text.replace(/^variant_editor_[a-z_]+: /, "")],
        });
      }
    }
    // Saved products start fresh from the database; a refused product keeps its edits for another review.
    setEdits(Object.fromEntries(Object.entries(edits).filter(([id]) => !products.some((p) => saved.has(p.id) && p.variants.some((v) => v.id === id)))));
    setPlan(null);
    setResults(done);
    setSaving(false);
    await load(shownIds ? shownIds.split(",") : []);
  };

  const cellClass = (id: string, key: keyof QuickCell) => (isEditedCell(edits, id, key) ? (key === "stock" ? "is-stock-changed" : "is-changed") : undefined);
  const groupInput = (key: string) => groupInputs[key] ?? { price: "", stock: "" };

  return (
    <section className="live-variant-editor quick-stock" aria-label="Quick Stock Edit">
      <div className="validation-callout">
        <ShieldCheck />
        <div>
          <strong>Quick Stock Edit — price, stock and visibility of existing variants</strong>
          <p>
            Choose a category, brand or model, change the boxes you need, then Review changes and Save. Only the cells you change are saved, product by
            product, with the same server checks as Variants &amp; Pricing. To add a variant or change other details, open the product.
          </p>
          {owner === false && <p className="live-variant-error">You are signed in as Admin: only the Owner can save variant changes.</p>}
          {environmentBlocker && <p className="live-variant-error">{environmentBlocker}</p>}
        </div>
      </div>

      <div className="catalog-filters quick-stock-filters">
        <select aria-label="Quick Stock Edit category" value={filter.categoryId} disabled={saving} onChange={(e) => changeFilter("categoryId", e.target.value)}>
          <option value="">All categories</option>
          {categories.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
        <select aria-label="Quick Stock Edit brand" value={filter.brandId} disabled={saving} onChange={(e) => changeFilter("brandId", e.target.value)}>
          <option value="">All brands</option>
          {brands.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
        <select aria-label="Quick Stock Edit model" value={filter.productId} disabled={saving} onChange={(e) => changeFilter("productId", e.target.value)}>
          <option value="">All models ({models.length})</option>
          {models.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
        </select>
      </div>

      {error && <p className="live-variant-error" role="alert">{error}</p>}
      {!shown.length && !error && <p className="quick-stock-hint">Choose a category, brand or model to show its variants.</p>}
      {tooMany && <p className="quick-stock-hint">{shown.length} products match — narrow the filters to {QUICK_MAX_PRODUCTS} or fewer.</p>}
      {loading && <p className="quick-stock-hint">Loading variants…</p>}

      {!tooMany &&
        products.map((product) => (
          <div className="quick-stock-product" key={product.id}>
            <div className="quick-stock-product-head">
              <strong>{product.title}</strong>
              <span>{shown.find((p) => p.id === product.id)?.publication_status}</span>
              <a href={`/admin/products/${product.id}`}>Open product</a>
            </div>
            {product.variants.length === 0 ? (
              <p className="quick-stock-hint">No variants.</p>
            ) : (
              <table className="live-variant-table quick-stock-table">
                <thead>
                  <tr><th>RAM / Storage</th><th>Colour</th><th>SKU</th><th>Price (Rs)</th><th>Stock</th><th>Visible</th></tr>
                </thead>
                {groupVariants(product.variants).map((group) => {
                  const key = `${product.id}|${group.key}`;
                  const input = groupInput(key);
                  return (
                    <tbody key={key}>
                      {group.variants.length > 1 && (
                        <tr className="quick-stock-group">
                          <th colSpan={3}>{group.label} — all {group.variants.length} colours</th>
                          <td>
                            <span className="quick-stock-apply">
                              <input aria-label={`Price for all colours of ${product.title} ${group.label}`} inputMode="numeric" placeholder="Same price" value={input.price} disabled={saving} onChange={(e) => setGroupInputs({ ...groupInputs, [key]: { ...input, price: e.target.value } })} />
                              <button type="button" className="admin-secondary" disabled={saving || !input.price.trim()} onClick={() => edited(applyToGroup(edits, group, "price", input.price))}>Apply</button>
                            </span>
                          </td>
                          <td>
                            <span className="quick-stock-apply">
                              <input aria-label={`Stock for all colours of ${product.title} ${group.label}`} inputMode="numeric" placeholder="Same stock" value={input.stock} disabled={saving} onChange={(e) => setGroupInputs({ ...groupInputs, [key]: { ...input, stock: e.target.value } })} />
                              <button type="button" className="admin-secondary" disabled={saving || !input.stock.trim()} onClick={() => edited(applyToGroup(edits, group, "stock", input.stock))}>Apply</button>
                            </span>
                          </td>
                          <td />
                        </tr>
                      )}
                      {group.variants.map((variant, index) => (
                        <tr key={variant.id} className={shownVisible(variant, edits) ? undefined : "is-hidden"}>
                          <td>{index === 0 ? group.label : ""}</td>
                          <td>{variant.color_finish ?? "—"}</td>
                          <td><code>{variant.sku}</code></td>
                          <td>
                            <input className={cellClass(variant.id, "price")} aria-label={`Price of ${variant.sku}`} inputMode="numeric" value={shownPrice(variant, edits)} disabled={saving} onChange={(e) => edited(setQuickCell(edits, variant, "price", e.target.value))} />
                          </td>
                          <td>
                            <input className={cellClass(variant.id, "stock")} aria-label={`Stock of ${variant.sku}`} inputMode="numeric" value={shownStock(variant, edits)} disabled={saving} onChange={(e) => edited(setQuickCell(edits, variant, "stock", e.target.value))} />
                          </td>
                          <td>
                            <input type="checkbox" className={cellClass(variant.id, "is_active")} aria-label={`${variant.sku} visible on the website`} checked={shownVisible(variant, edits)} disabled={saving} onChange={(e) => edited(setQuickCell(edits, variant, "is_active", e.target.checked))} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  );
                })}
              </table>
            )}
          </div>
        ))}

      {products.length > 0 && (
        <div className="live-variant-actions quick-stock-actions">
          <span>{editCount} variant{editCount === 1 ? "" : "s"} changed</span>
          <button type="button" className="admin-primary" disabled={saving || editCount === 0} onClick={review}>Review changes</button>
          <button type="button" className="admin-secondary" disabled={saving || editCount === 0} onClick={discard}>Discard changes</button>
        </div>
      )}

      {plan && (
        <div className="live-variant-review" aria-label="Review changes">
          <h3>Review changes — nothing is saved yet</h3>
          {plan.products.map((item) => (
            <div className="quick-stock-review-product" key={item.productId}>
              <h4>{item.title}</h4>
              {item.problems.length > 0 && (
                <div className="live-variant-problems" role="alert">
                  <strong><AlertTriangle /> Fix before saving</strong>
                  <ul>{item.problems.map((problem) => <li key={problem}>{problem}</li>)}</ul>
                </div>
              )}
              {(item.plan.updates.length > 0 || item.plan.stock.length > 0) && (
                <table className="live-variant-table">
                  <thead><tr><th>SKU</th><th>Variant</th><th>Change</th><th>Old</th><th>New</th></tr></thead>
                  <tbody>
                    {item.plan.updates.flatMap((update) =>
                      update.diffs.map((diff) => (
                        <tr key={`${update.variantId}-${diff.field}`}>
                          <td><code>{update.sku}</code></td>
                          <td>{update.name.replace(/^\S+ \(|\)$/g, "")}</td>
                          <td>{diff.label}</td>
                          <td>{diff.from}</td>
                          <td><strong>{diff.to}</strong></td>
                        </tr>
                      )),
                    )}
                    {item.plan.stock.map((change) => (
                      <tr key={`${change.variantId}-stock`}>
                        <td><code>{change.sku}</code></td>
                        <td>{change.name.replace(/^\S+ \(|\)$/g, "")}</td>
                        <td>Stock (inventory history)</td>
                        <td>{change.from}</td>
                        <td><strong>{change.to}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {!item.problems.length && item.plan.changeCount === 0 && <p>Nothing changed for this product.</p>}
            </div>
          ))}
          <p className="live-variant-untouched">Only the cells listed above change. Every other field, every other variant, SKUs, images, specifications, inventory history and orders stay exactly as they are.</p>
          {!plan.problemCount && plan.changeCount > 0 && (
            <div className="live-variant-confirm">
              <button type="button" className="admin-primary" disabled={Boolean(saveBlocker) || saving || confirmOpen} onClick={() => setConfirmOpen(true)}>
                {saving ? "Saving…" : `Save changes (${plan.changeCount})`}
              </button>
              {saveBlocker && <small>{saveBlocker}</small>}
            </div>
          )}
        </div>
      )}

      {confirmOpen && plan && !saveBlocker && (
        <div className="bulk-images-dialog-backdrop">
          <div className="bulk-images-dialog" role="dialog" aria-modal="true" aria-labelledby="quick-stock-confirm-title">
            <h3 id="quick-stock-confirm-title">{quickConfirmationText(plan)}</h3>
            <p>Each product is saved on its own, all or nothing, and checked again on the server.</p>
            <div className="bulk-images-dialog-actions">
              <button type="button" className="admin-secondary" disabled={saving} onClick={() => setConfirmOpen(false)}>Cancel</button>
              <button type="button" className="admin-primary" disabled={saving} onClick={() => void save()}>Confirm</button>
            </div>
          </div>
        </div>
      )}

      {results.map((result) => (
        <div key={result.title} className={result.ok ? "live-variant-result ok" : "live-variant-result failed"} role="status">
          {result.ok ? <CheckCircle2 /> : <AlertTriangle />}
          <div>
            <strong>{result.title}: {result.text}</strong>
            {result.details.length > 0 && <ul>{result.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
          </div>
        </div>
      ))}
    </section>
  );
}

/** [id, name] pairs, unique, sorted by name (rows without an id are left out). */
function uniqueOptions(pairs: (readonly [string | null, string | undefined])[]): [string, string][] {
  const seen = new Map<string, string>();
  for (const [id, name] of pairs) if (id && !seen.has(id)) seen.set(id, name ?? "Unnamed");
  return [...seen.entries()].sort((a, b) => a[1].localeCompare(b[1]));
}
