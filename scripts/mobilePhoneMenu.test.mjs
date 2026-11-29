import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  MOBILE_MENU_CACHE_KEY,
  MOBILE_MENU_CACHE_MS,
  buildMobilePhoneMenu,
  fallbackMobilePhoneMenu,
  loadMobilePhoneBrands,
  phoneBrandsOf,
  readCachedMobilePhoneBrands,
} from "../src/lib/mobilePhoneMenu.ts";

const b = (name, slug = name.toLowerCase()) => ({ name, slug });
// A PROD-like set of brands with published phones (new brands included), in catalogue order.
const PROD_LIKE = [b("ZTE"), b("Samsung"), b("VgoTel"), b("Apple"), b("Villaon"), b("Sego"), b("Dcode"), b("itel"), b("Xiaomi"), b("Infinix")];

test("published phone brands appear automatically, incl. ZTE, VgoTel, Villaon, Sego and Dcode; familiar order first, then A–Z", () => {
  const menu = buildMobilePhoneMenu(PROD_LIKE, PROD_LIKE);
  assert.deepEqual(menu.map((entry) => entry.label), ["Samsung", "Infinix", "iPhone", "Xiaomi", "itel", "Dcode", "Sego", "VgoTel", "Villaon", "ZTE"]);
});

test("links: /shop brand + Mobile Phones category; iPhone keeps its collection", () => {
  const menu = buildMobilePhoneMenu([b("ZTE"), b("Apple")], []);
  assert.equal(menu.find((entry) => entry.slug === "zte").href, "/shop?brand=zte&category=mobile-phones");
  assert.equal(menu.find((entry) => entry.slug === "apple").href, "/collections/mobile-phones/iphone");
});

test("inactive / non-public brands are excluded when the public taxonomy is loaded", () => {
  const menu = buildMobilePhoneMenu([b("Samsung"), b("Sego")], [b("Samsung")]);
  assert.deepEqual(menu.map((entry) => entry.slug), ["samsung"]);
});

test("no duplicates: same slug, or the same name with different case/spacing", () => {
  const menu = buildMobilePhoneMenu([b("ZTE"), b("ZTE"), { name: " zte ", slug: "zte-2" }, b("VgoTel"), { name: "Vgotel", slug: "vgo-tel" }], []);
  assert.deepEqual(menu.map((entry) => entry.label), ["VgoTel", "ZTE"]);
});

test("blank brands are ignored; distinct brands are collected from products once", () => {
  assert.deepEqual(buildMobilePhoneMenu([{ name: "", slug: "x" }, { name: "Y", slug: "" }, null], []), []);
  const products = [{ brand: b("ZTE") }, { brand: b("ZTE") }, { brand: null }, { brand: b("Sego") }];
  assert.deepEqual(phoneBrandsOf(products), [b("ZTE"), b("Sego")]);
});

test("DEV vs PROD: the menu only shows what that environment has published (DEV may have very few)", () => {
  const dev = [b("Apple"), b("Realme")];
  assert.deepEqual(buildMobilePhoneMenu(dev, dev).map((entry) => entry.label), ["iPhone", "Realme"]);
});

test("fallback before loading: configured brands that the public taxonomy lists — never an unpublished brand", () => {
  const menu = fallbackMobilePhoneMenu([b("Samsung"), b("Anker"), b("Apple")]);
  assert.deepEqual(menu.map((entry) => entry.label), ["Samsung", "iPhone"], "accessory-only brands are not configured phone brands");
  assert.deepEqual(fallbackMobilePhoneMenu([]), []);
});

test("one catalogue load per session: cached in sessionStorage for 30 minutes; concurrent callers share one request", async () => {
  const store = new Map();
  const storage = { getItem: (key) => store.get(key) ?? null, setItem: (key, value) => store.set(key, value) };
  let calls = 0;
  let filtersSeen = null;
  const fetchPhones = async (filters) => {
    calls += 1;
    filtersSeen = filters;
    return [{ brand: b("ZTE") }, { brand: b("Samsung") }];
  };
  let clock = 1_000;
  const now = () => clock;
  const [first, second] = await Promise.all([loadMobilePhoneBrands(fetchPhones, storage, now), loadMobilePhoneBrands(fetchPhones, storage, now)]);
  assert.equal(calls, 1);
  assert.deepEqual(filtersSeen, { categories: ["mobile-phones"] });
  assert.deepEqual(first, second);
  assert.ok(store.has(MOBILE_MENU_CACHE_KEY));
  assert.deepEqual(readCachedMobilePhoneBrands(storage, now), [b("ZTE"), b("Samsung")]);
  await loadMobilePhoneBrands(fetchPhones, storage, now);
  assert.equal(calls, 1, "cached: no new request");
  clock += MOBILE_MENU_CACHE_MS + 1;
  assert.equal(readCachedMobilePhoneBrands(storage, now), null, "expired");
  await loadMobilePhoneBrands(fetchPhones, storage, now);
  assert.equal(calls, 2);
  storage.setItem(MOBILE_MENU_CACHE_KEY, "{not json");
  assert.equal(readCachedMobilePhoneBrands(storage, now), null, "unreadable cache is ignored");
});

test("header wiring: loads on first menu hover/focus or drawer open; balanced columns for long lists; existing filters untouched", () => {
  const app = readFileSync(new URL("../src/StorefrontApp.tsx", import.meta.url), "utf8").replace(/\r\n/g, "\n");
  assert.match(app, /useState\(\(\) => readCachedMobilePhoneBrands\(\)\)/);
  assert.match(app, /loadMobilePhoneBrands\(fetchAllPublicCatalog\)\.then\(setPhoneBrands\)\.catch\(\(\) => undefined\)/);
  assert.match(app, /phoneBrands \? buildMobilePhoneMenu\(phoneBrands, taxonomy\.brands\) : fallbackMobilePhoneMenu\(taxonomy\.brands\)/);
  assert.match(app, /<div className="navbar-mega-menu" onPointerEnter=\{onIntent\} onFocus=\{onIntent\}>/);
  assert.match(app, /linkRows=\{7\}\s*onIntent=\{requestPhoneBrands\}/);
  assert.match(app, /const openDrawer = \(\) => \{\s*requestPhoneBrands\(\);/);
  assert.match(app, /const flowColumns = !groups && linkRows && links\.length > linkRows \? Math\.ceil\(links\.length \/ linkRows\) : 0;/);
});
