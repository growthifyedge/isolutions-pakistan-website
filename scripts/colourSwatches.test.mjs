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
