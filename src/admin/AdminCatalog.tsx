import { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ChevronRight,
  PackageCheck,
  Plus,
  Pencil,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { supabase } from "../lib/supabase";
import {
  NO_CATEGORY_FILTER,
  adminProductMatchesCategory,
  adminProductMatchesQuery,
  countBy,
  subcategoriesForCategory,
  withCategory,
  type AdminCategoryFilter,
  type AdminSubcategoryOption,
} from "../lib/adminProductSearch";
import {
  formatPkrMinor,
  parsePkrMajorToMinor,
  pkrMajorInputFromMinor,
} from "../lib/money";
import {
  CONDITION_GRADES,
  SIM_CONFIGURATIONS,
  parseSimConfiguration,
  parseUsedPhoneFacts,
  ptaLabel,
  variantFacts,
} from "../lib/variantFacts";
import { MediaManager } from "./MediaManager";
import { VariantManager } from "./VariantManager";
import { QuickStockEdit } from "./QuickStockEdit";
import { usesStorageChoices } from "../lib/storageChoices";

/** The previous variant tools: shown as before for a new / development product, folded under the new table otherwise. */
function LegacyVariantTools({ collapsed, children }: { collapsed: boolean; children: React.ReactNode }) {
  if (!collapsed) return <>{children}</>;
  return (
    <details className="variant-legacy-tools">
      <summary>More variant tools (battery health, SIM, grade, delete, commercial defaults)</summary>
      {children}
    </details>
  );
}
import { commercialDbDeps } from "../lib/commercialDefaultsDb";
import { commercialWriteTarget, planCommercialDefaults, runCommercialDefaults, type CommercialVariant } from "../lib/commercialDefaults";
import { isDraft, pruneSelection, selectAllDrafts, toggleSelection } from "../lib/catalogBulkPublish";
import { CatalogBulkPublish } from "./CatalogBulkPublish";
import { productDescriptionPatch, type ProductDescriptionFields } from "../lib/productDescriptionEdit";
import { subcategoryEditBlocker, subcategoryOptionsFor, subcategoryPatch, type SubcategoryRow } from "../lib/productSubcategoryEdit";
import { checkSpecEdit, isManualCategory, liveProductProblems, safeProductPatch, serverSafeLivePatch, stockMovementTo, variantIdentity as variantKey, withVariant, type LiveProductState } from "../lib/manualProduct";

type Option = {
  id: string;
  name: string;
  slug: string;
  data_class: "development" | "real";
  is_active: boolean;
};
type ProductRow = {
  id: string;
  title: string;
  slug: string;
  publication_status: "draft" | "published" | "archived";
  data_class: "development" | "real";
  brand: { name: string } | null;
  category: { name: string } | null;
  category_id: string | null;
  /** Absent when the database has no subcategory column (migration 202611090001 not applied). */
  subcategory_id?: string | null;
  product_variants: { id: string; sku: string | null; storage_display: string | null; color_finish: string | null }[];
  product_media: { is_primary: boolean; cloudinary_public_id: string | null }[];
};
type Draft = {
  id?: string;
  title: string;
  slug: string;
  brand_id: string;
  category_id: string;
  short_description: string;
  content: string;
  default_warranty: string;
  default_condition:
    "brand_new" | "used" | "open_box" | "refurbished" | "unknown";
  default_delivery_scope: "" | "karachi_only" | "nationwide";
  default_pta_status:
    "approved" | "not_approved" | "not_applicable" | "unknown";
  seo_title: string;
  seo_description: string;
  publication_status: "draft" | "published" | "archived";
  data_class: "development" | "real";
  is_flash_sale: boolean;
  is_featured: boolean;
  is_best_seller: boolean;
  /** PDP Fast Delivery badge (202611250001). Present only once loaded from a database that has the column. */
  is_fast_delivery?: boolean;
  /** Home Gadgets subcategory (202611090001). Present only once loaded from a database that has the column. */
  subcategory_id?: string | null;
};
type Variant = {
  id: string;
  sku: string;
  ram_display: string | null;
  storage_display: string | null;
  color_finish: string | null;
  price_minor: number;
  compare_at_price_minor: number | null;
  pta_status: string;
  condition: string;
  warranty_override: string | null;
  carrier_jv: string | null;
  delivery_scope: string | null;
  is_active: boolean;
  // Used-phone facts (202609240005); NULL when not supplied.
  condition_grade?: string | null;
  battery_health_percent?: number | null;
  battery_cycle_count?: number | null;
  // SIM configuration (202609270003); NULL when not supplied.
  sim_configuration?: string | null;
  quantity?: number;
};
/** Variant being edited; Battery Health / Cycle Count are edited as text and validated on save. */
type VariantEdit = Variant & { batteryHealthInput: string; cycleCountInput: string };
const editableVariant = (variant: Variant): VariantEdit => ({
  ...variant,
  batteryHealthInput: variant.battery_health_percent?.toString() ?? "",
  cycleCountInput: variant.battery_cycle_count?.toString() ?? "",
});
const variantIdentity = (variant: Variant) =>
  [variant.storage_display, variant.ram_display, variant.color_finish]
    .filter(Boolean)
    .join(" / ") || variant.sku;
type Specification = {
  id: string;
  specification_group: string | null;
  label: string;
  value: string;
  sort_order: number;
};
type RecommendationProduct = {
  id: string;
  title: string;
  slug: string;
  publication_status: "draft" | "published" | "archived";
  data_class: "development" | "real";
  brand: { name: string } | null;
  product_variants: { price_minor: number }[];
};
const emptyDraft: Draft = {
  title: "",
  slug: "",
  brand_id: "",
  category_id: "",
  short_description: "",
  content: "",
  default_warranty: "",
  default_condition: "unknown",
  default_delivery_scope: "",
  default_pta_status: "unknown",
  seo_title: "",
  seo_description: "",
  publication_status: "draft",
  data_class: "development",
  is_flash_sale: false,
  is_featured: false,
  is_best_seller: false,
};
export function Phase4ProductList() {
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [query, setQuery] = useState("");
  // Category + Subcategory filter (existing categories / product_subcategories tables; "" = all).
  const [filter, setFilter] = useState<AdminCategoryFilter>(NO_CATEGORY_FILTER);
  // Product Status filter ("" = All Products).
  const [statusFilter, setStatusFilter] = useState<"" | "published" | "draft">("");
  const [categoryOptions, setCategoryOptions] = useState<Option[]>([]);
  const [subcategoryOptions, setSubcategoryOptions] = useState<AdminSubcategoryOption[]>([]);
  const [error, setError] = useState("");
  // Draft products ticked for Bulk publish (ids; across categories).
  const [selected, setSelected] = useState<Set<string>>(new Set());
  // Quick Stock Edit: a mode of this Catalog page (kept in the address as ?view=quick-stock), not a separate page.
  const [quickStock, setQuickStock] = useState(() => new URLSearchParams(location.search).get("view") === "quick-stock");
  const toggleQuickStock = () => {
    const next = !quickStock;
    const params = new URLSearchParams(location.search);
    if (next) params.set("view", "quick-stock");
    else params.delete("view");
    history.replaceState(history.state, "", `${location.pathname}${params.size ? `?${params}` : ""}`);
    setQuickStock(next);
  };
  const loadProducts = useCallback(async () => {
    if (!supabase) {
      setError("Supabase is not configured.");
      return;
    }
    const columns =
      "id,title,slug,publication_status,data_class,category_id,brand:brands(name),category:categories(name),product_variants(id,sku,storage_display,color_finish),product_media(is_primary,cloudinary_public_id)";
    const read = (select: string) => supabase!.from("products").select(select).order("updated_at", { ascending: false });
    let { data, error } = await read(`${columns},subcategory_id`);
    // A database without the subcategory column (202611090001 not applied) still lists products.
    if (error && /subcategory_id/.test(error.message)) ({ data, error } = await read(columns));
    if (error) setError(error.message);
    else {
      const rows = (data ?? []) as unknown as ProductRow[];
      setProducts(rows);
      setSelected((current) => pruneSelection(current, rows));
    }
  }, []);
  useEffect(() => {
    void loadProducts();
    if (!supabase) return;
    void supabase
      .from("categories")
      .select("id,name,slug,data_class,is_active")
      .order("sort_order")
      .order("name")
      .then(({ data }) => setCategoryOptions((data ?? []) as Option[]));
    void supabase
      .from("product_subcategories")
      .select("id,name,category_id,is_active,sort_order")
      .order("sort_order")
      .then(({ data, error }) => setSubcategoryOptions(error ? [] : ((data ?? []) as AdminSubcategoryOption[])));
  }, [loadProducts]);
  const afterBulkPublish = useCallback(async () => {
    setSelected(new Set());
    await loadProducts();
  }, [loadProducts]);
  // /admin/products?missing=images (linked after a Bulk Upload v2 import) lists products
  // that still need their primary image before they can be published.
  const missingImagesOnly =
    new URLSearchParams(location.search).get("missing") === "images";
  // Search + category + missing-images filters; the status counts are taken from this set, then the status filter narrows it.
  const matching = products.filter(
    (p) =>
      adminProductMatchesQuery(p, query) &&
      adminProductMatchesCategory(p, filter) &&
      (!missingImagesOnly ||
        !p.product_media.some((media) => media.is_primary && media.cloudinary_public_id)),
  );
  const statusCounts = {
    all: matching.length,
    published: matching.filter((p) => p.publication_status === "published").length,
    draft: matching.filter((p) => p.publication_status === "draft").length,
  };
  const shown = statusFilter ? matching.filter((p) => p.publication_status === statusFilter) : matching;
  // Bulk actions only ever act on ticked products that are visible under the current filters.
  const shownIds = new Set(shown.map((p) => p.id));
  const selectedShown = new Set([...selected].filter((id) => shownIds.has(id)));
  const categoryCounts = countBy(products, "category_id");
  const subcategoryCounts = countBy(products, "subcategory_id");
  // Categories with products first-class; empty categories still listed (inactive ones only if they hold products).
  const filterCategories = categoryOptions.filter((c) => c.is_active || categoryCounts.has(c.id));
  const filterSubcategories = subcategoriesForCategory(filter.categoryId, subcategoryOptions, products);
  const filtersActive = Boolean(query.trim() || filter.categoryId || filter.subcategoryId || statusFilter);
  const clearFilters = () => {
    setQuery("");
    setStatusFilter("");
    setFilter(NO_CATEGORY_FILTER);
  };
  const shownDrafts = shown.filter(isDraft);
  const allShownDraftsSelected = shownDrafts.length > 0 && shownDrafts.every((p) => selected.has(p.id));
  return (
    <>
      <div className="admin-heading compact">
        <div>
          <a className="back-link" href="/admin">
            Studio / Catalog
          </a>
          <h1>Products</h1>
          <p>
            Real and development records are explicitly isolated. Only validated
            published real products can reach the storefront.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" className={quickStock ? "admin-primary" : "admin-secondary"} aria-pressed={quickStock} onClick={toggleQuickStock}>
            <PackageCheck /> {quickStock ? "Back to product list" : "Quick Stock Edit"}
          </button>
          <a href="/admin/products/add" className="admin-primary">
            <Plus /> Add Gadget / Accessory
          </a>
          <a href="/admin/products/new" className="admin-secondary">
            <Plus /> New product (advanced)
          </a>
        </div>
      </div>
      {quickStock ? (
        <QuickStockEdit />
      ) : (
      <>
      <div className="catalog-tools">
        <div>
          <Search />
          <input
            aria-label="Search products"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, brand, SKU, storage or colour"
          />
        </div>
        <div className="catalog-filters">
          <select
            aria-label="Filter by product status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "" | "published" | "draft")}
          >
            <option value="">All Products ({statusCounts.all})</option>
            <option value="published">Published ({statusCounts.published})</option>
            <option value="draft">Draft ({statusCounts.draft})</option>
          </select>
          <select
            aria-label="Filter by category"
            value={filter.categoryId}
            onChange={(e) => setFilter((current) => withCategory(current, e.target.value, subcategoryOptions))}
          >
            <option value="">All categories</option>
            {filterCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({categoryCounts.get(c.id) ?? 0})
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by subcategory"
            value={filter.subcategoryId}
            disabled={filterSubcategories.length === 0}
            onChange={(e) => setFilter((current) => ({ ...current, subcategoryId: e.target.value }))}
          >
            <option value="">{filter.categoryId && filterSubcategories.length === 0 ? "No subcategories" : "All subcategories"}</option>
            {filterSubcategories.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({subcategoryCounts.get(s.id) ?? 0})
              </option>
            ))}
          </select>
          {filtersActive && (
            <button type="button" className="admin-secondary" onClick={clearFilters}>
              <X /> Clear filters
            </button>
          )}
        </div>
        <a className="admin-secondary" href="/admin/taxonomy">
          Brands & categories
        </a>
        {missingImagesOnly && (
          <a className="admin-secondary" href="/admin/products">
            Missing images only · Show all
          </a>
        )}
      </div>
      {error && (
        <div className="validation-callout">
          <ShieldCheck />
          <div>
            <strong>Catalog unavailable</strong>
            <p>{error}</p>
          </div>
        </div>
      )}
      <div className="catalog-bulk-bar">
        <label>
          <input
            type="checkbox"
            checked={allShownDraftsSelected}
            disabled={shownDrafts.length === 0}
            onChange={(e) =>
              setSelected((current) => {
                if (e.target.checked) return selectAllDrafts(current, shown);
                const next = new Set(current);
                shownDrafts.forEach((p) => next.delete(p.id));
                return next;
              })
            }
          />
          Select all drafts ({shownDrafts.length} shown)
        </label>
        <span>
          <strong>{selectedShown.size}</strong> selected
          {selected.size > selectedShown.size && <> ({selected.size - selectedShown.size} hidden by filters, not included)</>}
        </span>
        <button type="button" className="admin-secondary" disabled={selected.size === 0} onClick={() => setSelected(new Set())}>
          Clear selection
        </button>
      </div>
      <CatalogBulkPublish selected={selectedShown} onPublished={afterBulkPublish} />
      <section className="product-table">
        <div className="catalog-row catalog-row-head">
          <span className="catalog-select" />
          <div className="table-head">
            <span>Product</span>
            <span>Status</span>
            <span>Variants</span>
            <span>Class</span>
            <span />
          </div>
        </div>
        {shown.map((p) => (
          <div className={`catalog-row${selected.has(p.id) ? " selected" : ""}`} key={p.id}>
            <span className="catalog-select">
              {isDraft(p) && (
                <input
                  type="checkbox"
                  aria-label={`Select ${p.title} for bulk publish`}
                  checked={selected.has(p.id)}
                  onChange={(e) => setSelected((current) => toggleSelection(current, p, e.target.checked))}
                />
              )}
            </span>
            <a href={`/admin/products/${p.id}`} className="table-row">
              <div className="admin-product-thumb">
                <ShieldCheck />
              </div>
              <div className="table-product">
                <strong>{p.title}</strong>
                <span>
                  {p.brand?.name ?? "Unassigned"} ·{" "}
                  {p.category?.name ?? "Unassigned"}
                </span>
              </div>
              <em className={`state ${p.publication_status}`}>
                {p.publication_status}
              </em>
              <span>{p.product_variants.length} explicit</span>
              <span>{p.data_class}</span>
              <ChevronRight />
            </a>
          </div>
        ))}
      </section>
      {shown.length === 0 && products.length > 0 && (
        <div className="catalog-empty" role="status">
          No products match these filters.{" "}
          <button type="button" className="admin-secondary" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      )}
      <div className="table-foot">
        {shown.length} records · Development records remain public-invisible
      </div>
      </>
      )}
    </>
  );
}

export function TaxonomyManager() {
  const [brands, setBrands] = useState<Option[]>([]);
  const [categories, setCategories] = useState<Option[]>([]);
  const [kind, setKind] = useState<"brands" | "categories">("brands");
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [message, setMessage] = useState("");
  const load = async () => {
    if (!supabase) return;
    const [b, c] = await Promise.all([
      supabase
        .from("brands")
        .select("id,name,slug,data_class,is_active")
        .order("name"),
      supabase
        .from("categories")
        .select("id,name,slug,data_class,is_active")
        .order("sort_order")
        .order("name"),
    ]);
    setBrands((b.data ?? []) as Option[]);
    setCategories((c.data ?? []) as Option[]);
  };
  useEffect(() => {
    load();
  }, []);
  const create = async () => {
    if (!supabase || !name.trim() || !slug.trim()) return;
    const { error } = await supabase.from(kind).insert({
      name: name.trim(),
      slug: slug.trim(),
      data_class: "development",
    });
    setMessage(
      error?.message ?? "Created as development/unpublished taxonomy.",
    );
    if (!error) {
      setName("");
      setSlug("");
      await load();
    }
  };
  const setClassification = async (item: Option) => {
    if (!supabase) return;
    const next = item.data_class === "real" ? "development" : "real";
    const { error } = await supabase
      .from(kind)
      .update({ data_class: next })
      .eq("id", item.id);
    setMessage(error?.message ?? `Classification changed to ${next}.`);
    if (!error) await load();
  };
  return (
    <>
      <div className="admin-heading compact">
        <div>
          <a className="back-link" href="/admin/products">
            <ArrowLeft /> Products
          </a>
          <h1>Brands & categories</h1>
          <p>
            New records default to development. Mark real only after Owner
            approval.
          </p>
        </div>
      </div>
      <div className="editor-card">
        <div className="form-grid">
          <label>
            Record type
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value as typeof kind)}
            >
              <option value="brands">Brand</option>
              <option value="categories">Category</option>
            </select>
          </label>
          <label>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>
            Slug
            <input value={slug} onChange={(e) => setSlug(e.target.value)} />
          </label>
          <button className="admin-primary" onClick={create}>
            <Plus /> Create development record
          </button>
        </div>
        {message && <p>{message}</p>}
        <div className="variant-list">
          {(kind === "brands" ? brands : categories).map((item) => (
            <article key={item.id}>
              <div>
                <strong>{item.name}</strong>
                <span>{item.slug}</span>
              </div>
              <code>{item.data_class}</code>
              <span>{item.is_active ? "active" : "inactive"}</span>
              <button
                className="admin-secondary"
                onClick={() => setClassification(item)}
              >
                Mark{" "}
                {item.data_class === "real"
                  ? "development"
                  : "Owner-approved real"}
              </button>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

const tabs = [
  "Overview",
  "Variants & Pricing",
  "Inventory",
  "Specifications",
  "Media",
  "Frequently Bought Together",
  "SEO & Publishing",
];
export function Phase4ProductEditor() {
  const routeId = location.pathname.split("/").at(-1) ?? "";
  const isNew = routeId === "new";
  const productId = isNew ? null : routeId;
  const initial =
    new URLSearchParams(location.search).get("tab") === "media"
      ? "Media"
      : "Overview";
  const [tab, setTab] = useState(initial);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  // Description as last loaded from the database: "Save description" sends only the fields that differ from it.
  const [loadedDescription, setLoadedDescription] = useState<ProductDescriptionFields>({ short_description: "", content: "" });
  const [savingDescription, setSavingDescription] = useState(false);
  // Home Gadgets subcategory: null list = table not available (migration 202611090001 not applied on this database).
  const [subcategoryRows, setSubcategoryRows] = useState<SubcategoryRow[] | null>(null);
  const [loadedSubcategoryId, setLoadedSubcategoryId] = useState<string | null>(null);
  const [subcategoryChoice, setSubcategoryChoice] = useState("");
  const [savingSubcategory, setSavingSubcategory] = useState(false);
  // Manual Add / Edit (Gadgets + Mobile Accessories): category as loaded, the spec row being edited, "set stock" inputs.
  const [loadedCategoryId, setLoadedCategoryId] = useState("");
  const [specEditing, setSpecEditing] = useState<{ id: string; section: string; label: string; value: string } | null>(null);
  const [stockTarget, setStockTarget] = useState<Record<string, string>>({});
  const [brands, setBrands] = useState<Option[]>([]);
  const [categories, setCategories] = useState<Option[]>([]);
  const [variants, setVariants] = useState<Variant[]>([]);
  const [variantPrices, setVariantPrices] = useState<Record<string, string>>(
    {},
  );
  const [variantCompareAtPrices, setVariantCompareAtPrices] = useState<Record<string, string>>({});
  const [specs, setSpecs] = useState<Specification[]>([]);
  const [recommendationOptions, setRecommendationOptions] = useState<RecommendationProduct[]>([]);
  const [recommendationIds, setRecommendationIds] = useState<string[]>([]);
  const [recommendationQuery, setRecommendationQuery] = useState("");
  const [message, setMessage] = useState("");
  const [newVariant, setNewVariant] = useState({
    ram_display: "",
    storage_display: "",
    color_finish: "",
    price: "",
    compare_at_price: "",
    pta_status: "unknown",
    condition: "unknown",
    condition_grade: "",
    battery_health_percent: "",
    battery_cycle_count: "",
    sim_configuration: "",
    delivery_scope: "",
    warranty_override: "",
  });
  const [stock, setStock] = useState<Record<string, string>>({});
  const [newSpec, setNewSpec] = useState({
    specification_group: "",
    label: "",
    value: "",
  });
  const [variantPendingDelete, setVariantPendingDelete] = useState<Variant | null>(null);
  const [variantDeleting, setVariantDeleting] = useState(false);
  const [variantEditing, setVariantEditing] = useState<VariantEdit | null>(null);
  const [variantSaving, setVariantSaving] = useState(false);
  const [commercialConfirm, setCommercialConfirm] = useState(false);
  const [commercialBusy, setCommercialBusy] = useState(false);
  const load = useCallback(async () => {
    if (!supabase) return;
    const [b, c, catalog, sub] = await Promise.all([
      supabase
        .from("brands")
        .select("id,name,slug,data_class,is_active")
        .order("name"),
      supabase
        .from("categories")
        .select("id,name,slug,data_class,is_active")
        .order("name"),
      supabase
        .from("products")
        .select("id,title,slug,publication_status,data_class,brand:brands(name),product_variants(price_minor)")
        .order("title"),
      supabase
        .from("product_subcategories")
        .select("id,name,slug,category_id,is_active,sort_order")
        .order("sort_order"),
    ]);
    setSubcategoryRows(sub.error ? null : ((sub.data ?? []) as SubcategoryRow[]));
    setBrands((b.data ?? []) as Option[]);
    setCategories((c.data ?? []) as Option[]);
    setRecommendationOptions((catalog.data ?? []) as unknown as RecommendationProduct[]);
    if (!productId) return;
    const [p, v, s, i, r] = await Promise.all([
      supabase.from("products").select("*").eq("id", productId).single(),
      supabase
        .from("product_variants")
        .select("*")
        .eq("product_id", productId)
        .order("sort_order"),
      supabase
        .from("product_specifications")
        .select("*")
        .eq("product_id", productId)
        .order("sort_order"),
      supabase
        .from("admin_variant_inventory")
        .select("variant_id,quantity_on_hand")
        .eq("product_id", productId),
      supabase
        .from("product_recommendations")
        .select("recommended_product_id,sort_order")
        .eq("source_product_id", productId)
        .eq("relation_type", "frequently_bought_together")
        .eq("is_active", true)
        .order("sort_order"),
    ]);
    if (p.error) {
      setMessage(p.error.message);
      return;
    }
    setDraft({
      ...emptyDraft,
      ...p.data,
      is_flash_sale: p.data.is_flash_sale === true,
      is_featured: p.data.is_featured === true,
      is_best_seller: p.data.is_best_seller === true,
      brand_id: p.data.brand_id ?? "",
      short_description: p.data.short_description ?? "",
      content: p.data.content ?? "",
      default_warranty: p.data.default_warranty ?? "",
      default_condition: p.data.default_condition ?? "unknown",
      default_delivery_scope: p.data.default_delivery_scope ?? "",
      default_pta_status: p.data.default_pta_status ?? "unknown",
      seo_title: p.data.seo_title ?? "",
      seo_description: p.data.seo_description ?? "",
    });
    setLoadedDescription({ short_description: p.data.short_description ?? "", content: p.data.content ?? "" });
    setLoadedCategoryId(p.data.category_id ?? "");
    setLoadedSubcategoryId(p.data.subcategory_id ?? null);
    setSubcategoryChoice(p.data.subcategory_id ?? "");
    const quantities = new Map(
      (i.data ?? []).map((x) => [x.variant_id, Number(x.quantity_on_hand)]),
    );
    setVariants(
      ((v.data ?? []) as Variant[]).map((x) => ({
        ...x,
        quantity: quantities.get(x.id) ?? 0,
      })),
    );
    setVariantPrices(
      Object.fromEntries(
        ((v.data ?? []) as Variant[]).map((variant) => [
          variant.id,
          pkrMajorInputFromMinor(variant.price_minor),
        ]),
      ),
    );
    setVariantCompareAtPrices(
      Object.fromEntries(
        ((v.data ?? []) as Variant[]).map((variant) => [
          variant.id,
          variant.compare_at_price_minor === null
            ? ""
            : pkrMajorInputFromMinor(variant.compare_at_price_minor),
        ]),
      ),
    );
    setSpecs((s.data ?? []) as Specification[]);
    if (r.error) setMessage(r.error.message);
    else setRecommendationIds((r.data ?? []).map((row) => row.recommended_product_id));
  }, [productId]);
  useEffect(() => {
    load();
  }, [load]);
  // Gadgets / Mobile Accessories get the simplified, category-aware editor. A LIVE one keeps its status: every change is
  // checked against the publish rules BEFORE it is saved, using fresh database state.
  const loadedCategorySlug = categories.find((item) => item.id === loadedCategoryId)?.slug ?? null;
  const subcategoryBlocker = subcategoryEditBlocker({ productId, categorySlug: loadedCategorySlug, subcategoriesAvailable: subcategoryRows !== null });
  const subcategoryOptions = subcategoryOptionsFor(loadedCategoryId, subcategoryRows ?? [], loadedSubcategoryId);
  const manualMode = Boolean(productId) && isManualCategory(loadedCategorySlug);
  const liveGuard = manualMode && draft.publication_status === "published";
  const phoneOnly = manualMode ? { display: "none" } : undefined;
  // Every other category (Android, iPhones, Tablets, MacBooks): a LIVE product only accepts edits the server's publish
  // rules never read (description, SEO, homepage placement, specifications, stock, recommendations). Prices, variants and
  // commercial facts change through the server-checked Variants & Pricing table, so no edit here can break it.
  const serverSafeLive = Boolean(productId) && !manualMode && draft.publication_status === "published";
  // Every saved real product (draft or published, any category): the fully editable variant table, saved by ONE
  // Owner-only, server-checked call (apply_product_variant_edits). For a draft or a Gadget / Accessory the previous
  // tools (battery, SIM, grade, delete, commercial defaults) stay available below, folded; a live phone shows none.
  const variantManagerOn = Boolean(productId) && draft.data_class === "real";
  const serverSafeMessage = `This product is live. Prices, variants, PTA, condition, warranty and delivery are changed in the Variants & Pricing table, which checks every change on the server. Here you can edit the description, SEO, homepage placement, specifications, stock and images.`;
  const liveProblemsAfter = async (
    change: (state: LiveProductState) => LiveProductState,
    title: string = draft.title,
    brandId: string | null = draft.brand_id || null,
  ): Promise<string[]> => {
    if (!supabase || !productId) return ["Supabase is not configured."];
    const [variantRows, primary] = await Promise.all([
      supabase.from("product_variants").select("id,is_active,price_minor,delivery_scope,pta_status,condition").eq("product_id", productId),
      supabase.from("product_media").select("id", { count: "exact", head: true }).eq("product_id", productId).eq("is_primary", true).not("cloudinary_public_id", "is", null).not("secure_url", "is", null).gt("width", 0).gt("height", 0).gt("bytes", 0),
    ]);
    if (variantRows.error) return [variantRows.error.message];
    if (primary.error) return [primary.error.message];
    return liveProductProblems(change({
      categorySlug: loadedCategorySlug,
      title,
      brandId,
      activeRealBrandIds: brands.filter((item) => item.data_class === "real" && item.is_active).map((item) => item.id),
      variants: (variantRows.data ?? []) as LiveProductState["variants"],
      hasPrimaryImage: (primary.count ?? 0) > 0,
    }));
  };
  const blockedMessage = (problems: string[]) =>
    `Not saved — this product is live, and the change would break its publish rules: ${problems.join(" ")}`;
  const withProposedPrices = (state: LiveProductState): LiveProductState => ({
    ...state,
    variants: state.variants.map((item) => {
      const text = variantPrices[item.id];
      if (text === undefined) return item;
      try {
        return { ...item, price_minor: parsePkrMajorToMinor(text) };
      } catch {
        return item;
      }
    }),
  });
  const persistChangedVariantPricing = async () => {
    if (!supabase) return "Supabase is not configured.";

    for (const variant of variants) {
      let priceMinor: number;
      let compareAtPriceMinor: number | null;
      try {
        priceMinor = parsePkrMajorToMinor(
          variantPrices[variant.id] ??
            pkrMajorInputFromMinor(variant.price_minor),
        );
      } catch (error) {
        return error instanceof Error
          ? error.message
          : "Enter a valid PKR price.";
      }

      const compareAtInput = variantCompareAtPrices[variant.id] ??
        (variant.compare_at_price_minor === null
          ? ""
          : pkrMajorInputFromMinor(variant.compare_at_price_minor));
      try {
        compareAtPriceMinor = compareAtInput.trim()
          ? parsePkrMajorToMinor(compareAtInput)
          : null;
      } catch {
        return "Enter a valid Compare-at Price PKR value.";
      }
      if (
        compareAtPriceMinor !== null &&
        compareAtPriceMinor <= priceMinor
      ) {
        return "Compare-at Price PKR must be greater than Price PKR.";
      }

      if (
        priceMinor === variant.price_minor &&
        compareAtPriceMinor === variant.compare_at_price_minor
      ) continue;
      const { error } = await supabase
        .from("product_variants")
        .update({
          price_minor: priceMinor,
          compare_at_price_minor: compareAtPriceMinor,
        })
        .eq("id", variant.id);
      if (error) return error.message;
    }
    return null;
  };
  const persistRecommendations = async () => {
    if (!supabase || !productId) return null;
    const { error: deleteError } = await supabase
      .from("product_recommendations")
      .delete()
      .eq("source_product_id", productId)
      .eq("relation_type", "frequently_bought_together");
    if (deleteError) return deleteError.message;
    if (recommendationIds.length === 0) return null;
    const { error: insertError } = await supabase
      .from("product_recommendations")
      .insert(recommendationIds.map((recommendedProductId, sortOrder) => ({
        source_product_id: productId,
        recommended_product_id: recommendedProductId,
        relation_type: "frequently_bought_together",
        sort_order: sortOrder,
        is_active: true,
      })));
    return insertError?.message ?? null;
  };
  /** Live phone / tablet / MacBook: only columns the publish rules never read, so it stays valid and published. */
  const saveServerSafe = async () => {
    if (!supabase || !productId || !serverSafeLive) return;
    const { error } = await supabase.from("products").update(serverSafeLivePatch(draft as unknown as Record<string, unknown>)).eq("id", productId);
    if (error) {
      setMessage(error.message);
      return;
    }
    const recommendationError = await persistRecommendations();
    if (recommendationError) {
      setMessage(recommendationError);
      return;
    }
    const check = await supabase.rpc("validate_product_for_publication", { p_product_id: productId });
    const row = check.data?.[0];
    setMessage(
      check.error || !row?.is_valid
        ? `Saved (description / SEO / placement only); status still published. Server publish check reports existing problems: ${(row?.errors ?? [check.error?.message ?? "validation_failed"]).join(", ")}`
        : "Changes saved. Status unchanged: published (server publish check passed).",
    );
    await load();
  };
  const unpublishAndSaveDraft = async () => {
    if (!window.confirm("Take this product off the website and save it as a Draft? You can Validate & publish it again afterwards.")) return;
    await save();
  };
  /** Live Gadget / Accessory: checked first, then saved without touching publication status, category, slug or data class. */
  const saveChanges = async () => {
    if (!supabase || !productId) return;
    const problems = await liveProblemsAfter(withProposedPrices);
    if (problems.length) {
      setMessage(blockedMessage(problems));
      return;
    }
    const { error } = await supabase.from("products").update(safeProductPatch(draft as unknown as Record<string, unknown>)).eq("id", productId);
    if (error) {
      setMessage(error.message);
      return;
    }
    const variantPriceError = await persistChangedVariantPricing();
    if (variantPriceError) {
      setMessage(variantPriceError);
      return;
    }
    const recommendationError = await persistRecommendations();
    if (recommendationError) {
      setMessage(recommendationError);
      return;
    }
    const check = await supabase.rpc("validate_product_for_publication", { p_product_id: productId });
    const row = check.data?.[0];
    setMessage(
      check.error || !row?.is_valid
        ? `Saved; status still published, but the server check reports: ${(row?.errors ?? [check.error?.message ?? "validation_failed"]).join(", ")}`
        : "Changes saved. Status unchanged: published (server publish check passed).",
    );
    await load();
  };
  const save = async () => {
    if (!supabase) return;
    if (
      !draft.title.trim() ||
      !draft.slug.trim() ||
      !draft.category_id
    ) {
      setMessage("Title, slug, and category are required.");
      return;
    }
    const payload = {
      ...draft,
      is_flash_sale: draft.is_flash_sale,
      is_featured: draft.is_featured,
      is_best_seller: draft.is_best_seller,
      title: draft.title.trim(),
      slug: draft.slug.trim(),
      brand_id: draft.brand_id || null,
      short_description: draft.short_description || null,
      content: draft.content || null,
      default_warranty: draft.default_warranty || null,
      default_condition: draft.default_condition,
      default_delivery_scope: draft.default_delivery_scope || null,
      default_pta_status: draft.default_pta_status,
      seo_title: draft.seo_title || null,
      seo_description: draft.seo_description || null,
      publication_status: "draft" as const,
    };
    delete payload.id;
    // A subcategory belongs to one category (database foreign key): moving the product to another category clears it.
    if ("subcategory_id" in payload && payload.category_id !== loadedCategoryId) payload.subcategory_id = null;
    const result = productId
      ? await supabase
          .from("products")
          .update(payload)
          .eq("id", productId)
          .select("id")
          .single()
      : await supabase.from("products").insert(payload).select("id").single();
    if (result.error) setMessage(result.error.message);
    else if (!productId) location.href = `/admin/products/${result.data.id}`;
    else {
      const variantPriceError = await persistChangedVariantPricing();
      if (variantPriceError) {
        setMessage(variantPriceError);
        return;
      }
      const recommendationError = await persistRecommendations();
      if (recommendationError) {
        setMessage(recommendationError);
        return;
      }
      setMessage("Draft saved.");
      await load();
    }
  };
  // Updates only short_description / content (never publication_status), so a published product stays published.
  const saveDescription = async () => {
    if (!supabase || !productId || savingDescription) return;
    const patch = productDescriptionPatch(loadedDescription, {
      short_description: draft.short_description,
      content: draft.content,
    });
    if (!patch) {
      setMessage("Description unchanged — nothing to save.");
      return;
    }
    setSavingDescription(true);
    const { data, error } = await supabase
      .from("products")
      .update(patch)
      .eq("id", productId)
      .select("short_description,content,publication_status")
      .single();
    setSavingDescription(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    setLoadedDescription({ short_description: data.short_description ?? "", content: data.content ?? "" });
    setDraft((current) => ({
      ...current,
      short_description: data.short_description ?? "",
      content: data.content ?? "",
      publication_status: data.publication_status,
    }));
    setMessage(`Description saved. Status unchanged: ${data.publication_status}. Other unsaved edits on this page were not saved.`);
  };
  // Updates only is_fast_delivery (never publication_status or any other column). Display-only PDP badge.
  const [savingFastDelivery, setSavingFastDelivery] = useState(false);
  const saveFastDelivery = async (next: boolean) => {
    if (!supabase || !productId || savingFastDelivery || draft.is_fast_delivery === undefined) return;
    setSavingFastDelivery(true);
    const { data, error } = await supabase
      .from("products")
      .update({ is_fast_delivery: next })
      .eq("id", productId)
      .select("is_fast_delivery,publication_status")
      .single();
    setSavingFastDelivery(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    setDraft((current) => ({ ...current, is_fast_delivery: data.is_fast_delivery === true }));
    setMessage(`Fast Delivery badge ${data.is_fast_delivery ? "ON" : "OFF"}. Status unchanged: ${data.publication_status}. Other unsaved edits on this page were not saved.`);
  };
  // Updates only subcategory_id (never publication_status), after an explicit confirmation.
  const saveSubcategory = async () => {
    if (!supabase || !productId || savingSubcategory || subcategoryBlocker) return;
    const patch = subcategoryPatch(loadedSubcategoryId, subcategoryChoice);
    if (!patch) {
      setMessage("Subcategory unchanged — nothing to save.");
      return;
    }
    const fromName = subcategoryRows?.find((row) => row.id === loadedSubcategoryId)?.name ?? "None";
    const toName = subcategoryRows?.find((row) => row.id === patch.subcategory_id)?.name ?? "None";
    if (!window.confirm(`Change the Home Gadgets subcategory of “${draft.title}” from ${fromName} to ${toName}?` +
      "\n\nOnly the subcategory is saved. Publication status, prices, variants, stock, images and descriptions stay unchanged.")) return;
    setSavingSubcategory(true);
    const { data, error } = await supabase
      .from("products")
      .update(patch)
      .eq("id", productId)
      .select("subcategory_id,publication_status")
      .single();
    setSavingSubcategory(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    setLoadedSubcategoryId(data.subcategory_id ?? null);
    setSubcategoryChoice(data.subcategory_id ?? "");
    setDraft((current) => ({ ...current, subcategory_id: data.subcategory_id ?? null, publication_status: data.publication_status }));
    setMessage(`Subcategory saved: ${toName}. Status unchanged: ${data.publication_status}. Other unsaved edits on this page were not saved.`);
  };
  const publish = async () => {
    if (!supabase || !productId) return;
    const variantPriceError = await persistChangedVariantPricing();
    if (variantPriceError) {
      setMessage(variantPriceError);
      return;
    }
    const recommendationError = await persistRecommendations();
    if (recommendationError) {
      setMessage(recommendationError);
      return;
    }
    const validation = await supabase.rpc("validate_product_for_publication", {
      p_product_id: productId,
    });
    const row = validation.data?.[0];
    if (validation.error || !row?.is_valid) {
      setMessage(
        `Publication blocked: ${(row?.errors ?? [validation.error?.message ?? "validation_failed"]).join(", ")}`,
      );
      return;
    }
    const { error } = await supabase
      .from("products")
      .update({
        publication_status: "published",
        is_flash_sale: draft.is_flash_sale,
        is_featured: draft.is_featured,
        is_best_seller: draft.is_best_seller,
      })
      .eq("id", productId);
    setMessage(error?.message ?? "Published successfully.");
    if (!error) await load();
  };
  const addVariant = async () => {
    if (!supabase || !productId) return;
    if (serverSafeLive) {
      setMessage(serverSafeMessage);
      return;
    }
    let priceMinor: number;
    let compareAtPriceMinor: number | null;
    try {
      priceMinor = parsePkrMajorToMinor(newVariant.price);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Enter a valid PKR price.",
      );
      return;
    }
    try {
      compareAtPriceMinor = newVariant.compare_at_price.trim()
        ? parsePkrMajorToMinor(newVariant.compare_at_price)
        : null;
    } catch {
      setMessage("Enter a valid Compare-at Price PKR value.");
      return;
    }
    if (compareAtPriceMinor !== null && compareAtPriceMinor <= priceMinor) {
      setMessage("Compare-at Price PKR must be greater than Price PKR.");
      return;
    }
    const usedFacts = parseUsedPhoneFacts({
      condition: newVariant.condition,
      conditionGrade: newVariant.condition_grade,
      batteryHealth: newVariant.battery_health_percent,
      cycleCount: newVariant.battery_cycle_count,
    });
    if (!usedFacts.ok) {
      setMessage(usedFacts.message);
      return;
    }
    const simConfiguration = parseSimConfiguration(newVariant.sim_configuration);
    if (!simConfiguration.ok) {
      setMessage(simConfiguration.message);
      return;
    }
    // No duplicate variant (same identity the server uses for imports).
    const newIdentity = variantKey({ ram: newVariant.ram_display, storage: newVariant.storage_display, color: newVariant.color_finish, pta: newVariant.pta_status, condition: newVariant.condition, grade: usedFacts.values.condition_grade, batteryHealth: usedFacts.values.battery_health_percent, cycleCount: usedFacts.values.battery_cycle_count });
    if (variants.some((item) => variantKey({ ram: item.ram_display, storage: item.storage_display, color: item.color_finish, pta: item.pta_status, condition: item.condition, grade: item.condition_grade, batteryHealth: item.battery_health_percent, cycleCount: item.battery_cycle_count }) === newIdentity)) {
      setMessage("This variant already exists on the product (same RAM, storage, colour, PTA and condition).");
      return;
    }
    if (liveGuard) {
      const problems = await liveProblemsAfter((state) => ({
        ...state,
        variants: [...state.variants, { id: "new", is_active: true, price_minor: priceMinor, delivery_scope: newVariant.delivery_scope || null, pta_status: newVariant.pta_status, condition: newVariant.condition }],
      }));
      if (problems.length) {
        setMessage(blockedMessage(problems));
        return;
      }
    }
    // No SKU is sent: the database assigns the next sequential SKU for the
    // product's category (e.g. MB001) when the variant is inserted.
    const { error } = await supabase.from("product_variants").insert({
      ...usedFacts.values,
      product_id: productId,
      ram_display: newVariant.ram_display || null,
      storage_display: newVariant.storage_display || null,
      color_finish: newVariant.color_finish || null,
      price_minor: priceMinor,
      compare_at_price_minor: compareAtPriceMinor,
      pta_status: newVariant.pta_status,
      condition: newVariant.condition,
      sim_configuration: simConfiguration.value,
      delivery_scope: newVariant.delivery_scope || null,
      warranty_override: newVariant.warranty_override.trim() || null,
    });
    setMessage(error?.message ?? "Explicit variant added. SKU assigned automatically.");
    if (!error) {
      setNewVariant({
        ram_display: "",
        storage_display: "",
        color_finish: "",
        price: "",
        compare_at_price: "",
        pta_status: "unknown",
        condition: "unknown",
        condition_grade: "",
        battery_health_percent: "",
        battery_cycle_count: "",
        sim_configuration: "",
        delivery_scope: "",
        warranty_override: "",
      });
      await load();
    }
  };
  const saveVariantPrice = async (variantId: string) => {
    if (!supabase) return;
    if (!variants.some((item) => item.id === variantId)) return;
    if (serverSafeLive) {
      setMessage(serverSafeMessage);
      return;
    }
    if (liveGuard) {
      const problems = await liveProblemsAfter(withProposedPrices);
      if (problems.length) {
        setMessage(blockedMessage(problems));
        return;
      }
    }
    const error = await persistChangedVariantPricing();
    setMessage(error ?? "Variant pricing saved exactly.");
    if (!error) await load();
  };
  const saveVariantDetails = async () => {
    if (!supabase || !variantEditing || variantSaving) return;
    if (serverSafeLive) {
      setMessage(serverSafeMessage);
      setVariantEditing(null);
      return;
    }
    const usedFacts = parseUsedPhoneFacts({
      condition: variantEditing.condition,
      conditionGrade: variantEditing.condition_grade,
      batteryHealth: variantEditing.batteryHealthInput,
      cycleCount: variantEditing.cycleCountInput,
    });
    if (!usedFacts.ok) {
      setMessage(usedFacts.message);
      return;
    }
    const simConfiguration = parseSimConfiguration(variantEditing.sim_configuration);
    if (!simConfiguration.ok) {
      setMessage(simConfiguration.message);
      return;
    }
    if (liveGuard) {
      const editing = variantEditing;
      const problems = await liveProblemsAfter((state) =>
        withVariant(state, editing.id, { pta_status: editing.pta_status, condition: editing.condition, delivery_scope: editing.delivery_scope || null }),
      );
      if (problems.length) {
        setMessage(blockedMessage(problems));
        return;
      }
    }
    setVariantSaving(true);
    // The SKU is never sent: existing SKUs are permanent and read-only.
    const { error } = await supabase
      .from("product_variants")
      .update({
        ...usedFacts.values,
        storage_display: variantEditing.storage_display?.trim() || null,
        ram_display: variantEditing.ram_display?.trim() || null,
        color_finish: variantEditing.color_finish?.trim() || null,
        pta_status: variantEditing.pta_status,
        condition: variantEditing.condition,
        sim_configuration: simConfiguration.value,
        delivery_scope: variantEditing.delivery_scope || null,
        ...(manualMode ? { warranty_override: variantEditing.warranty_override?.trim() || null } : {}),
      })
      .eq("id", variantEditing.id);
    setVariantSaving(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    setVariantEditing(null);
    setMessage("Variant details saved.");
    await load();
  };
  /** Product-level commercial defaults -> every explicit variant. Writes only pta_status/condition (+ the product defaults). */
  const applyCommercialDefaults = async () => {
    if (!supabase || !productId || commercialBusy) return;
    if (serverSafeLive) {
      setMessage(serverSafeMessage);
      setCommercialConfirm(false);
      return;
    }
    const target = commercialWriteTarget(import.meta.env.VITE_SUPABASE_URL, import.meta.env.MODE);
    if (!target.allowed) {
      setMessage(target.reason ?? "Blocked: unknown environment.");
      setCommercialConfirm(false);
      return;
    }
    setCommercialBusy(true);
    setCommercialConfirm(false);
    try {
      const db = commercialDbDeps(supabase);
      const snapshot = await db.readSnapshot(productId);
      const stored = await db.readProduct(productId);
      const desired = { pta: draft.default_pta_status, condition: draft.default_condition };
      const plan = planCommercialDefaults(
        [{ id: productId, title: draft.title, slug: draft.slug, brandName: null, dataClass: draft.data_class, publicationStatus: null, defaultPta: stored.defaultPta, defaultCondition: stored.defaultCondition }],
        snapshot.variants as CommercialVariant[],
        desired,
        { overwriteExplicit: true },
      );
      const run = await runCommercialDefaults(plan, { supabaseUrl: import.meta.env.VITE_SUPABASE_URL, buildMode: import.meta.env.MODE, ...db });
      const entry = run.products[0];
      setMessage(
        run.outcome === "verified" && entry?.status === "updated"
          ? `Applied to ${entry.variantsUpdated} variant${entry.variantsUpdated === 1 ? "" : "s"}.`
          : run.outcome === "verified" && entry?.status === "already_correct"
            ? "All variants already have these defaults."
            : (entry?.message ?? run.message),
      );
      await load();
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : "Could not apply the commercial defaults.");
    } finally {
      setCommercialBusy(false);
    }
  };
  const commercialDefaultsReady = draft.default_pta_status !== "unknown" && draft.default_condition !== "unknown";
  const deleteVariant = async () => {
    if (!supabase || !variantPendingDelete || variantDeleting) return;
    if (serverSafeLive) {
      setMessage(serverSafeMessage);
      setVariantPendingDelete(null);
      return;
    }
    if (liveGuard) {
      const pending = variantPendingDelete;
      const problems = await liveProblemsAfter((state) => withVariant(state, pending.id, null));
      if (problems.length) {
        setMessage(blockedMessage(problems));
        setVariantPendingDelete(null);
        return;
      }
    }
    setVariantDeleting(true);
    const { data: media, error: mediaReadError } = await supabase
      .from("product_media")
      .select("id")
      .eq("variant_id", variantPendingDelete.id);
    if (mediaReadError) {
      setMessage(mediaReadError.message);
      setVariantDeleting(false);
      return;
    }
    for (const item of media ?? []) {
      const { error: mediaDeleteError } = await supabase.functions.invoke(
        "cloudinary-delete-media",
        { body: { mediaId: item.id } },
      );
      if (mediaDeleteError) {
        setMessage(`Variant deletion stopped: ${mediaDeleteError.message}`);
        setVariantDeleting(false);
        return;
      }
    }
    const { error } = await supabase.rpc("delete_product_variant", {
      p_variant_id: variantPendingDelete.id,
    });
    setVariantDeleting(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    setMessage(`Variant deleted: ${variantIdentity(variantPendingDelete)}.`);
    setVariantPendingDelete(null);
    await load();
  };
  const adjustStock = async (variantId: string) => {
    if (!supabase) return;
    const delta = Number(stock[variantId]);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!Number.isInteger(delta) || delta === 0 || !user) {
      setMessage("Enter a non-zero whole-number adjustment.");
      return;
    }
    const { error } = await supabase.from("inventory_movements").insert({
      variant_id: variantId,
      quantity_delta: delta,
      reason: "correction",
      actor_id: user.id,
      note: "Phase 4 Admin Studio adjustment",
    });
    setMessage(error?.message ?? "Inventory movement recorded.");
    if (!error) await load();
  };
  /** "Set stock to N": one ledger movement for the difference from the fresh on-hand number. */
  const setStockTo = async (variant: Variant) => {
    if (!supabase) return;
    const fresh = await supabase.from("admin_variant_inventory").select("quantity_on_hand").eq("variant_id", variant.id).maybeSingle();
    if (fresh.error) {
      setMessage(fresh.error.message);
      return;
    }
    const onHand = Number(fresh.data?.quantity_on_hand ?? 0);
    const plan = stockMovementTo(onHand, stockTarget[variant.id] ?? "");
    if (!plan.ok) {
      setMessage(plan.message);
      return;
    }
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setMessage("Sign in again to change stock.");
      return;
    }
    const { error } = await supabase.from("inventory_movements").insert({
      variant_id: variant.id,
      quantity_delta: plan.delta,
      reason: "correction",
      actor_id: user.id,
      note: `Admin Studio: stock set to ${onHand + plan.delta}`,
    });
    setMessage(error?.message ?? `Stock for ${variant.sku} set to ${onHand + plan.delta}.`);
    if (!error) {
      setStockTarget({ ...stockTarget, [variant.id]: "" });
      await load();
    }
  };
  const saveSpecEdit = async () => {
    if (!supabase || !specEditing) return;
    const problem = checkSpecEdit(specEditing, specs, specEditing.id);
    if (problem) {
      setMessage(problem);
      return;
    }
    const { error } = await supabase
      .from("product_specifications")
      .update({ specification_group: specEditing.section.trim() || null, label: specEditing.label.trim(), value: specEditing.value.trim() })
      .eq("id", specEditing.id);
    setMessage(error?.message ?? "Specification saved.");
    if (!error) {
      setSpecEditing(null);
      await load();
    }
  };
  const deleteSpec = async (spec: Specification) => {
    if (!supabase || !window.confirm(`Delete the specification "${spec.label}"?`)) return;
    const { error } = await supabase.from("product_specifications").delete().eq("id", spec.id);
    setMessage(error?.message ?? `Specification "${spec.label}" deleted.`);
    if (!error) await load();
  };
  const addSpec = async () => {
    if (!supabase || !productId) return;
    const specProblem = checkSpecEdit({ section: newSpec.specification_group, label: newSpec.label, value: newSpec.value }, specs, null);
    if (specProblem) {
      setMessage(specProblem);
      return;
    }
    const { error } = await supabase.from("product_specifications").insert({
      product_id: productId,
      specification_group: newSpec.specification_group || null,
      label: newSpec.label.trim(),
      value: newSpec.value.trim(),
      sort_order: specs.length,
    });
    setMessage(error?.message ?? "Specification added.");
    if (!error) {
      setNewSpec({ specification_group: "", label: "", value: "" });
      await load();
    }
  };
  return (
    <>
      <div className="editor-head">
        <a className="back-link" href="/admin/products">
          <ArrowLeft /> Products
        </a>
        <div>
          <span className="admin-kicker">
            {draft.publication_status.toUpperCase()} ·{" "}
            {draft.data_class.toUpperCase()} RECORD
          </span>
          <h1>{draft.title || "New product"}</h1>
          <p>
            {productId
              ? draft.slug
              : "Save the product identity before adding variants, inventory, specifications, or media."}
          </p>
        </div>
        <div>
          {serverSafeLive ? (
            <>
              <button className="admin-secondary" onClick={() => void saveServerSafe()}>
                Save changes (stays published)
              </button>
              <button className="admin-secondary" onClick={() => void unpublishAndSaveDraft()}>
                Unpublish &amp; edit as Draft
              </button>
            </>
          ) : liveGuard ? (
            <button className="admin-secondary" onClick={() => void saveChanges()}>
              Save changes (stays published)
            </button>
          ) : (
            <button className="admin-secondary" onClick={save}>
              Save draft
            </button>
          )}
          <button
            className="admin-primary"
            disabled={!productId}
            onClick={publish}
          >
            Validate & publish
          </button>
        </div>
      </div>
      <div className="editor-layout">
        <nav className="editor-tabs" aria-label="Product editor sections">
          {tabs.map((item) => (
            <button
              className={tab === item ? "active" : ""}
              onClick={() => setTab(item)}
              key={item}
            >
              {item}
              {item === "Variants & Pricing" && <span>{variants.length}</span>}
            </button>
          ))}
        </nav>
        <section className="editor-card">
          {message && (
            <div className="validation-callout">
              <ShieldCheck />
              <div>
                <strong>Catalog status</strong>
                <p>{message}</p>
              </div>
            </div>
          )}
          {tab === "Overview" && (
            <div className="form-grid">
              <label className="wide">
                Product title
                <input
                  value={draft.title}
                  readOnly={serverSafeLive}
                  onChange={(e) =>
                    setDraft({ ...draft, title: e.target.value })
                  }
                />
                {serverSafeLive && <small>Locked while live: the name decides New / Used rules. Use “Unpublish &amp; edit as Draft” to change it.</small>}
              </label>
              <label>
                Brand
                <select
                  value={draft.brand_id}
                  disabled={serverSafeLive}
                  onChange={(e) =>
                    setDraft({ ...draft, brand_id: e.target.value })
                  }
                >
                  <option value="">No brand</option>
                  {brands.map((x) => (
                    <option value={x.id} key={x.id}>
                      {x.name} · {x.data_class}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Category
                <select
                  value={draft.category_id}
                  disabled={manualMode || serverSafeLive}
                  onChange={(e) =>
                    setDraft({ ...draft, category_id: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {categories.map((x) => (
                    <option value={x.id} key={x.id}>
                      {x.name} · {x.data_class}
                    </option>
                  ))}
                </select>
              </label>
              {productId && loadedCategorySlug === "gadgets" && (
                <div className="wide subcategory-edit" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "8px 14px" }}>
                  <label style={{ minWidth: 240 }}>
                    Home Gadgets subcategory
                    <select
                      value={subcategoryChoice}
                      disabled={Boolean(subcategoryBlocker) || savingSubcategory}
                      onChange={(e) => setSubcategoryChoice(e.target.value)}
                    >
                      <option value="">None</option>
                      {subcategoryOptions.map((x) => (
                        <option value={x.id} key={x.id}>
                          {x.name}{x.is_active ? "" : " (inactive)"}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    className="admin-secondary"
                    disabled={Boolean(subcategoryBlocker) || savingSubcategory || !subcategoryPatch(loadedSubcategoryId, subcategoryChoice)}
                    onClick={saveSubcategory}
                  >
                    {savingSubcategory ? "Saving subcategory…" : "Save subcategory"}
                  </button>
                  <small>{subcategoryBlocker ?? "Saves only the subcategory, after you confirm. Publication status, prices, variants, stock and images stay unchanged."}</small>
                </div>
              )}
              <label className="wide">
                Slug
                <input
                  value={draft.slug}
                  readOnly={liveGuard || serverSafeLive}
                  onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                />
                {(liveGuard || serverSafeLive) && <small>The web address of a live product does not change.</small>}
              </label>
              <label className="wide">
                Short description
                <textarea
                  value={draft.short_description}
                  onChange={(e) =>
                    setDraft({ ...draft, short_description: e.target.value })
                  }
                />
              </label>
              <label className="wide">
                Product content
                <textarea
                  value={draft.content}
                  onChange={(e) =>
                    setDraft({ ...draft, content: e.target.value })
                  }
                />
              </label>
              {productId && (
                <div className="wide description-save" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 14px" }}>
                  <button
                    type="button"
                    className="admin-secondary"
                    disabled={savingDescription || !productDescriptionPatch(loadedDescription, { short_description: draft.short_description, content: draft.content })}
                    onClick={saveDescription}
                  >
                    {savingDescription ? "Saving description…" : "Save description"}
                  </button>
                  <small>Saves only the short description and product content. Publication status, prices, variants, stock and images stay unchanged.</small>
                </div>
              )}
              <label>
                Default warranty
                <input
                  value={draft.default_warranty}
                  readOnly={serverSafeLive}
                  onChange={(e) =>
                    setDraft({ ...draft, default_warranty: e.target.value })
                  }
                />
              </label>
              <label>
                Default condition
                <select
                  value={draft.default_condition}
                  disabled={serverSafeLive}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      default_condition: e.target
                        .value as Draft["default_condition"],
                    })
                  }
                >
                  <option value="unknown">Unresolved</option>
                  <option value="brand_new">Brand New</option>
                  <option value="used">Used</option>
                  <option value="open_box">Open Box</option>
                  <option value="refurbished">Refurbished</option>
                </select>
              </label>
              <label>
                Default delivery scope
                <select
                  value={draft.default_delivery_scope}
                  disabled={serverSafeLive}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      default_delivery_scope: e.target
                        .value as Draft["default_delivery_scope"],
                    })
                  }
                >
                  <option value="">Unresolved</option>
                  <option value="karachi_only">Karachi only</option>
                  <option value="nationwide">Nationwide</option>
                </select>
              </label>
              <label>
                Default PTA status
                <select
                  value={draft.default_pta_status}
                  disabled={serverSafeLive}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      default_pta_status: e.target
                        .value as Draft["default_pta_status"],
                    })
                  }
                >
                  <option value="unknown">Unresolved / Unknown</option>
                  <option value="approved">PTA Approved</option>
                  <option value="not_approved">Non-PTA</option>
                  <option value="not_applicable">Not Applicable</option>
                </select>
              </label>
              <label>
                Catalog class
                <select
                  value={draft.data_class}
                  disabled={manualMode || serverSafeLive}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      data_class: e.target.value as Draft["data_class"],
                    })
                  }
                >
                  <option value="development">
                    Development — never public
                  </option>
                  <option value="real">Real — Owner-approved facts only</option>
                </select>
              </label>
              <fieldset className="homepage-placement wide">
                <legend>Homepage Placement</legend>
                <div>
                  <label className="admin-checkbox">
                    <input type="checkbox" checked={draft.is_flash_sale} onChange={(e) => setDraft({ ...draft, is_flash_sale: e.target.checked })} />
                    <span>Flash Sale &amp; Deals</span>
                  </label>
                  <label className="admin-checkbox">
                    <input type="checkbox" checked={draft.is_featured} onChange={(e) => setDraft({ ...draft, is_featured: e.target.checked })} />
                    <span>Featured Product</span>
                  </label>
                  <label className="admin-checkbox">
                    <input type="checkbox" checked={draft.is_best_seller} onChange={(e) => setDraft({ ...draft, is_best_seller: e.target.checked })} />
                    <span>Best Seller</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="homepage-placement wide">
                <legend>Product Badge</legend>
                <div>
                  <label className="admin-checkbox">
                    <input
                      type="checkbox"
                      checked={draft.is_fast_delivery === true}
                      disabled={!productId || draft.is_fast_delivery === undefined || savingFastDelivery}
                      onChange={(e) => void saveFastDelivery(e.target.checked)}
                    />
                    <span>Fast Delivery — {draft.is_fast_delivery === true ? "ON" : "OFF"}</span>
                  </label>
                </div>
                <small>
                  {!productId
                    ? "Save the product first to set the Fast Delivery badge (default OFF)."
                    : draft.is_fast_delivery === undefined
                      ? "Unavailable until migration 202611250001 is applied."
                      : "Saved immediately. Shows the fixed Fast Delivery badge beside the price on the product page; OFF hides it."}
                </small>
              </fieldset>
            </div>
          )}
          {tab === "Variants & Pricing" && (
            <>
              <div className="editor-section-title">
                <h2>Explicit variants</h2>
                <p>
                  Each row is one actual combination. Unknown facts remain
                  unresolved and block publication.
                </p>
              </div>
              {variantManagerOn && productId && (
                <VariantManager productId={productId} published={draft.publication_status === "published"} mobilePhone={loadedCategorySlug === "mobile-phones"} storageChoices={usesStorageChoices(loadedCategorySlug)} onSaved={() => void load()} />
              )}
              {variantManagerOn && serverSafeLive ? null : (
              <LegacyVariantTools collapsed={variantManagerOn}>
              {serverSafeLive && (
                <div className="validation-callout">
                  <ShieldCheck />
                  <div>
                    <strong>Live product — variants are changed in the server-checked Variants &amp; Pricing table</strong>
                    <p>
                      {serverSafeMessage}
                    </p>
                  </div>
                </div>
              )}
              <div className="commercial-defaults-action">
                <button
                  type="button"
                  className="admin-secondary"
                  disabled={!commercialDefaultsReady || variants.length === 0 || commercialBusy || serverSafeLive}
                  title={commercialDefaultsReady ? undefined : "Set Default PTA status and Default condition (Product Details) first"}
                  onClick={() => setCommercialConfirm(true)}
                >
                  Apply commercial defaults to all variants
                </button>
                {!commercialDefaultsReady && <small>Set Default PTA status and Default condition first.</small>}
                {commercialConfirm && (
                  <div className="commercial-defaults-confirm" role="alertdialog" aria-label="Confirm commercial defaults">
                    <strong>
                      Apply to {variants.length} variant{variants.length === 1 ? "" : "s"}?
                    </strong>
                    <span>PTA: {ptaLabel(draft.default_pta_status)}</span>
                    <span>Condition: {draft.default_condition === "brand_new" ? "New / Box Pack (Brand New)" : draft.default_condition.replace("_", " ")}</span>
                    <small>Only PTA and Condition change. Prices, stock, SKUs, images and publication are untouched.</small>
                    <div>
                      <button type="button" className="admin-primary" onClick={() => void applyCommercialDefaults()}>
                        Confirm
                      </button>
                      <button type="button" className="admin-secondary" onClick={() => setCommercialConfirm(false)}>
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <div className="form-grid">
                <label>
                  SKU
                  <input value="Assigned on save" disabled aria-disabled="true" />
                  <small>SKU assigned automatically.</small>
                </label>
                <label>
                  Price PKR
                  <input
                    type="number"
                    min="0"
                    value={newVariant.price}
                    onChange={(e) =>
                      setNewVariant({ ...newVariant, price: e.target.value })
                    }
                  />
                </label>
                <label>
                  Compare-at Price PKR
                  <input
                    type="number"
                    min="0"
                    value={newVariant.compare_at_price}
                    onChange={(e) =>
                      setNewVariant({
                        ...newVariant,
                        compare_at_price: e.target.value,
                      })
                    }
                  />
                </label>
                <label style={phoneOnly}>
                  Storage
                  <input
                    value={newVariant.storage_display}
                    onChange={(e) =>
                      setNewVariant({
                        ...newVariant,
                        storage_display: e.target.value,
                      })
                    }
                  />
                </label>
                <label style={phoneOnly}>
                  RAM
                  <input
                    value={newVariant.ram_display}
                    onChange={(e) =>
                      setNewVariant({
                        ...newVariant,
                        ram_display: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Color / finish
                  <input
                    value={newVariant.color_finish}
                    onChange={(e) =>
                      setNewVariant({
                        ...newVariant,
                        color_finish: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  PTA
                  <select
                    value={newVariant.pta_status}
                    onChange={(e) =>
                      setNewVariant({
                        ...newVariant,
                        pta_status: e.target.value,
                      })
                    }
                  >
                    <option value="unknown">Unknown</option>
                    <option value="approved">Approved</option>
                    <option value="not_approved">Not approved</option>
                    <option value="not_applicable">Not applicable</option>
                  </select>
                </label>
                <label>
                  Condition
                  <select
                    value={newVariant.condition}
                    onChange={(e) =>
                      setNewVariant({
                        ...newVariant,
                        condition: e.target.value,
                        // Grade applies to used phones only.
                        condition_grade:
                          e.target.value === "used" ? newVariant.condition_grade : "",
                      })
                    }
                  >
                    <option value="unknown">Unknown</option>
                    <option value="brand_new">Brand new</option>
                    <option value="used">Used</option>
                    <option value="open_box">Open box</option>
                    <option value="refurbished">Refurbished</option>
                  </select>
                </label>
                <label style={phoneOnly}>
                  Condition Grade
                  <select
                    value={newVariant.condition_grade}
                    disabled={newVariant.condition !== "used"}
                    onChange={(e) =>
                      setNewVariant({ ...newVariant, condition_grade: e.target.value })
                    }
                  >
                    <option value="">None</option>
                    {CONDITION_GRADES.map((grade) => (
                      <option key={grade} value={grade}>{grade}</option>
                    ))}
                  </select>
                  <small>Used phones only.</small>
                </label>
                <label style={phoneOnly}>
                  Battery Health %
                  <input
                    type="number"
                    min="1"
                    max="100"
                    step="1"
                    value={newVariant.battery_health_percent}
                    onChange={(e) =>
                      setNewVariant({ ...newVariant, battery_health_percent: e.target.value })
                    }
                  />
                  <small>Optional · 1–100</small>
                </label>
                <label style={phoneOnly}>
                  Battery Cycle Count
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={newVariant.battery_cycle_count}
                    onChange={(e) =>
                      setNewVariant({ ...newVariant, battery_cycle_count: e.target.value })
                    }
                  />
                  <small>Optional · 0 or more</small>
                </label>
                <label style={phoneOnly}>
                  SIM Configuration
                  <select
                    value={newVariant.sim_configuration}
                    onChange={(e) =>
                      setNewVariant({ ...newVariant, sim_configuration: e.target.value })
                    }
                  >
                    <option value="">None</option>
                    {SIM_CONFIGURATIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                  <small>Optional · blank stays empty</small>
                </label>
                <label>
                  Delivery
                  <select
                    value={newVariant.delivery_scope}
                    onChange={(e) =>
                      setNewVariant({
                        ...newVariant,
                        delivery_scope: e.target.value,
                      })
                    }
                  >
                    <option value="">Unresolved</option>
                    <option value="karachi_only">Karachi only</option>
                    <option value="nationwide">Nationwide</option>
                  </select>
                </label>
                {manualMode && (
                  <label>
                    Warranty
                    <input
                      value={newVariant.warranty_override}
                      placeholder="Optional"
                      onChange={(e) => setNewVariant({ ...newVariant, warranty_override: e.target.value })}
                    />
                  </label>
                )}
                <button
                  className="admin-primary"
                  disabled={!productId || serverSafeLive}
                  onClick={addVariant}
                >
                  <Plus /> Add explicit variant
                </button>
              </div>
              <div className="variant-list">
                {variants.map((v) => (
                  <article key={v.id} className={v.is_active ? undefined : "variant-hidden"}>
                    <div>
                      <strong>
                        {variantIdentity(v)}
                      </strong>
                      <span>{v.is_active ? "Explicit row" : "Hidden from the store"}</span>
                    </div>
                    <code>{v.sku}</code>
                    <div>
                      <label>
                        Price PKR
                        <input
                          inputMode="decimal"
                          value={
                            variantPrices[v.id] ??
                            pkrMajorInputFromMinor(v.price_minor)
                          }
                          onChange={(event) =>
                            setVariantPrices({
                              ...variantPrices,
                              [v.id]: event.target.value,
                            })
                          }
                        />
                      </label>
                      <label>
                        Compare-at Price PKR
                        <input
                          inputMode="decimal"
                          value={variantCompareAtPrices[v.id] ?? (v.compare_at_price_minor === null ? "" : pkrMajorInputFromMinor(v.compare_at_price_minor))}
                          onChange={(event) =>
                            setVariantCompareAtPrices({
                              ...variantCompareAtPrices,
                              [v.id]: event.target.value,
                            })
                          }
                        />
                      </label>
                      <small>{formatPkrMinor(v.price_minor)}</small>
                      <button
                        className="admin-secondary"
                        disabled={serverSafeLive}
                        onClick={() => saveVariantPrice(v.id)}
                      >
                        Save pricing
                      </button>
                    </div>
                    <span>{ptaLabel(v.pta_status)}</span>
                    <span>{v.quantity ?? 0} units</span>
                    <div className="variant-actions">
                      <button type="button" className="variant-edit" disabled={serverSafeLive} onClick={() => setVariantEditing(editableVariant(v))} aria-label={`Edit variant ${variantIdentity(v)}`}><Pencil /></button>
                      <button type="button" className="variant-delete" disabled={serverSafeLive} onClick={() => setVariantPendingDelete(v)} aria-label={`Delete variant ${variantIdentity(v)}`}><Trash2 /></button>
                    </div>
                    <dl className="variant-facts" aria-label={`Facts for ${v.sku}`}>
                      <div><dt>SKU</dt><dd>{v.sku}</dd></div>
                      {variantFacts(v).map((fact) => (
                        <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
                      ))}
                    </dl>
                  </article>
                ))}
              </div>
              </LegacyVariantTools>
              )}
            </>
          )}
          {tab === "Inventory" && (
            <>
              <div className="editor-section-title">
                <h2>Inventory ledger</h2>
                <p>
                  Record numeric movements. Existing history is never
                  overwritten.
                </p>
              </div>
              <div className="variant-list">
                {variants.map((v) => (
                  <article key={v.id}>
                    <div>
                      <strong>{v.sku}</strong>
                      <span>{v.quantity ?? 0} on hand</span>
                    </div>
                    <input
                      type="number"
                      value={stock[v.id] ?? ""}
                      onChange={(e) =>
                        setStock({ ...stock, [v.id]: e.target.value })
                      }
                      placeholder="Adjustment"
                    />
                    <button
                      className="admin-secondary"
                      onClick={() => adjustStock(v.id)}
                    >
                      Record movement
                    </button>
                    <input
                      type="number"
                      min="0"
                      value={stockTarget[v.id] ?? ""}
                      onChange={(e) => setStockTarget({ ...stockTarget, [v.id]: e.target.value })}
                      placeholder="Set stock to"
                      aria-label={`Set stock for ${v.sku}`}
                    />
                    <button className="admin-secondary" onClick={() => void setStockTo(v)}>
                      Set stock
                    </button>
                  </article>
                ))}
              </div>
            </>
          )}
          {tab === "Specifications" && (
            <>
              <div className="editor-section-title">
                <h2>Specifications</h2>
              </div>
              <div className="form-grid">
                <label>
                  Specification Section
                  <input
                    value={newSpec.specification_group}
                    onChange={(e) =>
                      setNewSpec({
                        ...newSpec,
                        specification_group: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Specification Name
                  <input
                    value={newSpec.label}
                    onChange={(e) =>
                      setNewSpec({ ...newSpec, label: e.target.value })
                    }
                  />
                </label>
                <label>
                  Specification Value
                  <input
                    value={newSpec.value}
                    onChange={(e) =>
                      setNewSpec({ ...newSpec, value: e.target.value })
                    }
                  />
                </label>
                <button
                  className="admin-primary"
                  disabled={!productId}
                  onClick={addSpec}
                >
                  <Plus /> Add Specification
                </button>
              </div>
              <div className="variant-list">
                {specs.map((s) =>
                  specEditing?.id === s.id ? (
                    <article key={s.id}>
                      <input aria-label="Specification section" value={specEditing.section} onChange={(e) => setSpecEditing({ ...specEditing, section: e.target.value })} placeholder="Section" />
                      <input aria-label="Specification name" value={specEditing.label} onChange={(e) => setSpecEditing({ ...specEditing, label: e.target.value })} />
                      <input aria-label="Specification value" value={specEditing.value} onChange={(e) => setSpecEditing({ ...specEditing, value: e.target.value })} />
                      <div className="variant-actions">
                        <button type="button" className="admin-primary" onClick={() => void saveSpecEdit()}>Save</button>
                        <button type="button" className="admin-secondary" onClick={() => setSpecEditing(null)}>Cancel</button>
                      </div>
                    </article>
                  ) : (
                    <article key={s.id}>
                      <div>
                        <strong>{s.label}</strong>
                        <span>{s.specification_group || "General"}</span>
                      </div>
                      <span>{s.value}</span>
                      <div className="variant-actions">
                        <button type="button" className="variant-edit" onClick={() => setSpecEditing({ id: s.id, section: s.specification_group ?? "", label: s.label, value: s.value })} aria-label={`Edit specification ${s.label}`}><Pencil /></button>
                        <button type="button" className="variant-delete" onClick={() => void deleteSpec(s)} aria-label={`Delete specification ${s.label}`}><Trash2 /></button>
                      </div>
                    </article>
                  ),
                )}
              </div>
            </>
          )}
          {tab === "Media" && <MediaManager productId={productId} />}{" "}
          {tab === "Frequently Bought Together" && (
            <div className="recommendation-editor">
              <div className="editor-section-title">
                <h2>Frequently Bought Together</h2>
                <p>Select products commonly purchased with this item. Add up to four; their order is used on the storefront.</p>
              </div>
              {!productId ? (
                <p>Save this product before adding recommendations.</p>
              ) : (
                <>
                  <label className="recommendation-search">
                    <Search />
                    <input
                      aria-label="Search recommendation products"
                      value={recommendationQuery}
                      onChange={(event) => setRecommendationQuery(event.target.value)}
                      placeholder="Search products by title, brand or slug"
                    />
                  </label>
                  <div className="recommendation-selected">
                    {recommendationIds.map((id, index) => {
                      const item = recommendationOptions.find((option) => option.id === id);
                      if (!item) return null;
                      return (
                        <article key={id}>
                          <div><strong>{item.title}</strong><span>{item.brand?.name ?? "Unbranded"}</span></div>
                          <span>{item.product_variants.length ? formatPkrMinor(Math.min(...item.product_variants.map((variant) => variant.price_minor))) : "No price"}</span>
                          <div className="recommendation-order">
                            <button type="button" disabled={index === 0} onClick={() => setRecommendationIds((items) => items.map((value, itemIndex) => itemIndex === index - 1 ? id : itemIndex === index ? items[index - 1] : value))} aria-label={`Move ${item.title} up`}><ArrowUp /></button>
                            <button type="button" disabled={index === recommendationIds.length - 1} onClick={() => setRecommendationIds((items) => items.map((value, itemIndex) => itemIndex === index + 1 ? id : itemIndex === index ? items[index + 1] : value))} aria-label={`Move ${item.title} down`}><ArrowDown /></button>
                            <button type="button" onClick={() => setRecommendationIds((items) => items.filter((value) => value !== id))} aria-label={`Remove ${item.title}`}><X /></button>
                          </div>
                        </article>
                      );
                    })}
                    {recommendationIds.length === 0 && <p>No recommendations selected.</p>}
                  </div>
                  <div className="recommendation-options">
                    {recommendationOptions
                      .filter((item) => item.data_class === "real" && item.publication_status === "published")
                      .filter((item) => item.id !== productId && !recommendationIds.includes(item.id))
                      .filter((item) => `${item.title} ${item.slug} ${item.brand?.name ?? ""}`.toLowerCase().includes(recommendationQuery.trim().toLowerCase()))
                      .map((item) => (
                        <button type="button" key={item.id} disabled={recommendationIds.length >= 4} onClick={() => setRecommendationIds((items) => items.includes(item.id) ? items : [...items, item.id])}>
                          <span><strong>{item.title}</strong><small>{item.brand?.name ?? "Unbranded"} · {item.publication_status} · {item.data_class}</small></span>
                          <span>{item.product_variants.length ? formatPkrMinor(Math.min(...item.product_variants.map((variant) => variant.price_minor))) : "No price"}</span>
                          <Plus />
                        </button>
                      ))}
                  </div>
                  <p className="recommendation-count">{recommendationIds.length} of 4 selected. Use Save draft or Validate &amp; publish to persist changes.</p>
                </>
              )}
            </div>
          )}
          {tab === "SEO & Publishing" && (
            <div className="form-grid">
              <label className="wide">
                SEO title
                <input
                  maxLength={70}
                  value={draft.seo_title}
                  onChange={(e) =>
                    setDraft({ ...draft, seo_title: e.target.value })
                  }
                />
              </label>
              <label className="wide">
                SEO description
                <textarea
                  maxLength={170}
                  value={draft.seo_description}
                  onChange={(e) =>
                    setDraft({ ...draft, seo_description: e.target.value })
                  }
                />
              </label>
              <div className="validation-callout wide">
                <ShieldCheck />
                <div>
                  <strong>Validated publication only</strong>
                  <p>
                    Real class, active real brand/category, explicit resolved
                    variants, warranty (where the category needs it), delivery, and complete primary
                    Cloudinary media are required.
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
      {variantPendingDelete && (
        <div className="admin-dialog-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !variantDeleting) setVariantPendingDelete(null);
        }}>
          <section className="admin-confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="delete-variant-title" aria-describedby="delete-variant-description">
            <div className="admin-confirm-icon"><Trash2 /></div>
            <h2 id="delete-variant-title">Delete this variant?</h2>
            <p id="delete-variant-description">This permanently removes the explicit variant and its associated inventory records.</p>
            <strong>{variantIdentity(variantPendingDelete)}</strong>
            <div>
              <button type="button" className="admin-secondary" disabled={variantDeleting} onClick={() => setVariantPendingDelete(null)}>Cancel</button>
              <button type="button" className="admin-destructive" disabled={variantDeleting} onClick={() => void deleteVariant()}>{variantDeleting ? "Deleting…" : "Delete variant"}</button>
            </div>
          </section>
        </div>
      )}
      {variantEditing && (
        <div className="admin-dialog-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !variantSaving) setVariantEditing(null);
        }}>
          <section className="admin-variant-dialog" role="dialog" aria-modal="true" aria-labelledby="edit-variant-title">
            <h2 id="edit-variant-title">Edit explicit variant</h2>
            <p>Update only verified commercial identity fields. Inventory remains in the Inventory tab.</p>
            <div className="form-grid">
              <label className="wide">SKU<input value={variantEditing.sku} readOnly aria-readonly="true" /><small>SKU assigned automatically and cannot be changed.</small></label>
              <label style={phoneOnly}>Storage<input value={variantEditing.storage_display ?? ""} onChange={(event) => setVariantEditing({ ...variantEditing, storage_display: event.target.value || null })} /></label>
              <label style={phoneOnly}>RAM<input value={variantEditing.ram_display ?? ""} onChange={(event) => setVariantEditing({ ...variantEditing, ram_display: event.target.value || null })} /></label>
              <label>Color / finish<input value={variantEditing.color_finish ?? ""} onChange={(event) => setVariantEditing({ ...variantEditing, color_finish: event.target.value || null })} /></label>
              <label>PTA<select value={variantEditing.pta_status} onChange={(event) => setVariantEditing({ ...variantEditing, pta_status: event.target.value })}><option value="unknown">Unknown</option><option value="approved">Approved</option><option value="not_approved">Not approved</option><option value="not_applicable">Not applicable</option></select></label>
              <label>Condition<select value={variantEditing.condition} onChange={(event) => setVariantEditing({ ...variantEditing, condition: event.target.value, condition_grade: event.target.value === "used" ? variantEditing.condition_grade : null })}><option value="unknown">Unknown</option><option value="brand_new">Brand new</option><option value="used">Used</option><option value="open_box">Open box</option><option value="refurbished">Refurbished</option></select></label>
              <label style={phoneOnly}>Condition Grade<select value={variantEditing.condition_grade ?? ""} disabled={variantEditing.condition !== "used"} onChange={(event) => setVariantEditing({ ...variantEditing, condition_grade: event.target.value || null })}><option value="">None</option>{CONDITION_GRADES.map((grade) => <option key={grade} value={grade}>{grade}</option>)}</select><small>Used phones only.</small></label>
              <label style={phoneOnly}>Battery Health %<input type="number" min="1" max="100" step="1" value={variantEditing.batteryHealthInput} onChange={(event) => setVariantEditing({ ...variantEditing, batteryHealthInput: event.target.value })} /><small>Optional · 1–100 · blank stays empty</small></label>
              <label style={phoneOnly}>Battery Cycle Count<input type="number" min="0" step="1" value={variantEditing.cycleCountInput} onChange={(event) => setVariantEditing({ ...variantEditing, cycleCountInput: event.target.value })} /><small>Optional · 0 or more · blank stays empty</small></label>
              <label style={phoneOnly}>SIM Configuration<select value={variantEditing.sim_configuration ?? ""} onChange={(event) => setVariantEditing({ ...variantEditing, sim_configuration: event.target.value || null })}><option value="">None</option>{SIM_CONFIGURATIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select><small>Optional · blank stays empty</small></label>
              <label>Delivery<select value={variantEditing.delivery_scope ?? ""} onChange={(event) => setVariantEditing({ ...variantEditing, delivery_scope: event.target.value || null })}><option value="">Unresolved</option><option value="karachi_only">Karachi only</option><option value="nationwide">Nationwide</option></select></label>
              {manualMode && <label>Warranty<input value={variantEditing.warranty_override ?? ""} placeholder="Optional" onChange={(event) => setVariantEditing({ ...variantEditing, warranty_override: event.target.value || null })} /></label>}
            </div>
            <div><button type="button" className="admin-secondary" disabled={variantSaving} onClick={() => setVariantEditing(null)}>Cancel</button><button type="button" className="admin-primary" disabled={variantSaving} onClick={() => void saveVariantDetails()}>{variantSaving ? "Saving…" : "Save variant"}</button></div>
          </section>
        </div>
      )}
    </>
  );
}
