/**
 * Storage dropdown for Add Product and Variants & Pricing (Owner-approved 2026-11-27): the usual capacities in one
 * format ("1 TB", never "1TB"), plus Custom for anything else. Display only — a stored value that is not exactly one
 * of the options is shown as Custom with its text unchanged; nothing is rewritten. Saving keeps using the existing
 * validation of each page. Pure functions only.
 */

/** The dropdown's capacities, as saved. */
export const STORAGE_OPTIONS = ["64 GB", "128 GB", "256 GB", "512 GB", "1 TB"] as const;

/** The choice value that opens the free-text box. */
export const CUSTOM_STORAGE = "custom";

/** Categories whose variants have a storage capacity (the same ones Add Product asks storage for). */
export const STORAGE_CATEGORY_SLUGS: readonly string[] = ["mobile-phones", "tablets", "laptops"];

export const usesStorageChoices = (categorySlug: string | null | undefined) => Boolean(categorySlug && STORAGE_CATEGORY_SLUGS.includes(categorySlug));

/**
 * Which dropdown entry a value shows: "" (nothing chosen), one of STORAGE_OPTIONS (exact text only), or Custom.
 * `customOpen` keeps Custom selected while its box is still empty.
 */
export function storageChoiceFor(value: string, customOpen = false): string {
  const typed = value.trim();
  if ((STORAGE_OPTIONS as readonly string[]).includes(typed)) return typed;
  return typed || customOpen ? CUSTOM_STORAGE : "";
}

/** The value after picking a dropdown entry: an option is saved as written; Custom keeps a custom text already typed. */
export function storageAfterChoice(current: string, choice: string): string {
  if (choice === CUSTOM_STORAGE) return storageChoiceFor(current) === CUSTOM_STORAGE ? current : "";
  return choice;
}
