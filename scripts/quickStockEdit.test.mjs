// Catalog → Quick Stock Edit: grouping by product + RAM / storage, explicit-only edits (price / stock / visibility),
// "apply to all colours", and the same Variants & Pricing plan + server save (the REAL apply_product_variant_edits in
// PGlite). No supplier list, matching, mapping or automatic hiding.
import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import {
  NO_QUICK_FILTER,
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
} from "../src/lib/quickStockEdit.ts";
import { verifyVariantEdit } from "../src/lib/variantEditor.ts";
import { call, everything, expected, ids, makeDb } from "./support/variantEditorTestDb.mjs";

const src = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const v = (sku, ram, storage, color, price, extra = {}) => ({
  id: `id-${sku}`, sku, ram_display: ram, storage_display: storage, color_finish: color, price_minor: price * 100, compare_at_price_minor: null,
  pta_status: "approved", condition: "brand_new", warranty_override: "1 Year", delivery_scope: "karachi_only", is_active: true, stock: 7, ...extra,
});
const a57 = () => [
  v("MB341", "8 GB", "256 GB", "Black", 120000), v("MB342", "8 GB", "128 GB", "Black", 100000), v("MB343", "8 GB", "128 GB", "Lilac", 100000),
  v("MB344", "8 GB", "256 GB", "Lilac", 120000, { is_active: false }), v("MB345", "12 GB", "256 GB", "Icyblue", 130000),
];
const phone = (variants = a57(), id = "p-a57") => ({ id, title: "Samsung A57", mobilePhone: true, variants });

test("groups: by product + RAM / storage, smallest first; every colour once", () => {
  const groups = groupVariants(a57());
  assert.deepEqual(groups.map((g) => [g.label, g.variants.map((x) => x.sku)]), [
    ["8 GB / 128 GB", ["MB342", "MB343"]],
    ["8 GB / 256 GB", ["MB341", "MB344"]],
    ["12 GB / 256 GB", ["MB345"]],
  ]);
  // Spelling of the same size never splits a group; a missing RAM still groups by storage.
  assert.equal(groupVariants([v("X1", "8gb", "128GB", "Red", 1), v("X2", "8 GB", "128 GB", "Blue", 1)]).length, 1);
  assert.deepEqual(groupVariants([v("T1", null, "64 GB", "Grey", 1)]).map((g) => g.label), ["64 GB"]);
});

test("cells: shown values are the Owner's edit or the loaded value; typing the loaded value back is no edit", () => {
  const [black] = a57();
  let edits = setQuickCell({}, black, "price", "115000");
  assert.equal(shownPrice(black, edits), "115000");
  assert.equal(isEditedCell(edits, black.id, "price"), true);
  edits = setQuickCell(edits, black, "price", "120,000");
  assert.deepEqual(edits, {}, "back to the loaded price = untouched");
  edits = setQuickCell(edits, black, "is_active", false);
  assert.equal(shownVisible(black, edits), false);
  assert.equal(shownStock(black, edits), "7");
  edits = setQuickCell(edits, black, "is_active", true);
  assert.deepEqual(edits, {});
});

test("apply to all colours: the same price or stock into every colour of ONE RAM / storage group only", () => {
  const variants = a57();
  const [g128, g256] = groupVariants(variants);
  let edits = applyToGroup({}, g256, "price", "118000");
  assert.deepEqual(Object.keys(edits).sort(), ["id-MB341", "id-MB344"]);
  edits = applyToGroup(edits, g128, "stock", "7");
  assert.deepEqual(Object.keys(edits).sort(), ["id-MB341", "id-MB344"], "stock already 7: nothing counted as changed");
  edits = applyToGroup(edits, g128, "stock", "20");
  const plan = buildQuickStockPlan([phone(variants)], edits);
  assert.equal(plan.problemCount, 0);
  const [item] = plan.products;
  assert.deepEqual(item.plan.updates.map((u) => [u.sku, u.changes]), [["MB341", { price_minor: 11800000 }], ["MB344", { price_minor: 11800000 }]]);
  assert.deepEqual(item.plan.stock.map((s) => [s.sku, s.from, s.to]), [["MB342", 7, 20], ["MB343", 7, 20]]);
  assert.equal(item.plan.updates.some((u) => u.sku === "MB345"), false, "other group untouched");
});

test("only explicitly modified records: one payload per edited product, changed fields only, every variant as expected", () => {
  const variants = a57();
  let edits = setQuickCell({}, variants[1], "price", "99000");
  edits = setQuickCell(edits, variants[3], "is_active", true);
  edits = setQuickCell(edits, variants[4], "stock", "3");
  const untouched = phone([v("T1", "4 GB", "64 GB", "Grey", 40000)], "p-tab");
  const plan = buildQuickStockPlan([phone(variants), untouched], edits);
  assert.deepEqual(plan.products.map((p) => p.productId), ["p-a57"], "a product without an edit is never sent");
  const { payload } = plan.products[0].plan;
  assert.deepEqual(payload.updates, [
    { variant_id: "id-MB342", changes: { price_minor: 9900000 } },
    { variant_id: "id-MB344", changes: { is_active: true } },
  ]);
  assert.deepEqual(payload.stock, [{ variant_id: "id-MB345", from_stock: 7, to_stock: 3 }]);
  assert.deepEqual(payload.adds, []);
  assert.equal(payload.expected.variants.length, 5, "the server compares every variant as loaded");
  assert.equal(plan.changeCount, 3);
  assert.equal(quickConfirmationText(plan), "Save 3 changes on 1 product?");
});

test("the Variants & Pricing rules apply: bad price, compare-at not above price, bad stock block that product", () => {
  const variants = [...a57(), v("MB346", "8 GB", "512 GB", "Black", 150000, { compare_at_price_minor: 16000000 })];
  let edits = setQuickCell({}, variants[0], "price", "12x");
  edits = setQuickCell(edits, variants[1], "stock", "-4");
  edits = setQuickCell(edits, variants[5], "price", "165000");
  const plan = buildQuickStockPlan([phone(variants)], edits);
  const problems = plan.products[0].problems.join("\n");
  assert.match(problems, /MB341: price: “12x” is not an amount/);
  assert.match(problems, /MB342: stock must be a whole number/);
  assert.match(problems, /MB346: the compare-at price must be above the price/);
  assert.equal(plan.products[0].plan.payload, null);
});

test("guard: a change the Owner did not make here (an untidy stored value) blocks the product, never sent", () => {
  const variants = [v("MB351", "8gb", "128 GB", "Black", 100000), v("MB352", "8 GB", "128 GB", "Blue", 100000)];
  const plan = buildQuickStockPlan([phone(variants)], setQuickCell({}, variants[1], "price", "95000"));
  assert.match(plan.products[0].problems.join("\n"), /MB351: RAM would change although it was not edited here — use the Product Editor/);
  assert.equal(plan.products[0].plan.payload, null);
});

test("filters: category, brand and model; a wider choice clears the narrower ones", () => {
  const p = { id: "p1", title: "A57", categoryId: "phones", brandId: "samsung" };
  assert.equal(matchesQuickFilter(p, NO_QUICK_FILTER), true);
  assert.equal(matchesQuickFilter(p, { categoryId: "phones", brandId: "samsung", productId: "" }), true);
  assert.equal(matchesQuickFilter(p, { categoryId: "tablets", brandId: "", productId: "" }), false);
  assert.equal(matchesQuickFilter(p, { categoryId: "", brandId: "", productId: "p2" }), false);
  assert.deepEqual(withQuickFilter({ categoryId: "phones", brandId: "samsung", productId: "p1" }, "categoryId", "tablets"), { categoryId: "tablets", brandId: "samsung", productId: "" });
  assert.deepEqual(withQuickFilter({ categoryId: "phones", brandId: "samsung", productId: "p1" }, "brandId", "xiaomi"), { categoryId: "phones", brandId: "xiaomi", productId: "" });
});

test("end to end: quick edits on two products are saved exactly by the real function; SKUs, images, specs, orders, history kept", async () => {
  const db = await makeDb();
  const load = async (productId) => {
    const skus = Object.fromEntries((await db.query(`select id, sku from public.product_variants where product_id = $1`, [productId])).rows.map((r) => [r.id, r.sku]));
    return (await expected(db, productId)).variants.map((row) => ({ ...row, sku: skus[row.id] }));
  };
  const s26 = await load(ids.s26);
  const tab = await load(ids.tab);
  const before = await everything(db);
  const [g256] = groupVariants(s26);
  let edits = applyToGroup({}, g256, "price", "385000");
  edits = setQuickCell(edits, s26.find((x) => x.id === ids.k512.id), "stock", "12");
  edits = setQuickCell(edits, s26.find((x) => x.id === ids.v512.id), "is_active", true);
  edits = setQuickCell(edits, tab[0], "stock", "5");
  const products = [
    { id: ids.s26, title: "Samsung S26 Ultra", mobilePhone: true, variants: s26 },
    { id: ids.tab, title: "Samsung Tab A9", mobilePhone: false, variants: tab },
  ];
  const plan = buildQuickStockPlan(products, edits);
  assert.equal(plan.problemCount, 0, plan.products.flatMap((p) => p.problems).join("\n"));
  for (const item of plan.products) {
    await call(db, item.plan.payload);
    const after = await load(item.productId);
    const was = products.find((p) => p.id === item.productId).variants;
    assert.deepEqual(verifyVariantEdit(item.plan, was, after), [], item.title);
  }
  const now = await everything(db);
  for (const key of ["media", "specs", "links", "orders"]) assert.deepEqual(now[key], before[key], `${key} unchanged`);
  assert.deepEqual(now.variants.map((x) => [x.id, x.sku]), before.variants.map((x) => [x.id, x.sku]), "same variant rows and SKUs");
  assert.deepEqual(now.movements.slice(0, before.movements.length), before.movements, "inventory history only appended to");
  assert.equal(now.movements.length - before.movements.length, 2, "one correction per stock change");
  // The same (now stale) plan is refused and changes nothing.
  await assert.rejects(call(db, plan.products[0].plan.payload), /variant_editor_changed_since_load/);
  assert.deepEqual(await everything(db), now);
});

test("source: a mode inside the Catalog (no new page or route); writes only through the Variants & Pricing save", () => {
  const page = src("src/admin/QuickStockEdit.tsx");
  const logic = src("src/lib/quickStockEdit.ts");
  for (const text of [page, logic]) {
    assert.doesNotMatch(text, /\.(insert|upsert|update|delete)\s*\(/, "no direct table write");
    assert.doesNotMatch(text, /\.rpc\(/, "no RPC of its own");
    assert.doesNotMatch(text, /from "[^"]*(stockList|supplierList|catalogSheet|[Mm]apping)[^"]*"/, "no supplier list, matching or mapping code");
  }
  assert.match(page, /saveVariantEdits\(supabase, item\.plan\.payload\)/);
  assert.match(page, /verifyVariantEdit\(item\.plan, before, after\)/);
  assert.match(page, /if \(!supabase \|\| !plan \|\| saveBlocker\) return;/);
  assert.match(page, /owner === false \? "Only the Owner can save variant changes\."/);
  assert.match(page, /role="dialog" aria-modal="true" aria-labelledby="quick-stock-confirm-title"/);
  assert.match(logic, /buildVariantEditPlan\(\{ productId: product\.id/);
  const catalog = src("src/admin/AdminCatalog.tsx");
  assert.match(catalog, /\{quickStock \? \(\s*<QuickStockEdit \/>/);
  assert.match(catalog, /get\("view"\) === "quick-stock"/);
  assert.doesNotMatch(src("src/admin/AdminApp.tsx"), /quick-stock|QuickStockEdit/, "no route or menu entry of its own");
  // Product Editor and Add Variant unchanged: the editor still mounts VariantManager for every real product.
  assert.match(catalog, /<VariantManager productId=\{productId\} published=\{draft\.publication_status === "published"\}/);
});
