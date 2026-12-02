import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  ACCEPT_ALL,
  CONSENT_STORAGE_KEY,
  REJECT_ALL,
  consentModeState,
  isStorefrontPath,
  parseCookieConsent,
  readCookieConsent,
  saveCookieConsent,
} from "../src/lib/cookieConsent.ts";

const text = (path) => readFileSync(new URL(path, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const memoryStore = () => {
  const data = new Map();
  return { getItem: (key) => (data.has(key) ? data.get(key) : null), setItem: (key, value) => data.set(key, String(value)), data };
};

test("no stored choice = banner needed; analytics and marketing denied by default", () => {
  const store = memoryStore();
  assert.equal(readCookieConsent(store), null);
  assert.deepEqual(consentModeState(null), {
    analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    functionality_storage: "granted", security_storage: "granted",
  });
});

test("Accept All, Reject All and custom choices persist and read back; Essential always true", () => {
  const store = memoryStore();
  saveCookieConsent(ACCEPT_ALL, store);
  assert.deepEqual({ ...readCookieConsent(store), updatedAt: "x" }, { version: 1, essential: true, analytics: true, marketing: true, updatedAt: "x" });
  assert.equal(consentModeState(readCookieConsent(store)).ad_user_data, "granted");
  saveCookieConsent(REJECT_ALL, store);
  assert.equal(readCookieConsent(store).analytics, false);
  assert.equal(readCookieConsent(store).marketing, false);
  saveCookieConsent({ analytics: true, marketing: false }, store);
  const custom = readCookieConsent(store);
  assert.equal(custom.analytics, true);
  assert.equal(custom.marketing, false);
  assert.equal(custom.essential, true);
  assert.deepEqual(
    [consentModeState(custom).analytics_storage, consentModeState(custom).ad_storage],
    ["granted", "denied"],
  );
  assert.ok(store.data.has(CONSENT_STORAGE_KEY));
});

test("malformed or other-version values count as no choice (banner shows again)", () => {
  for (const raw of ["", "{", "null", '{"version":2,"analytics":true,"marketing":true,"updatedAt":"x"}', '{"version":1,"analytics":"yes","marketing":false,"updatedAt":"x"}']) {
    assert.equal(parseCookieConsent(raw), null, raw);
  }
});

test("blocked storage never throws", () => {
  const broken = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } };
  assert.doesNotThrow(() => saveCookieConsent(REJECT_ALL, broken));
  assert.equal(readCookieConsent(broken).analytics, false, "in-memory copy for this page");
});

test("storefront only: Admin, Staff and Vendor paths excluded", () => {
  for (const path of ["/", "/shop", "/product/x", "/checkout", "/order-success", "/privacy-policy"]) assert.equal(isStorefrontPath(path), true, path);
  for (const path of ["/admin", "/admin/orders", "/staff", "/staff/orders", "/vendor", "/vendor/x"]) assert.equal(isStorefrontPath(path), false, path);
});

test("source: mounted in the storefront Layout, footer Cookie Settings link, no tracking code", () => {
  const app = text("../src/StorefrontApp.tsx");
  const root = text("../src/App.tsx");
  const banner = text("../src/CookieConsent.tsx");
  const lib = text("../src/lib/cookieConsent.ts");
  assert.match(app, /<Footer \/>\n\s*<CookieConsent \/>/);
  assert.equal(app.match(/<CookieConsent \/>/g).length, 1);
  assert.match(app, /<button type="button" className="storefront-footer-cookie-settings" onClick=\{openCookieSettings\}>Cookie Settings<\/button>/);
  assert.doesNotMatch(root, /CookieConsent/, "not in Admin / Staff entry points");
  for (const source of [banner, lib]) {
    assert.doesNotMatch(source, /googletagmanager|gtag\(|dataLayer\.push|fbq\(|connect\.facebook|clarity\.ms|<script/i);
  }
  // Equal choices on the banner.
  for (const label of ["Reject All", "Manage Preferences", "Accept All"]) assert.match(banner, new RegExp(`>${label}</button>`));
  assert.match(banner, /disabled=\{essential\}/);
});
