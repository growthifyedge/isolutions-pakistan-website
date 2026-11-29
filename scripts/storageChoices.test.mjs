// Storage dropdown (Add Product, Variants & Pricing): 64 GB … 1 TB in one format + Custom; stored values shown
// unchanged; saving uses each page's existing validation. Pure functions + source checks; no database.
import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { CUSTOM_STORAGE, STORAGE_OPTIONS, storageAfterChoice, storageChoiceFor, usesStorageChoices } from "../src/lib/storageChoices.ts";
import { normalizeCapacity } from "../src/lib/bulkCatalog.ts";
import { buildVariantEditPlan, newRowDefaults, rowFromVariant } from "../src/lib/variantEditor.ts";

const src = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");

test("options: 64 GB, 128 GB, 256 GB, 512 GB, 1 TB — one format, already what the existing validation saves", () => {
  assert.deepEqual([...STORAGE_OPTIONS], ["64 GB", "128 GB", "256 GB", "512 GB", "1 TB"]);
  for (const option of STORAGE_OPTIONS) assert.equal(normalizeCapacity(option), option, option);
});

test("a stored value shows as its option only when it is exactly that option; anything else is Custom, unchanged", () => {
  assert.equal(storageChoiceFor("256 GB"), "256 GB");
  assert.equal(storageChoiceFor(" 1 TB "), "1 TB");
  for (const stored of ["1TB", "256GB", "256 gb", "2 TB", "32 GB", "1 TB SSD"]) assert.equal(storageChoiceFor(stored), CUSTOM_STORAGE, stored);
  assert.equal(storageChoiceFor(""), "");
  assert.equal(storageChoiceFor("", true), CUSTOM_STORAGE, "Custom chosen, box still empty");
});

test("picking: an option is saved as written; Custom keeps custom text, clears an option; empty clears", () => {
  assert.equal(storageAfterChoice("", "512 GB"), "512 GB");
  assert.equal(storageAfterChoice("2 TB", "1 TB"), "1 TB");
  assert.equal(storageAfterChoice("2 TB", CUSTOM_STORAGE), "2 TB");
  assert.equal(storageAfterChoice("256 GB", CUSTOM_STORAGE), "");
  assert.equal(storageAfterChoice("256 GB", ""), "");
});

test("applicable categories: mobile phones, tablets, laptops (the ones Add Product asks storage for)", () => {
  for (const slug of ["mobile-phones", "tablets", "laptops"]) assert.equal(usesStorageChoices(slug), true, slug);
  for (const slug of ["gadgets", "mobile-accessories", null, undefined, ""]) assert.equal(usesStorageChoices(slug), false, String(slug));
});

test("Variants & Pricing: a dropdown value goes through the existing validation; duplicates still refused", () => {
  const v = { id: "a", sku: "MB1", ram_display: "8 GB", storage_display: "256 GB", color_finish: "Black", price_minor: 10000000, compare_at_price_minor: null, pta_status: "approved", condition: "brand_new", warranty_override: null, delivery_scope: "karachi_only", is_active: true, stock: 1 };
  const rows = { a: { ...rowFromVariant(v), storage_display: storageAfterChoice("256 GB", "1 TB") } };
  const plan = buildVariantEditPlan({ productId: "p", mobilePhone: true, variants: [v], rows, newRows: [] });
  assert.deepEqual(plan.updates.map((u) => u.changes), [{ storage_display: "1 TB" }]);
  const dup = { ...newRowDefaults([v], true), storage_display: storageAfterChoice("", "256 GB"), color_finish: "Black", price: "100000" };
  assert.match(buildVariantEditPlan({ productId: "p", mobilePhone: true, variants: [v], rows: { a: rowFromVariant(v) }, newRows: [dup] }).problems.join("\n"), /would be the same variant/);
});

test("source: dropdown only where storage applies; other categories keep the text box", () => {
  const add = src("src/admin/AddProduct.tsx");
  assert.match(add, /\{profile\?\.storage && <label>Storage<StorageSelect /);
  const manager = src("src/admin/VariantManager.tsx");
  assert.match(manager, /storageChoices \? <StorageSelect /);
  assert.match(manager, /: text\(variant\.id, "storage_display", `Storage of \$\{variant\.sku\}`, 80\)/);
  assert.match(manager, /key === "storage_display" && storageChoices \? \(/);
  assert.match(src("src/admin/AdminCatalog.tsx"), /storageChoices=\{usesStorageChoices\(loadedCategorySlug\)\}/);
  const select = src("src/admin/StorageSelect.tsx");
  assert.match(select, /<option value=\{CUSTOM_STORAGE\}>Custom…<\/option>/);
  assert.doesNotMatch(select + src("src/lib/storageChoices.ts"), /supabase|\.rpc\(|\.from\(/, "display only: no data access");
});
