// Google Consent Mode v2 — Basic mode foundation (Owner-approved 2026-12-06). Storefront only.
// Reuses the Cookie Consent helpers (readCookieConsent, consentModeState) and the isp:cookie-consent-change event.
//
// What this does today:
// - Creates the standard dataLayer queue and records Consent Mode defaults: analytics_storage, ad_storage,
//   ad_user_data and ad_personalization all "denied" (plus ads_data_redaction, no url_passthrough).
// - Applies the visitor's saved choice, and every later change (including withdrawal) immediately.
// - Decides whether tracking may happen at all: production build + exact PROD hostname + storefront path +
//   no signed-in Supabase session (customer accounts do not exist, so any session is Admin / Staff / Vendor).
//
// What it does NOT do: it loads no Google script and sends no request. GOOGLE_TAGS_ACTIVE stays false until a
// separately approved GTM / GA4 activation; until then shouldLoadGoogleTag() and trackEvent() never fire.

import { CONSENT_CHANGE_EVENT, consentModeState, isStorefrontPath, readCookieConsent, type CookieConsent } from "./cookieConsent.ts";

/** Master switch. Flipping it is the separate GTM / GA4 activation step; keep false until the Owner approves. */
export const GOOGLE_TAGS_ACTIVE = false;

/** Existing Google accounts (Owner-provided 2026-12-06), used only for production builds. */
export const GOOGLE_TAG_IDS = { gtm: "GTM-59XZD4R2", ga4: "G-C3Z346B0ND", ga4StreamId: "16331127235" } as const;

/** Only these hostnames may ever send analytics. Exact match: no DEV, preview, workers.dev or localhost. */
export const PROD_TRACKING_HOSTNAMES: readonly string[] = ["isolutionspakistan.com"];

export type ConsentPurpose = "analytics" | "marketing";

type KeyedStorage = Pick<Storage, "getItem" | "setItem"> & Partial<Pick<Storage, "key" | "length">>;

export type TrackingEnvironment = {
  /** Vite build mode (import.meta.env.MODE). */
  mode: string;
  hostname: string;
  pathname: string;
  storage: KeyedStorage | null;
};

/** Tag IDs for a build mode; DEV (or any other mode) gets none, so it can never address the PROD property. */
export function googleTagIdsFor(mode: string) {
  return mode === "production" ? GOOGLE_TAG_IDS : null;
}

const SUPABASE_SESSION_KEY = /^sb-[a-z0-9]+-auth-token$/;

/** True when the browser holds a Supabase sign-in (Admin / Staff / Vendor). Reads storage only; no network. */
export function hasPrivilegedSession(storage: KeyedStorage | null): boolean {
  if (!storage || typeof storage.key !== "function") return false;
  try {
    const count = Number(storage.length ?? 0);
    for (let index = 0; index < count; index += 1) {
      const key = storage.key(index);
      if (key && SUPABASE_SESSION_KEY.test(key) && storage.getItem(key)) return true;
    }
  } catch {
    // Storage blocked: no session can exist in it either.
  }
  return false;
}

/** Why tracking is not allowed in this environment, or null when it is. */
export function trackingBlockReason(env: TrackingEnvironment): string | null {
  if (env.mode !== "production") return "not-production-build";
  if (!PROD_TRACKING_HOSTNAMES.includes(env.hostname.toLowerCase())) return "not-production-hostname";
  if (!isStorefrontPath(env.pathname)) return "not-storefront";
  if (hasPrivilegedSession(env.storage)) return "privileged-session";
  return null;
}

/** Consent granted for a purpose by a saved choice (no choice = denied). */
export function consentGranted(consent: CookieConsent | null, purpose: ConsentPurpose): boolean {
  return purpose === "analytics" ? consent?.analytics === true : consent?.marketing === true;
}

/** The single gate every future tag / event must pass: environment + consent + master switch. */
export function trackingAllowed(
  env: TrackingEnvironment,
  consent: CookieConsent | null,
  purpose: ConsentPurpose,
  tagsActive: boolean = GOOGLE_TAGS_ACTIVE,
): boolean {
  return tagsActive && googleTagIdsFor(env.mode) !== null && trackingBlockReason(env) === null && consentGranted(consent, purpose);
}

/** The four Consent Mode v2 signals plus the always-granted essentials. */
export function consentDefaults() {
  return { ...consentModeState(null), wait_for_update: 500 };
}

type ConsentWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __ispConsentMode?: ConsentModeController;
  [gaDisable: `ga-disable-${string}`]: boolean | undefined;
};

export type ConsentModeController = {
  /** The consent currently in force (updated synchronously on every change event). */
  current(): CookieConsent | null;
  /** Live check: re-reads hostname, path and sign-in state each call. */
  allowed(purpose: ConsentPurpose): boolean;
  /** Whether a Google tag may be loaded now (always false while GOOGLE_TAGS_ACTIVE is false). */
  shouldLoadGoogleTag(): boolean;
  /** Queues an analytics event only when allowed; returns whether it was queued. */
  trackEvent(name: string, params?: Record<string, unknown>): boolean;
  dispose(): void;
};

function windowStorage(win: Window): KeyedStorage | null {
  try {
    return win.localStorage;
  } catch {
    return null;
  }
}

/**
 * Sets the Consent Mode defaults, applies the saved choice and follows every later change. Idempotent per window.
 * Loads nothing and sends nothing.
 */
export function initConsentMode(win: Window, options: { mode: string; /** Tests only; defaults to GOOGLE_TAGS_ACTIVE. */ tagsActive?: boolean }): ConsentModeController {
  const w = win as ConsentWindow;
  if (w.__ispConsentMode) return w.__ispConsentMode;

  const ga4Disable = `ga-disable-${GOOGLE_TAG_IDS.ga4}` as const;
  const dataLayer = (w.dataLayer = Array.isArray(w.dataLayer) ? w.dataLayer : []);
  // Standard gtag queue: commands wait in dataLayer for a tag that is not loaded at this stage.
  const gtag =
    typeof w.gtag === "function"
      ? w.gtag
      : (w.gtag = function gtag() {
          // eslint-disable-next-line prefer-rest-params -- gtag requires the Arguments object
          dataLayer.push(arguments);
        });

  const environment = (): TrackingEnvironment => ({
    mode: options.mode,
    hostname: w.location.hostname,
    pathname: w.location.pathname,
    storage: windowStorage(w),
  });

  const tagsActive = options.tagsActive ?? GOOGLE_TAGS_ACTIVE;
  let consent: CookieConsent | null = null;

  const apply = (next: CookieConsent | null) => {
    consent = next;
    const allowedAnalytics = trackingAllowed(environment(), consent, "analytics", tagsActive);
    // Hard stop for GA4: once set, gtag.js sends no further GA4 hits from this page — withdrawal takes effect at once.
    w[ga4Disable] = !allowedAnalytics;
  };

  gtag("consent", "default", consentDefaults());
  gtag("set", "ads_data_redaction", true);
  gtag("set", "url_passthrough", false);

  const saved = readCookieConsent(windowStorage(w));
  apply(saved);
  if (saved) gtag("consent", "update", consentModeState(saved));

  const onChange = (event: Event) => {
    const detail = (event as CustomEvent<CookieConsent>).detail ?? readCookieConsent(windowStorage(w));
    apply(detail ?? null);
    gtag("consent", "update", consentModeState(consent));
  };
  // A sign-in or sign-out in another tab changes eligibility; re-evaluate the GA4 stop.
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || SUPABASE_SESSION_KEY.test(event.key)) apply(consent);
  };
  w.addEventListener(CONSENT_CHANGE_EVENT, onChange);
  w.addEventListener("storage", onStorage);

  const controller: ConsentModeController = {
    current: () => consent,
    allowed: (purpose) => trackingAllowed(environment(), consent, purpose, tagsActive),
    shouldLoadGoogleTag: () => controller.allowed("analytics") || controller.allowed("marketing"),
    trackEvent: (name, params = {}) => {
      if (!controller.allowed("analytics")) return false;
      dataLayer.push({ event: name, ...params });
      return true;
    },
    dispose: () => {
      w.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
      w.removeEventListener("storage", onStorage);
      if (w.__ispConsentMode === controller) delete w.__ispConsentMode;
    },
  };
  w.__ispConsentMode = controller;
  return controller;
}
