// Google Consent Mode v2 — Basic mode foundation (Owner-approved 2026-12-06) + GTM / GA4 Phase T1 page views
// (contract t1.v2, Owner-approved design 2026-12-10). Storefront only.
// Reuses the Cookie Consent helpers (readCookieConsent, consentModeState) and the isp:cookie-consent-change event.
//
// What this does:
// - Creates the standard dataLayer queue and records Consent Mode defaults: analytics_storage, ad_storage,
//   ad_user_data and ad_personalization all "denied" (plus ads_data_redaction, no url_passthrough).
// - Applies the visitor's saved choice, and every later change (including withdrawal) immediately.
// - Decides whether tracking may happen at all: production build + exact PROD hostname + storefront path +
//   no signed-in Supabase session (customer accounts do not exist, so any session is Admin / Staff / Vendor).
// - Phase T1: loads GTM and pushes ONE sanitised `isp_page_view` per document load, only when every gate passes
//   (master switch, production build, https + exact PROD hostname, analytics consent, resolved anonymous auth,
//   allowlisted public route). Anything else — pending / failed / timed-out auth, unknown route — sends nothing.
//
// GOOGLE_TAGS_ACTIVE stays false until the Owner approves activation; while false, no Google script is loaded,
// no auth check runs and nothing is pushed.

import { CONSENT_CHANGE_EVENT, consentModeState, isStorefrontPath, readCookieConsent, type CookieConsent } from "./cookieConsent.ts";

/** Master switch. Flipping it is the separate GTM / GA4 activation step; keep false until the Owner approves. */
export const GOOGLE_TAGS_ACTIVE = false;

/** Existing Google accounts (Owner-provided 2026-12-06), used only for production builds. */
export const GOOGLE_TAG_IDS = { gtm: "GTM-59XZD4R2", ga4: "G-C3Z346B0ND", ga4StreamId: "16331127235" } as const;

/** Only these hostnames may ever send analytics. Exact match: no DEV, preview, workers.dev or localhost. */
export const PROD_TRACKING_HOSTNAMES: readonly string[] = ["isolutionspakistan.com"];

/** The only origin a page_location / internal referrer may carry (contract t1.v2). */
export const PROD_ORIGIN = "https://isolutionspakistan.com";
export const T1_CONTRACT = "t1.v2";
export const PAGE_VIEW_EVENT = "isp_page_view";
/** How long the Supabase session check may take before the page view is abandoned (fail closed). */
export const AUTH_TIMEOUT_MS = 3000;

export type ConsentPurpose = "analytics" | "marketing";
export type AuthState = "anonymous" | "signed-in" | "unknown";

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

/**
 * Strict storage view for the T1 auth gate: any `sb-*-auth-token` key (even empty) = signed in;
 * unreadable / missing storage = unknown (fail closed, matching the GTM "privileged session present" variable).
 */
export function storageAuthState(storage: KeyedStorage | null): AuthState {
  if (!storage || typeof storage.key !== "function") return "unknown";
  try {
    const count = Number(storage.length ?? 0);
    for (let index = 0; index < count; index += 1) {
      const key = storage.key(index);
      if (key && SUPABASE_SESSION_KEY.test(key)) return "signed-in";
    }
    return "anonymous";
  } catch {
    return "unknown";
  }
}

/**
 * Session-key state captured when this module is evaluated — synchronously, before the Supabase client's async
 * initialisation can discard an invalid / expired stored session. null outside a browser.
 */
const STORAGE_AUTH_AT_MODULE_LOAD: { win: Window; state: AuthState } | null = (() => {
  if (typeof window === "undefined") return null;
  let storage: KeyedStorage | null = null;
  try {
    storage = window.localStorage;
  } catch {
    storage = null;
  }
  return { win: window, state: storageAuthState(storage) };
})();

const AUTH_SEVERITY: Record<AuthState, number> = { anonymous: 0, unknown: 1, "signed-in": 2 };
const worstAuth = (a: AuthState, b: AuthState): AuthState => (AUTH_SEVERITY[a] >= AUTH_SEVERITY[b] ? a : b);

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

// ---------------------------------------------------------------------------------------------------------------
// Contract t1.v2 — public route allowlist (default deny), fixed labels, safe referrer, payload.
// Must stay identical to the GTM Custom JS validators in GTM_Phase_T1_Import.json.

/** Exact public paths and their fixed labels. Everything not listed here or matched below sends nothing. */
export const T1_FIXED_ROUTES: Readonly<Record<string, string>> = Object.freeze({
  "/": "Home",
  "/shop": "Shop",
  "/about": "About",
  "/contact": "Contact",
  "/how-to-order": "How to Order",
  "/faqs": "FAQs",
  "/shipping-cancellation-policy": "Shipping and Cancellation Policy",
  "/return-policy": "Return Policy",
  "/privacy-policy": "Privacy Policy",
  "/terms-and-conditions": "Terms and Conditions",
});

const SLUG = "[a-z0-9]+(?:-[a-z0-9]+)*";
const COLLECTION_PATH = new RegExp(`^/collections/${SLUG}(?:/${SLUG})?$`);
const PRODUCT_PATH = new RegExp(`^/product/${SLUG}$`);
const LONG_DIGIT_RUN = /\d{7,}/;

/** Fixed label for an allowlisted path, or null (default deny). */
export function t1RouteLabel(pathname: unknown): string | null {
  if (typeof pathname !== "string" || pathname.length === 0 || pathname.length > 120 || LONG_DIGIT_RUN.test(pathname)) return null;
  if (Object.prototype.hasOwnProperty.call(T1_FIXED_ROUTES, pathname)) return T1_FIXED_ROUTES[pathname];
  if (COLLECTION_PATH.test(pathname)) return "Collection";
  if (PRODUCT_PATH.test(pathname)) return "Product Detail";
  return null;
}

const EXTERNAL_REFERRER = /^https?:\/\/[a-z0-9.-]+\/$/;

/**
 * Never the raw referrer: "" | PROD origin + allowlisted path | PROD origin + "/" (internal, not allowlisted) |
 * external "scheme://host/" only (no path, query, fragment, port or credentials).
 */
export function safeReferrer(referrer: unknown): string {
  if (typeof referrer !== "string" || referrer === "") return "";
  let url: URL;
  try {
    url = new URL(referrer);
  } catch {
    return "";
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return "";
  const hostname = url.hostname.toLowerCase();
  if (url.protocol === "https:" && url.port === "" && PROD_TRACKING_HOSTNAMES.includes(hostname)) {
    return t1RouteLabel(url.pathname) ? PROD_ORIGIN + url.pathname : `${PROD_ORIGIN}/`;
  }
  const external = `${url.protocol}//${hostname}/`;
  return EXTERNAL_REFERRER.test(external) && !LONG_DIGIT_RUN.test(external) ? external : "";
}

export type T1PageViewPayload = {
  event: typeof PAGE_VIEW_EVENT;
  isp_contract: typeof T1_CONTRACT;
  isp_auth_state: "anonymous";
  isp_page_location: string;
  isp_page_referrer: string;
  isp_page_title: string;
};

/** The exact t1.v2 payload for a pathname, or null when the route is not allowlisted. Built only from the pathname. */
export function buildT1PageView(pathname: string, referrer: string): T1PageViewPayload | null {
  const label = t1RouteLabel(pathname);
  if (!label) return null;
  return {
    event: PAGE_VIEW_EVENT,
    isp_contract: T1_CONTRACT,
    isp_auth_state: "anonymous",
    isp_page_location: PROD_ORIGIN + pathname,
    isp_page_referrer: safeReferrer(referrer),
    isp_page_title: label,
  };
}

/** Catalogue routes (Product Detail / Collection): tracked only after the page confirms public, published content. */
export function isT1CataloguePath(pathname: string): boolean {
  const label = t1RouteLabel(pathname);
  return label === "Product Detail" || label === "Collection";
}

export function gtmScriptUrl(containerId: string = GOOGLE_TAG_IDS.gtm) {
  return `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
}

const ANALYTICS_COOKIE = /^(_ga($|_)|_gid$|_gat($|_))/;

/** Expires Google Analytics cookies (_ga, _ga_<id>, _gid, _gat*) on this host and its parent domain. */
export function clearAnalyticsCookies(doc: { cookie: string } | null | undefined, hostname: string): string[] {
  if (!doc) return [];
  let names: string[];
  try {
    names = doc.cookie
      .split(";")
      .map((part) => part.split("=")[0].trim())
      .filter((name) => ANALYTICS_COOKIE.test(name));
  } catch {
    return [];
  }
  const host = hostname.toLowerCase();
  const domains = [null, host, `.${host}`];
  for (const name of new Set(names)) {
    for (const domain of domains) {
      try {
        doc.cookie = `${name}=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/${domain ? `; Domain=${domain}` : ""}`;
      } catch {
        // Cookie writes blocked: nothing could have been stored either.
      }
    }
  }
  return [...new Set(names)];
}

type ConsentWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __ispConsentMode?: ConsentModeController;
  /** A catalogue confirmation that arrived before the controller existed (picked up by initConsentMode). */
  __ispCatalogueConfirmed?: string;
  [gaDisable: `ga-disable-${string}`]: boolean | undefined;
};

export type PageViewStatus = {
  auth: AuthState | "pending" | "not-started";
  gtmLoaded: boolean;
  pageViewSent: boolean;
  /** Why the last page-view attempt sent nothing (null after a send or before any attempt). */
  lastBlock: string | null;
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
  /** A sign-in seen in this tab: stops all tracking for the rest of this document load. */
  markSignedIn(): void;
  /**
   * The catalogue page for `pathname` loaded public, published content (product found / collection resolved and
   * fetched, empty allowed). Ignored unless `pathname` is the current page and a catalogue route. Re-runs every gate.
   */
  confirmCataloguePage(pathname: string): boolean;
  pageViewStatus(): PageViewStatus;
  dispose(): void;
};

export type ConsentModeOptions = {
  mode: string;
  /** Tests only; defaults to GOOGLE_TAGS_ACTIVE. */
  tagsActive?: boolean;
  /** Resolves the Supabase session (getSession). Only called when tags are active in a production build. */
  resolveAuth?: () => Promise<AuthState>;
  /** Notifies sign-ins in this tab; returns an unsubscribe function. Only used when tags are active. */
  subscribeAuth?: (onSignedIn: () => void) => () => void;
  authTimeoutMs?: number;
  /** Tests only; defaults to an async <script> in <head>. */
  injectScript?: (src: string) => void;
};

function windowStorage(win: Window): KeyedStorage | null {
  try {
    return win.localStorage;
  } catch {
    return null;
  }
}

function appendScript(win: Window, src: string) {
  const script = win.document.createElement("script");
  script.async = true;
  script.src = src;
  win.document.head.appendChild(script);
}

/**
 * Sets the Consent Mode defaults, applies the saved choice and follows every later change. Idempotent per window.
 * With the master switch on, also runs the T1 page-view gate (one isp_page_view per document load).
 */
export function initConsentMode(win: Window, options: ConsentModeOptions): ConsentModeController {
  const w = win as ConsentWindow;
  if (w.__ispConsentMode) return w.__ispConsentMode;

  const ga4Disable = `ga-disable-${GOOGLE_TAG_IDS.ga4}` as const;
  const dataLayer = (w.dataLayer = Array.isArray(w.dataLayer) ? w.dataLayer : []);
  // Standard gtag queue: commands wait in dataLayer until GTM processes them (defaults always come first).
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
  const t1Enabled = tagsActive && googleTagIdsFor(options.mode) !== null;
  let consent: CookieConsent | null = null;
  let signedInSeen = false;
  let auth: PageViewStatus["auth"] = "not-started";
  let gtmLoaded = false;
  let pageViewSent = false; // latch: one isp_page_view per document load
  let lastBlock: string | null = null;
  let disposed = false;
  let unsubscribeAuth: (() => void) | null = null;
  // Path of the catalogue page confirmed for this document; must equal the current path at send time.
  let catalogueConfirmed: string | null = null;

  const analyticsAllowed = () => !signedInSeen && trackingAllowed(environment(), consent, "analytics", tagsActive);

  const apply = (next: CookieConsent | null) => {
    consent = next;
    const allowedAnalytics = analyticsAllowed();
    // Hard stop for GA4: once set, gtag.js sends no further GA4 hits from this page — withdrawal takes effect at once.
    w[ga4Disable] = !allowedAnalytics;
    if (!allowedAnalytics) clearAnalyticsCookies(w.document, w.location.hostname);
  };

  const blockReason = (): string | null => {
    if (!t1Enabled) return "tags-inactive";
    if (disposed) return "disposed";
    if (pageViewSent) return "already-sent";
    if (signedInSeen) return "signed-in";
    if (w.location.protocol !== "https:") return "not-https";
    if (w.location.hostname !== PROD_TRACKING_HOSTNAMES[0]) return "not-production-hostname";
    const envReason = trackingBlockReason(environment());
    if (envReason) return envReason;
    if (!consentGranted(consent, "analytics")) return "no-analytics-consent";
    if (auth !== "anonymous") return `auth-${auth}`;
    // Re-check storage at send time: a session key or unreadable storage counts as not anonymous.
    const stored = storageAuthState(windowStorage(w));
    if (stored !== "anonymous") return `storage-${stored}`;
    return null;
  };

  const maybeSendPageView = () => {
    const reason = blockReason();
    if (reason) {
      lastBlock = reason;
      return false;
    }
    let referrer = "";
    try {
      referrer = w.document.referrer;
    } catch {
      referrer = "";
    }
    const pathname = w.location.pathname;
    const payload = buildT1PageView(pathname, referrer);
    if (!payload) {
      lastBlock = "route-not-allowlisted";
      return false;
    }
    if (isT1CataloguePath(pathname) && catalogueConfirmed !== pathname) {
      lastBlock = "catalogue-unconfirmed";
      return false;
    }
    pageViewSent = true;
    lastBlock = null;
    if (!gtmLoaded) {
      gtmLoaded = true;
      dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      (options.injectScript ?? ((src: string) => appendScript(w, src)))(gtmScriptUrl());
    }
    dataLayer.push(payload);
    return true;
  };

  const stopForSignIn = () => {
    if (signedInSeen) return;
    signedInSeen = true;
    auth = "signed-in";
    apply(consent);
    gtag("consent", "update", consentModeState(null));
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
    gtag("consent", "update", consentModeState(signedInSeen ? null : consent));
    if (consentGranted(consent, "analytics")) maybeSendPageView();
  };
  // A sign-in or sign-out in another tab changes eligibility; re-evaluate the GA4 stop.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && !SUPABASE_SESSION_KEY.test(event.key)) return;
    const signedIn = storageAuthState(windowStorage(w)) === "signed-in" || (event.key !== null && Boolean(event.newValue));
    if (t1Enabled && signedIn) stopForSignIn();
    else apply(consent);
  };
  w.addEventListener(CONSENT_CHANGE_EVENT, onChange);
  w.addEventListener("storage", onStorage);

  const confirmCataloguePage = (pathname: string): boolean => {
    if (!t1Enabled || disposed) return false;
    if (typeof pathname !== "string" || pathname !== w.location.pathname || !isT1CataloguePath(pathname)) {
      if (!pageViewSent) lastBlock = "catalogue-stale-or-invalid";
      return false;
    }
    catalogueConfirmed = pathname;
    return maybeSendPageView();
  };

  if (t1Enabled) {
    // Snapshot before Supabase runs: a session key present at load means not anonymous for this whole document,
    // even if getSession later discards an invalid / expired session and removes the key (fail closed).
    const storedNow = storageAuthState(windowStorage(w));
    const storedAtLoad =
      STORAGE_AUTH_AT_MODULE_LOAD && STORAGE_AUTH_AT_MODULE_LOAD.win === win ? worstAuth(STORAGE_AUTH_AT_MODULE_LOAD.state, storedNow) : storedNow;
    if (storedAtLoad === "signed-in") stopForSignIn();
    if (options.subscribeAuth) {
      try {
        unsubscribeAuth = options.subscribeAuth(stopForSignIn);
      } catch {
        unsubscribeAuth = null;
      }
    }
    if (signedInSeen) {
      lastBlock = "signed-in";
    } else if (storedAtLoad === "unknown") {
      auth = "unknown";
      lastBlock = "storage-unknown";
    } else if (options.resolveAuth) {
      auth = "pending";
      const timeoutMs = options.authTimeoutMs ?? AUTH_TIMEOUT_MS;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const timeout = new Promise<AuthState>((resolve) => {
        timer = setTimeout(() => resolve("unknown"), timeoutMs);
      });
      Promise.race([Promise.resolve().then(() => options.resolveAuth!()), timeout])
        .catch((): AuthState => "unknown")
        .then((state) => {
          if (timer) clearTimeout(timer);
          if (disposed || signedInSeen) return;
          if (state === "signed-in") {
            stopForSignIn();
            return;
          }
          // Anonymous only when getSession found nothing AND storage holds no session key.
          auth = state === "anonymous" && storageAuthState(windowStorage(w)) === "anonymous" ? "anonymous" : "unknown";
          maybeSendPageView();
        });
    } else {
      lastBlock = "auth-not-resolved";
    }
  }

  const controller: ConsentModeController = {
    current: () => consent,
    allowed: (purpose) => !signedInSeen && trackingAllowed(environment(), consent, purpose, tagsActive),
    shouldLoadGoogleTag: () => controller.allowed("analytics") || controller.allowed("marketing"),
    trackEvent: (name, params = {}) => {
      if (!controller.allowed("analytics")) return false;
      dataLayer.push({ event: name, ...params });
      return true;
    },
    markSignedIn: stopForSignIn,
    confirmCataloguePage,
    pageViewStatus: () => ({ auth, gtmLoaded, pageViewSent, lastBlock }),
    dispose: () => {
      disposed = true;
      w.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
      w.removeEventListener("storage", onStorage);
      unsubscribeAuth?.();
      if (w.__ispConsentMode === controller) delete w.__ispConsentMode;
    },
  };
  w.__ispConsentMode = controller;
  if (t1Enabled && typeof w.__ispCatalogueConfirmed === "string") {
    const early = w.__ispCatalogueConfirmed;
    delete w.__ispCatalogueConfirmed;
    confirmCataloguePage(early);
  }
  return controller;
}

/**
 * Called by the Product Detail / Collection pages after their catalogue lookup succeeded with public, published
 * content. `requestedPath` = location.pathname captured when the lookup started (stale results are ignored).
 * Does nothing while GOOGLE_TAGS_ACTIVE is false.
 */
export function confirmCataloguePageView(win: Window, requestedPath: string): boolean {
  const w = win as ConsentWindow;
  if (w.__ispConsentMode) return w.__ispConsentMode.confirmCataloguePage(requestedPath);
  if (requestedPath === w.location.pathname) w.__ispCatalogueConfirmed = requestedPath;
  return false;
}
