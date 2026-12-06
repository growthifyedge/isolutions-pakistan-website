// Catalogue Excel (migration 202612060001) against every replayed migration in an in-memory Postgres (PGlite; see
// scripts/support/catalogTestDatabase.mjs). No DEV / PROD database is involved. The payloads are built with the same
// client code the page uses (buildVariantEditPlan / checkManualProduct via buildApplyPlan).
import test from "node:test";
import assert from "node:assert/strict";
import { createCatalogTestDatabase, signInAsOwner } from "./support/catalogTestDatabase.mjs";
import { buildVariantEditPlan, rowFromVariant } from "../src/lib/variantEditor.ts";
import { planUndoStep } from "../src/lib/catalogExcel.ts";

const db = await createCatalogTestDatabase({ supabaseDefaultPrivileges: true });
const ownerId = await signInAsOwner(db);
const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
const all = async (sql, params = []) => (await db.query(sql, params)).rows;
const json = (value) => JSON.stringify(value);

const adminId = (await one(`insert into auth.users (email) values ('admin@example.test') returning id`)).id;
await db.query(`update public.profiles set role = 'admin', is_active = true where id = $1`, [adminId]);
async function as(role, userId, run) {
  await db.exec(`set role ${role}`);
  await db.query(`select set_config('request.jwt.claim.sub', $1, false)`, [userId ?? ""]);
  try {
    return await run();
  } finally {
    await db.exec(`reset role`);
    await db.query(`select set_config('request.jwt.claim.sub', $1, false)`, [ownerId]);
  }
}

// --- Seed: one Android phone (3 variants) through the existing Create path.
const variant = (overrides = {}) => ({
  source: "seed", sku: null, ram: "4 GB", storage: "64 GB", color: "Black", price_minor: 3_830_000, compare_at_price_minor: null, stock: 10,
  pta_status: "approved", condition: "brand_new", condition_grade: null, battery_health_percent: null, battery_cycle_count: null,
  sim_configuration: null, warranty: "1 Year", delivery_scope: "karachi_only", ...overrides,
});
await db.query(`select public.apply_catalog_bulk_import_v2($1::jsonb)`, [json({ products: [{ action: "Create", source: "seed", product_type: "Mobile Phone", brand: "Samsung", title: "Samsung Excel A07", specifications: [],
  variants: [variant(), variant({ color: "Green" }), variant({ storage: "128 GB", color: "Green", price_minor: 4_450_000 })] }] })]);
const PRODUCT = (await one(`select id from public.products where title = 'Samsung Excel A07'`)).id;

async function editorVariants(productId) {
  return (await all(`select v.*, public.current_inventory(v.id)::int as stock from public.product_variants v where product_id = $1 order by sku`, [productId])).map((v) => ({
    id: v.id, sku: v.sku, ram_display: v.ram_display, storage_display: v.storage_display, color_finish: v.color_finish, price_minor: Number(v.price_minor),
    compare_at_price_minor: v.compare_at_price_minor === null ? null : Number(v.compare_at_price_minor), pta_status: v.pta_status, condition: v.condition,
    warranty_override: v.warranty_override, delivery_scope: v.delivery_scope, is_active: v.is_active, stock: Number(v.stock),
  }));
}
async function liveProduct(productId) {
  const p = await one(`select id, title, slug, publication_status from public.products where id = $1`, [productId]);
  return { id: p.id, title: p.title, slug: p.slug, brandId: null, brandName: "Samsung", categorySlug: "mobile-phones", publicationStatus: p.publication_status, variants: await editorVariants(productId) };
}
async function editPayload(productId, change) {
  const variants = await editorVariants(productId);
  const rows = {};
  for (const v of variants) if (change[v.sku]) rows[v.id] = { ...rowFromVariant(v), ...change[v.sku] };
  const plan = buildVariantEditPlan({ productId, mobilePhone: true, variants, rows, newRows: change.newRows ?? [] });
  assert.deepEqual(plan.problems, []);
  return plan.payload;
}
const startBatch = async (kind = "apply", undoOf = null) => (await one(`select public.catalog_excel_start_batch($1, 'test.xlsx', '{}'::jsonb, $2) as id`, [kind, undoOf])).id;
const finish = async (batch) => (await one(`select public.catalog_excel_finish_batch($1, '{}'::jsonb) as r`, [batch])).r;
const edits = async (batch, payload, undoes = null) => (await one(`select public.catalog_excel_apply_variant_edits($1, 'test', $2::jsonb, $3) as r`, [batch, json(payload), undoes])).r;
const publication = async (batch, product, from, to, undoes = null) => (await one(`select public.catalog_excel_set_publication($1, 'test', $2, $3, $4, $5) as r`, [batch, product, from, to, undoes])).r;

test("access: only the active Owner; anon has no execute grant; admins cannot start a run or read the audit", async () => {
  for (const fn of ["catalog_excel_start_batch(text,text,jsonb,uuid)", "catalog_excel_apply_variant_edits(uuid,text,jsonb,bigint)", "catalog_excel_create_product(uuid,text,jsonb)",
    "catalog_excel_set_publication(uuid,text,uuid,text,text,bigint)", "catalog_excel_create_brand(uuid,text,text)", "catalog_excel_deactivate_brand(uuid,text,uuid,bigint)", "catalog_excel_finish_batch(uuid,jsonb)"]) {
    assert.equal((await one(`select has_function_privilege('anon', 'public.${fn}', 'execute') as ok`)).ok, false, fn);
    assert.equal((await one(`select has_function_privilege('authenticated', 'public.${fn}', 'execute') as ok`)).ok, true, fn);
  }
  for (const fn of ["catalog_excel_product_state(uuid)", "catalog_excel_log(uuid,text,text,uuid,uuid,bigint,text,jsonb,jsonb,jsonb,jsonb)", "catalog_excel_require_batch(uuid,text,bigint,uuid,uuid)"])
    assert.equal((await one(`select has_function_privilege('authenticated', 'public.${fn}', 'execute') as ok`)).ok, false, fn);
  await as("authenticated", adminId, async () => {
    await assert.rejects(db.query(`select public.catalog_excel_start_batch('apply', null, '{}'::jsonb, null)`), /catalog_excel_owner_required/);
  });
  const batch = await startBatch();
  await finish(batch);
  await as("authenticated", adminId, async () => {
    assert.equal((await all(`select id from public.catalog_excel_batches`)).length, 0, "admin sees no audit rows");
    await assert.rejects(db.query(`insert into public.catalog_excel_batches (kind, created_by) values ('apply', $1)`, [adminId]), /permission denied/);
  });
  await as("authenticated", ownerId, async () => {
    assert.ok((await all(`select id from public.catalog_excel_batches`)).length >= 1, "the Owner reads the history");
    await assert.rejects(db.query(`update public.catalog_excel_batches set status = 'failed'`), /permission denied/);
    await assert.rejects(db.query(`delete from public.catalog_excel_changes`), /permission denied/);
  });
});

test("variant edits: one audited all-or-nothing call (price, stock, warranty, hide, new colour) with before / after", async () => {
  const batch = await startBatch();
  const payload = await editPayload(PRODUCT, {
    MB001: { price: "38700", stock: "12" },
    MB002: { is_active: false, warranty_override: "6 Months" },
    newRows: [{ ...rowFromVariant((await editorVariants(PRODUCT))[0]), color_finish: "Volt", price: "38700", stock: "30", is_active: true, discount: "" }],
  });
  const result = await edits(batch, payload);
  assert.equal(result.ok, true, result.error);
  const now = await editorVariants(PRODUCT);
  assert.deepEqual(now.map((v) => [v.sku, v.color_finish, v.price_minor, v.stock, v.is_active, v.warranty_override]), [
    ["MB001", "Black", 3_870_000, 12, true, "1 Year"],
    ["MB002", "Green", 3_830_000, 10, false, "6 Months"],
    ["MB003", "Green", 4_450_000, 10, true, "1 Year"],
    ["MB004", "Volt", 3_870_000, 30, true, "1 Year"],
  ]);
  const change = await one(`select * from public.catalog_excel_changes where id = $1`, [result.change_id]);
  assert.equal(change.status, "applied");
  assert.equal(change.kind, "variant_edits");
  assert.equal(change.product_id, PRODUCT);
  assert.equal(change.before_state.variants.length, 3);
  assert.equal(change.after_state.variants.length, 4);
  assert.equal(change.before_state.variants[0].price_minor, 3_830_000);
  assert.equal(change.after_state.variants[0].stock, 12);
  assert.deepEqual(await finish(batch), { status: "completed", applied: 1, failed: 0 });
});

test("a refused edit writes nothing, is still recorded as failed, and the run ends as partial", async () => {
  const batch = await startBatch();
  const stale = await editPayload(PRODUCT, { MB001: { price: "39000" } });
  stale.expected.variants[0].price_minor = 1; // someone changed it since loading
  const before = await editorVariants(PRODUCT);
  const failed = await edits(batch, stale);
  assert.equal(failed.ok, false);
  assert.match(failed.error, /changed|expected|since/i);
  assert.deepEqual(await editorVariants(PRODUCT), before, "nothing was written");
  const fine = await edits(batch, await editPayload(PRODUCT, { MB003: { price: "44300" } }));
  assert.equal(fine.ok, true, fine.error);
  const rows = await all(`select status, error from public.catalog_excel_changes where batch_id = $1 order by id`, [batch]);
  assert.deepEqual(rows.map((row) => row.status), ["failed", "applied"]);
  assert.ok(rows[0].error);
  assert.deepEqual(await finish(batch), { status: "partial", applied: 1, failed: 1 });
  await assert.rejects(edits(batch, await editPayload(PRODUCT, { MB003: { price: "44400" } })), /catalog_excel_batch_finished/);
});

test("new product: always a Draft through apply_catalog_bulk_import_v2; only one Create per call", async () => {
  const batch = await startBatch();
  const payload = { products: [{ action: "Create", source: "Excel", product_type: "Mobile Phone", brand: "Samsung", title: "Samsung Excel A18", specifications: [],
    variants: [variant({ ram: "8 GB", storage: "128 GB", color: "Black", price_minor: 8_450_000, stock: 30 })] }] };
  const result = (await one(`select public.catalog_excel_create_product($1, 'New product', $2::jsonb) as r`, [batch, json(payload)])).r;
  assert.equal(result.ok, true, result.error);
  const product = await one(`select publication_status, data_class from public.products where id = $1`, [result.product_id]);
  assert.deepEqual(product, { publication_status: "draft", data_class: "real" });
  const change = await one(`select * from public.catalog_excel_changes where id = $1`, [result.change_id]);
  assert.equal(change.after_state.variants[0].stock, 30);
  const duplicate = (await one(`select public.catalog_excel_create_product($1, 'Again', $2::jsonb) as r`, [batch, json(payload)])).r;
  assert.equal(duplicate.ok, false, "duplicate refused by the existing Create path");
  await assert.rejects(db.query(`select public.catalog_excel_create_product($1, 'x', $2::jsonb)`, [batch, json({ products: [{ ...payload.products[0], action: "Replace Existing" }] })]), /exactly one product with action Create/);
  await finish(batch);
});

test("new brand: real and active; an existing name (any class) is refused and recorded", async () => {
  await db.query(`insert into public.brands (name, slug, is_active, data_class) values ('Sego Dev', 'sego-dev', true, 'development')`);
  const batch = await startBatch();
  const created = (await one(`select public.catalog_excel_create_brand($1, 'New brand', '  Nokia ') as r`, [batch])).r;
  assert.equal(created.ok, true, created.error);
  assert.deepEqual(await one(`select name, slug, is_active, data_class from public.brands where id = $1`, [created.brand_id]), { name: "Nokia", slug: "nokia", is_active: true, data_class: "real" });
  for (const name of ["nokia", "Sego Dev", "Samsung"]) {
    const refused = (await one(`select public.catalog_excel_create_brand($1, 'dup', $2) as r`, [batch, name])).r;
    assert.equal(refused.ok, false, name);
    assert.match(refused.error, /already exists/);
  }
  await finish(batch);
});

test("publication: Draft <-> Published only, refused when stale, publishing still checked by the publish rules", async () => {
  const batch = await startBatch();
  const stale = await publication(batch, PRODUCT, "published", "draft");
  assert.equal(stale.ok, false);
  assert.match(stale.error, /changed_since_load/);
  const noImage = await publication(batch, PRODUCT, "draft", "published");
  assert.equal(noImage.ok, false, "no primary image: the existing trigger refuses publishing");
  assert.equal((await one(`select publication_status from public.products where id = $1`, [PRODUCT])).publication_status, "draft");
  await db.query(`insert into public.product_media (product_id, alt_text, is_primary, cloudinary_public_id, cloudinary_asset_id, cloudinary_version, secure_url, width, height, bytes, format)
    values ($1, 'Front', true, 'isolutions-development/products/x/front', 'asset-1', 1, 'https://example.test/front.jpg', 800, 800, 1000, 'jpg')`, [PRODUCT]);
  const published = await publication(batch, PRODUCT, "draft", "published");
  assert.equal(published.ok, true, published.error);
  assert.equal((await one(`select publication_status from public.products where id = $1`, [PRODUCT])).publication_status, "published");
  await assert.rejects(publication(batch, PRODUCT, "published", "archived"), /Draft <-> Published only/);
  await finish(batch);
});

test("undo: opposite changes only, once each, against the current state; brands are deactivated, never deleted", async () => {
  // Apply run: price + unpublish + new brand.
  const apply = await startBatch();
  const price = await edits(apply, await editPayload(PRODUCT, { MB003: { price: "47000" } }));
  const unpublished = await publication(apply, PRODUCT, "published", "draft");
  const brand = (await one(`select public.catalog_excel_create_brand($1, 'New brand', 'Dcode Test') as r`, [apply])).r;
  assert.ok(price.ok && unpublished.ok && brand.ok);
  await assert.rejects(db.query(`select public.catalog_excel_deactivate_brand($1, 'x', $2, null)`, [apply, brand.brand_id]), /only allowed in an Undo run/);
  await finish(apply);

  await assert.rejects(startBatch("undo", null), /unknown run type/);
  const undo = await startBatch("undo", apply);
  // Not a change of that run / wrong kind / wrong product are refused.
  await assert.rejects(publication(undo, PRODUCT, "draft", "published", price.change_id), /not the opposite/);
  await assert.rejects(db.query(`select public.catalog_excel_create_brand($1, 'x', 'Another')`, [undo]), /Undo run can only reverse/);

  const changes = await all(`select * from public.catalog_excel_changes where batch_id = $1 order by id desc`, [apply]);
  const asAudit = (row) => ({ id: Number(row.id), kind: row.kind, label: row.label, productId: row.product_id, brandId: row.brand_id, status: row.status, request: row.request, before: row.before_state, after: row.after_state, undone: false });
  const priceStep = planUndoStep(asAudit(changes.find((row) => Number(row.id) === price.change_id)), { product: await liveProduct(PRODUCT), mobilePhone: true });
  assert.equal(priceStep.kind, "variant_edits");
  const pubStep = planUndoStep(asAudit(changes.find((row) => Number(row.id) === unpublished.change_id)), { product: await liveProduct(PRODUCT), mobilePhone: true });
  assert.deepEqual([pubStep.kind, pubStep.from, pubStep.to], ["publication", "draft", "published"]);

  assert.equal((await publication(undo, PRODUCT, pubStep.from, pubStep.to, unpublished.change_id)).ok, true);
  const revertPrice = await edits(undo, priceStep.payload, price.change_id);
  assert.equal(revertPrice.ok, true, revertPrice.error);
  assert.equal((await editorVariants(PRODUCT)).find((v) => v.sku === "MB003").price_minor, 4_430_000);
  await assert.rejects(edits(undo, priceStep.payload, price.change_id), /already undone/);
  const deactivated = (await one(`select public.catalog_excel_deactivate_brand($1, 'Undo brand', $2, $3) as r`, [undo, brand.brand_id, brand.change_id])).r;
  assert.equal(deactivated.ok, true, deactivated.error);
  assert.deepEqual(await one(`select is_active, data_class from public.brands where id = $1`, [brand.brand_id]), { is_active: false, data_class: "real" });
  assert.equal((await finish(undo)).status, "completed");
  assert.equal((await one(`select count(*)::int as n from public.brands where id = $1`, [brand.brand_id])).n, 1, "never deleted");
});

test("a brand used by a published product is not deactivated", async () => {
  const apply = await startBatch();
  const brand = (await one(`select public.catalog_excel_create_brand($1, 'New brand', 'Livebrand') as r`, [apply])).r;
  await finish(apply);
  const product = await one(`insert into public.products (brand_id, category_id, title, slug, publication_status, data_class)
    select $1, id, 'Livebrand Phone', 'livebrand-phone', 'draft', 'real' from public.categories where slug = 'mobile-phones' returning id`, [brand.brand_id]);
  await db.query(`alter table public.products disable trigger user`);
  await db.query(`update public.products set publication_status = 'published', published_at = now() where id = $1`, [product.id]);
  await db.query(`alter table public.products enable trigger user`);
  const undo = await startBatch("undo", apply);
  const refused = (await one(`select public.catalog_excel_deactivate_brand($1, 'Undo brand', $2, $3) as r`, [undo, brand.brand_id, brand.change_id])).r;
  assert.equal(refused.ok, false);
  assert.match(refused.error, /published products use this brand/);
  assert.equal((await one(`select is_active from public.brands where id = $1`, [brand.brand_id])).is_active, true);
  await finish(undo);
});
