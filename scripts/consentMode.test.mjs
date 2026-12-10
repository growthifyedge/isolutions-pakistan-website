// Google Consent Mode v2 — Basic mode foundation (src/lib/consentMode.ts). Fake window; no network, no Google script.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ACCEPT_ALL, CONSENT_CHANGE_EVENT, CONSENT_STORAGE_KEY, REJECT_ALL, buildCookieConsent } from "../src/lib/cookieConsent.ts";
import {
  GOOGLE_TAGS_ACTIVE,
  GOOGLE_TAG_IDS,
  T1_FIXED_ROUTES,
  buildT1PageView,
  clearAnalyticsCookies,
  confirmCataloguePageView,
  isT1CataloguePath,
  consentDefaults,
  gtmScriptUrl,
  safeReferrer,
  storageAuthState,
  t1RouteLabel,
  googleTagIdsFor,
  hasPrivilegedSession,
  initConsentMode,
  trackingAllowed,
  trackingBlockReason,
} from "../src/lib/consentMode.ts";

const text = (path) => readFileSync(new URL(path, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const keyedStore = (entries = {}) => {
  const data = new Map(Object.entries(entries));
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
    key: (index) => [...data.keys()][index] ?? null,
    get length() { return data.size; },
  };
};
const fakeDocument = ({ cookies = {}, referrer = "" } = {}) => {
  const jar = new Map(Object.entries(cookies));
  const writes = [];
  return {
    referrer,
    writes,
    jar,
    get cookie() { return [...jar].map(([name, value]) => `${name}=${value}`).join("; "); },
    set cookie(value) {
      writes.push(value);
      const [pair] = value.split(";");
      const name = pair.split("=")[0].trim();
      if (/max-age=0/i.test(value)) jar.delete(name);
      else jar.set(name, pair.slice(pair.indexOf("=") + 1));
    },
  };
};
const fakeWindow = ({ hostname = "isolutionspakistan.com", pathname = "/", protocol = "https:", store = keyedStore(), document = fakeDocument() } = {}) =>
  Object.assign(new EventTarget(), { location: { hostname, pathname, protocol }, localStorage: store, document });
const SESSION_KEY = "sb-nlxfwppywxumymbjkvwt-auth-token";
const PROD = { mode: "production", hostname: "isolutionspakistan.com", pathname: "/", storage: keyedStore() };
const GA_DISABLE = `ga-disable-${GOOGLE_TAG_IDS.ga4}`;
const consentCommands = (win) => win.dataLayer.filter((entry) => entry[0] === "consent").map((entry) => [entry[1], entry[2]]);
const change = (win, choice) => win.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: buildCookieConsent(choice) }));

test("tags stay inactive at this stage", () => {
  assert.equal(GOOGLE_TAGS_ACTIVE, false);
  assert.equal(trackingAllowed(PROD, buildCookieConsent(ACCEPT_ALL), "analytics"), false);
  assert.equal(trackingAllowed(PROD, buildCookieConsent(ACCEPT_ALL), "marketing"), false);
});

test("defaults: all four Consent Mode v2 signals denied, essentials granted", () => {
  assert.deepEqual(consentDefaults(), {
    analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    functionality_storage: "granted", security_storage: "granted", wait_for_update: 500,
  });
  const win = fakeWindow();
  const controller = initConsentMode(win, { mode: "production" });
  assert.deepEqual(consentCommands(win), [["default", consentDefaults()]]);
  assert.ok(win.dataLayer.some((entry) => entry[0] === "set" && entry[1] === "ads_data_redaction" && entry[2] === true));
  assert.ok(win.dataLayer.some((entry) => entry[0] === "set" && entry[1] === "url_passthrough" && entry[2] === false));
  assert.equal(controller.current(), null);
  assert.equal(win[GA_DISABLE], true);
  assert.equal(controller.shouldLoadGoogleTag(), false);
  assert.equal(controller.trackEvent("page_view"), false);
  assert.equal(initConsentMode(win, { mode: "production" }), controller, "idempotent");
  controller.dispose();
});

test("saved preference is applied on start", () => {
  const store = keyedStore({ [CONSENT_STORAGE_KEY]: JSON.stringify(buildCookieConsent({ analytics: true, marketing: false })) });
  const win = fakeWindow({ store });
  const controller = initConsentMode(win, { mode: "production", tagsActive: true });
  const [, update] = consentCommands(win)[1];
  assert.deepEqual([update.analytics_storage, update.ad_storage, update.ad_user_data, update.ad_personalization], ["granted", "denied", "denied", "denied"]);
  assert.equal(controller.allowed("analytics"), true);
  assert.equal(controller.allowed("marketing"), false);
  assert.equal(win[GA_DISABLE], false);
  controller.dispose();
});

test("withdrawal stops tracking immediately, without a reload", () => {
  const win = fakeWindow();
  const controller = initConsentMode(win, { mode: "production", tagsActive: true });
  change(win, ACCEPT_ALL);
  assert.equal(controller.trackEvent("view_item", { sku: "MB001" }), true);
  const queued = win.dataLayer.length;
  change(win, REJECT_ALL);
  const last = consentCommands(win).at(-1);
  assert.equal(last[0], "update");
  assert.deepEqual([last[1].analytics_storage, last[1].ad_storage, last[1].ad_user_data, last[1].ad_personalization], ["denied", "denied", "denied", "denied"]);
  assert.equal(win[GA_DISABLE], true, "GA4 hard stop set at once");
  assert.equal(controller.allowed("analytics"), false);
  assert.equal(controller.shouldLoadGoogleTag(), false);
  assert.equal(controller.trackEvent("view_item"), false);
  assert.equal(win.dataLayer.filter((entry) => !Array.isArray(entry) && entry?.event).length, 1, "no event after withdrawal");
  assert.equal(win.dataLayer.length, queued + 1, "only the denied consent update was added");
  controller.dispose();
});

test("environment isolation: only a production build on the exact PROD hostname", () => {
  assert.equal(googleTagIdsFor("development"), null);
  assert.equal(googleTagIdsFor("production"), GOOGLE_TAG_IDS);
  assert.equal(trackingBlockReason(PROD), null);
  assert.equal(trackingBlockReason({ ...PROD, mode: "development" }), "not-production-build");
  for (const hostname of ["dev.isolutionspakistan.com", "localhost", "127.0.0.1", "isolutions-pakistan-test.workers.dev", "www.isolutionspakistan.com", "isolutionspakistan.com.evil.test"]) {
    assert.equal(trackingBlockReason({ ...PROD, hostname }), "not-production-hostname", hostname);
  }
  const dev = initConsentMode(fakeWindow({ hostname: "dev.isolutionspakistan.com" }), { mode: "development", tagsActive: true });
  dev.current();
  assert.equal(dev.allowed("analytics"), false);
  dev.dispose();
});

test("Admin, Staff, Vendor paths and signed-in sessions are excluded", () => {
  for (const pathname of ["/admin", "/admin/catalog-excel", "/staff", "/staff/orders", "/vendor", "/vendor/x"]) {
    assert.equal(trackingBlockReason({ ...PROD, pathname }), "not-storefront", pathname);
  }
  assert.equal(hasPrivilegedSession(keyedStore()), false);
  assert.equal(hasPrivilegedSession(keyedStore({ [SESSION_KEY]: "{\"access_token\":\"x\"}" })), true);
  assert.equal(trackingBlockReason({ ...PROD, storage: keyedStore({ [SESSION_KEY]: "{}" }) }), "privileged-session");

  // A sign-in during the visit (e.g. in another tab) stops tracking at once.
  const store = keyedStore();
  const win = fakeWindow({ store });
  const controller = initConsentMode(win, { mode: "production", tagsActive: true });
  change(win, ACCEPT_ALL);
  assert.equal(win[GA_DISABLE], false);
  store.setItem(SESSION_KEY, "{}");
  win.dispatchEvent(Object.assign(new Event("storage"), { key: SESSION_KEY }));
  assert.equal(win[GA_DISABLE], true);
  assert.equal(controller.trackEvent("page_view"), false);
  controller.dispose();
});

test("only the gated GTM loader exists; no other Google script or request; storefront wiring present", () => {
  const source = text("../src/lib/consentMode.ts");
  assert.match(source, /export const GOOGLE_TAGS_ACTIVE = false;/, "master switch stays false");
  assert.deepEqual(source.match(/https:\/\/[a-z0-9.-]*google[a-z0-9.-]*\.com[^"`'\s$]*/g), ["https://www.googletagmanager.com/gtm.js?id="]);
  assert.doesNotMatch(source, /google-analytics\.com|gtag\/js|fetch\(|sendBeacon|XMLHttpRequest|document\.title/);
  assert.doesNotMatch(text("../index.html"), /googletagmanager|gtag\/js|google-analytics/);
  assert.doesNotMatch(text("../src/CookieConsent.tsx"), /consentMode/);
  const storefront = text("../src/StorefrontApp.tsx");
  assert.match(storefront, /initConsentMode\(window, \{\n\s+mode: import\.meta\.env\.MODE,/);
  assert.match(storefront, /supabase\.auth\.getSession\(\)/);
  assert.match(storefront, /if \(!supabase\) return "unknown";/, "no client = fail closed");
  assert.doesNotMatch(storefront, /dataLayer|googletagmanager|gtag\(/, "storefront never pushes or loads tags itself");
});

// ---------------------------------------------------------------------------------------------------------------
// GTM + GA4 Phase T1 — contract t1.v2
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));
const anonymous = async () => "anonymous";
const pageViews = (win) => (win.dataLayer ?? []).filter((entry) => !Array.isArray(entry) && entry?.event === "isp_page_view" && !(entry instanceof Object && "0" in entry));
const gtmStarts = (win) => (win.dataLayer ?? []).filter((entry) => entry?.event === "gtm.js");
const accepted = () => keyedStore({ [CONSENT_STORAGE_KEY]: JSON.stringify(buildCookieConsent({ analytics: true, marketing: false })) });
const startT1 = (winOptions = {}, options = {}) => {
  const injected = [];
  const win = fakeWindow({ store: accepted(), ...winOptions });
  const controller = initConsentMode(win, { mode: "production", tagsActive: true, resolveAuth: anonymous, injectScript: (src) => injected.push(src), ...options });
  return { win, controller, injected };
};

test("T1: inactive master switch loads nothing and never checks auth", async () => {
  let authCalls = 0;
  const injected = [];
  const win = fakeWindow({ store: accepted() });
  const controller = initConsentMode(win, { mode: "production", resolveAuth: async () => { authCalls += 1; return "anonymous"; }, injectScript: (src) => injected.push(src) });
  await flush();
  change(win, ACCEPT_ALL);
  await flush();
  assert.equal(authCalls, 0);
  assert.deepEqual(injected, []);
  assert.equal(pageViews(win).length + gtmStarts(win).length, 0);
  assert.equal(controller.pageViewStatus().lastBlock, "tags-inactive");
  assert.equal(controller.pageViewStatus().gtmLoaded, false);
  controller.dispose();
});

test("T1: happy path loads GTM once and pushes the exact t1.v2 payload after the consent defaults", async () => {
  const { win, controller, injected } = startT1({ pathname: "/product/iphone-17-pro-max", document: fakeDocument({ referrer: "https://www.google.com/search?q=iphone+0300-1234567" }) });
  assert.deepEqual(injected, [], "nothing before auth resolves");
  assert.equal(controller.pageViewStatus().auth, "pending");
  await flush();
  assert.deepEqual(injected, [], "catalogue page waits for its confirmation");
  assert.equal(controller.pageViewStatus().lastBlock, "catalogue-unconfirmed");
  assert.equal(confirmCataloguePageView(win, "/product/iphone-17-pro-max"), true);
  assert.deepEqual(injected, [gtmScriptUrl()]);
  assert.equal(gtmScriptUrl(), "https://www.googletagmanager.com/gtm.js?id=GTM-59XZD4R2");
  const views = pageViews(win);
  assert.equal(views.length, 1);
  assert.deepEqual(views[0], {
    event: "isp_page_view",
    isp_contract: "t1.v2",
    isp_auth_state: "anonymous",
    isp_page_location: "https://isolutionspakistan.com/product/iphone-17-pro-max",
    isp_page_referrer: "https://www.google.com/",
    isp_page_title: "Product Detail",
  });
  assert.deepEqual(Object.keys(views[0]).sort(), ["event", "isp_auth_state", "isp_contract", "isp_page_location", "isp_page_referrer", "isp_page_title"]);
  const order = (entry) => win.dataLayer.indexOf(entry);
  const defaultsIndex = win.dataLayer.findIndex((entry) => entry[0] === "consent" && entry[1] === "default");
  assert.ok(defaultsIndex >= 0 && defaultsIndex < order(gtmStarts(win)[0]) && order(gtmStarts(win)[0]) < order(views[0]));
  assert.equal(win[GA_DISABLE], false);
  assert.deepEqual(controller.pageViewStatus(), { auth: "anonymous", gtmLoaded: true, pageViewSent: true, lastBlock: null });
  controller.dispose();
});

test("T1: one isp_page_view per document load (latch); SPA route changes and repeated consent send nothing", async () => {
  const { win, controller, injected } = startT1();
  await flush();
  win.location.pathname = "/shop"; // e.g. client-side navigation or Shop filter replaceState
  change(win, ACCEPT_ALL);
  change(win, { analytics: true, marketing: false });
  await flush();
  assert.equal(initConsentMode(win, { mode: "production", tagsActive: true, resolveAuth: anonymous }), controller, "idempotent per window");
  await flush();
  assert.equal(pageViews(win).length, 1);
  assert.equal(gtmStarts(win).length, 1);
  assert.equal(injected.length, 1);
  assert.equal(controller.pageViewStatus().lastBlock, "already-sent");
  controller.dispose();
});

test("T1: consent given later in the same document sends the single page view then", async () => {
  const { win, controller, injected } = startT1({ store: keyedStore(), pathname: "/collections/mobile-phones/apple" });
  await flush();
  assert.equal(injected.length, 0);
  assert.equal(controller.pageViewStatus().lastBlock, "no-analytics-consent");
  change(win, { analytics: false, marketing: true });
  assert.equal(injected.length, 0, "marketing alone is not analytics consent");
  assert.equal(controller.confirmCataloguePage("/collections/mobile-phones/apple"), false, "confirmed, but no analytics consent yet");
  change(win, ACCEPT_ALL);
  assert.equal(injected.length, 1);
  assert.equal(pageViews(win)[0].isp_page_title, "Collection");
  controller.dispose();
});

test("T1: auth must resolve as anonymous; pending, signed-in, error, timeout or a stored session fail closed", async () => {
  const cases = [
    ["signed-in", { resolveAuth: async () => "signed-in" }, {}],
    ["unknown", { resolveAuth: async () => "unknown" }, {}],
    ["throws", { resolveAuth: async () => { throw new Error("network"); } }, {}],
    ["sync throw", { resolveAuth: () => { throw new Error("boom"); } }, {}],
    ["timeout", { resolveAuth: () => new Promise(() => {}), authTimeoutMs: 5 }, {}],
    ["no resolver", { resolveAuth: undefined }, {}],
    ["stored session key", {}, { store: keyedStore({ ...Object.fromEntries([[CONSENT_STORAGE_KEY, JSON.stringify(buildCookieConsent(ACCEPT_ALL))]]), [SESSION_KEY]: "" }) }],
  ];
  for (const [name, options, winOptions] of cases) {
    const { win, controller, injected } = startT1(winOptions, options);
    await new Promise((resolve) => setTimeout(resolve, 20));
    assert.deepEqual(injected, [], name);
    assert.equal(pageViews(win).length, 0, name);
    controller.dispose();
  }
  // A session key present at load stays decisive even if getSession then discards it and reports anonymous.
  {
    const store = keyedStore({ [CONSENT_STORAGE_KEY]: JSON.stringify(buildCookieConsent(ACCEPT_ALL)), [SESSION_KEY]: "{}" });
    const { win, controller, injected } = startT1({ store }, { resolveAuth: async () => { store.removeItem(SESSION_KEY); return "anonymous"; } });
    await flush();
    assert.deepEqual(injected, [], "invalid session removed by Supabase");
    assert.equal(pageViews(win).length, 0);
    assert.equal(win[GA_DISABLE], true);
    assert.equal(controller.pageViewStatus().auth, "signed-in");
    controller.dispose();
  }
  // Blocked storage: getSession may say anonymous, but the session key cannot be ruled out.
  const blocked = fakeWindow();
  Object.defineProperty(blocked, "localStorage", { get() { throw new Error("SecurityError"); } });
  const injected = [];
  const controller = initConsentMode(blocked, { mode: "production", tagsActive: true, resolveAuth: anonymous, injectScript: (src) => injected.push(src) });
  change(blocked, ACCEPT_ALL);
  await flush();
  assert.deepEqual(injected, []);
  assert.equal(storageAuthState(null), "unknown");
  controller.dispose();
});

test("T1: production-only — https, exact hostname and production build required", async () => {
  for (const [name, winOptions, mode] of [
    ["http", { protocol: "http:" }, "production"],
    ["www", { hostname: "www.isolutionspakistan.com" }, "production"],
    ["dev host", { hostname: "dev.isolutionspakistan.com" }, "production"],
    ["localhost", { hostname: "localhost", protocol: "http:" }, "production"],
    ["workers.dev", { hostname: "isolutions-pakistan-test.workers.dev" }, "production"],
    ["look-alike", { hostname: "isolutionspakistan.com.evil.test" }, "production"],
    ["dev build", {}, "development"],
  ]) {
    const { win, controller, injected } = startT1(winOptions, { mode });
    await flush();
    assert.deepEqual(injected, [], name);
    assert.equal(pageViews(win).length, 0, name);
    controller.dispose();
  }
});

test("T1: public route allowlist with fixed labels; everything else (default deny) sends nothing", async () => {
  const allowed = {
    "/": "Home", "/shop": "Shop", "/about": "About", "/contact": "Contact", "/how-to-order": "How to Order", "/faqs": "FAQs",
    "/shipping-cancellation-policy": "Shipping and Cancellation Policy", "/return-policy": "Return Policy",
    "/privacy-policy": "Privacy Policy", "/terms-and-conditions": "Terms and Conditions",
    "/collections/mobile-phones": "Collection", "/collections/mobile-phones/apple": "Collection",
    "/product/iphone-17-pro-max-256gb": "Product Detail", "/product/a1": "Product Detail",
  };
  assert.deepEqual({ ...T1_FIXED_ROUTES }, Object.fromEntries(Object.entries(allowed).filter(([path]) => !path.startsWith("/collections") && !path.startsWith("/product"))));
  for (const [path, label] of Object.entries(allowed)) assert.equal(t1RouteLabel(path), label, path);
  const denied = [
    "/checkout", "/order-success", "/order-success/ISP-123", "/admin", "/admin/orders", "/staff", "/vendor", "/cart", "/search",
    "/unknown-page", "/shop/", "/about/", "/Shop", "/product/", "/product/Iphone", "/product/a_b", "/product/a--b", "/product/-a",
    "/product/a%20b", "/product/a/b", "/collections", "/collections/a/b/c", "/product/order-1234567", "/product/03001234567",
    `/product/${"a".repeat(120)}`, "", "shop", "//evil.test/shop", "/product/user@example.com",
  ];
  for (const path of denied) assert.equal(t1RouteLabel(path), null, path);
  for (const path of ["/checkout", "/order-success", "/unknown-page", "/shop/"]) {
    const { win, controller, injected } = startT1({ pathname: path });
    await flush();
    assert.deepEqual(injected, [], `${path}: GTM not loaded`);
    assert.equal(pageViews(win).length, 0, path);
    assert.equal(controller.pageViewStatus().lastBlock, "route-not-allowlisted");
    controller.dispose();
  }
  for (const path of ["/admin/orders", "/staff", "/vendor/x"]) {
    const { injected, controller } = startT1({ pathname: path });
    await flush();
    assert.deepEqual(injected, [], path);
    assert.equal(controller.pageViewStatus().lastBlock, "not-storefront");
    controller.dispose();
  }
});

test("T1: safe referrer never forwards the raw referrer", () => {
  const cases = {
    "": "",
    "not a url": "",
    "https://isolutionspakistan.com/shop?q=iphone": "https://isolutionspakistan.com/shop",
    "https://isolutionspakistan.com/product/iphone-17#reviews": "https://isolutionspakistan.com/product/iphone-17",
    "https://isolutionspakistan.com/checkout?phone=03001234567": "https://isolutionspakistan.com/",
    "https://isolutionspakistan.com/order-success/ISP-1234567": "https://isolutionspakistan.com/",
    "https://isolutionspakistan.com/admin/orders": "https://isolutionspakistan.com/",
    "http://isolutionspakistan.com/shop": "http://isolutionspakistan.com/",
    "https://isolutionspakistan.com:8443/shop": "https://isolutionspakistan.com/",
    "https://www.google.com/search?q=0300+1234567&email=a@b.co": "https://www.google.com/",
    "https://user:pass@l.facebook.com/l.php?u=x": "https://l.facebook.com/",
    "https://example.com:8080/path": "https://example.com/",
    "https://1234567.example.com/": "",
    "android-app://com.google.android.gm/": "",
    "javascript:alert(1)": "",
    "file:///C:/x.html": "",
  };
  for (const [input, expected] of Object.entries(cases)) assert.equal(safeReferrer(input), expected, input);
});

test("T1: payload is sanitised — built only from the allowlisted pathname, fixed label, no PII markers", () => {
  const payload = buildT1PageView("/shop", "https://www.google.com/search?q=john%40mail.com+03001234567#x");
  const serialized = JSON.stringify(payload);
  assert.doesNotMatch(serialized, /@|\?|#|\d{7,}|token|phone|email|order|search|password/i);
  assert.equal(payload.isp_page_title, "Shop", "fixed label, never document.title");
  assert.equal(buildT1PageView("/checkout", ""), null);
  assert.equal(buildT1PageView("/shop?q=x", ""), null, "pathname only — a query in the input is rejected");
});

test("T1: withdrawal after load stops at once, denies consent, clears _ga cookies and blocks further pushes", async () => {
  const document = fakeDocument({ cookies: { _ga: "GA1.1.1", _ga_C3Z346B0ND: "GS1.1", _gid: "x", isp_other: "keep" } });
  const { win, controller, injected } = startT1({ document });
  await flush();
  assert.equal(pageViews(win).length, 1);
  change(win, REJECT_ALL);
  assert.equal(win[GA_DISABLE], true);
  const last = consentCommands(win).at(-1);
  assert.deepEqual([last[0], last[1].analytics_storage], ["update", "denied"]);
  assert.deepEqual([...document.jar.keys()], ["isp_other"], "only analytics cookies removed");
  assert.ok(document.writes.some((write) => /^_ga=; Max-Age=0;.*Domain=\.isolutionspakistan\.com/.test(write)));
  change(win, ACCEPT_ALL);
  await flush();
  assert.equal(pageViews(win).length, 1, "no second page view in this document");
  assert.equal(injected.length, 1);
  assert.deepEqual(clearAnalyticsCookies(null, "x"), []);
  controller.dispose();
});

test("T1: sign-in after load (this tab or another) stops tracking immediately", async () => {
  for (const trigger of ["subscribeAuth", "markSignedIn", "storage"]) {
    let notify = null;
    const store = accepted();
    const document = fakeDocument({ cookies: { _ga: "GA1.1.1" } });
    const { win, controller } = startT1({ store, document }, { subscribeAuth: (callback) => { notify = callback; return () => { notify = null; }; } });
    await flush();
    assert.equal(win[GA_DISABLE], false, trigger);
    if (trigger === "subscribeAuth") notify();
    if (trigger === "markSignedIn") controller.markSignedIn();
    if (trigger === "storage") {
      store.setItem(SESSION_KEY, "{}");
      win.dispatchEvent(Object.assign(new Event("storage"), { key: SESSION_KEY, newValue: "{}" }));
    }
    assert.equal(win[GA_DISABLE], true, trigger);
    assert.equal(consentCommands(win).at(-1)[1].analytics_storage, "denied", trigger);
    assert.equal(document.jar.has("_ga"), false, trigger);
    assert.equal(controller.allowed("analytics"), false, trigger);
    change(win, ACCEPT_ALL);
    assert.equal(consentCommands(win).at(-1)[1].analytics_storage, "denied", `${trigger}: stays denied while signed in`);
    assert.equal(win[GA_DISABLE], true);
    controller.dispose();
    assert.equal(notify, null, "auth subscription released on dispose");
  }
  // Sign-in before auth resolves: nothing is ever loaded.
  let resolveLater;
  const { win, controller, injected } = startT1({}, { resolveAuth: () => new Promise((resolve) => { resolveLater = resolve; }) });
  controller.markSignedIn();
  await flush();
  resolveLater("anonymous");
  await flush();
  assert.deepEqual(injected, []);
  assert.equal(pageViews(win).length, 0);
  controller.dispose();
});

test("T1: Privacy Policy wording follows the master switch and does not claim inactive tracking is active", () => {
  const storefront = text("../src/StorefrontApp.tsx");
  assert.match(storefront, /paragraphs: GOOGLE_TAGS_ACTIVE \? PRIVACY_ANALYTICS_ACTIVE_T1 : PRIVACY_ANALYTICS_INACTIVE,/);
  const inactive = storefront.slice(storefront.indexOf("const PRIVACY_ANALYTICS_INACTIVE"), storefront.indexOf("const PRIVACY_ANALYTICS_ACTIVE_T1"));
  const active = storefront.slice(storefront.indexOf("const PRIVACY_ANALYTICS_ACTIVE_T1"), storefront.indexOf("function Layout({"));
  assert.match(inactive, /Currently active: none\./);
  assert.match(active, /Currently active: Google Tag Manager and Google Analytics 4, for page views only\./);
  assert.match(active, /Not measured: checkout, order confirmation pages and signed-in staff areas\./);
  assert.match(active, /Planned: .*Microsoft Clarity.*Meta Pixel/);
  assert.doesNotMatch(active, /Currently active:[^"]*(Clarity|Meta)/);
});

test("T1 catalogue gate: product / collection pages send only after a matching confirmation", async () => {
  assert.deepEqual(["/product/a", "/collections/a", "/collections/a/b", "/shop", "/"].map(isT1CataloguePath), [true, true, true, false, false]);
  // Never confirmed (nonexistent, unpublished, failed or unresolved lookup) → nothing, ever.
  for (const path of ["/product/qa-missing", "/collections/qa-missing", "/collections/mobile-phones/qa-missing"]) {
    const { win, controller, injected } = startT1({ pathname: path });
    await new Promise((resolve) => setTimeout(resolve, 20));
    assert.deepEqual(injected, [], path);
    assert.equal(pageViews(win).length, 0, path);
    assert.equal(controller.pageViewStatus().lastBlock, "catalogue-unconfirmed", path);
    controller.dispose();
  }
  // Fixed public pages need no confirmation.
  const fixed = startT1({ pathname: "/faqs" });
  await flush();
  assert.equal(pageViews(fixed.win).length, 1);
  fixed.controller.dispose();
});

test("T1 catalogue gate: stale, foreign or non-catalogue confirmations are ignored", async () => {
  const { win, controller, injected } = startT1({ pathname: "/product/samsung-a18" });
  await flush();
  assert.equal(controller.confirmCataloguePage("/product/other-product"), false, "lookup for another path");
  assert.equal(controller.confirmCataloguePage("/shop"), false, "not a catalogue route");
  assert.equal(controller.confirmCataloguePage("/product/Samsung-A18"), false, "case differs");
  assert.equal(controller.pageViewStatus().lastBlock, "catalogue-stale-or-invalid");
  // The page moved on before the old lookup finished.
  win.location.pathname = "/product/next-product";
  assert.equal(controller.confirmCataloguePage("/product/samsung-a18"), false);
  assert.deepEqual(injected, []);
  assert.equal(pageViews(win).length, 0);
  controller.dispose();
  // A confirmation for the landing path is void once the path changed (send time re-checks the current path).
  const moved = startT1({ store: keyedStore(), pathname: "/collections/deals" });
  await flush();
  moved.controller.confirmCataloguePage("/collections/deals");
  moved.win.location.pathname = "/collections/best-sellers";
  change(moved.win, ACCEPT_ALL);
  assert.equal(pageViews(moved.win).length, 0);
  moved.controller.dispose();
});

test("T1 catalogue gate: consent and anonymous auth are re-verified at confirmation; one event only", async () => {
  // Confirmation before auth resolves → sent once auth resolves anonymous.
  let resolveLater;
  const early = startT1({ pathname: "/product/samsung-a18" }, { resolveAuth: () => new Promise((resolve) => { resolveLater = resolve; }) });
  assert.equal(early.controller.confirmCataloguePage("/product/samsung-a18"), false);
  await flush();
  resolveLater("anonymous");
  await flush();
  assert.equal(pageViews(early.win).length, 1);
  assert.equal(early.controller.confirmCataloguePage("/product/samsung-a18"), false, "duplicate confirmation");
  change(early.win, ACCEPT_ALL);
  assert.equal(pageViews(early.win).length, 1);
  assert.equal(early.injected.length, 1);
  early.controller.dispose();
  // Withdrawn before the catalogue answered → nothing.
  const withdrawn = startT1({ pathname: "/collections/home-gadgets" });
  await flush();
  change(withdrawn.win, REJECT_ALL);
  assert.equal(withdrawn.controller.confirmCataloguePage("/collections/home-gadgets"), false);
  assert.equal(withdrawn.controller.pageViewStatus().lastBlock, "no-analytics-consent");
  assert.equal(pageViews(withdrawn.win).length, 0);
  withdrawn.controller.dispose();
  // Signed in before the catalogue answered → nothing.
  const signed = startT1({ pathname: "/collections/home-gadgets" });
  await flush();
  signed.controller.markSignedIn();
  assert.equal(signed.controller.confirmCataloguePage("/collections/home-gadgets"), false);
  assert.equal(pageViews(signed.win).length, 0);
  signed.controller.dispose();
  // Session key appeared in storage (no event yet) → storage re-check blocks.
  const store = accepted();
  const keyed = startT1({ store, pathname: "/product/samsung-a18" });
  await flush();
  store.setItem(SESSION_KEY, "{}");
  assert.equal(keyed.controller.confirmCataloguePage("/product/samsung-a18"), false);
  assert.equal(keyed.controller.pageViewStatus().lastBlock, "privileged-session");
  keyed.controller.dispose();
});

test("T1 catalogue gate: early confirmation is held for the controller; inactive switch ignores it", async () => {
  const win = fakeWindow({ store: accepted(), pathname: "/collections/mobile-phones" });
  assert.equal(confirmCataloguePageView(win, "/collections/mobile-phones"), false);
  assert.equal(confirmCataloguePageView(fakeWindow({ pathname: "/a" }), "/collections/x"), false);
  const injected = [];
  const controller = initConsentMode(win, { mode: "production", tagsActive: true, resolveAuth: anonymous, injectScript: (src) => injected.push(src) });
  await flush();
  assert.equal(pageViews(win).length, 1);
  assert.equal(win.__ispCatalogueConfirmed, undefined);
  controller.dispose();
  const off = fakeWindow({ store: accepted(), pathname: "/product/samsung-a18" });
  const offController = initConsentMode(off, { mode: "production", resolveAuth: anonymous, injectScript: (src) => injected.push(src) });
  assert.equal(confirmCataloguePageView(off, "/product/samsung-a18"), false);
  await flush();
  assert.equal(pageViews(off).length, 0);
  assert.equal(injected.length, 1, "nothing more injected while GOOGLE_TAGS_ACTIVE is false");
  offController.dispose();
});

test("T1 catalogue gate: storefront confirms only exact published products and resolved collections", () => {
  const storefront = text("../src/StorefrontApp.tsx");
  assert.match(storefront, /if \(next && next\.slug === slug && typeof next\.published_at === "string" && next\.published_at !== ""\) \{\n\s+confirmCataloguePageView\(window, requestedPath\);/);
  const collection = storefront.slice(storefront.indexOf("function CollectionPage("), storefront.indexOf("function PDP("));
  const early = collection.indexOf("if (!collection?.available) {");
  const confirm = collection.indexOf("confirmCataloguePageView(window, requestedPath);");
  const failure = collection.indexOf('setError("This collection is temporarily unavailable.");');
  assert.ok(early > 0 && confirm > early && failure > confirm, "confirm only after the availability check, in the success path");
  assert.equal((storefront.match(/confirmCataloguePageView\(/g) ?? []).length, 2);
});
