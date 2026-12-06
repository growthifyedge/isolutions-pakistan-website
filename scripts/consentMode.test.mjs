// Google Consent Mode v2 — Basic mode foundation (src/lib/consentMode.ts). Fake window; no network, no Google script.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ACCEPT_ALL, CONSENT_CHANGE_EVENT, CONSENT_STORAGE_KEY, REJECT_ALL, buildCookieConsent } from "../src/lib/cookieConsent.ts";
import {
  GOOGLE_TAGS_ACTIVE,
  GOOGLE_TAG_IDS,
  consentDefaults,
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
const fakeWindow = ({ hostname = "isolutionspakistan.com", pathname = "/", store = keyedStore() } = {}) =>
  Object.assign(new EventTarget(), { location: { hostname, pathname }, localStorage: store });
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

test("no Google script or request anywhere; Cookie Consent UI untouched; storefront wiring present", () => {
  const source = text("../src/lib/consentMode.ts");
  assert.doesNotMatch(source, /googletagmanager\.com|google-analytics\.com|createElement\(\s*["']script|fetch\(|sendBeacon/);
  assert.doesNotMatch(text("../index.html"), /googletagmanager|gtag\/js|google-analytics/);
  assert.doesNotMatch(text("../src/CookieConsent.tsx"), /consentMode/);
  assert.match(text("../src/StorefrontApp.tsx"), /initConsentMode\(window, \{ mode: import\.meta\.env\.MODE \}\)/);
});
