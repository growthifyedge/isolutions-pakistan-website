// Variants & Pricing → colour entry: searchable catalog colour list + free entry, six exact abbreviations, distinct
// colours kept separate, only edited colours standardised (stored colours never renamed), duplicates refused by the
// existing Variants & Pricing validation. Pure functions + source checks; no database.
import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { COLOUR_ABBREVIATIONS, colourOptions, isNewColour, standardColour, standardiseEditedColours } from "../src/lib/colourChoices.ts";
import { buildVariantEditPlan, newRowDefaults, rowFromVariant } from "../src/lib/variantEditor.ts";

const src = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const CATALOG = ["Black", "Jet Black", "Sky Blue", "Light Violet", "Cobalt Violet", "Volt", "Titanium Gray", "Icyblue"];
const v = (sku, storage, color, extra = {}) => ({
  id: `id-${sku}`, sku, ram_display: "12 GB", storage_display: storage, color_finish: color, price_minor: 38950000, compare_at_price_minor: null,
  pta_status: "approved", condition: "brand_new", warranty_override: "1 Year", delivery_scope: "karachi_only", is_active: true, stock: 7, ...extra,
});

test("the six exact abbreviations, any case, whole value only", () => {
  assert.deepEqual(COLOUR_ABBREVIATIONS, { blk: "Black", blu: "Blue", grn: "Green", wht: "White", volt: "Violet", titn: "Titanium" });
  for (const [typed, colour] of [["Blk", "Black"], ["blu", "Blue"], ["GRN", "Green"], [" wht ", "White"], ["Volt", "Violet"], ["volt", "Violet"], ["Titn", "Titanium"]])
    assert.equal(standardColour(typed, CATALOG), colour, typed);
  // Never inside a longer name, never a guess.
  for (const typed of ["Blk Titanium", "Cobalt Volt", "Blackish", "Bl", "Titan"]) assert.equal(standardColour(typed, CATALOG), typed, typed);
});

test("distinct colours stay separate: Jet Black, Sky Blue, Light Violet, Cobalt Violet", () => {
  for (const name of ["Jet Black", "Sky Blue", "Light Violet", "Cobalt Violet"]) {
    assert.equal(standardColour(name, CATALOG), name);
    assert.equal(standardColour(name.toLowerCase(), CATALOG), name, "catalog spelling for the same name");
  }
  assert.notEqual(standardColour("Jet Black", CATALOG), "Black");
  assert.notEqual(standardColour("Light Violet", CATALOG), "Violet");
});

test("an existing catalog colour gets its catalog spelling; a genuine new colour is kept as typed", () => {
  assert.equal(standardColour("  jet   black ", CATALOG), "Jet Black");
  assert.equal(standardColour("titanium gray", CATALOG), "Titanium Gray", "the catalog's own spelling, not re-spelt");
  assert.equal(standardColour("Desert  Titanium", CATALOG), "Desert Titanium");
  assert.equal(isNewColour("Desert Titanium", CATALOG), true);
  assert.equal(isNewColour("sky blue", CATALOG), false);
  assert.equal(isNewColour("Blk", CATALOG), false, "Blk is Black, which the catalog has");
  assert.equal(standardColour("   ", CATALOG), "");
});

test("the searchable list: every stored name once (most used spelling), sorted; abbreviations left out", () => {
  const list = colourOptions(["Black", "black", "Black", " Sky  Blue", "Volt", "Blk", null, "", "Cobalt Violet"]);
  assert.deepEqual(list, ["Black", "Blue", "Cobalt Violet", "Green", "Sky Blue", "Titanium", "Violet", "White"]);
  assert.equal(list.includes("Volt"), false, "typing Volt gives Violet, so it is not offered");
});

test("only edited colours are standardised: a stored Volt / blk is never renamed by itself", () => {
  const variants = [v("MB052", "256 GB", "Volt"), v("MB060", "256 GB", "blk"), v("MB061", "512 GB", "Black")];
  const rows = Object.fromEntries(variants.map((x) => [x.id, rowFromVariant(x)]));
  rows["id-MB061"] = { ...rows["id-MB061"], color_finish: "jet black" };
  const out = standardiseEditedColours({ variants, rows, newRows: [], catalogColours: CATALOG });
  assert.equal(out.rows["id-MB052"].color_finish, "Volt");
  assert.equal(out.rows["id-MB060"].color_finish, "blk");
  assert.equal(out.rows["id-MB061"].color_finish, "Jet Black");
  const plan = buildVariantEditPlan({ productId: "p1", mobilePhone: true, variants, rows: out.rows, newRows: out.newRows });
  assert.deepEqual(plan.updates.map((u) => [u.sku, u.changes]), [["MB061", { color_finish: "Jet Black" }]], "nothing else is sent");
});

test("retyping the stored value counts: an explicitly typed Volt becomes Violet; an untouched Volt stays", () => {
  const variants = [v("MB052", "256 GB", "Volt"), v("MB056", "512 GB", "Volt"), v("MB054", "256 GB", "White")];
  const rows = Object.fromEntries(variants.map((x) => [x.id, rowFromVariant(x)]));
  // The Owner typed "Volt" again into MB052 (same text as stored) and changed only the price of MB056.
  rows["id-MB056"] = { ...rows["id-MB056"], price: "440000" };
  const out = standardiseEditedColours({ variants, rows, newRows: [], catalogColours: CATALOG, typedColourIds: new Set(["id-MB052"]) });
  assert.equal(out.rows["id-MB052"].color_finish, "Violet");
  assert.equal(out.rows["id-MB056"].color_finish, "Volt", "never typed in: not renamed");
  const plan = buildVariantEditPlan({ productId: "p1", mobilePhone: true, variants, rows: out.rows, newRows: [] });
  assert.deepEqual(plan.updates.map((u) => [u.sku, u.changes]), [["MB052", { color_finish: "Violet" }], ["MB056", { price_minor: 44000000 }]]);
  // Retyping a distinct or catalog colour keeps it as it is; without the typed flag nothing changes (as before).
  const typedSky = standardiseEditedColours({ variants: [v("X1", "256 GB", "Sky Blue")], rows: { "id-X1": rowFromVariant(v("X1", "256 GB", "Sky Blue")) }, newRows: [], catalogColours: CATALOG, typedColourIds: new Set(["id-X1"]) });
  assert.equal(typedSky.rows["id-X1"].color_finish, "Sky Blue");
  assert.equal(standardiseEditedColours({ variants, rows, newRows: [], catalogColours: CATALOG }).rows["id-MB052"].color_finish, "Volt");
  // A retyped Volt next to an existing Violet of the same size is refused as a duplicate.
  const pair = [v("MB070", "256 GB", "Volt"), v("MB071", "256 GB", "Violet")];
  const pairRows = Object.fromEntries(pair.map((x) => [x.id, rowFromVariant(x)]));
  const dup = standardiseEditedColours({ variants: pair, rows: pairRows, newRows: [], catalogColours: CATALOG, typedColourIds: new Set(["id-MB070"]) });
  assert.match(buildVariantEditPlan({ productId: "p1", mobilePhone: true, variants: pair, rows: dup.rows, newRows: [] }).problems.join("\n"), /MB070 and MB071 would be the same variant/);
});

test("duplicates are refused by the existing validation once an abbreviation is standardised", () => {
  const variants = [v("MB051", "256 GB", "Black"), v("MB053", "256 GB", "Blue")];
  const rows = Object.fromEntries(variants.map((x) => [x.id, rowFromVariant(x)]));
  const fresh = { ...newRowDefaults(variants, true), storage_display: "256 GB", color_finish: "BLK", price: "389500", stock: "0" };
  const out = standardiseEditedColours({ variants, rows, newRows: [fresh], catalogColours: CATALOG });
  assert.equal(out.newRows[0].color_finish, "Black");
  const plan = buildVariantEditPlan({ productId: "p1", mobilePhone: true, variants, rows: out.rows, newRows: out.newRows });
  assert.match(plan.problems.join("\n"), /MB051 and New variant 1 would be the same variant/);
  assert.equal(plan.payload, null);
  // A rename of an existing variant onto a sibling's colour is refused the same way.
  rows["id-MB053"] = { ...rows["id-MB053"], color_finish: "blk" };
  const rename = standardiseEditedColours({ variants, rows, newRows: [], catalogColours: CATALOG });
  assert.match(buildVariantEditPlan({ productId: "p1", mobilePhone: true, variants, rows: rename.rows, newRows: [] }).problems.join("\n"), /MB051 and MB053 would be the same variant/);
});

test("source: Variants & Pricing uses the catalog list (native datalist) for existing and new colours; reads only", () => {
  const page = src("src/admin/VariantManager.tsx");
  assert.match(page, /<datalist id=\{colourListId\}>/);
  assert.match(page, /aria-label=\{`Colour of \$\{variant\.sku\}`\} list=\{colourListId\}/);
  assert.match(page, /list=\{key === "color_finish" \? colourListId : undefined\}/);
  assert.match(page, /const tidy = standardiseEditedColours\(\{ variants, rows, newRows, catalogColours, typedColourIds \}\);/);
  assert.match(page, /onChange=\{\(event\) => \{ setTypedColourIds\(new Set\(typedColourIds\)\.add\(variant\.id\)\);/);
  assert.match(page, /buildVariantEditPlan\(\{ productId, mobilePhone, variants, rows: tidy\.rows, newRows: tidy\.newRows \}\)/);
  const db = src("src/lib/variantEditorDb.ts");
  const reader = db.slice(db.indexOf("export async function readCatalogColourNames"), db.indexOf("/** True only for the active Owner profile"));
  assert.match(reader, /\.select\("color_finish,products!inner\(data_class\)"\)/);
  assert.doesNotMatch(reader, /\.(insert|upsert|update|delete|rpc)\s*\(/);
  // No mapping engine: the colour helper imports nothing but types, and the HOLD alias code is not used.
  const logic = src("src/lib/colourChoices.ts");
  assert.deepEqual([...logic.matchAll(/^import .*$/gm)].map((m) => m[0]), ['import type { EditorVariant, RowInput } from "./variantEditor.ts";']);
  assert.doesNotMatch(page + logic, /colourAliases|stockListDelta/);
});
