// Catalogue Excel — pure logic (src/lib/catalogExcel.ts): export, workbook round trip, comparison rules, selection,
// apply plan, the apply / undo runners (with fake database calls) and undo planning. No database involved.
import test from "node:test";
import assert from "node:assert/strict";
import ExcelJS from "exceljs";
import {
  buildApplyPlan,
  buildCatalogueWorkbook,
  buildExportRows,
  CATALOG_EXCEL_HEADERS,
  CATALOG_EXCEL_VERSION,
  compareCatalogue,
  defaultSelection,
  planUndoStep,
  readCatalogueWorkbook,
  rowsFromTable,
  runApplyPlan,
  runUndo,
  toggleChange,
  NoAnswerError,
} from "../src/lib/catalogExcel.ts";

const v = (id, sku, ram, storage, color, price, extra = {}) => ({
  id, sku, ram_display: ram, storage_display: storage, color_finish: color, price_minor: price * 100, compare_at_price_minor: null,
  pta_status: "approved", condition: "brand_new", warranty_override: "1 Year", delivery_scope: "karachi_only", is_active: true, stock: 10, ...extra,
});
const product = (id, title, brandName, variants, extra = {}) => ({ id, title, slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"), brandId: `b-${brandName}`, brandName, categorySlug: "mobile-phones", publicationStatus: "published", variants, ...extra });
const catalog = () => ({
  products: [
    product("p-a07", "Samsung A07", "Samsung", [
      v("v1", "MB001", "4 GB", "64 GB", "Black", 38300),
      v("v2", "MB002", "4 GB", "64 GB", "Volt", 38300, { is_active: false }),
      v("v3", "MB003", "4 GB", "64 GB", "Green", 38300),
      v("v5", "MB005", "4 GB", "128 GB", "Light Violet", 44500),
    ]),
    product("p-a57", "Samsung A57", "Samsung", [v("v27", "MB027", "12 GB", "512 GB", "Navy", 20000)]),
    product("p-x5c", "Honor X5c", "Honor", [v("v221", "MB221", "4 GB", "64 GB", "Black", 33900)], { publicationStatus: "draft" }),
    product("p-old", "Samsung A56", "Samsung", [v("v12", "MB012", "8 GB", "256 GB", "Pink", 116000)], { publicationStatus: "archived" }),
  ],
  brands: [
    { id: "b-Samsung", name: "Samsung", slug: "samsung", isActive: true, dataClass: "real" },
    { id: "b-Honor", name: "Honor", slug: "honor", isActive: true, dataClass: "real" },
    { id: "b-Sego", name: "Sego", slug: "sego", isActive: false, dataClass: "real" },
    { id: "b-Dev", name: "Devbrand", slug: "devbrand", isActive: true, dataClass: "development" },
  ],
});
const META = { version: CATALOG_EXCEL_VERSION, environment: "DEV", exportedAt: "2026-12-06T10:00:00.000Z" };
const OPTIONS = { environment: "DEV" };

/** The exported rows as the uploaded table (header + text cells), optionally edited per SKU, plus extra new rows. */
function sheet(live, { edit = {}, drop = [], extra = [] } = {}) {
  const rows = buildExportRows(live).filter((row) => !drop.includes(row.SKU)).map((row) => ({ ...row, ...(edit[row.SKU] ?? {}) }));
  const table = [[...CATALOG_EXCEL_HEADERS], ...[...rows, ...extra].map((row) => CATALOG_EXCEL_HEADERS.map((header) => (row[header] === undefined || row[header] === null ? "" : String(row[header]))))];
  return rowsFromTable(table, META);
}
const compare = (live, changes = {}) => compareCatalogue(sheet(live, changes), live, OPTIONS);
const kinds = (comparison) => comparison.changes.map((change) => `${change.kind}:${change.sku ?? change.productTitle}`).sort();
const errors = (comparison) => comparison.flags.filter((flag) => flag.level === "error").map((flag) => flag.message);

test("export: one row per variant (archived products left out), sorted, with labels and a download snapshot", () => {
  const rows = buildExportRows(catalog());
  assert.deepEqual(rows.map((row) => row.SKU), ["MB221", "MB001", "MB003", "MB002", "MB005", "MB027"]);
  const first = rows.find((row) => row.SKU === "MB001");
  assert.equal(first["Price (PKR)"], 38300);
  assert.equal(first["Variant Visible"], "Yes");
  assert.equal(first["Product Status"], "Published");
  assert.equal(first["Product Type"], "Android Mobile");
  assert.equal(first.PTA, "PTA Approved");
  assert.deepEqual(JSON.parse(first["Snapshot (do not edit)"]), { v: 1, pid: "p-a07", p: 3830000, s: 10, w: "1 Year", a: true, st: "published" });
  assert.equal(rows.find((row) => row.SKU === "MB002")["Variant Visible"], "No");
});

test("workbook: download → read back gives the same rows and the download information; unchanged file = no changes", async () => {
  const live = catalog();
  const workbook = buildCatalogueWorkbook(ExcelJS, buildExportRows(live), META);
  assert.deepEqual(workbook.worksheets.map((ws) => ws.name), ["Catalogue", "Instructions", "_meta"]);
  assert.equal(workbook.getWorksheet("Catalogue").getColumn(CATALOG_EXCEL_HEADERS.length).hidden, true, "snapshot column hidden");
  const buffer = await workbook.xlsx.writeBuffer();
  const read = await readCatalogueWorkbook(ExcelJS, buffer);
  assert.deepEqual(read.fileErrors, []);
  assert.deepEqual(read.meta, META);
  assert.equal(read.rows.length, 6);
  assert.equal(read.rows[1].cells.SKU, "MB001");
  assert.equal(read.rows[1].cells["Price (PKR)"], "38300");
  const comparison = compareCatalogue(read, live, OPTIONS);
  assert.deepEqual(comparison.changes, []);
  assert.deepEqual(comparison.flags, []);
  assert.equal(comparison.counts.unchanged, 6);
});

test("existing variants: price / stock / warranty / hide / restore detected by SKU; blank = unchanged; payload sends only those fields", () => {
  const live = catalog();
  const comparison = compare(live, { edit: { MB001: { "Price (PKR)": "38,700", Stock: "12" }, MB003: { "Variant Visible": "No", Warranty: "6 Months", "Price (PKR)": "" }, MB002: { "Variant Visible": "Yes" }, MB005: { Stock: "" } } });
  assert.deepEqual(kinds(comparison), ["hide:MB003", "price:MB001", "show:MB002", "stock:MB001", "warranty:MB003"]);
  const plan = buildApplyPlan(comparison, defaultSelection(comparison), live);
  assert.deepEqual(plan.problems, []);
  const step = plan.products.find((item) => item.productId === "p-a07");
  assert.equal(step.payload.product_id, "p-a07");
  assert.equal(step.payload.expected.variants.length, 4, "every variant as loaded = stale-data protection");
  const changes = Object.fromEntries(step.payload.updates.map((update) => [update.variant_id, update.changes]));
  assert.deepEqual(changes, { v1: { price_minor: 3870000 }, v2: { is_active: true }, v3: { warranty_override: "6 Months", is_active: false } });
  assert.deepEqual(step.payload.stock, [{ variant_id: "v1", from_stock: 10, to_stock: 12 }]);
  assert.deepEqual(step.payload.adds, []);
  assert.equal(plan.changeCount, 5);
});

test("rows missing from the file are never hidden or unpublished", () => {
  const live = catalog();
  const comparison = compare(live, { drop: ["MB001", "MB003", "MB005", "MB027", "MB221"] });
  assert.deepEqual(comparison.changes, []);
  assert.deepEqual(errors(comparison), []);
});

test("stale data: a value changed on the website after the download blocks that row; untouched cells never conflict", () => {
  const live = catalog();
  const file = sheet(live, { edit: { MB001: { "Price (PKR)": "39000" }, MB003: { "Price (PKR)": "40000" } } });
  live.products[0].variants[0].price_minor = 3850000; // price of MB001 changed after the download
  live.products[0].variants[2].stock = 7; // an order took stock of MB003 (stock not edited in the file)
  const comparison = compareCatalogue(file, live, OPTIONS);
  assert.deepEqual(kinds(comparison), ["price:MB003"]);
  assert.match(errors(comparison)[0], /MB001: the price was changed on the website after the download/);
});

test("duplicates, unknown SKUs, locked identity fields, archived products and bad values are flagged and skipped", () => {
  const live = catalog();
  const comparison = compareCatalogue(rowsFromTable([
    ["SKU", "Brand", "Product Title", "Colour", "Price (PKR)", "Stock", "Variant Visible"],
    ["MB001", "", "", "", "40000", "", ""],
    ["MB001", "", "", "", "41000", "", ""],
    ["MB999", "", "", "", "100", "", ""],
    ["MB003", "", "", "Blue", "45000", "", ""],
    ["MB012", "", "", "", "1", "", ""],
    ["MB005", "", "", "", "0", "x", "maybe"],
    ["MB221", "Honor", "Honor X5c", "Black", "33,900.50", "", ""],
  ], META), live, OPTIONS);
  assert.deepEqual(comparison.changes, []);
  const text = errors(comparison).join("\n");
  assert.match(text, /SKU MB001 appears in more than one row/);
  assert.match(text, /SKU MB999 does not exist/);
  assert.match(text, /MB003: Colour .* cannot be changed here/);
  assert.match(text, /MB012: the product is archived/);
  assert.match(text, /MB005: Price must be more than 0/);
  assert.match(text, /MB221: Price must be whole rupees/);
});

test("unusual price changes are flagged and start unticked; ordinary changes start ticked", () => {
  const live = catalog();
  const comparison = compare(live, { edit: { MB027: { "Price (PKR)": "202000" }, MB001: { "Price (PKR)": "38700" } } });
  const unusual = comparison.changes.find((change) => change.sku === "MB027");
  assert.match(unusual.warning, /Unusual price change \(\+910%\)/);
  const selected = defaultSelection(comparison);
  assert.equal(selected.has("price:MB027"), false);
  assert.equal(selected.has("price:MB001"), true);
});

test("new colour / new RAM-storage of an existing product: Opening Stock 30, facts from the product; an existing twin is refused", () => {
  const live = catalog();
  const base = { SKU: "", Brand: "Samsung", "Product Title": "Samsung A07" };
  const comparison = compare(live, { extra: [
    { ...base, RAM: "4GB", Storage: "64GB", Colour: "Blue", "Price (PKR)": "38700" },
    { ...base, RAM: "6 GB", Storage: "128 GB", Colour: "Green", "Price (PKR)": "54300", Stock: "5" },
    { ...base, RAM: "4 GB", Storage: "64 GB", Colour: "green", "Price (PKR)": "38700" },
  ] });
  assert.deepEqual(kinds(comparison), ["add_colour:Samsung A07", "add_size:Samsung A07"]);
  assert.match(errors(comparison)[0], /already exists as MB003/);
  const plan = buildApplyPlan(comparison, defaultSelection(comparison), live);
  const adds = plan.products[0].payload.adds;
  assert.deepEqual(adds.map((add) => [add.ram_display, add.storage_display, add.color_finish, add.price_minor, add.stock, add.pta_status, add.condition, add.delivery_scope, add.warranty_override, add.is_active]), [
    ["4 GB", "64 GB", "Blue", 3870000, 30, "approved", "brand_new", "karachi_only", "1 Year", true],
    ["6 GB", "128 GB", "Green", 5430000, 5, "approved", "brand_new", "karachi_only", "1 Year", true],
  ]);
});

test("new products: Draft Create payload through Add Product's rules; new brands are separate ticks with dependencies", () => {
  const live = catalog();
  const comparison = compare(live, { extra: [
    { SKU: "", Brand: "Samsung", "Product Title": "Samsung A18", "Product Type": "Android Mobile", RAM: "8 GB", Storage: "128 GB", Colour: "Black", "Price (PKR)": "84500", "Product Status": "Published" },
    { SKU: "", Brand: "Samsung", "Product Title": "Samsung A18", "Product Type": "Android Mobile", RAM: "8 GB", Storage: "256 GB", Colour: "Silver", "Price (PKR)": "95500" },
    { SKU: "", Brand: "Nokia", "Product Title": "Nokia 105 Pure", "Product Type": "Gadget", Colour: "Charcoal", "Price (PKR)": "2650", Delivery: "Nationwide" },
    { SKU: "", Brand: "Sego", "Product Title": "Sego Smart 30", "Product Type": "Android Mobile", RAM: "4", Storage: "64", Colour: "Blue", "Price (PKR)": "26900" },
    { SKU: "", Brand: "Devbrand", "Product Title": "Devbrand One", "Product Type": "Android Mobile", RAM: "4", Storage: "64", Colour: "Blue", "Price (PKR)": "26900" },
    { SKU: "", Brand: "Samsung", "Product Title": "Samsung A08", "Product Type": "Spaceship", Colour: "Blue", "Price (PKR)": "1000" },
  ] });
  assert.deepEqual(kinds(comparison), ["new_brand:Nokia", "new_product:Nokia 105 Pure", "new_product:Samsung A18"]);
  const text = errors(comparison).join("\n");
  assert.match(text, /brand “Sego” exists but is inactive/);
  assert.match(text, /brand “Devbrand” exists but is a development brand/);
  assert.match(text, /Product Type “Spaceship”/);
  const a18 = comparison.changes.find((change) => change.productTitle === "Samsung A18");
  assert.match(a18.warning, /always created as Drafts/);
  const nokia = comparison.changes.find((change) => change.productTitle === "Nokia 105 Pure");
  assert.equal(nokia.needsBrand, "brand:nokia");

  let selected = defaultSelection(comparison);
  assert.ok(selected.has("brand:nokia") && selected.has(nokia.id));
  selected = toggleChange(selected, comparison, "brand:nokia", false);
  assert.equal(selected.has(nokia.id), false, "unticking a brand unticks the products that need it");
  selected = toggleChange(selected, comparison, nokia.id, true);
  assert.equal(selected.has("brand:nokia"), true, "ticking a product ticks its new brand");

  const plan = buildApplyPlan(comparison, selected, live);
  assert.deepEqual(plan.problems, []);
  assert.deepEqual(plan.brands.map((brand) => brand.name), ["Nokia"]);
  const create = plan.creates.find((item) => item.title === "Samsung A18").payload.products[0];
  assert.equal(create.action, "Create");
  assert.equal(create.product_type, "Mobile Phone");
  assert.deepEqual(create.variants.map((item) => [item.ram, item.storage, item.color, item.price_minor, item.stock, item.warranty, item.pta_status, item.delivery_scope]), [
    ["8 GB", "128 GB", "Black", 8450000, 30, "1 Year", "approved", "karachi_only"],
    ["8 GB", "256 GB", "Silver", 9550000, 30, "1 Year", "approved", "karachi_only"],
  ]);
  const broken = buildApplyPlan(comparison, new Set([nokia.id]), live);
  assert.match(broken.problems[0], /tick the new brand “Nokia” too/);
});

test("publication: one status per product, stale status refused; unpublish runs before variant changes, publish after", () => {
  const live = catalog();
  const comparison = compare(live, { edit: { MB001: { "Product Status": "Draft", "Variant Visible": "No" }, MB003: { "Product Status": "Draft" }, MB221: { "Product Status": "Published" } } });
  assert.deepEqual(kinds(comparison), ["hide:MB001", "publish:Honor X5c", "unpublish:Samsung A07"]);
  const plan = buildApplyPlan(comparison, new Set(comparison.changes.map((change) => change.id)), live);
  const a07 = plan.products.find((item) => item.productId === "p-a07");
  assert.deepEqual([a07.publication, a07.publicationFirst], [{ from: "published", to: "draft" }, true]);
  assert.equal(plan.products.find((item) => item.productId === "p-x5c").publicationFirst, false);

  // Rows left as downloaded do not count; two different typed values (no download snapshot) are a conflict.
  const mixed = compareCatalogue(rowsFromTable([["SKU", "Product Status"], ["MB001", "Draft"], ["MB003", "Published"]], null), live, OPTIONS);
  assert.match(errors(mixed)[0], /different Product Status values/);
  const file = sheet(live, { edit: { MB221: { "Product Status": "Published" } } });
  live.products[2].publicationStatus = "published"; // already published on the website: nothing to do, no conflict
  assert.deepEqual([compareCatalogue(file, live, OPTIONS).changes, errors(compareCatalogue(file, live, OPTIONS))], [[], []]);
  live.products[2].publicationStatus = "archived"; // archived on the website after the download: refused
  assert.match(errors(compareCatalogue(file, live, OPTIONS))[0], /the product is archived/);
});

test("file checks: other environment or template version is refused; a hand-made sheet is compared with live values", () => {
  const live = catalog();
  const fromProd = rowsFromTable([["SKU", "Price (PKR)"], ["MB001", "40000"]], { ...META, environment: "PROD" });
  assert.match(compareCatalogue(fromProd, live, OPTIONS).fileErrors[0], /downloaded from PROD, but this is DEV/);
  const old = rowsFromTable([["SKU", "Price (PKR)"], ["MB001", "40000"]], { ...META, version: "isolutions-catalog-v1" });
  assert.match(compareCatalogue(old, live, OPTIONS).fileErrors[0], /another template version/);
  const handMade = compareCatalogue(rowsFromTable([["SKU", "New Price"], ["MB001", "40000"]], null), live, OPTIONS);
  assert.deepEqual(kinds(handMade), ["price:MB001"]);
  assert.match(handMade.flags[0].message, /not downloaded from Catalogue Excel/);
  assert.match(rowsFromTable([["Brand", "Model"]], null).fileErrors.join(" "), /needs a "SKU" column/);
});

function fakeDeps(live, overrides = {}) {
  const calls = [];
  let change = 0;
  const ok = (extra = {}) => ({ ok: true, error: null, changeId: ++change, ...extra });
  const deps = {
    calls,
    startBatch: async (kind) => (calls.push(`start:${kind}`), "batch-1"),
    finishBatch: async () => (calls.push("finish"), { status: calls.some((c) => c.startsWith("FAIL")) ? "partial" : "completed", applied: 0, failed: 0 }),
    createBrand: async (_b, _l, name) => (calls.push(`brand:${name}`), ok({ brandId: "new-brand" })),
    createProduct: async (_b, label) => (calls.push(`create:${label}`), ok({ productId: "new" })),
    applyVariantEdits: async (_b, label) => (calls.push(`edits:${label.split(":")[0]}`), ok()),
    setPublication: async (_b, _l, id, from, to) => (calls.push(`pub:${id}:${to}`), ok()),
    readProduct: async (id) => structuredClone(live.products.find((item) => item.id === id)),
    ...overrides,
  };
  return deps;
}

test("apply runner: brands → new products → products; unpublish first, publish last; partial failures reported, never hidden", async () => {
  const live = catalog();
  const comparison = compare(live, { edit: { MB001: { "Product Status": "Draft", "Price (PKR)": "39000" }, MB003: { "Product Status": "Draft" }, MB221: { "Product Status": "Published", "Price (PKR)": "32450" }, MB027: { "Price (PKR)": "21000" } },
    extra: [{ SKU: "", Brand: "Nokia", "Product Title": "Nokia 108", "Product Type": "Gadget", Colour: "Black", "Price (PKR)": "4300", Delivery: "Nationwide" }] });
  const plan = buildApplyPlan(comparison, new Set(comparison.changes.map((change) => change.id)), live);
  const deps = fakeDeps(live, {
    applyVariantEdits: async (_b, label) => (label.startsWith("Samsung A57") ? (deps.calls.push("FAIL:edits"), { ok: false, error: "variant_editor_changed_since_load: refused", changeId: 9 }) : (deps.calls.push(`edits:${label.split(":")[0]}`), { ok: true, error: null, changeId: 8 })),
  });
  const seen = [];
  const run = await runApplyPlan(plan, deps, "test.xlsx", (progress) => seen.push(structuredClone(progress)));
  const last = seen.at(-1);
  assert.equal(last.processed, last.total, "progress ends with every operation answered");
  assert.equal(last.total, 7); // brand, new product, X5c edits + publish, A07 unpublish + edits, A57 edits
  assert.equal(last.succeeded + last.failed, last.processed);
  assert.equal(last.failed, 1);
  assert.equal(last.remaining, 0);
  assert.equal(last.changesDone, last.changesTotal);
  assert.ok(seen.every((p, i) => i === 0 || p.processed >= seen[i - 1].processed), "processed never goes backwards");
  assert.ok(seen.some((p) => p.current === "Samsung A57"), "the product being processed is reported");
  assert.deepEqual(deps.calls, ["start:apply", "brand:Nokia", "create:New product Nokia 108", "edits:Honor X5c", "pub:p-x5c:published", "pub:p-a07:draft", "edits:Samsung A07", "FAIL:edits", "finish"]);
  assert.equal(run.status, "partial");
  const failed = run.results.find((result) => result.outcome === "failed");
  assert.equal(failed.title, "Samsung A57");
  assert.match(failed.message, /Nothing was saved: refused/);
});

test("apply runner: a product changed since the comparison is not touched; a failed brand skips its products; a failed first step skips the second; no answer = unknown", async () => {
  const live = catalog();
  const comparison = compare(live, { edit: { MB001: { "Product Status": "Draft", "Variant Visible": "No" }, MB003: { "Product Status": "Draft" }, MB027: { "Price (PKR)": "21000" } },
    extra: [{ SKU: "", Brand: "Nokia", "Product Title": "Nokia 108", "Product Type": "Gadget", Colour: "Black", "Price (PKR)": "4300", Delivery: "Nationwide" }] });
  const plan = buildApplyPlan(comparison, new Set(comparison.changes.map((change) => change.id)), live);
  const deps = fakeDeps(live, {
    createBrand: async () => ({ ok: false, error: "catalog_excel_brand_exists: exists", changeId: 1 }),
    setPublication: async () => {
      throw new NoAnswerError("Failed to fetch");
    },
    readProduct: async (id) => {
      const copy = structuredClone(live.products.find((item) => item.id === id));
      if (id === "p-a57") copy.variants[0].stock = 9; // an order since the comparison
      return copy;
    },
  });
  const run = await runApplyPlan(plan, deps, null);
  const byTitle = (title, what) => run.results.find((result) => result.title === title && result.what === what);
  assert.equal(byTitle("Nokia", "New brand").outcome, "failed");
  assert.equal(byTitle("Nokia 108", "New product").outcome, "skipped");
  assert.equal(byTitle("Samsung A07", "Unpublish").outcome, "unknown");
  assert.equal(byTitle("Samsung A07", "Variant changes").outcome, "skipped");
  assert.match(byTitle("Samsung A57", "Product changes").message, /changed on the website after the comparison/);
  assert.equal(run.status, "completed", "status comes from the server's finish call (fake)");
});

test("undo planning: reverses only what the run changed, refuses when changed again, hides new variants, reverses publication", () => {
  const live = catalog();
  const a07 = live.products[0];
  const state = (variants, status = "published") => ({ product_id: "p-a07", title: "Samsung A07", publication_status: status, variants });
  const before = state(a07.variants.map((variant) => ({ ...variant })));
  const afterVariants = a07.variants.map((variant) => ({ ...variant }));
  afterVariants[0].price_minor = 3900000;
  afterVariants[2].stock = 12;
  afterVariants.push({ ...afterVariants[0], id: "v9", sku: "MB009", color_finish: "Blue", price_minor: 3870000, stock: 30 });
  const change = { id: 5, kind: "variant_edits", label: "A07", productId: "p-a07", brandId: null, status: "applied", request: {}, before, after: state(afterVariants), undone: false };
  const now = { ...a07, variants: afterVariants.map((variant) => ({ ...variant })) };
  const step = planUndoStep(change, { product: now, mobilePhone: true });
  assert.equal(step.kind, "variant_edits");
  assert.deepEqual(step.payload.updates.map((update) => [update.variant_id, update.changes]), [["v1", { price_minor: 3830000 }], ["v9", { is_active: false }]]);
  assert.deepEqual(step.payload.stock, [{ variant_id: "v3", from_stock: 12, to_stock: 10 }]);

  now.variants[0].price_minor = 4000000;
  assert.match(planUndoStep(change, { product: now, mobilePhone: true }).reason, /MB001 was changed again/);

  const pub = { id: 6, kind: "publication", label: "A07 unpublish", productId: "p-a07", brandId: null, status: "applied", request: { from: "published", to: "draft" }, before: null, after: null, undone: false };
  assert.deepEqual(planUndoStep(pub, { product: { ...a07, publicationStatus: "draft" }, mobilePhone: true }), { changeId: 6, label: "A07 unpublish", kind: "publication", productId: "p-a07", from: "draft", to: "published" });
  assert.equal(planUndoStep(pub, { product: { ...a07, publicationStatus: "published" }, mobilePhone: true }).kind, "skip");
  assert.equal(planUndoStep({ ...pub, id: 7, kind: "create_brand", productId: null, brandId: "b1" }, { product: null, mobilePhone: false }).kind, "deactivate_brand");
  const created = { id: 8, kind: "create_product", label: "New A18", productId: "p-a07", brandId: null, status: "applied", request: {}, before: null, after: state(a07.variants), undone: false };
  assert.equal(planUndoStep(created, { product: a07, mobilePhone: true }).kind, "skip", "a published new product must be unpublished first");
  const hideAll = planUndoStep(created, { product: { ...a07, publicationStatus: "draft" }, mobilePhone: true });
  assert.equal(hideAll.payload.updates.length, 3, "every visible variant of the new product is hidden, none deleted");
});

test("undo runner: newest first, skips what cannot be undone, already-undone changes are left out", async () => {
  const live = catalog();
  const calls = [];
  const changes = [
    { id: 1, kind: "create_brand", label: "Brand", productId: null, brandId: "b1", status: "applied", request: {}, before: null, after: null, undone: false },
    { id: 2, kind: "publication", label: "Pub", productId: "p-x5c", brandId: null, status: "applied", request: { from: "draft", to: "published" }, before: null, after: null, undone: false },
    { id: 3, kind: "publication", label: "Old", productId: "p-x5c", brandId: null, status: "applied", request: { from: "draft", to: "published" }, before: null, after: null, undone: true },
    { id: 4, kind: "variant_edits", label: "Failed", productId: "p-a07", brandId: null, status: "failed", request: {}, before: null, after: null, undone: false },
  ];
  const run = await runUndo("batch-1", changes, {
    startBatch: async (kind, _f, _s, undoOf) => (calls.push(`start:${kind}:${undoOf}`), "undo-1"),
    finishBatch: async () => ({ status: "partial", applied: 1, failed: 0 }),
    applyVariantEdits: async () => ({ ok: true, error: null, changeId: 1 }),
    setPublication: async () => ({ ok: true, error: null, changeId: 1 }),
    deactivateBrand: async (_b, _l, brandId, undoes) => (calls.push(`deactivate:${brandId}:${undoes}`), { ok: true, error: null, changeId: 1 }),
    readLiveProduct: async (id) => ({ product: live.products.find((item) => item.id === id), mobilePhone: true }),
  });
  assert.deepEqual(calls, ["start:undo:batch-1", "deactivate:b1:1"]);
  assert.deepEqual(run.results.map((result) => [result.title, result.outcome]), [["Pub", "skipped"], ["Brand", "applied"]]);
});

test("RAM / storage stored as typed on PROD (\"4\", \"12GB\") is never sent as an identity change", () => {
  const live = catalog();
  live.products[0].variants[0].ram_display = "4";
  live.products[1].variants[0].ram_display = "12GB";
  const comparison = compare(live, { edit: { MB001: { "Variant Visible": "No" }, MB027: { "Price (PKR)": "21000" } } });
  assert.deepEqual(errors(comparison), [], "the exported value reads back as unchanged");
  const plan = buildApplyPlan(comparison, defaultSelection(comparison), live);
  assert.deepEqual(plan.problems, []);
  assert.deepEqual(plan.products.map((step) => step.payload.updates), [[{ variant_id: "v1", changes: { is_active: false } }], [{ variant_id: "v27", changes: { price_minor: 2100000 } }]]);
});
