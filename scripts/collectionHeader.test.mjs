import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const storefront = readFileSync(new URL("../src/StorefrontApp.tsx", import.meta.url), "utf8");
const shopSource = storefront.slice(storefront.indexOf("function Shop("), storefront.indexOf("function CheckoutPage("));
const collectionSource = storefront.slice(
  storefront.indexOf("function CollectionPage("),
  storefront.indexOf("const labelize ="),
);

test("collection pages use the shared header without redundant copy", () => {
  assert.match(collectionSource, /<CollectionHeader\s/);
  assert.doesNotMatch(collectionSource, /THE COLLECTION/);
  assert.doesNotMatch(collectionSource, /Published products/);
  assert.doesNotMatch(collectionSource, /collection\?\.description/);
});

test("iPhone New / Used tabs stay on the collection page", () => {
  assert.match(collectionSource, /href="\/collections\/mobile-phones\/iphone\/new"/);
  assert.match(collectionSource, /href="\/collections\/mobile-phones\/iphone\/used"/);
});

test("every Shop address (Shop By Brands, category, search, price) uses the modern white header; the black hero is gone", () => {
  assert.match(shopSource, /<div className="shop-page shop-page-brand">\s*<CollectionHeader breadcrumbs=\{shopBreadcrumbs\} title=\{shopTitle\}/);
  assert.doesNotMatch(shopSource, /shop-hero|THE COLLECTION|mobileBrandPage/);
  // Mobile Phones brand pages keep their approved title and breadcrumb.
  assert.match(shopSource, /`\$\{singleMobileBrand\} Phones`/);
  assert.match(shopSource, /\{ label: "Mobile Phones", href: "\/collections\/mobile-phones" \}, \{ label: singleMobileBrand \}/);
  // A brand alone (/shop?brand=realme) is titled by the brand; a category by its name; otherwise search or Shop.
  assert.match(shopSource, /: singleBrand \?\? singleCategory \?\? \(filters\.search \? `Results for “\$\{filters\.search\}”` : "Shop"\);/);
  // URL filters are still read on load: brand, category, search and price.
  for (const key of ["q", "category", "brand", "priceMin", "priceMax"]) assert.match(shopSource, new RegExp(`params\\.get\\("${key}"\\)`));
  // The Deals page is a collection page and is not changed.
  assert.doesNotMatch(collectionSource, /shopTitle|shopBreadcrumbs/);
});

test("the shared header shows a breadcrumb, the title and the product count", () => {
  const header = storefront.slice(storefront.indexOf("function CollectionHeader("), storefront.indexOf("function Shop("));
  assert.match(header, /className="collection-breadcrumbs container"/);
  assert.match(header, /<h1>\{title\}<\/h1>/);
  assert.match(header, /className="collection-count"/);
  assert.match(header, /`\$\{count\} product\$\{count === 1 \? "" : "s"\}`/);
});
