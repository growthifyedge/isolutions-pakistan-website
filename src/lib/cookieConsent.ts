// Cookie consent (Task M01, Owner-approved 2026-12-03). Storefront only; free, no third-party code.
// Categories: Essential (always on), Analytics and Marketing (both denied until the visitor allows them).
// This module only records the visitor's choice. It loads no analytics or marketing script and writes no dataLayer;
// a future, separately approved GTM / GA4 / Meta Pixel / Clarity integration reads the choice through
// readCookieConsent() + consentModeState() (Google Consent Mode v2 keys) and the CONSENT_CHANGE_EVENT.

export const CONSENT_STORAGE_KEY = "isp.cookieConsent.v1";
export const CONSENT_VERSION = 1;
/** Fired on window after every saved choice; detail = the saved CookieConsent. */
export const CONSENT_CHANGE_EVENT = "isp:cookie-consent-change";
/** Fired on window to open the preferences dialog (footer "Cookie Settings"). */
export const CONSENT_OPEN_EVENT = "isp:cookie-consent-open";

export type CookieConsent = {
  version: number;
  essential: true;
  analytics: boolean;
  marketing: boolean;
  /** ISO time of the visitor's last choice. */
  updatedAt: string;
};

export type ConsentChoice = { analytics: boolean; marketing: boolean };

type ConsentStorage = Pick<Storage, "getItem" | "setItem">;

// Used when localStorage is unavailable (e.g. blocked storage): the choice lasts for this page only.
let memoryConsent: string | null = null;

function storage(): ConsentStorage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

/** Parses a stored value; anything malformed or from another version counts as "no choice yet". */
export function parseCookieConsent(raw: string | null | undefined): CookieConsent | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<CookieConsent>;
    if (value?.version !== CONSENT_VERSION) return null;
    if (typeof value.analytics !== "boolean" || typeof value.marketing !== "boolean") return null;
    if (typeof value.updatedAt !== "string") return null;
    return { version: CONSENT_VERSION, essential: true, analytics: value.analytics, marketing: value.marketing, updatedAt: value.updatedAt };
  } catch {
    return null;
  }
}

export function readCookieConsent(store: ConsentStorage | null = storage()): CookieConsent | null {
  let raw: string | null;
  try {
    raw = store?.getItem(CONSENT_STORAGE_KEY) ?? memoryConsent;
  } catch {
    raw = memoryConsent;
  }
  return parseCookieConsent(raw);
}

export function buildCookieConsent(choice: ConsentChoice, now: Date = new Date()): CookieConsent {
  return { version: CONSENT_VERSION, essential: true, analytics: choice.analytics === true, marketing: choice.marketing === true, updatedAt: now.toISOString() };
}

/** Saves the choice (localStorage, else memory) and announces it. Returns the saved consent. */
export function saveCookieConsent(choice: ConsentChoice, store: ConsentStorage | null = storage()): CookieConsent {
  const consent = buildCookieConsent(choice);
  const raw = JSON.stringify(consent);
  memoryConsent = raw;
  try {
    store?.setItem(CONSENT_STORAGE_KEY, raw);
  } catch {
    // Storage full or blocked: the in-memory copy still applies to this page.
  }
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: consent }));
  return consent;
}

export const ACCEPT_ALL: ConsentChoice = { analytics: true, marketing: true };
export const REJECT_ALL: ConsentChoice = { analytics: false, marketing: false };

/** Google Consent Mode v2 state for a choice; no choice = everything optional denied. Not sent anywhere yet. */
export function consentModeState(consent: CookieConsent | null) {
  const analytics = consent?.analytics === true ? "granted" : "denied";
  const marketing = consent?.marketing === true ? "granted" : "denied";
  return {
    analytics_storage: analytics,
    ad_storage: marketing,
    ad_user_data: marketing,
    ad_personalization: marketing,
    functionality_storage: "granted",
    security_storage: "granted",
  } as const;
}

/** Opens the preferences dialog from anywhere on the storefront (footer link). */
export function openCookieSettings() {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT));
}

/** The banner and settings belong to the customer storefront only. */
export function isStorefrontPath(pathname: string) {
  const path = pathname.toLowerCase();
  return !(path.startsWith("/admin") || path === "/staff" || path.startsWith("/staff/") || path === "/vendor" || path.startsWith("/vendor/"));
}
