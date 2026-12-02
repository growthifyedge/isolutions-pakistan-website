import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { colourSwatch } from "../src/lib/colourSwatches.ts";

const text = (path) => readFileSync(new URL(path, import.meta.url), "utf8").replace(/\r\n/g, "\n");

test("known colours and marketing names map to a fill; the last colour word decides", () => {
  assert.equal(colourSwatch("Black").fill, "#111111");
  assert.equal(colourSwatch("Royal Orange").fill, "#F0893F");
  assert.equal(colourSwatch("Jet Black").fill, "#0C0C0C");
  assert.equal(colourSwatch("Deep Ocean Blue").fill, colourSwatch("Blue").fill, "last known word");
  assert.equal(colourSwatch("Cobalt Violet").fill, "#5B4FA8", "whole name wins over its words");
  assert.equal(colourSwatch("Volt").fill, colourSwatch("Violet").fill);
  for (const name of ["Pistachio", "Blueberry", "Ice Blue", "Icyblue", "Sky Blue", "Titanium", "Silver", "Gold", "Lavender", "Graphite", "Grey Green"]) {
    assert.equal(colourSwatch(name).known, true, name);
  }
  // Case, spacing and punctuation do not matter.
  assert.equal(colourSwatch("  royal-ORANGE ").fill, colourSwatch("Royal Orange").fill);
});

test("Owner-approved 2026-12-02 mappings: PROD gaps, spelling variants, manufacturer names", () => {
  // PROD names that previously fell back to the striped swatch.
  assert.equal(colourSwatch("Burgundy").fill, "#800020");
  assert.equal(colourSwatch("Glacier").fill, "#C9DDE8");
  assert.equal(colourSwatch("Glacier Blue").fill, "#C9DDE8", "not the generic blue");
  assert.equal(colourSwatch("Skyblue").fill, colourSwatch("Sky Blue").fill);
  assert.equal(colourSwatch("SKY-BLUE").fill, colourSwatch("Sky Blue").fill);
  // Corrected shades.
  assert.equal(colourSwatch("Dark Grey").fill, "#4A4D52");
  assert.equal(colourSwatch("Dark Gray").fill, "#4A4D52");
  assert.match(colourSwatch("Titanium Grey").fill, /^linear-gradient\(135deg, #6B6E72/);
  assert.notEqual(colourSwatch("Dark Grey").fill, colourSwatch("Grey").fill);
  // Manufacturer names and words.
  assert.equal(colourSwatch("Deep Blue").fill, "#2E3A55");
  assert.equal(colourSwatch("Cosmic Orange").fill, "#E8712F");
  assert.equal(colourSwatch("(PRODUCT)RED").fill, "#BF0013");
  assert.equal(colourSwatch("Sierra Blue").fill, "#A7C1D9");
  assert.equal(colourSwatch("Marble Grey").fill, "#C9C9C4");
  assert.equal(colourSwatch("Amber Yellow").fill, "#F2C14E");
  assert.equal(colourSwatch("Titanium Silverblue").fill, colourSwatch("Titanium Silver Blue").fill);
  for (const name of ["Maroon", "Wine Red", "Crimson", "Sage", "Turquoise", "Ultramarine", "Ivory", "Pearl White", "Desert", "Mocha", "Mustard", "Lemon"]) {
    assert.equal(colourSwatch(name).known, true, name);
  }
  // Spelling variants and case.
  assert.equal(colourSwatch("Lavendar").fill, colourSwatch("Lavender").fill);
  assert.equal(colourSwatch("Voilet").fill, colourSwatch("Violet").fill);
  assert.equal(colourSwatch("golden").fill, colourSwatch("Gold").fill);
  assert.equal(colourSwatch("bURGUNDY").fill, "#800020");
  // "Glacier" is a whole-name mapping only: another colour word after it still decides.
  assert.equal(colourSwatch("Glacier White").fill, colourSwatch("White").fill);
  // Ambiguous standalone names stay unknown.
  for (const name of ["Mist", "Frost", "Aurora", "Nebula", "Haze", "Dawn", "Twilight", "Phantom", "constructor", "toString"]) {
    assert.equal(colourSwatch(name).known, false, name);
  }
});

test("every colour stored in PROD (2026-12-02 read-only review) maps to a swatch", () => {
  const prod = ["Black", "Blue", "Blueberry", "Brown", "Burgundy", "Charcoal", "Cobalt Violet", "Cream", "Cyan", "Dark Grey", "Forest", "Glacier", "Gold", "Graphite", "Green", "Grey", "Ice Blue", "Lavender", "Light Violet", "Lilac", "Midnight", "Mint", "Natural", "Navy", "Orange", "Pink", "Pistachio", "Platinum", "Purple", "Red", "Silver", "Sky Blue", "Skyblue", "Titanium", "Titanium Grey", "Violet", "White", "Yellow"];
  for (const name of prod) assert.equal(colourSwatch(name).known, true, name);
});

test("unknown or empty names get the neutral fallback, never a guessed colour", () => {
  for (const name of ["Impenetrable", "Nordic Wood X", "", null, undefined, "12345"]) {
    const swatch = colourSwatch(name);
    if (name === "Nordic Wood X") continue; // "wood" is a known word
    assert.equal(swatch.known, false, String(name));
    assert.match(swatch.fill, /^repeating-linear-gradient/);
  }
  assert.equal(colourSwatch("Nordic Wood").known, true);
});

test("light fills are flagged so they get a visible rim", () => {
  assert.equal(colourSwatch("White").light, true);
  assert.equal(colourSwatch("Cream").light, true);
  assert.equal(colourSwatch("Black").light, false);
  assert.equal(colourSwatch("Royal Orange").light, false);
});

test("PDP: circular swatches with the selected name above; selection, stock and labels preserved", () => {
  const app = text("../src/StorefrontApp.tsx");
  const css = text("../src/styles.css");
  assert.match(app, /import \{ colourSwatch \} from "\.\/lib\/colourSwatches";/);
  assert.match(app, /<span className="pdp-color-label">Color:<\/span> <strong>\{variant\.color \? labelize\(variant\.color\) : "—"\}<\/strong>/);
  assert.match(app, /className=\{`pdp-swatch\$\{selected \? " selected" : ""\}\$\{unavailable \? " unavailable" : ""\}/);
  assert.match(app, /aria-pressed=\{selected\}/);
  assert.match(app, /aria-label=\{unavailable \? `\$\{name\} — out of stock` : name\}/);
  assert.match(app, /disabled=\{unavailable\}\s*onClick=\{\(\) => selectColor\(color\)\}/, "same selection path, out-of-stock not selectable");
  assert.match(app, /const unavailable = !candidate \|\| candidate\.quantity <= 0;/);
  assert.match(app, /style=\{\{ background: swatch\.fill \}\}/);
  // Swatch look: round, black outer ring when selected, strike for unavailable; old image tiles gone.
  assert.match(css, /button\.pdp-swatch \{[\s\S]*?border:2px solid transparent;[\s\S]*?border-radius:50%;/);
  assert.match(css, /button\.pdp-swatch\.selected:hover \{ border-color:#111111;/);
  assert.match(css, /\.pdp-swatch\.unavailable::after \{[\s\S]*?rotate\(-45deg\)/);
  assert.doesNotMatch(css, /pdp-color-options button\.text-only|pdp-color-options button img/);
});
