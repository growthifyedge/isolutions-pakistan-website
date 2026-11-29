/**
 * Variants & Pricing → colour entry (Owner-approved 2026-11-27). A searchable list of the colour names already in the
 * catalog, plus free entry of a genuine new colour. Deterministic and exact only — no mapping engine:
 *   1. the whole value is one of six exact abbreviations (Blk, Blu, Grn, Wht, Volt, Titn) → its colour name;
 *   2. the whole value equals an existing catalog colour (case and spacing ignored) → that catalog spelling;
 *   3. anything else is kept as typed (spaces tidied) — a genuine new colour.
 * Words are never mapped inside a longer name, so Jet Black, Sky Blue, Light Violet and Cobalt Violet stay separate.
 * Only colour cells the Owner edits (and new variants) are standardised; stored colours are never renamed.
 * Pure functions only.
 */
import type { EditorVariant, RowInput } from "./variantEditor.ts";

/** Exact whole-value abbreviations (case ignored). */
export const COLOUR_ABBREVIATIONS: Readonly<Record<string, string>> = {
  blk: "Black",
  blu: "Blue",
  grn: "Green",
  wht: "White",
  volt: "Violet",
  titn: "Titanium",
};

const tidy = (value: string) => value.trim().replace(/\s+/g, " ");
const key = (value: string) => tidy(value).toLowerCase();

/** The colour a typed value is saved as (see the rules above). Blank stays blank. */
export function standardColour(value: string, catalogColours: readonly string[]): string {
  const typed = tidy(value);
  if (!typed) return "";
  const abbreviation = COLOUR_ABBREVIATIONS[typed.toLowerCase()];
  if (abbreviation) return abbreviation;
  return catalogColours.find((name) => key(name) === typed.toLowerCase()) ?? typed;
}

/** True when the value is not (yet) a catalog colour after standardising — a genuine new colour. */
export const isNewColour = (value: string, catalogColours: readonly string[]) => {
  const colour = standardColour(value, catalogColours);
  return Boolean(colour) && !catalogColours.some((name) => key(name) === colour.toLowerCase());
};

/**
 * The searchable list: every stored colour name once (case / spacing ignored; the most used spelling wins), sorted.
 * The abbreviations themselves are left out (typing one gives its colour name).
 */
export function colourOptions(stored: readonly (string | null | undefined)[]): string[] {
  const spellings = new Map<string, Map<string, number>>();
  for (const raw of stored) {
    const name = tidy(raw ?? "");
    if (!name || COLOUR_ABBREVIATIONS[name.toLowerCase()]) continue;
    const forms = spellings.get(name.toLowerCase()) ?? new Map<string, number>();
    forms.set(name, (forms.get(name) ?? 0) + 1);
    spellings.set(name.toLowerCase(), forms);
  }
  const chosen = [...spellings.values()].map((forms) => [...forms.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0]);
  // The six colour names are always offered, even before the catalog has them.
  for (const name of Object.values(COLOUR_ABBREVIATIONS)) if (!chosen.some((item) => key(item) === key(name))) chosen.push(name);
  return chosen.sort((a, b) => a.localeCompare(b));
}

/**
 * Before Review: the colour of every EDITED existing row and every new row is standardised. A colour box the Owner typed
 * in counts as edited even when it ends on the stored value (retyping "Volt" gives "Violet"); a box never typed in is
 * left exactly as loaded (a stored "Volt" is never renamed by itself).
 */
export function standardiseEditedColours(input: {
  variants: readonly EditorVariant[];
  rows: Readonly<Record<string, RowInput>>;
  newRows: readonly RowInput[];
  catalogColours: readonly string[];
  /** Existing variants whose colour box the Owner typed in. */
  typedColourIds?: ReadonlySet<string>;
}): { rows: Record<string, RowInput>; newRows: RowInput[] } {
  const rows: Record<string, RowInput> = { ...input.rows };
  for (const variant of input.variants) {
    const row = rows[variant.id];
    if (!row || (tidy(row.color_finish) === tidy(variant.color_finish ?? "") && !input.typedColourIds?.has(variant.id))) continue;
    rows[variant.id] = { ...row, color_finish: standardColour(row.color_finish, input.catalogColours) };
  }
  const newRows = input.newRows.map((row) => ({ ...row, color_finish: standardColour(row.color_finish, input.catalogColours) }));
  return { rows, newRows };
}
