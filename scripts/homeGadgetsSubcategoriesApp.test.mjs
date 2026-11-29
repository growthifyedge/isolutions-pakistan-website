// Home Gadgets subcategories — storefront collection resolution, navigation wiring and Admin editor helpers.
// Pure functions and source checks only; no database.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ACCESSORIES_EXTRA_PRODUCT_IDS, resolveCollection, withoutExcludedProducts } from "../src/lib/collections.ts";
import { HOME_GADGET_SUBCATEGORIES, matchHomeGadgetSubcategory } from "../src/lib/homeGadgetSubcategories.ts";
import { subcategoryEditBlocker, subcategoryOptionsFor, subcategoryPatch } from "../src/lib/productSubcategoryEdit.ts";

const taxonomy = {
  brands: [{ id: "b1", name: "Apple", slug: "apple" }],
  categories: [
    { id: "c1", name: "Gadgets", slug: "gadgets" },
    { id: "c4", name: "Mobile Accessories", slug: "mobile-accessories" },
    { id: "c5", name: "Mobile Phones", slug: "mobile-phones" },
  ],
};
const storefront = readFileSync(new URL("../src/StorefrontApp.tsx", import.meta.url), "utf8");

// ---------------- storefront ----------------

test("the 10 Owner-approved subcategories, in order, with the mapping file's slugs", () => {
  assert.deepEqual(HOME_GADGET_SUBCATEGORIES.map((s) => s.name), [
    "Kitchen & Dining", "Storage & Organizers", "Home & Living", "Bathroom Essentials", "Health & Beauty",
    "Gadgets & Accessories", "Bags & Travel", "Laundry & Cleaning", "Sports & Outdoors", "Kids & Toys",
  ]);
  assert.deepEqual(HOME_GADGET_SUBCATEGORIES.map((s) => s.slug), [
    "kitchen-dining", "storage-organizers", "home-living", "bathroom-essentials", "health-beauty",
    "gadgets-accessories", "bags-travel", "laundry-cleaning", "sports-outdoors", "kids-toys",
  ]);
});

test("each subcategory page filters gadgets by the stored subcategory (no title search) and keeps the Watches/Bands exclusion", () => {
  for (const subcategory of HOME_GADGET_SUBCATEGORIES) {
    const collection = resolveCollection("/collections/home-gadgets", taxonomy, `?type=${subcategory.slug}`);
    assert.equal(collection?.available, true);
    assert.equal(collection?.title, subcategory.name);
    assert.deepEqual(collection?.filters.categories, ["gadgets"]);
    assert.deepEqual(collection?.filters.subcategories, [subcategory.slug]);
    assert.equal(collection?.filters.search, undefined);
    assert.equal(collection?.homeGadgetSubcategory, subcategory.slug);
    assert.deepEqual(collection?.excludeProductIds, ACCESSORIES_EXTRA_PRODUCT_IDS);
    assert.deepEqual(collection?.breadcrumbs.map((b) => b.label), ["Home", "Home Gadgets", subcategory.name]);
  }
  // A watch that somehow carried a subcategory is still hidden from Home Gadgets.
  const watch = { id: ACCESSORIES_EXTRA_PRODUCT_IDS[0] };
  const collection = resolveCollection("/collections/home-gadgets", taxonomy, "?type=kitchen-dining");
  assert.deepEqual(withoutExcludedProducts([watch, { id: "other" }], collection?.excludeProductIds), [{ id: "other" }]);
});

test("the main page shows the chips (All active); the existing six type pages are unchanged", () => {
  const main = resolveCollection("/collections/home-gadgets", taxonomy);
  assert.equal(main?.homeGadgetSubcategory, "");
  assert.deepEqual(main?.filters, { categories: ["gadgets"], brands: [] });
  const existing = { "smart-home": "Smart Home", routers: "Routers", cameras: "Cameras", "home-appliances": "Home Appliances", "personal-care": "Personal Care", "smart-tvs": "Smart TVs" };
  for (const [type, label] of Object.entries(existing)) {
    const collection = resolveCollection("/collections/home-gadgets", taxonomy, `?type=${type}`);
    assert.equal(collection?.title, label);
    assert.equal(collection?.filters.search, label);
    assert.equal(collection?.filters.subcategories, undefined);
    assert.equal(collection?.homeGadgetSubcategory, undefined);
    assert.deepEqual(collection?.excludeProductIds, ACCESSORIES_EXTRA_PRODUCT_IDS);
  }
  assert.equal(resolveCollection("/collections/home-gadgets", taxonomy, "?type=garden"), null);
  assert.equal(resolveCollection("/collections/home-gadgets", taxonomy, "?type=kitchen-dining&brand=apple"), null);
  // Mobile Accessories still shows the 16 extras; no subcategory there.
  const accessories = resolveCollection("/collections/mobile-accessories", taxonomy);
  assert.deepEqual(accessories?.extraProducts?.productIds, ACCESSORIES_EXTRA_PRODUCT_IDS);
  assert.equal(accessories?.homeGadgetSubcategory, undefined);
});

test("no Gadgets category published → subcategory pages are unavailable, never an unfiltered list", () => {
  const collection = resolveCollection("/collections/home-gadgets", { brands: [], categories: [] }, "?type=kitchen-dining");
  assert.equal(collection?.available, false);
});

test("desktop mega menu and mobile drawer keep the existing six links and add the 10 subcategories", () => {
  for (const type of ["smart-home", "routers", "cameras", "home-appliances", "personal-care", "smart-tvs"]) {
    assert.equal((storefront.match(new RegExp(`/collections/home-gadgets\\?type=${type}"`, "g")) ?? []).length, 2, type);
  }
  assert.match(storefront, /\.\.\.HOME_GADGET_SUBCATEGORIES\.map\(\(subcategory\) => \(\{ heading: subcategory\.name, href: homeGadgetSubcategoryHref\(subcategory\.slug\), links: \[\] \}\)\)/);
  assert.match(storefront, /<a href=\{homeGadgetSubcategoryHref\(subcategory\.slug\)\} key=\{subcategory\.slug\}>\{subcategory\.name\}<\/a>/);
  assert.match(storefront, /aria-label="Home Gadgets subcategories"/);
  // The collection page refetches when the subcategory changes.
  assert.match(storefront, /\.\.\.\(collection\.filters\.subcategories \?\? \[\]\)\.map\(\(slug\) => `sub:\$\{slug\}`\)/);
});

// ---------------- Admin editor ----------------

const SUBS = HOME_GADGET_SUBCATEGORIES.map((s, index) => ({ id: `s${index + 1}`, name: s.name, slug: s.slug, category_id: "c1", is_active: true, sort_order: index + 1 }));

test("editor: only Gadgets products, never the Watches/Bands, and only once the migration exists", () => {
  assert.equal(subcategoryEditBlocker({ productId: "p1", categorySlug: "gadgets", subcategoriesAvailable: true }), null);
  assert.match(subcategoryEditBlocker({ productId: "p1", categorySlug: "gadgets", subcategoriesAvailable: false }), /not applied/);
  assert.match(subcategoryEditBlocker({ productId: "p1", categorySlug: "mobile-accessories", subcategoriesAvailable: true }), /Only Home Gadgets/);
  assert.match(subcategoryEditBlocker({ productId: ACCESSORIES_EXTRA_PRODUCT_IDS[3], categorySlug: "gadgets", subcategoriesAvailable: true }), /Mobile Accessories/);
  assert.match(subcategoryEditBlocker({ productId: null, categorySlug: "gadgets", subcategoriesAvailable: true }), /Save the product first/);
});

test("editor: options are the active subcategories of the product's own category; patch is one column", () => {
  const rows = [...SUBS.slice(0, 3), { ...SUBS[3], is_active: false }, { id: "x", name: "Other", slug: "other", category_id: "c4", is_active: true, sort_order: 1 }];
  assert.deepEqual(subcategoryOptionsFor("c1", rows, null).map((r) => r.id), ["s1", "s2", "s3"]);
  assert.deepEqual(subcategoryOptionsFor("c1", rows, "s4").map((r) => r.id), ["s1", "s2", "s3", "s4"]);
  assert.equal(subcategoryPatch("s1", "s1"), null);
  assert.equal(subcategoryPatch(null, ""), null);
  assert.deepEqual(subcategoryPatch(null, "s2"), { subcategory_id: "s2" });
  assert.deepEqual(subcategoryPatch("s2", ""), { subcategory_id: null });
  const editor = readFileSync(new URL("../src/admin/AdminCatalog.tsx", import.meta.url), "utf8");
  const save = editor.slice(editor.indexOf("const saveSubcategory = async"), editor.indexOf("const publish = async"));
  assert.match(save, /window\.confirm\(/);
  assert.match(save, /\.update\(patch\)/);
  assert.equal(/publication_status:\s*"/.test(save), false);
});
