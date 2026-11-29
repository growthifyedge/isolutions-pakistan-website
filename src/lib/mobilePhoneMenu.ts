// Dynamic Mobile Phones brand menu (Owner-approved 2026-11-29). Replaces the fixed 14-brand list (Option B) with the
// brands that actually have PUBLISHED products in the Mobile Phones category, from the existing public catalogue
// search (search_public_catalog only returns published, real products). No new RPC, no migration.
// - Loaded once per browser session, only when a visitor first opens the Mobile Phones menu / drawer, then cached.
// - Brands are also checked against the already-loaded public taxonomy (real + active brands with published products),
//   so an inactive brand never appears. Duplicates (same slug or same name) are merged.
// - Order: the familiar configured order first, then any other brand alphabetically (ZTE, VgoTel, Villaon, Sego, Dcode…).
import { MOBILE_PHONES_CATEGORY_SLUG, mobilePhoneBrandHref, mobilePhoneBrands } from "./collections.ts";

export type MenuBrand = { label: string; slug: string; href: string };
type BrandRef = { name: string; slug: string };
type PhoneProduct = { brand: BrandRef | null };

export const MOBILE_MENU_CACHE_KEY = "isp.mobilePhoneMenuBrands.v1";
export const MOBILE_MENU_CACHE_MS = 30 * 60 * 1000;

const configuredOrder = new Map<string, number>(mobilePhoneBrands.map((brand, index) => [brand.slug, index]));
const configuredLabel = new Map<string, string>(mobilePhoneBrands.map((brand) => [brand.slug, brand.label]));
const nameKey = (name: string) => name.trim().toLowerCase().replace(/\s+/g, " ");

/**
 * Menu entries from the brands of published phones. `activeBrands` = the public taxonomy brands; when it is loaded
 * (non-empty) a brand must be in it. iPhone keeps its label and its own collection link.
 */
export function buildMobilePhoneMenu(phoneBrands: readonly BrandRef[], activeBrands: readonly BrandRef[] = []): MenuBrand[] {
  const active = new Set(activeBrands.map((brand) => brand.slug));
  const seenSlugs = new Set<string>();
  const seenNames = new Set<string>();
  const entries: MenuBrand[] = [];
  for (const brand of phoneBrands) {
    const slug = brand?.slug?.trim();
    const name = brand?.name?.trim();
    if (!slug || !name) continue;
    if (active.size > 0 && !active.has(slug)) continue;
    const label = configuredLabel.get(slug) ?? name;
    if (seenSlugs.has(slug) || seenNames.has(nameKey(label))) continue;
    seenSlugs.add(slug);
    seenNames.add(nameKey(label));
    entries.push({ label, slug, href: mobilePhoneBrandHref(slug) });
  }
  return entries.sort((a, b) => {
    const ia = configuredOrder.get(a.slug) ?? Number.POSITIVE_INFINITY;
    const ib = configuredOrder.get(b.slug) ?? Number.POSITIVE_INFINITY;
    return ia !== ib ? ia - ib : a.label.localeCompare(b.label, "en", { sensitivity: "base" });
  });
}

/** Distinct brands of the given published phone products. */
export function phoneBrandsOf(products: readonly PhoneProduct[]): BrandRef[] {
  const bySlug = new Map<string, BrandRef>();
  for (const product of products) {
    if (product.brand?.slug && product.brand.name && !bySlug.has(product.brand.slug)) {
      bySlug.set(product.brand.slug, { name: product.brand.name, slug: product.brand.slug });
    }
  }
  return [...bySlug.values()];
}

/**
 * Until the phone brands are loaded (or if loading fails): the configured brands that the public taxonomy lists as
 * real, active and published — never a brand without any published product.
 */
export function fallbackMobilePhoneMenu(activeBrands: readonly BrandRef[]): MenuBrand[] {
  const active = new Map(activeBrands.map((brand) => [brand.slug, brand]));
  return buildMobilePhoneMenu(
    mobilePhoneBrands.filter((brand) => active.has(brand.slug)).map((brand) => ({ name: active.get(brand.slug)!.name, slug: brand.slug })),
    activeBrands,
  );
}

type CacheStore = Pick<Storage, "getItem" | "setItem">;
let inFlight: Promise<BrandRef[]> | null = null;
const defaultStore = (): CacheStore | null => {
  try {
    return typeof sessionStorage === "undefined" ? null : sessionStorage;
  } catch {
    return null;
  }
};

/** The cached phone brands of this session, or null when missing, expired or unreadable (no request). */
export function readCachedMobilePhoneBrands(store: CacheStore | null = defaultStore(), now: () => number = Date.now): BrandRef[] | null {
  try {
    const cached = store?.getItem(MOBILE_MENU_CACHE_KEY);
    if (!cached) return null;
    const parsed = JSON.parse(cached) as { at?: number; brands?: BrandRef[] };
    return typeof parsed.at === "number" && now() - parsed.at < MOBILE_MENU_CACHE_MS && Array.isArray(parsed.brands) ? parsed.brands : null;
  } catch {
    return null;
  }
}

/**
 * Brands of published Mobile Phones, at most one catalogue load per session (sessionStorage, 30 minutes);
 * concurrent callers share one request. `fetchPhones` is the existing fetchAllPublicCatalog.
 */
export function loadMobilePhoneBrands(
  fetchPhones: (filters: { categories: string[] }) => Promise<PhoneProduct[]>,
  store: CacheStore | null = defaultStore(),
  now: () => number = Date.now,
): Promise<BrandRef[]> {
  const cached = readCachedMobilePhoneBrands(store, now);
  if (cached) return Promise.resolve(cached);
  if (!inFlight) {
    inFlight = fetchPhones({ categories: [MOBILE_PHONES_CATEGORY_SLUG] })
      .then((products) => {
        const brands = phoneBrandsOf(products);
        try {
          store?.setItem(MOBILE_MENU_CACHE_KEY, JSON.stringify({ at: now(), brands }));
        } catch {
          // Storage full / blocked: still use the result for this page.
        }
        return brands;
      })
      .finally(() => {
        inFlight = null;
      });
  }
  return inFlight;
}
