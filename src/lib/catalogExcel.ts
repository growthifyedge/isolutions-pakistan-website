/**
 * Catalogue Excel — Bulk Catalogue Management via Excel (Owner-approved 2026-12-06).
 *
 * Download Catalogue Excel → edit → upload → automatic comparison → preview → select → confirm → apply → results.
 * Pure functions only (no database access here; see catalogExcelDb.ts). Every write is planned with the EXISTING rules:
 *   - existing products: buildVariantEditPlan (Variants & Pricing) → apply_product_variant_edits, one product per call;
 *   - new products:      checkManualProduct (Add Product) → apply_catalog_bulk_import_v2 "Create" (always a Draft);
 *   - publication:       Draft ↔ Published, still validated by the server's publish rules;
 *   - new brands:        one new real, active brand.
 * Rules (Owner-approved):
 *   - existing variants are matched by SKU only; brand / title / RAM / storage / colour / PTA / condition / delivery of an
 *     existing SKU are never changed here (a different value blocks that row);
 *   - a blank editable cell means "unchanged"; unchanged values are skipped;
 *   - a row missing from the file is NEVER a hide or unpublish instruction;
 *   - a value changed on the website since the download blocks that change (stale-data protection);
 *   - new variants start with Opening Stock 30 unless the Stock cell says otherwise; new products are always Drafts.
 */
import type { Workbook, Worksheet } from "exceljs";
import { catalogSlug } from "./catalogSheet.ts";
import { checkManualProduct, KIND_PROFILES, type CreatePayload, type ManualProductInput, type ProductKind } from "./manualProduct.ts";
import { formatPkrMinor, parsePkrMajorToMinor, pkrMajorInputFromMinor } from "./money.ts";
import {
  buildVariantEditPlan,
  EDIT_FIELDS,
  MAX_STOCK,
  newRowDefaults,
  rowFromVariant,
  tidyCapacity,
  verifyVariantEdit,
  type EditPayload,
  type EditPlan,
  type EditorVariant,
  type RowInput,
} from "./variantEditor.ts";

export const CATALOG_EXCEL_VERSION = "isolutions-catalogue-excel-v1";
export const CATALOG_EXCEL_SHEET = "Catalogue";
export const CATALOG_EXCEL_META_SHEET = "_meta";
export const DEFAULT_OPENING_STOCK = 30;
/** A price change of this share or more is shown as unusual and left unticked until the Owner ticks it. */
export const UNUSUAL_PRICE_CHANGE = 0.25;
export const CLEAR_WARRANTY_WORD = "None";

export const CATALOG_EXCEL_HEADERS = [
  "SKU",
  "Brand",
  "Product Title",
  "Product Type",
  "RAM",
  "Storage",
  "Colour",
  "Price (PKR)",
  "Stock",
  "Warranty",
  "Variant Visible",
  "Product Status",
  "PTA",
  "Condition",
  "Delivery",
  "Connectivity",
  "Notes",
  "Snapshot (do not edit)",
] as const;
export type CatalogExcelHeader = (typeof CATALOG_EXCEL_HEADERS)[number];

const HEADER_ALIASES: Record<string, CatalogExcelHeader> = {
  sku: "SKU",
  brand: "Brand",
  "product title": "Product Title",
  product: "Product Title",
  title: "Product Title",
  model: "Product Title",
  "product type": "Product Type",
  type: "Product Type",
  ram: "RAM",
  storage: "Storage",
  colour: "Colour",
  color: "Colour",
  "price (pkr)": "Price (PKR)",
  price: "Price (PKR)",
  "new price": "Price (PKR)",
  "new price (pkr)": "Price (PKR)",
  stock: "Stock",
  "opening stock": "Stock",
  warranty: "Warranty",
  "variant visible": "Variant Visible",
  visible: "Variant Visible",
  visibility: "Variant Visible",
  "product status": "Product Status",
  publication: "Product Status",
  pta: "PTA",
  condition: "Condition",
  delivery: "Delivery",
  connectivity: "Connectivity",
  notes: "Notes",
  note: "Notes",
  "snapshot (do not edit)": "Snapshot (do not edit)",
  snapshot: "Snapshot (do not edit)",
};

export const PTA_LABELS = [["approved", "PTA Approved"], ["not_approved", "Non-PTA"], ["not_applicable", "Not applicable"]] as const;
export const CONDITION_LABELS = [["brand_new", "Brand New"], ["used", "Used"]] as const;
export const DELIVERY_LABELS = [["karachi_only", "Karachi only"], ["nationwide", "Nationwide"]] as const;
export const CONNECTIVITY_LABELS = [["wifi", "Wi-Fi"], ["cellular", "Cellular"]] as const;
export const VISIBLE_LABELS = ["Yes", "No"] as const;
export const STATUS_LABELS = ["Published", "Draft"] as const;
export const PRODUCT_TYPE_LABELS = KIND_PROFILES.map((profile) => profile.label);

// ---------------------------------------------------------------------------------------------------------------
// Live catalogue (as read by catalogExcelDb.ts)
// ---------------------------------------------------------------------------------------------------------------

export type PublicationStatus = "draft" | "published" | "archived";
export type LiveProduct = {
  id: string;
  title: string;
  slug: string;
  brandId: string | null;
  brandName: string | null;
  categorySlug: string | null;
  publicationStatus: PublicationStatus;
  variants: EditorVariant[];
};
export type BrandRecord = { id: string; name: string; slug: string; isActive: boolean; dataClass: string };
export type LiveCatalog = { products: LiveProduct[]; brands: BrandRecord[] };
export type CatalogExcelMeta = { version: string; environment: string; exportedAt: string };

const squash = (value: string | null | undefined) => String(value ?? "").replace(/\s+/g, " ").trim();
const keyOf = (value: string | null | undefined) => squash(value).toLowerCase();
const compactKey = (value: string | null | undefined) => String(value ?? "").replace(/\s+/g, "").toLowerCase();
const labelFor = (labels: readonly (readonly [string, string])[], code: string | null | undefined) => labels.find(([key]) => key === code)?.[1] ?? "";

/** Product Type shown for an existing product (display only; the category never changes here). */
export function productTypeLabel(product: Pick<LiveProduct, "categorySlug" | "brandName" | "title">): string {
  switch (product.categorySlug) {
    case "mobile-phones":
      if (keyOf(product.brandName) === "apple") return /\(used\)\s*$/i.test(product.title) ? "Used iPhone" : "New iPhone";
      return "Android Mobile";
    case "tablets":
      return "Tablet / iPad";
    case "laptops":
      return "Apple MacBook";
    case "gadgets":
      return "Gadget";
    case "mobile-accessories":
      return "Mobile Accessory";
    default:
      return "";
  }
}

const KIND_ALIASES: Record<string, ProductKind> = {
  android: "android",
  "android mobile": "android",
  "android phone": "android",
  "mobile phone": "android",
  "new iphone": "iphone-new",
  "used iphone": "iphone-used",
  tablet: "tablet",
  ipad: "tablet",
  "tablet / ipad": "tablet",
  macbook: "macbook",
  "apple macbook": "macbook",
  gadget: "gadgets",
  gadgets: "gadgets",
  accessory: "mobile-accessories",
  "mobile accessory": "mobile-accessories",
  "mobile accessories": "mobile-accessories",
};
export const kindFromLabel = (label: string): ProductKind | null => KIND_ALIASES[keyOf(label)] ?? null;

// ---------------------------------------------------------------------------------------------------------------
// Export
// ---------------------------------------------------------------------------------------------------------------

/** The download-time values of the editable fields, stored in the hidden Snapshot column (stale-data protection). */
export type RowSnapshot = { v: 1; pid: string; p: number; s: number; w: string | null; a: boolean; st: PublicationStatus };
export type ExportRow = Record<CatalogExcelHeader, string | number>;

const naturalSort = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

/** One row per variant, sorted by brand, title, RAM, storage, colour. Archived products are not exported. */
export function buildExportRows(catalog: LiveCatalog): ExportRow[] {
  const rows: { sort: string[]; row: ExportRow }[] = [];
  for (const product of catalog.products) {
    if (product.publicationStatus === "archived") continue;
    for (const variant of product.variants) {
      const snapshot: RowSnapshot = { v: 1, pid: product.id, p: variant.price_minor, s: variant.stock, w: variant.warranty_override, a: variant.is_active, st: product.publicationStatus };
      rows.push({
        sort: [product.brandName ?? "", product.title, variant.ram_display ?? "", variant.storage_display ?? "", variant.color_finish ?? ""],
        row: {
          SKU: variant.sku,
          Brand: product.brandName ?? "",
          "Product Title": product.title,
          "Product Type": productTypeLabel(product),
          RAM: variant.ram_display ?? "",
          Storage: variant.storage_display ?? "",
          Colour: variant.color_finish ?? "",
          "Price (PKR)": variant.price_minor / 100,
          Stock: variant.stock,
          Warranty: variant.warranty_override ?? "",
          "Variant Visible": variant.is_active ? "Yes" : "No",
          "Product Status": product.publicationStatus === "published" ? "Published" : "Draft",
          PTA: labelFor(PTA_LABELS, variant.pta_status),
          Condition: labelFor(CONDITION_LABELS, variant.condition),
          Delivery: labelFor(DELIVERY_LABELS, variant.delivery_scope),
          Connectivity: "",
          Notes: "",
          "Snapshot (do not edit)": JSON.stringify(snapshot),
        },
      });
    }
  }
  rows.sort((a, b) => {
    for (let index = 0; index < a.sort.length; index += 1) {
      const order = naturalSort(a.sort[index], b.sort[index]);
      if (order) return order;
    }
    return 0;
  });
  return rows.map((entry) => entry.row);
}

const INSTRUCTIONS = [
  "Catalogue Excel — how to use this file",
  "",
  "1. Edit the Catalogue sheet, then upload this file on Admin → Products & Inventory → Catalogue Excel.",
  "2. Existing variants are matched by SKU. You can change: Price (PKR), Stock, Warranty, Variant Visible (Yes/No) and Product Status (Published/Draft).",
  "3. A blank editable cell means 'unchanged'. To remove a warranty, type None.",
  "4. Brand, Product Title, RAM, Storage, Colour, PTA, Condition and Delivery of an existing SKU cannot be changed here (use Variants & Pricing).",
  "   Product Status: change it on any one row of the product; rows left as downloaded do not count.",
  "5. Deleting a row does NOTHING: missing rows are never hidden or unpublished. To hide a variant set Variant Visible = No.",
  "6. New colour or RAM/storage of an existing product: add a row with the SKU blank and the same Brand and Product Title.",
  "7. New product: add rows with the SKU blank, a new Product Title, Brand and Product Type. New products are always created as Drafts.",
  "8. A new brand is created only when you tick it in the preview.",
  "9. Stock of a new variant: the Stock cell, or 30 when blank.",
  "10. Do not edit the Snapshot column: it lets the website refuse a change when the value was changed on the website after you downloaded.",
  "11. Nothing is saved until you review the preview, tick the changes and confirm.",
];

/** Builds the downloadable workbook (Catalogue + Instructions + a hidden _meta sheet). `ExcelJS` = loadExcelJs(). */
export function buildCatalogueWorkbook(ExcelJS: typeof import("exceljs"), rows: readonly ExportRow[], meta: CatalogExcelMeta): Workbook {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "iSolutions Admin — Catalogue Excel";
  const sheet = workbook.addWorksheet(CATALOG_EXCEL_SHEET, { views: [{ state: "frozen", ySplit: 1 }] });
  const widths: Partial<Record<CatalogExcelHeader, number>> = { SKU: 10, Brand: 12, "Product Title": 30, "Product Type": 16, Colour: 16, Warranty: 14, Notes: 30, "Snapshot (do not edit)": 12 };
  sheet.columns = CATALOG_EXCEL_HEADERS.map((header) => ({ header, key: header, width: widths[header] ?? 13 }));
  for (const row of rows) sheet.addRow(row);
  const head = sheet.getRow(1);
  head.font = { bold: true, color: { argb: "FFFFFFFF" } };
  head.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1F3864" } };
  const column = (header: CatalogExcelHeader) => sheet.getColumn(CATALOG_EXCEL_HEADERS.indexOf(header) + 1);
  for (const header of ["Price (PKR)", "Stock", "Warranty", "Variant Visible", "Product Status"] as const) {
    column(header).eachCell({ includeEmpty: false }, (cell, rowNumber) => {
      if (rowNumber > 1) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFFF2CC" } };
    });
  }
  column("Price (PKR)").numFmt = "#,##0";
  column("Snapshot (do not edit)").hidden = true;
  const last = Math.max(rows.length + 1, 2000);
  const list = (header: CatalogExcelHeader, values: readonly string[]) => {
    const letter = column(header).letter;
    (sheet as Worksheet & { dataValidations: { add(range: string, validation: object): void } }).dataValidations.add(`${letter}2:${letter}${last}`, {
      type: "list",
      allowBlank: true,
      formulae: [`"${values.join(",")}"`],
      showErrorMessage: true,
      errorTitle: header,
      error: `Choose: ${values.join(", ")}`,
    });
  };
  list("Variant Visible", VISIBLE_LABELS);
  list("Product Status", STATUS_LABELS);
  list("PTA", PTA_LABELS.map(([, label]) => label));
  list("Condition", CONDITION_LABELS.map(([, label]) => label));
  list("Delivery", DELIVERY_LABELS.map(([, label]) => label));
  list("Connectivity", CONNECTIVITY_LABELS.map(([, label]) => label));
  list("Product Type", PRODUCT_TYPE_LABELS);
  sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: CATALOG_EXCEL_HEADERS.length } };

  const help = workbook.addWorksheet("Instructions");
  help.getColumn(1).width = 140;
  INSTRUCTIONS.forEach((line, index) => {
    const cell = help.getCell(index + 1, 1);
    cell.value = line;
    if (index === 0) cell.font = { bold: true, size: 14 };
  });
  const metaSheet = workbook.addWorksheet(CATALOG_EXCEL_META_SHEET, { state: "veryHidden" });
  metaSheet.addRow(["version", meta.version]);
  metaSheet.addRow(["environment", meta.environment]);
  metaSheet.addRow(["exportedAt", meta.exportedAt]);
  return workbook;
}

// ---------------------------------------------------------------------------------------------------------------
// Reading an uploaded file
// ---------------------------------------------------------------------------------------------------------------

export type SheetRow = { rowNumber: number; cells: Partial<Record<CatalogExcelHeader, string>> };
export type ReadResult = { rows: SheetRow[]; meta: CatalogExcelMeta | null; fileErrors: string[] };

/** Cell → text (numbers as plain digits, rich text joined, formula results used, dates as YYYY-MM-DD). */
export function cellText(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : "";
  if (typeof value === "string") return squash(value);
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "object") {
    const object = value as { richText?: { text: string }[]; text?: unknown; result?: unknown; hyperlink?: unknown };
    if (object.richText) return squash(object.richText.map((part) => part.text).join(""));
    if (object.result !== undefined) return cellText(object.result);
    if (object.text !== undefined) return cellText(object.text);
  }
  return squash(String(value));
}

/** A table of text cells (first row = headers) → rows keyed by header. */
export function rowsFromTable(table: readonly (readonly string[])[], meta: CatalogExcelMeta | null): ReadResult {
  const fileErrors: string[] = [];
  const headerRow = table[0] ?? [];
  const columns = new Map<number, CatalogExcelHeader>();
  const seen = new Set<CatalogExcelHeader>();
  headerRow.forEach((text, index) => {
    const header = HEADER_ALIASES[keyOf(text)];
    if (!header) return;
    if (seen.has(header)) {
      fileErrors.push(`The column "${header}" appears twice.`);
      return;
    }
    seen.add(header);
    columns.set(index, header);
  });
  if (!seen.has("SKU")) fileErrors.push('The Catalogue sheet needs a "SKU" column (download the catalogue to get the right columns).');
  const editable: CatalogExcelHeader[] = ["Price (PKR)", "Stock", "Warranty", "Variant Visible", "Product Status", "Product Title"];
  if (!editable.some((header) => seen.has(header))) fileErrors.push("The Catalogue sheet has no column that can be changed (Price (PKR), Stock, Warranty, Variant Visible, Product Status).");
  const rows: SheetRow[] = [];
  table.slice(1).forEach((cellsRaw, index) => {
    const cells: SheetRow["cells"] = {};
    columns.forEach((header, column) => {
      const text = squash(cellsRaw[column] ?? "");
      if (text) cells[header] = text;
    });
    rows.push({ rowNumber: index + 2, cells });
  });
  return { rows, meta, fileErrors };
}

/** Reads the uploaded .xlsx (ExcelJS, or the minimal reader for files ExcelJS cannot open). */
export async function readCatalogueWorkbook(ExcelJS: typeof import("exceljs"), bytes: ArrayBuffer): Promise<ReadResult> {
  const workbook = new ExcelJS.Workbook();
  try {
    await workbook.xlsx.load(bytes);
  } catch {
    try {
      const { readXlsxTables } = await import("./xlsxTableReader.ts");
      const tables = await readXlsxTables(bytes);
      const metaTable = tables.find((table) => keyOf(table.name) === CATALOG_EXCEL_META_SHEET);
      const table = tables.find((entry) => keyOf(entry.name) === keyOf(CATALOG_EXCEL_SHEET)) ?? tables.find((entry) => !/instruction|_meta/i.test(entry.name));
      if (!table) return { rows: [], meta: null, fileErrors: ["The workbook has no Catalogue sheet."] };
      return rowsFromTable(table.rows, metaTable ? metaFromPairs(metaTable.rows) : null);
    } catch {
      return { rows: [], meta: null, fileErrors: ["The file could not be read as an .xlsx workbook."] };
    }
  }
  const sheet = workbook.worksheets.find((entry) => keyOf(entry.name) === keyOf(CATALOG_EXCEL_SHEET)) ?? workbook.worksheets.find((entry) => !/instruction|_meta/i.test(entry.name));
  if (!sheet) return { rows: [], meta: null, fileErrors: ["The workbook has no Catalogue sheet."] };
  const metaSheet = workbook.worksheets.find((entry) => keyOf(entry.name) === CATALOG_EXCEL_META_SHEET);
  const metaPairs: string[][] = [];
  metaSheet?.eachRow((row) => metaPairs.push([cellText(row.getCell(1).value), cellText(row.getCell(2).value)]));
  const table: string[][] = [];
  const width = Math.max(sheet.columnCount, CATALOG_EXCEL_HEADERS.length);
  for (let rowNumber = 1; rowNumber <= sheet.rowCount; rowNumber += 1) {
    const row = sheet.getRow(rowNumber);
    const cells: string[] = [];
    for (let column = 1; column <= width; column += 1) cells.push(cellText(row.getCell(column).value));
    table.push(cells);
  }
  return rowsFromTable(table, metaSheet ? metaFromPairs(metaPairs) : null);
}

function metaFromPairs(pairs: readonly (readonly string[])[]): CatalogExcelMeta | null {
  const map = new Map(pairs.map(([key, value]) => [keyOf(key), value ?? ""]));
  const version = map.get("version") ?? "";
  if (!version) return null;
  return { version, environment: map.get("environment") ?? "", exportedAt: map.get("exportedat") ?? "" };
}

// ---------------------------------------------------------------------------------------------------------------
// Comparison
// ---------------------------------------------------------------------------------------------------------------

export type ChangeKind = "price" | "stock" | "warranty" | "show" | "hide" | "add_colour" | "add_size" | "new_product" | "new_brand" | "publish" | "unpublish";
export const CHANGE_GROUPS: readonly { key: string; label: string; kinds: readonly ChangeKind[] }[] = [
  { key: "price", label: "Price Updates", kinds: ["price"] },
  { key: "stock", label: "Stock Updates", kinds: ["stock"] },
  { key: "warranty", label: "Warranty Updates", kinds: ["warranty"] },
  { key: "add", label: "Add Colours & Variants", kinds: ["add_colour", "add_size"] },
  { key: "show", label: "Restore Variants", kinds: ["show"] },
  { key: "hide", label: "Hide Variants", kinds: ["hide"] },
  { key: "new_product", label: "New Products", kinds: ["new_product"] },
  { key: "new_brand", label: "New Brands", kinds: ["new_brand"] },
  { key: "publish", label: "Publish Products", kinds: ["publish"] },
  { key: "unpublish", label: "Unpublish Products", kinds: ["unpublish"] },
];

export type Change = {
  id: string;
  kind: ChangeKind;
  productKey: string;
  productId: string | null;
  productTitle: string;
  brand: string;
  sku: string | null;
  variant: string;
  rowNumbers: number[];
  from: string;
  to: string;
  /** Shown in the preview; such a change starts unticked. */
  warning: string | null;
  /** The new brand this new product needs (its change id). */
  needsBrand: string | null;
};

export type Flag = { level: "error" | "warning"; rowNumbers: number[]; subject: string; message: string };

type VariantEdit = { price?: number; stock?: number; warranty?: string | null; active?: boolean };
type AddRow = { changeId: string; row: RowInput };
export type ProductWork = {
  key: string;
  productId: string;
  title: string;
  mobilePhone: boolean;
  live: LiveProduct;
  edits: Map<string, { edit: VariantEdit; ids: Partial<Record<keyof VariantEdit, string>> }>;
  adds: AddRow[];
  publication: { changeId: string; from: "draft" | "published"; to: "draft" | "published" } | null;
};
export type NewProductWork = { key: string; changeId: string; title: string; brand: string; input: ManualProductInput; needsBrand: string | null; rowNumbers: number[] };
export type NewBrandWork = { changeId: string; name: string; rowNumbers: number[] };

export type Comparison = {
  changes: Change[];
  flags: Flag[];
  existing: ProductWork[];
  newProducts: NewProductWork[];
  newBrands: NewBrandWork[];
  counts: { rows: number; blankRows: number; unchanged: number; changes: number; errors: number; warnings: number };
  fileErrors: string[];
};

const parseVisible = (text: string): boolean | null => {
  const value = keyOf(text);
  if (["yes", "y", "true", "1", "visible", "show", "shown"].includes(value)) return true;
  if (["no", "n", "false", "0", "hidden", "hide"].includes(value)) return false;
  return null;
};
const parseStatus = (text: string): PublicationStatus | null => {
  const value = keyOf(text);
  if (["published", "publish", "live"].includes(value)) return "published";
  if (["draft", "unpublished", "unpublish"].includes(value)) return "draft";
  if (value === "archived") return "archived";
  return null;
};
const parseLabel = (labels: readonly (readonly [string, string])[], text: string, extra: Record<string, string> = {}): string | null => {
  const value = keyOf(text);
  const hit = labels.find(([key, label]) => keyOf(label) === value || key === value.replace(/[\s-]+/g, "_"));
  return hit?.[0] ?? extra[value] ?? null;
};
const parsePta = (text: string) => parseLabel(PTA_LABELS, text, { approved: "approved", pta: "approved", "non pta": "not_approved", nonpta: "not_approved", "n/a": "not_applicable" });
const parseCondition = (text: string) => parseLabel(CONDITION_LABELS, text, { new: "brand_new", "brand-new": "brand_new" });
const parseDelivery = (text: string) => parseLabel(DELIVERY_LABELS, text, { karachi: "karachi_only", "karachi only": "karachi_only" });
const parseConnectivity = (text: string) => parseLabel(CONNECTIVITY_LABELS, text, { wifi: "wifi", "wi fi": "wifi", lte: "cellular", "4g": "cellular", "5g": "cellular" });

/** A typed price → minor units (whole positive PKR amounts; "Rs", "PKR" and commas allowed), or an error text. */
export function parsePrice(text: string): { minor: number } | { error: string } {
  const clean = text.replace(/\b(rs\.?|pkr)\b/gi, "").replace(/\/-$/, "").replace(/[\s,]/g, "");
  try {
    const minor = parsePkrMajorToMinor(clean);
    if (minor <= 0) return { error: "must be more than 0" };
    if (minor % 100 !== 0) return { error: "must be whole rupees" };
    return { minor };
  } catch {
    return { error: `“${text}” is not an amount` };
  }
}
export function parseStock(text: string): { stock: number } | { error: string } {
  const clean = text.replace(/[\s,]/g, "");
  if (!/^\d{1,6}$/.test(clean) || Number(clean) > MAX_STOCK) return { error: `must be a whole number from 0 to ${MAX_STOCK.toLocaleString("en-PK")}` };
  return { stock: Number(clean) };
}
function parseSnapshot(text: string | undefined): RowSnapshot | null {
  if (!text) return null;
  try {
    const value = JSON.parse(text) as RowSnapshot;
    if (value && value.v === 1 && typeof value.pid === "string" && Number.isFinite(value.p) && Number.isFinite(value.s) && typeof value.a === "boolean") return value;
  } catch {
    // ignored: treated as no snapshot (compared with the live values)
  }
  return null;
}
const warrantyText = (value: string | null) => value ?? "none";
const variantLabel = (parts: readonly (string | null | undefined)[]) => parts.map(squash).filter(Boolean).join(" / ") || "—";

/** The identity used to find an existing variant for a new row (RAM / storage / colour; spaces and case ignored). */
const sizeColourKey = (ram: string | null, storage: string | null, colour: string | null) =>
  [compactKey(tidyCapacity(ram ?? "") ?? ""), compactKey(tidyCapacity(storage ?? "") ?? ""), compactKey(colour)].join("|");

export type CompareOptions = { environment: string };

/**
 * The uploaded rows against the live catalogue: only new and changed entries become changes; everything unchanged is
 * skipped; duplicates, conflicts, stale values and missing mandatory information are flagged (and block that entry).
 */
export function compareCatalogue(read: ReadResult, catalog: LiveCatalog, options: CompareOptions): Comparison {
  const flags: Flag[] = [];
  const changes: Change[] = [];
  const fileErrors = [...read.fileErrors];
  const counts = { rows: 0, blankRows: 0, unchanged: 0, changes: 0, errors: 0, warnings: 0 };
  const error = (rowNumbers: number[], subject: string, message: string) => flags.push({ level: "error", rowNumbers, subject, message });
  const warn = (rowNumbers: number[], subject: string, message: string) => flags.push({ level: "warning", rowNumbers, subject, message });

  if (!read.meta) warn([], "File", "This file was not downloaded from Catalogue Excel (no download information): every value is compared with the live website.");
  else {
    if (read.meta.version !== CATALOG_EXCEL_VERSION) fileErrors.push(`This file is from another template version (${read.meta.version}). Download a fresh catalogue.`);
    if (read.meta.environment && options.environment && read.meta.environment !== options.environment)
      fileErrors.push(`This file was downloaded from ${read.meta.environment}, but this is ${options.environment}. Download the catalogue from this website.`);
  }
  if (fileErrors.length) return { changes: [], flags, existing: [], newProducts: [], newBrands: [], counts, fileErrors };

  const bySku = new Map<string, { product: LiveProduct; variant: EditorVariant }>();
  for (const product of catalog.products) for (const variant of product.variants) bySku.set(variant.sku.toUpperCase(), { product, variant });
  const productsByTitle = new Map<string, LiveProduct[]>();
  for (const product of catalog.products) productsByTitle.set(keyOf(product.title), [...(productsByTitle.get(keyOf(product.title)) ?? []), product]);
  const brandByName = new Map(catalog.brands.map((brand) => [keyOf(brand.name), brand]));
  const activeRealBrands = catalog.brands.filter((brand) => brand.isActive && brand.dataClass === "real").map((brand) => brand.name);

  const rows = read.rows.filter((row) => {
    const meaningful = CATALOG_EXCEL_HEADERS.some((header) => header !== "Notes" && header !== "Snapshot (do not edit)" && row.cells[header]);
    if (!meaningful) counts.blankRows += 1;
    return meaningful;
  });
  counts.rows = rows.length;

  // Duplicate SKUs block every row that carries them.
  const skuRows = new Map<string, number[]>();
  for (const row of rows) {
    const sku = row.cells.SKU?.toUpperCase();
    if (sku) skuRows.set(sku, [...(skuRows.get(sku) ?? []), row.rowNumber]);
  }
  const duplicateSkus = new Set([...skuRows].filter(([, numbers]) => numbers.length > 1).map(([sku]) => sku));
  for (const sku of duplicateSkus) error(skuRows.get(sku) ?? [], sku, `SKU ${sku} appears in more than one row; keep one row per SKU.`);

  const work = new Map<string, ProductWork>();
  const workFor = (product: LiveProduct): ProductWork => {
    let entry = work.get(product.id);
    if (!entry) {
      entry = { key: product.id, productId: product.id, title: product.title, mobilePhone: product.categorySlug === "mobile-phones", live: product, edits: new Map(), adds: [], publication: null };
      work.set(product.id, entry);
    }
    return entry;
  };
  // Per product: requested statuses (with rows) and download-time status, to decide one publication change.
  const statusRequests = new Map<string, { product: LiveProduct; values: Map<PublicationStatus, number[]>; snapshot: PublicationStatus | null; snapshotConflict: boolean }>();
  const requestStatus = (product: LiveProduct, row: SheetRow, snapshot: RowSnapshot | null) => {
    const text = row.cells["Product Status"];
    let entry = statusRequests.get(product.id);
    if (!entry) {
      entry = { product, values: new Map(), snapshot: null, snapshotConflict: false };
      statusRequests.set(product.id, entry);
    }
    if (snapshot) {
      if (entry.snapshot && entry.snapshot !== snapshot.st) entry.snapshotConflict = true;
      entry.snapshot = snapshot.st;
    }
    if (!text) return;
    const status = parseStatus(text);
    if (!status) {
      error([row.rowNumber], product.title, `Product Status “${text}” must be Published or Draft.`);
      return;
    }
    // Every downloaded row carries the product's status: a row left as downloaded is "unchanged", so changing the
    // status on any one row of the product is enough.
    if (snapshot && status === snapshot.st) return;
    entry.values.set(status, [...(entry.values.get(status) ?? []), row.rowNumber]);
  };

  const newRowsByProduct = new Map<string, SheetRow[]>();
  const newProductRows = new Map<string, SheetRow[]>();

  for (const row of rows) {
    const cells = row.cells;
    const sku = cells.SKU?.toUpperCase();
    if (sku) {
      if (duplicateSkus.has(sku)) continue;
      const hit = bySku.get(sku);
      if (!hit) {
        error([row.rowNumber], sku, `SKU ${sku} does not exist on this website. Leave SKU blank to add a new variant.`);
        continue;
      }
      const { product, variant } = hit;
      const subject = `${sku} ${product.title}`;
      const snapshot = parseSnapshot(cells["Snapshot (do not edit)"]);
      if (snapshot && snapshot.pid !== product.id) {
        error([row.rowNumber], subject, `${sku} now belongs to another product than in the downloaded file; download a fresh catalogue.`);
        continue;
      }
      // Identity of an existing SKU is locked here.
      const locked: string[] = [];
      if (cells.Brand && keyOf(cells.Brand) !== keyOf(product.brandName)) locked.push(`Brand (“${cells.Brand}”, website “${product.brandName ?? "none"}”)`);
      if (cells["Product Title"] && keyOf(cells["Product Title"]) !== keyOf(product.title)) locked.push(`Product Title (“${cells["Product Title"]}”, website “${product.title}”)`);
      for (const [header, value] of [["RAM", variant.ram_display], ["Storage", variant.storage_display]] as const)
        if (cells[header] && compactKey(tidyCapacity(cells[header] ?? "")) !== compactKey(tidyCapacity(value ?? "") ?? "")) locked.push(`${header} (“${cells[header]}”, website “${value ?? "none"}”)`);
      if (cells.Colour && compactKey(cells.Colour) !== compactKey(variant.color_finish)) locked.push(`Colour (“${cells.Colour}”, website “${variant.color_finish ?? "none"}”)`);
      if (cells.PTA && parsePta(cells.PTA) !== variant.pta_status) locked.push(`PTA (“${cells.PTA}”)`);
      if (cells.Condition && parseCondition(cells.Condition) !== variant.condition) locked.push(`Condition (“${cells.Condition}”)`);
      if (cells.Delivery && parseDelivery(cells.Delivery) !== variant.delivery_scope) locked.push(`Delivery (“${cells.Delivery}”)`);
      if (locked.length) {
        error([row.rowNumber], subject, `${sku}: ${locked.join(", ")} cannot be changed here — use Variants & Pricing. Nothing in this row was used.`);
        continue;
      }
      if (product.publicationStatus === "archived") {
        error([row.rowNumber], subject, `${sku}: the product is archived; it cannot be changed here.`);
        continue;
      }
      const label = variantLabel([variant.ram_display, variant.storage_display, variant.color_finish]);
      const base = { productKey: product.id, productId: product.id, productTitle: product.title, brand: product.brandName ?? "", sku: variant.sku, variant: label, rowNumbers: [row.rowNumber], needsBrand: null };
      const entry = workFor(product);
      const edit: VariantEdit = {};
      const ids: Partial<Record<keyof VariantEdit, string>> = {};
      let rowChanged = false;
      let rowBlocked = false;
      const stale = (field: string, now: string) => {
        error([row.rowNumber], subject, `${sku}: ${field} was changed on the website after the download (now ${now}); download a fresh catalogue before changing it.`);
        rowBlocked = true;
      };

      if (cells["Price (PKR)"]) {
        const parsed = parsePrice(cells["Price (PKR)"]);
        if ("error" in parsed) {
          error([row.rowNumber], subject, `${sku}: Price ${parsed.error}.`);
          rowBlocked = true;
        } else {
          const baseline = snapshot ? snapshot.p : variant.price_minor;
          if (parsed.minor !== baseline) {
            if (snapshot && variant.price_minor !== snapshot.p) stale("the price", formatPkrMinor(variant.price_minor));
            else if (parsed.minor !== variant.price_minor) {
              const share = Math.abs(parsed.minor - variant.price_minor) / variant.price_minor;
              edit.price = parsed.minor;
              ids.price = `price:${variant.sku}`;
              changes.push({ ...base, id: ids.price, kind: "price", from: formatPkrMinor(variant.price_minor), to: formatPkrMinor(parsed.minor), warning: share >= UNUSUAL_PRICE_CHANGE ? `Unusual price change (${parsed.minor > variant.price_minor ? "+" : "−"}${Math.round(share * 100)}%) — check before ticking.` : null });
              rowChanged = true;
            }
          }
        }
      }
      if (cells.Stock) {
        const parsed = parseStock(cells.Stock);
        if ("error" in parsed) {
          error([row.rowNumber], subject, `${sku}: Stock ${parsed.error}.`);
          rowBlocked = true;
        } else {
          const baseline = snapshot ? snapshot.s : variant.stock;
          if (parsed.stock !== baseline) {
            if (snapshot && variant.stock !== snapshot.s) stale("the stock", String(variant.stock));
            else if (parsed.stock !== variant.stock) {
              edit.stock = parsed.stock;
              ids.stock = `stock:${variant.sku}`;
              changes.push({ ...base, id: ids.stock, kind: "stock", from: String(variant.stock), to: String(parsed.stock), warning: null });
              rowChanged = true;
            }
          }
        }
      }
      if (cells.Warranty) {
        const typed = keyOf(cells.Warranty) === keyOf(CLEAR_WARRANTY_WORD) ? null : squash(cells.Warranty);
        if (typed && typed.length > 80) {
          error([row.rowNumber], subject, `${sku}: Warranty is too long (80 characters at most).`);
          rowBlocked = true;
        } else {
          const baseline = snapshot ? snapshot.w : variant.warranty_override;
          if (keyOf(typed) !== keyOf(baseline)) {
            if (snapshot && keyOf(variant.warranty_override) !== keyOf(snapshot.w)) stale("the warranty", warrantyText(variant.warranty_override));
            else if (keyOf(typed) !== keyOf(variant.warranty_override)) {
              edit.warranty = typed;
              ids.warranty = `warranty:${variant.sku}`;
              const androidNote = entry.mobilePhone && keyOf(product.brandName) !== "apple" && typed !== "1 Year" ? "Android phones normally carry 1 Year warranty." : null;
              changes.push({ ...base, id: ids.warranty, kind: "warranty", from: warrantyText(variant.warranty_override), to: warrantyText(typed), warning: androidNote });
              rowChanged = true;
            }
          }
        }
      }
      if (cells["Variant Visible"]) {
        const visible = parseVisible(cells["Variant Visible"]);
        if (visible === null) {
          error([row.rowNumber], subject, `${sku}: Variant Visible “${cells["Variant Visible"]}” must be Yes or No.`);
          rowBlocked = true;
        } else {
          const baseline = snapshot ? snapshot.a : variant.is_active;
          if (visible !== baseline) {
            if (snapshot && variant.is_active !== snapshot.a) stale("the visibility", variant.is_active ? "visible" : "hidden");
            else if (visible !== variant.is_active) {
              edit.active = visible;
              ids.active = `${visible ? "show" : "hide"}:${variant.sku}`;
              changes.push({ ...base, id: ids.active, kind: visible ? "show" : "hide", from: variant.is_active ? "Visible" : "Hidden", to: visible ? "Visible" : "Hidden", warning: null });
              rowChanged = true;
            }
          }
        }
      }
      if (rowBlocked) {
        // A row with any problem contributes nothing (no half-row changes).
        for (const id of Object.values(ids)) {
          const index = changes.findIndex((change) => change.id === id);
          if (index >= 0) changes.splice(index, 1);
        }
        continue;
      }
      if (rowChanged) entry.edits.set(variant.id, { edit, ids });
      else counts.unchanged += 1;
      requestStatus(product, row, snapshot);
      continue;
    }

    // ---- Blank SKU: a new variant of an existing product, or a new product ----
    const title = squash(cells["Product Title"]);
    if (!title) {
      error([row.rowNumber], `Row ${row.rowNumber}`, "A new row needs a Product Title (and the SKU left blank). Existing variants need their SKU.");
      continue;
    }
    const candidates = productsByTitle.get(keyOf(title)) ?? [];
    const sameBrand = cells.Brand ? candidates.filter((product) => keyOf(product.brandName) === keyOf(cells.Brand)) : candidates;
    if (candidates.length && !sameBrand.length) {
      error([row.rowNumber], title, `“${title}” exists under brand ${candidates.map((product) => product.brandName ?? "none").join(" / ")}, not “${cells.Brand}”.`);
      continue;
    }
    if (sameBrand.length > 1) {
      error([row.rowNumber], title, `More than one product is called “${title}”; add the variant from Variants & Pricing instead.`);
      continue;
    }
    if (sameBrand.length === 1) {
      const product = sameBrand[0];
      if (product.publicationStatus === "archived") {
        error([row.rowNumber], title, `“${title}” is archived; it cannot be changed here.`);
        continue;
      }
      newRowsByProduct.set(product.id, [...(newRowsByProduct.get(product.id) ?? []), row]);
      continue;
    }
    const key = `${keyOf(cells.Brand)}|${keyOf(title)}`;
    newProductRows.set(key, [...(newProductRows.get(key) ?? []), row]);
  }

  // ---- New variants of existing products ----
  for (const [productId, productRows] of newRowsByProduct) {
    const product = catalog.products.find((entry) => entry.id === productId) as LiveProduct;
    const entry = workFor(product);
    const existing = new Map(product.variants.map((variant) => [sizeColourKey(variant.ram_display, variant.storage_display, variant.color_finish), variant]));
    const planned = new Map<string, number>();
    for (const row of productRows) {
      const cells = row.cells;
      const subject = `${product.title} (row ${row.rowNumber})`;
      const problems: string[] = [];
      const price = cells["Price (PKR)"] ? parsePrice(cells["Price (PKR)"]) : { error: "is required for a new variant" };
      if ("error" in price) problems.push(`Price ${price.error}`);
      const stock = cells.Stock ? parseStock(cells.Stock) : { stock: DEFAULT_OPENING_STOCK };
      if ("error" in stock) problems.push(`Stock ${stock.error}`);
      const visible = cells["Variant Visible"] ? parseVisible(cells["Variant Visible"]) : true;
      if (visible === null) problems.push("Variant Visible must be Yes or No");
      if (!cells.Storage && !cells.Colour) problems.push("Storage or Colour is required");
      const pta = cells.PTA ? parsePta(cells.PTA) : undefined;
      const condition = cells.Condition ? parseCondition(cells.Condition) : undefined;
      const delivery = cells.Delivery ? parseDelivery(cells.Delivery) : undefined;
      if (pta === null) problems.push(`PTA “${cells.PTA}” is not PTA Approved, Non-PTA or Not applicable`);
      if (condition === null) problems.push(`Condition “${cells.Condition}” is not Brand New or Used`);
      if (delivery === null) problems.push(`Delivery “${cells.Delivery}” is not Karachi only or Nationwide`);
      const identity = sizeColourKey(cells.RAM ?? null, cells.Storage ?? null, cells.Colour ?? null);
      const twin = existing.get(identity);
      if (twin) problems.push(`this variant already exists as ${twin.sku} — put ${twin.sku} in the SKU cell to change it`);
      if (planned.has(identity)) problems.push(`the same new variant is also in row ${planned.get(identity)}`);
      if (problems.length) {
        error([row.rowNumber], subject, `New variant of ${product.title}: ${problems.join("; ")}.`);
        continue;
      }
      planned.set(identity, row.rowNumber);
      const defaults = newRowDefaults(product.variants, entry.mobilePhone);
      const warranty = cells.Warranty ? (keyOf(cells.Warranty) === keyOf(CLEAR_WARRANTY_WORD) ? "" : squash(cells.Warranty)) : defaults.warranty_override;
      const rowInput: RowInput = {
        ...defaults,
        ram_display: cells.RAM ?? "",
        storage_display: cells.Storage ?? "",
        color_finish: cells.Colour ?? "",
        price: pkrMajorInputFromMinor((price as { minor: number }).minor),
        stock: String((stock as { stock: number }).stock),
        warranty_override: warranty,
        is_active: visible as boolean,
        pta_status: pta ?? defaults.pta_status,
        condition: condition ?? defaults.condition,
        delivery_scope: delivery ?? defaults.delivery_scope,
      };
      const sizeKnown = product.variants.some((variant) => compactKey(tidyCapacity(variant.ram_display ?? "") ?? "") === compactKey(tidyCapacity(cells.RAM ?? "") ?? "") && compactKey(tidyCapacity(variant.storage_display ?? "") ?? "") === compactKey(tidyCapacity(cells.Storage ?? "") ?? ""));
      const changeId = `add:${product.id}:${row.rowNumber}`;
      entry.adds.push({ changeId, row: rowInput });
      changes.push({
        id: changeId,
        kind: sizeKnown ? "add_colour" : "add_size",
        productKey: product.id,
        productId: product.id,
        productTitle: product.title,
        brand: product.brandName ?? "",
        sku: null,
        variant: variantLabel([tidyCapacity(cells.RAM ?? ""), tidyCapacity(cells.Storage ?? ""), cells.Colour]),
        rowNumbers: [row.rowNumber],
        from: "—",
        to: `${formatPkrMinor((price as { minor: number }).minor)} · stock ${rowInput.stock}${rowInput.is_active ? "" : " · hidden"}`,
        warning: null,
        needsBrand: null,
      });
      requestStatus(product, row, null);
    }
  }

  // ---- Publication: one decision per product ----
  for (const request of statusRequests.values()) {
    const { product } = request;
    if (!request.values.size) continue;
    const rowsOf = [...request.values.values()].flat();
    if (request.values.size > 1) {
      error(rowsOf, product.title, `${product.title}: the rows ask for different Product Status values (${[...request.values.keys()].join(" / ")}); use one value for the whole product.`);
      continue;
    }
    if (request.snapshotConflict) {
      error(rowsOf, product.title, `${product.title}: the rows were downloaded at different times; download a fresh catalogue.`);
      continue;
    }
    const target = [...request.values.keys()][0];
    const baseline = request.snapshot ?? product.publicationStatus;
    if (target === baseline) continue;
    if (target === "archived") {
      error(rowsOf, product.title, `${product.title}: Product Status can only be Published or Draft here.`);
      continue;
    }
    // Already as requested on the website: nothing to do (no conflict).
    if (product.publicationStatus === target) continue;
    if (product.publicationStatus === "archived" || (request.snapshot && product.publicationStatus !== request.snapshot)) {
      error(rowsOf, product.title, `${product.title}: Product Status was changed on the website after the download (now ${product.publicationStatus}); download a fresh catalogue.`);
      continue;
    }
    const entry = workFor(product);
    const changeId = `${target === "published" ? "publish" : "unpublish"}:${product.id}`;
    entry.publication = { changeId, from: product.publicationStatus, to: target };
    changes.push({
      id: changeId,
      kind: target === "published" ? "publish" : "unpublish",
      productKey: product.id,
      productId: product.id,
      productTitle: product.title,
      brand: product.brandName ?? "",
      sku: null,
      variant: "whole product",
      rowNumbers: rowsOf,
      from: product.publicationStatus === "published" ? "Published" : "Draft",
      to: target === "published" ? "Published" : "Draft",
      warning: target === "published" ? "Publishing is checked by the website's publish rules (images, specifications, prices); it may be refused." : null,
      needsBrand: null,
    });
  }

  // ---- New products (and new brands) ----
  const newBrands = new Map<string, NewBrandWork>();
  const newProducts: NewProductWork[] = [];
  const existingCatalog = catalog.products.map((product) => ({ id: product.id, title: product.title, slug: product.slug, brandName: product.brandName }));
  for (const [key, productRows] of newProductRows) {
    const first = productRows[0].cells;
    const title = squash(first["Product Title"]);
    const brandName = squash(first.Brand);
    const rowNumbers = productRows.map((row) => row.rowNumber);
    const problems: string[] = [];
    const typeLabels = new Set(productRows.map((row) => keyOf(row.cells["Product Type"])).filter(Boolean));
    const kind = typeLabels.size === 1 ? kindFromLabel([...typeLabels][0]) : null;
    if (!typeLabels.size) problems.push(`Product Type is required (${PRODUCT_TYPE_LABELS.join(", ")})`);
    else if (typeLabels.size > 1) problems.push("the rows have different Product Types");
    else if (!kind) problems.push(`Product Type “${first["Product Type"]}” is not one of ${PRODUCT_TYPE_LABELS.join(", ")}`);
    let needsBrand: string | null = null;
    if (brandName) {
      const known = brandByName.get(keyOf(brandName));
      if (known && !(known.isActive && known.dataClass === "real"))
        problems.push(`brand “${known.name}” exists but is ${known.dataClass !== "real" ? "a development brand" : "inactive"} — activate it in Catalog first`);
      else if (!known) {
        const brandKey = keyOf(brandName);
        const brandChange = newBrands.get(brandKey) ?? { changeId: `brand:${brandKey}`, name: brandName, rowNumbers: [] };
        brandChange.rowNumbers.push(...rowNumbers);
        newBrands.set(brandKey, brandChange);
        needsBrand = brandChange.changeId;
      }
    }
    const statusValues = new Set(productRows.map((row) => row.cells["Product Status"]).filter(Boolean).map((text) => parseStatus(text as string)));
    const variantProblems: string[] = [];
    const variants = productRows.map((row) => {
      const cells = row.cells;
      const price = cells["Price (PKR)"] ? parsePrice(cells["Price (PKR)"]) : { error: "is required" };
      if ("error" in price) variantProblems.push(`row ${row.rowNumber}: Price ${price.error}`);
      const stock = cells.Stock ? parseStock(cells.Stock) : { stock: DEFAULT_OPENING_STOCK };
      if ("error" in stock) variantProblems.push(`row ${row.rowNumber}: Stock ${stock.error}`);
      const pta = cells.PTA ? parsePta(cells.PTA) : "";
      const condition = cells.Condition ? parseCondition(cells.Condition) : "";
      const delivery = cells.Delivery ? parseDelivery(cells.Delivery) : "";
      if (pta === null) variantProblems.push(`row ${row.rowNumber}: PTA “${cells.PTA}” is not valid`);
      if (condition === null) variantProblems.push(`row ${row.rowNumber}: Condition “${cells.Condition}” is not valid`);
      if (delivery === null) variantProblems.push(`row ${row.rowNumber}: Delivery “${cells.Delivery}” is not valid`);
      return {
        color: cells.Colour ?? "",
        price: "minor" in price ? pkrMajorInputFromMinor(price.minor) : "",
        compareAt: "",
        stock: "stock" in stock ? String(stock.stock) : "",
        pta: pta ?? "",
        condition: condition ?? "",
        delivery: delivery ?? "",
        warranty: cells.Warranty && keyOf(cells.Warranty) !== keyOf(CLEAR_WARRANTY_WORD) ? squash(cells.Warranty) : "",
        ram: tidyCapacity(cells.RAM ?? "") ?? "",
        storage: tidyCapacity(cells.Storage ?? "") ?? "",
      };
    });
    problems.push(...variantProblems);
    const connectivityText = productRows.map((row) => row.cells.Connectivity).find(Boolean) ?? "";
    const connectivity = connectivityText ? parseConnectivity(connectivityText) : "";
    if (connectivity === null) problems.push(`Connectivity “${connectivityText}” must be Wi-Fi or Cellular`);
    const productCondition = (variants.find((variant) => variant.condition)?.condition ?? "") as "" | "brand_new" | "used";
    const input: ManualProductInput = {
      category: kind ?? "",
      title,
      brandName,
      content: "",
      shortDescription: "",
      productCondition: productCondition === "brand_new" || productCondition === "used" ? productCondition : "",
      connectivity: (connectivity ?? "") as "" | "wifi" | "cellular",
      variants,
      specs: [],
    };
    if (!problems.length) {
      const check = checkManualProduct(input, existingCatalog, needsBrand ? [...activeRealBrands, brandName] : activeRealBrands);
      problems.push(...check.errors);
      for (const note of check.warnings) warn(rowNumbers, title, `${title}: ${note}`);
      const fixedWarranty = KIND_PROFILES.find((profile) => profile.kind === kind)?.warranty;
      if (fixedWarranty && typeof fixedWarranty === "object" && variants.some((variant) => variant.warranty && variant.warranty !== fixedWarranty.fixed))
        warn(rowNumbers, title, `${title}: the warranty of a new ${kind === "android" ? "Android phone" : "product of this type"} is always ${fixedWarranty.fixed}.`);
    }
    if (problems.length) {
      error(rowNumbers, title, `New product “${title}”: ${problems.join("; ")}.`);
      if (needsBrand) {
        const brandChange = newBrands.get(keyOf(brandName));
        if (brandChange) brandChange.rowNumbers = brandChange.rowNumbers.filter((number) => !rowNumbers.includes(number));
      }
      continue;
    }
    const changeId = `new:${key}`;
    newProducts.push({ key, changeId, title, brand: brandName, input, needsBrand, rowNumbers });
    changes.push({
      id: changeId,
      kind: "new_product",
      productKey: key,
      productId: null,
      productTitle: title,
      brand: brandName,
      sku: null,
      variant: `${variants.length} variant${variants.length === 1 ? "" : "s"}: ${variants.map((variant) => variantLabel([variant.ram, variant.storage, variant.color])).join(", ")}`,
      rowNumbers,
      from: "—",
      to: "Draft",
      warning: statusValues.has("published") ? "New products are always created as Drafts; publish them once images and specifications are added." : null,
      needsBrand,
    });
  }
  const brandWork = [...newBrands.values()].filter((brand) => brand.rowNumbers.length);
  for (const brand of brandWork)
    changes.push({ id: brand.changeId, kind: "new_brand", productKey: brand.changeId, productId: null, productTitle: brand.name, brand: brand.name, sku: null, variant: "new real brand", rowNumbers: brand.rowNumbers, from: "—", to: "Active brand", warning: null, needsBrand: null });

  counts.changes = changes.length;
  counts.errors = flags.filter((flag) => flag.level === "error").length;
  counts.warnings = flags.filter((flag) => flag.level === "warning").length + changes.filter((change) => change.warning).length;
  return { changes, flags, existing: [...work.values()], newProducts, newBrands: brandWork, counts, fileErrors };
}

// ---------------------------------------------------------------------------------------------------------------
// Selection
// ---------------------------------------------------------------------------------------------------------------

/** Ticked by default: every change, except unusual price changes, which the Owner ticks after checking. */
export function defaultSelection(comparison: Pick<Comparison, "changes">): Set<string> {
  const selected = new Set<string>();
  for (const change of comparison.changes) if (!(change.warning && change.kind === "price")) selected.add(change.id);
  // A ticked new product ticks the new brand it needs.
  for (const change of comparison.changes) if (selected.has(change.id) && change.needsBrand) selected.add(change.needsBrand);
  return selected;
}

/** Ticking a new product ticks its new brand; unticking a new brand unticks the products that need it. */
export function toggleChange(selected: ReadonlySet<string>, comparison: Pick<Comparison, "changes">, changeId: string, on: boolean): Set<string> {
  const next = new Set(selected);
  const change = comparison.changes.find((entry) => entry.id === changeId);
  if (!change) return next;
  if (on) {
    next.add(changeId);
    if (change.needsBrand) next.add(change.needsBrand);
  } else {
    next.delete(changeId);
    if (change.kind === "new_brand") for (const entry of comparison.changes) if (entry.needsBrand === changeId) next.delete(entry.id);
  }
  return next;
}

// ---------------------------------------------------------------------------------------------------------------
// Apply plan
// ---------------------------------------------------------------------------------------------------------------

export type ProductStep = {
  productId: string;
  title: string;
  live: LiveProduct;
  editPlan: EditPlan | null;
  payload: EditPayload | null;
  publication: { from: "draft" | "published"; to: "draft" | "published" } | null;
  /** Unpublish runs before the variant changes (so hiding every variant is allowed); publish runs after them. */
  publicationFirst: boolean;
  changeIds: string[];
  problems: string[];
};
export type CreateStep = { changeId: string; title: string; brand: string; payload: CreatePayload; needsBrand: string | null; problems: string[] };
export type BrandStep = { changeId: string; name: string };
export type ApplyPlan = { brands: BrandStep[]; creates: CreateStep[]; products: ProductStep[]; changeCount: number; problems: string[] };

export function buildApplyPlan(comparison: Comparison, selected: ReadonlySet<string>, catalog: LiveCatalog): ApplyPlan {
  const problems: string[] = [];
  const brands = comparison.newBrands.filter((brand) => selected.has(brand.changeId)).map((brand) => ({ changeId: brand.changeId, name: brand.name }));
  const activeRealBrands = catalog.brands.filter((brand) => brand.isActive && brand.dataClass === "real").map((brand) => brand.name);
  const existingCatalog = catalog.products.map((product) => ({ id: product.id, title: product.title, slug: product.slug, brandName: product.brandName }));
  const creates: CreateStep[] = [];
  for (const product of comparison.newProducts) {
    if (!selected.has(product.changeId)) continue;
    const stepProblems: string[] = [];
    if (product.needsBrand && !selected.has(product.needsBrand)) stepProblems.push(`tick the new brand “${product.brand}” too`);
    const check = checkManualProduct(product.input, existingCatalog, [...activeRealBrands, ...brands.map((brand) => brand.name)]);
    stepProblems.push(...check.errors);
    if (stepProblems.length || !check.payload) problems.push(`${product.title}: ${stepProblems.join("; ") || "not ready"}`);
    else creates.push({ changeId: product.changeId, title: check.title, brand: product.brand, payload: check.payload, needsBrand: product.needsBrand, problems: [] });
  }

  const products: ProductStep[] = [];
  for (const work of comparison.existing) {
    const rows: Record<string, RowInput> = {};
    const changeIds: string[] = [];
    for (const variant of work.live.variants) {
      const entry = work.edits.get(variant.id);
      if (!entry) continue;
      const row = rowFromVariant(variant);
      let touched = false;
      if (entry.edit.price !== undefined && entry.ids.price && selected.has(entry.ids.price)) {
        row.price = pkrMajorInputFromMinor(entry.edit.price);
        // Keep the saved compare-at only when it stays above the new price.
        if (variant.compare_at_price_minor !== null && variant.compare_at_price_minor <= entry.edit.price) row.compare_at = "";
        row.discount = "";
        changeIds.push(entry.ids.price);
        touched = true;
      }
      if (entry.edit.stock !== undefined && entry.ids.stock && selected.has(entry.ids.stock)) {
        row.stock = String(entry.edit.stock);
        changeIds.push(entry.ids.stock);
        touched = true;
      }
      if (entry.edit.warranty !== undefined && entry.ids.warranty && selected.has(entry.ids.warranty)) {
        row.warranty_override = entry.edit.warranty ?? "";
        changeIds.push(entry.ids.warranty);
        touched = true;
      }
      if (entry.edit.active !== undefined && entry.ids.active && selected.has(entry.ids.active)) {
        row.is_active = entry.edit.active;
        changeIds.push(entry.ids.active);
        touched = true;
      }
      if (touched) rows[variant.id] = row;
    }
    const newRows = work.adds.filter((add) => selected.has(add.changeId));
    changeIds.push(...newRows.map((add) => add.changeId));
    const publication = work.publication && selected.has(work.publication.changeId) ? { from: work.publication.from, to: work.publication.to } : null;
    if (publication && work.publication) changeIds.push(work.publication.changeId);
    if (!changeIds.length) continue;
    let editPlan: EditPlan | null = null;
    const stepProblems: string[] = [];
    if (Object.keys(rows).length || newRows.length) {
      editPlan = withoutCosmeticIdentityChanges(
        buildVariantEditPlan({ productId: work.productId, mobilePhone: work.mobilePhone, variants: work.live.variants, rows, newRows: newRows.map((add) => add.row) }),
        work.live.variants,
      );
      stepProblems.push(...editPlan.problems);
      // Only what the Owner ticked may be sent (the same rule as Quick Stock Edit).
      if (editPlan.payload) {
        for (const update of editPlan.payload.updates) {
          const allowed = new Set(["price_minor", "compare_at_price_minor", "warranty_override", "is_active"]);
          for (const field of Object.keys(update.changes)) if (!allowed.has(field)) stepProblems.push(`unexpected change of ${field}`);
        }
      }
    }
    if (stepProblems.length) problems.push(`${work.title}: ${stepProblems.join("; ")}`);
    products.push({
      productId: work.productId,
      title: work.title,
      live: work.live,
      editPlan,
      payload: stepProblems.length ? null : editPlan?.payload ?? null,
      publication,
      publicationFirst: publication?.to === "draft",
      changeIds,
      problems: stepProblems,
    });
  }
  const changeCount = brands.length + creates.length + products.filter((step) => !step.problems.length).reduce((sum, step) => sum + step.changeIds.length, 0);
  return { brands, creates, products, changeCount, problems };
}

const IDENTITY_FIELDS = ["ram_display", "storage_display", "color_finish"] as const;
/**
 * The shared editor tidies RAM / storage as typed ("4" or "12GB" → "4 GB" / "12 GB"), so an untouched variant whose
 * stored value is written differently would get an identity change nobody asked for. Catalogue Excel never changes the
 * identity of an existing variant: such formatting-only differences are removed from the plan and its payload (any other
 * identity difference is left in place and refused by the "only what was ticked" check).
 */
export function withoutCosmeticIdentityChanges(plan: EditPlan, variants: readonly EditorVariant[]): EditPlan {
  const byId = new Map(variants.map((variant) => [variant.id, variant]));
  const same = (stored: string | null, next: unknown) => compactKey(tidyCapacity(stored ?? "") ?? "") === compactKey(tidyCapacity(String(next ?? "")) ?? "");
  const updates = plan.updates
    .map((update) => {
      const variant = byId.get(update.variantId);
      if (!variant) return update;
      const changes = { ...update.changes };
      for (const field of IDENTITY_FIELDS) if (field in changes && same(variant[field], changes[field])) delete changes[field];
      return { ...update, changes, diffs: update.diffs.filter((diff) => diff.field in changes) };
    })
    .filter((update) => update.diffs.length);
  const changeCount = updates.reduce((sum, update) => sum + update.diffs.length, 0) + plan.stock.length + plan.adds.length;
  const payload =
    plan.payload && changeCount
      ? { ...plan.payload, updates: updates.map((update) => ({ variant_id: update.variantId, changes: update.changes })) }
      : null;
  return { ...plan, updates, changeCount, payload: plan.problems.length ? null : payload };
}

/** True when the product (variants, stock, status) is still exactly as it was when the comparison was made. */
export function sameLiveState(before: Pick<LiveProduct, "publicationStatus" | "variants">, now: Pick<LiveProduct, "publicationStatus" | "variants">): boolean {
  if (before.publicationStatus !== now.publicationStatus || before.variants.length !== now.variants.length) return false;
  const byId = new Map(now.variants.map((variant) => [variant.id, variant]));
  return before.variants.every((variant) => {
    const other = byId.get(variant.id);
    return Boolean(other) && other?.stock === variant.stock && EDIT_FIELDS.every((field) => (other?.[field] ?? null) === (variant[field] ?? null));
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Running a plan (database calls injected; see catalogExcelDb.ts)
// ---------------------------------------------------------------------------------------------------------------

export type WrapperResult = { ok: boolean; error: string | null; changeId: number | null; productId?: string | null; brandId?: string | null };
export type ApplyDeps = {
  startBatch(kind: "apply" | "undo", fileName: string | null, summary: Record<string, unknown>, undoOf?: string | null): Promise<string>;
  finishBatch(batchId: string, summary: Record<string, unknown>): Promise<{ status: string; applied: number; failed: number }>;
  createBrand(batchId: string, label: string, name: string): Promise<WrapperResult>;
  createProduct(batchId: string, label: string, payload: CreatePayload): Promise<WrapperResult>;
  applyVariantEdits(batchId: string, label: string, payload: EditPayload, undoesChangeId?: number | null): Promise<WrapperResult>;
  setPublication(batchId: string, label: string, productId: string, from: string, to: string, undoesChangeId?: number | null): Promise<WrapperResult>;
  readProduct(productId: string): Promise<Pick<LiveProduct, "publicationStatus" | "variants">>;
};
export type StepOutcome = "applied" | "failed" | "skipped" | "unknown";
export type StepResult = { title: string; what: string; outcome: StepOutcome; message: string; changeIds: string[] };
export type RunResult = { batchId: string | null; status: string; results: StepResult[] };
/**
 * Live progress of an Apply / Undo run, counted from actual server answers. An "operation" is one server call for one
 * product or brand (it can carry many catalogue changes); "changes" counts the individual ticked catalogue changes
 * (null for Undo, which reverses recorded operations).
 */
export type RunProgress = {
  kind: "apply" | "undo";
  total: number;
  processed: number;
  succeeded: number;
  failed: number;
  remaining: number;
  current: string | null;
  changesTotal: number | null;
  changesDone: number | null;
};
/** Counts finished operations from their results and reports after every server answer. */
function progressTracker(kind: RunProgress["kind"], total: number, changesTotal: number | null, onProgress?: (progress: RunProgress) => void) {
  let processed = 0;
  let succeeded = 0;
  let failed = 0;
  let changesDone = 0;
  const emit = (current: string | null) =>
    onProgress?.({ kind, total, processed, succeeded, failed, remaining: Math.max(0, total - processed), current, changesTotal, changesDone: changesTotal === null ? null : changesDone });
  return {
    emit,
    /** One finished operation (or `operations` of them when a whole product step is skipped). */
    done(result: StepResult, operations = 1) {
      processed += operations;
      changesDone += result.changeIds.length;
      if (result.outcome === "applied") succeeded += operations;
      else failed += operations;
      emit(null);
    },
  };
}

/** A "no answer" error from the network (the change may or may not have been saved). */
export class NoAnswerError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NoAnswerError";
  }
}
const cleanError = (text: string | null) => (text ?? "refused").replace(/^(variant_editor|catalog_excel|bulk_import_v2)_[a-z_]+:\s*/i, "");
async function attempt(call: () => Promise<WrapperResult>): Promise<{ outcome: StepOutcome; message: string; result: WrapperResult | null }> {
  try {
    const result = await call();
    return result.ok ? { outcome: "applied", message: "Saved.", result } : { outcome: "failed", message: `Nothing was saved: ${cleanError(result.error)}`, result };
  } catch (problem) {
    if (problem instanceof NoAnswerError) return { outcome: "unknown", message: `No answer from the website — this may or may not be saved. Check before trying again. (${problem.message})`, result: null };
    return { outcome: "failed", message: `Nothing was saved: ${cleanError(problem instanceof Error ? problem.message : String(problem))}`, result: null };
  }
}

/** Brands → new products → existing products (one all-or-nothing call each). One failure never stops the others. */
export async function runApplyPlan(plan: ApplyPlan, deps: ApplyDeps, fileName: string | null, onProgress?: (progress: RunProgress) => void): Promise<RunResult> {
  const results: StepResult[] = [];
  const runnable = plan.products.filter((step) => !step.problems.length);
  const stepOperations = (step: ProductStep) => (step.payload ? 1 : 0) + (step.publication ? 1 : 0);
  const total = plan.brands.length + plan.creates.length + runnable.reduce((sum, step) => sum + stepOperations(step), 0);
  const changesTotal = plan.brands.length + plan.creates.length + runnable.reduce((sum, step) => sum + step.changeIds.length, 0);
  const progress = progressTracker("apply", total, changesTotal, onProgress);
  const record = (result: StepResult, operations = 1) => {
    results.push(result);
    progress.done(result, operations);
  };
  progress.emit(null);
  const batchId = await deps.startBatch("apply", fileName, { planned_changes: plan.changeCount, brands: plan.brands.length, new_products: plan.creates.length, products: plan.products.length });
  const failedBrands = new Set<string>();
  for (const brand of plan.brands) {
    progress.emit(`New brand ${brand.name}`);
    const run = await attempt(() => deps.createBrand(batchId, `New brand ${brand.name}`, brand.name));
    if (run.outcome !== "applied") failedBrands.add(brand.changeId);
    record({ title: brand.name, what: "New brand", outcome: run.outcome, message: run.outcome === "applied" ? "Brand created (active)." : run.message, changeIds: [brand.changeId] });
  }
  for (const create of plan.creates) {
    if (create.needsBrand && failedBrands.has(create.needsBrand)) {
      record({ title: create.title, what: "New product", outcome: "skipped", message: `Not attempted: the brand “${create.brand}” was not created.`, changeIds: [create.changeId] });
      continue;
    }
    progress.emit(create.title);
    const run = await attempt(() => deps.createProduct(batchId, `New product ${create.title}`, create.payload));
    record({ title: create.title, what: "New product", outcome: run.outcome, message: run.outcome === "applied" ? "Created as a Draft with server SKUs." : run.message, changeIds: [create.changeId] });
  }
  for (const step of plan.products) {
    if (step.problems.length) {
      results.push({ title: step.title, what: "Product changes", outcome: "skipped", message: `Not attempted: ${step.problems.join("; ")}`, changeIds: step.changeIds });
      continue;
    }
    progress.emit(step.title);
    let fresh: Pick<LiveProduct, "publicationStatus" | "variants">;
    try {
      fresh = await deps.readProduct(step.productId);
    } catch (problem) {
      record({ title: step.title, what: "Product changes", outcome: "skipped", message: `Not attempted: could not re-read the product (${problem instanceof Error ? problem.message : String(problem)}).`, changeIds: step.changeIds }, stepOperations(step));
      continue;
    }
    if (!sameLiveState(step.live, fresh)) {
      record({ title: step.title, what: "Product changes", outcome: "skipped", message: "Not attempted: the product changed on the website after the comparison (an order or another edit). Upload the file again to compare afresh.", changeIds: step.changeIds }, stepOperations(step));
      continue;
    }
    const editIds = step.changeIds.filter((id) => !/^(publish|unpublish):/.test(id));
    const publicationIds = step.changeIds.filter((id) => /^(publish|unpublish):/.test(id));
    const order: ("publication" | "edits")[] = step.publicationFirst ? ["publication", "edits"] : ["edits", "publication"];
    let stopped: string | null = null;
    for (const part of order) {
      if (part === "edits" && !step.payload) continue;
      if (part === "publication" && !step.publication) continue;
      const ids = part === "edits" ? editIds : publicationIds;
      const what = part === "edits" ? "Variant changes" : step.publication?.to === "published" ? "Publish" : "Unpublish";
      if (stopped) {
        record({ title: step.title, what, outcome: "skipped", message: `Not attempted: ${stopped}`, changeIds: ids });
        continue;
      }
      const run =
        part === "edits"
          ? await attempt(() => deps.applyVariantEdits(batchId, `${step.title}: ${ids.length} variant change${ids.length === 1 ? "" : "s"}`, step.payload as EditPayload))
          : await attempt(() => deps.setPublication(batchId, `${step.title}: ${what}`, step.productId, step.publication?.from ?? "", step.publication?.to ?? ""));
      let message = run.outcome === "applied" ? (part === "edits" ? `Saved and checked by the server: ${ids.length} change${ids.length === 1 ? "" : "s"}.` : `${what}ed.`) : run.message;
      if (run.outcome === "applied" && part === "edits" && step.editPlan) {
        try {
          const after = await deps.readProduct(step.productId);
          const issues = verifyAfter(step.editPlan, step.live.variants, after.variants);
          if (issues.length) message = `Saved, but the check after saving found differences: ${issues.join("; ")}`;
        } catch {
          // the server already verified its own writes; the extra read-back is informational only
        }
      }
      if (run.outcome !== "applied") stopped = `the ${what.toLowerCase()} step before it did not succeed`;
      record({ title: step.title, what, outcome: run.outcome, message, changeIds: ids });
    }
  }
  const counts = { applied: results.filter((r) => r.outcome === "applied").length, failed: results.filter((r) => r.outcome === "failed").length, skipped: results.filter((r) => r.outcome === "skipped").length, unknown: results.filter((r) => r.outcome === "unknown").length };
  let status: string;
  try {
    status = (await deps.finishBatch(batchId, counts)).status;
  } catch {
    status = counts.failed || counts.skipped || counts.unknown ? "partial" : "completed";
  }
  return { batchId, status, results };
}

/** The same check after saving as Variants & Pricing. */
const verifyAfter = (plan: EditPlan, before: readonly EditorVariant[], after: readonly EditorVariant[]) => verifyVariantEdit(plan, before, after);

// ---------------------------------------------------------------------------------------------------------------
// Undo
// ---------------------------------------------------------------------------------------------------------------

export type StateVariant = Omit<EditorVariant, "stock"> & { stock: number };
export type ProductState = { product_id: string; title: string; publication_status: PublicationStatus; variants: StateVariant[] };
export type AuditChange = {
  id: number;
  kind: "create_brand" | "create_product" | "variant_edits" | "publication" | "deactivate_brand";
  label: string;
  productId: string | null;
  brandId: string | null;
  status: "applied" | "failed";
  request: Record<string, unknown>;
  before: ProductState | null;
  after: ProductState | null;
  undone: boolean;
};
export type UndoStep =
  | { changeId: number; label: string; kind: "variant_edits"; productId: string; plan: EditPlan; payload: EditPayload }
  | { changeId: number; label: string; kind: "publication"; productId: string; from: "draft" | "published"; to: "draft" | "published" }
  | { changeId: number; label: string; kind: "deactivate_brand"; brandId: string }
  | { changeId: number; label: string; kind: "skip"; reason: string };

const UNDO_FIELDS = ["price_minor", "compare_at_price_minor", "warranty_override", "is_active", "ram_display", "storage_display", "color_finish", "pta_status", "condition", "delivery_scope"] as const;

/** The changes of an Apply run that can still be undone, newest first. */
export const undoableChanges = (changes: readonly AuditChange[]) =>
  changes.filter((change) => change.status === "applied" && !change.undone && change.kind !== "deactivate_brand").sort((a, b) => b.id - a.id);

/**
 * The opposite of ONE recorded change, against the product as it is NOW. Refused (skip) when anything this change
 * touched was changed again afterwards. New variants / products are hidden (never deleted); a new brand is deactivated.
 */
export function planUndoStep(change: AuditChange, now: { product: LiveProduct | null; mobilePhone: boolean }): UndoStep {
  const skip = (reason: string): UndoStep => ({ changeId: change.id, label: change.label, kind: "skip", reason });
  if (change.kind === "create_brand") return change.brandId ? { changeId: change.id, label: change.label, kind: "deactivate_brand", brandId: change.brandId } : skip("the brand id was not recorded");
  if (change.kind === "publication") {
    const from = change.request.from as "draft" | "published";
    const to = change.request.to as "draft" | "published";
    if (!now.product || !change.productId) return skip("the product was not found");
    if (now.product.publicationStatus !== to) return skip(`the product is now ${now.product.publicationStatus}, not ${to}`);
    return { changeId: change.id, label: change.label, kind: "publication", productId: change.productId, from: to, to: from };
  }
  if (change.kind !== "variant_edits" && change.kind !== "create_product") return skip("this change cannot be undone");
  if (!now.product || !change.productId || !change.after) return skip("the product was not found");
  if (change.kind === "create_product" && now.product.publicationStatus === "published") return skip("the new product was published since; unpublish it first");
  const before = new Map((change.before?.variants ?? []).map((variant) => [variant.id, variant]));
  const current = new Map(now.product.variants.map((variant) => [variant.id, variant]));
  const rows: Record<string, RowInput> = {};
  for (const after of change.after.variants) {
    const live = current.get(after.id);
    if (!live) return skip(`${after.sku} no longer exists`);
    const old = before.get(after.id);
    const target: EditorVariant = { ...live };
    let touched = false;
    if (old) {
      for (const field of UNDO_FIELDS) {
        if ((old[field] ?? null) === (after[field] ?? null)) continue;
        if ((live[field] ?? null) !== (after[field] ?? null)) return skip(`${after.sku} was changed again after this run`);
        (target as Record<string, unknown>)[field] = old[field] ?? null;
        touched = true;
      }
      if (old.stock !== after.stock) {
        if (live.stock !== after.stock) return skip(`${after.sku}: stock changed again after this run (orders?)`);
        target.stock = old.stock;
        touched = true;
      }
    } else if (live.is_active) {
      // A variant this run added (or a new product's variant): hide it, never delete it.
      target.is_active = false;
      touched = true;
    }
    if (touched) rows[after.id] = { ...rowFromVariant(target), discount: "" };
  }
  if (!Object.keys(rows).length) return skip("nothing to undo — it is already as before");
  const plan = withoutCosmeticIdentityChanges(buildVariantEditPlan({ productId: change.productId, mobilePhone: now.mobilePhone, variants: now.product.variants, rows, newRows: [] }), now.product.variants);
  if (plan.problems.length || !plan.payload) return skip(plan.problems.join("; ") || "nothing to undo");
  return { changeId: change.id, label: change.label, kind: "variant_edits", productId: change.productId, plan, payload: plan.payload };
}

export type UndoDeps = Pick<ApplyDeps, "startBatch" | "finishBatch" | "applyVariantEdits" | "setPublication"> & {
  deactivateBrand(batchId: string, label: string, brandId: string, undoesChangeId: number): Promise<WrapperResult>;
  readLiveProduct(productId: string): Promise<{ product: LiveProduct | null; mobilePhone: boolean }>;
};

/** Undo an Apply run: one opposite call per recorded change, newest first, each against the product as it is now. */
export async function runUndo(batchId: string, changes: readonly AuditChange[], deps: UndoDeps, onProgress?: (progress: RunProgress) => void): Promise<RunResult> {
  const results: StepResult[] = [];
  const todo = undoableChanges(changes);
  const progress = progressTracker("undo", todo.length, null, onProgress);
  const record = (result: StepResult) => {
    results.push(result);
    progress.done(result);
  };
  const undoBatch = await deps.startBatch("undo", null, { undo_of: batchId }, batchId);
  progress.emit(null);
  for (const change of todo) {
    progress.emit(change.label);
    const now = change.productId ? await deps.readLiveProduct(change.productId) : { product: null, mobilePhone: false };
    const step = planUndoStep(change, now);
    if (step.kind === "skip") {
      record({ title: change.label, what: "Undo", outcome: "skipped", message: `Not undone: ${step.reason}.`, changeIds: [String(change.id)] });
      continue;
    }
    const label = `Undo: ${change.label}`;
    const run =
      step.kind === "variant_edits"
        ? await attempt(() => deps.applyVariantEdits(undoBatch, label, step.payload, change.id))
        : step.kind === "publication"
          ? await attempt(() => deps.setPublication(undoBatch, label, step.productId, step.from, step.to, change.id))
          : await attempt(() => deps.deactivateBrand(undoBatch, label, step.brandId, change.id));
    record({ title: change.label, what: "Undo", outcome: run.outcome, message: run.outcome === "applied" ? "Undone." : run.message, changeIds: [String(change.id)] });
  }
  let status: string;
  try {
    status = (await deps.finishBatch(undoBatch, {})).status;
  } catch {
    status = results.some((r) => r.outcome !== "applied") ? "partial" : "completed";
  }
  return { batchId: undoBatch, status, results };
}

/** File name of the download, e.g. catalogue-prod-2026-12-06.xlsx. */
export const catalogueFileName = (environment: string, date: Date) => `catalogue-${catalogSlug(environment) || "site"}-${date.toISOString().slice(0, 10)}.xlsx`;
