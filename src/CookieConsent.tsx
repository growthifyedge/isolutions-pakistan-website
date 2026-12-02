import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ACCEPT_ALL,
  CONSENT_OPEN_EVENT,
  REJECT_ALL,
  isStorefrontPath,
  readCookieConsent,
  saveCookieConsent,
  type ConsentChoice,
} from "./lib/cookieConsent";
import "./cookieConsent.css";

// Cookie Consent Banner + Preferences (Task M01, Owner-approved 2026-12-03). Rendered by the storefront Layout only.
// Records a choice; never loads analytics or marketing scripts.

const CATEGORIES = [
  {
    key: "essential",
    title: "Essential",
    text: "Needed for the site to work: your cart, checkout, order confirmation and this cookie choice. Always on.",
  },
  {
    key: "analytics",
    title: "Analytics",
    text: "Helps us understand how visitors use the site so we can improve it. Off unless you allow it.",
  },
  {
    key: "marketing",
    title: "Marketing",
    text: "Used to show relevant offers and measure advertising. Off unless you allow it.",
  },
] as const;

export function CookieConsent() {
  const enabled = typeof window !== "undefined" && isStorefrontPath(window.location.pathname);
  const [bannerOpen, setBannerOpen] = useState(() => enabled && readCookieConsent() === null);
  const [draft, setDraft] = useState<ConsentChoice>(() => {
    const saved = readCookieConsent();
    return saved ? { analytics: saved.analytics, marketing: saved.marketing } : REJECT_ALL;
  });
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bannerRef = useRef<HTMLElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const bannerTitleId = useId();

  const openPreferences = useCallback(() => {
    const saved = readCookieConsent();
    setDraft(saved ? { analytics: saved.analytics, marketing: saved.marketing } : REJECT_ALL);
    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const choose = (choice: ConsentChoice) => {
    saveCookieConsent(choice);
    setBannerOpen(false);
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  };

  // Footer "Cookie Settings" opens the dialog from anywhere on the storefront.
  useEffect(() => {
    if (!enabled) return;
    window.addEventListener(CONSENT_OPEN_EVENT, openPreferences);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, openPreferences);
  }, [enabled, openPreferences]);

  // While the banner is shown, reserve its height at the bottom of the page so it never hides content.
  useEffect(() => {
    const banner = bannerRef.current;
    if (!bannerOpen || !banner) return;
    const root = document.documentElement;
    const apply = () => root.style.setProperty("--cookie-banner-offset", `${Math.ceil(banner.getBoundingClientRect().height)}px`);
    apply();
    document.body.classList.add("cookie-banner-open");
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(apply);
    observer?.observe(banner);
    return () => {
      observer?.disconnect();
      document.body.classList.remove("cookie-banner-open");
      root.style.removeProperty("--cookie-banner-offset");
    };
  }, [bannerOpen]);

  if (!enabled) return null;

  return (
    <>
      {bannerOpen && (
        <section ref={bannerRef} className="cookie-banner" role="region" aria-labelledby={bannerTitleId}>
          <div className="cookie-banner-inner">
            <div className="cookie-banner-copy">
              <h2 id={bannerTitleId}>We value your privacy</h2>
              <p>
                We use essential cookies to run this store. With your permission we would also use analytics and marketing
                cookies. You can change your choice at any time from <strong>Cookie Settings</strong> in the footer.{" "}
                <a href="/privacy-policy">Privacy Policy</a>
              </p>
            </div>
            <div className="cookie-banner-actions">
              <button type="button" className="cookie-button" onClick={() => choose(REJECT_ALL)}>Reject All</button>
              <button type="button" className="cookie-button is-outline" onClick={openPreferences}>Manage Preferences</button>
              <button type="button" className="cookie-button" onClick={() => choose(ACCEPT_ALL)}>Accept All</button>
            </div>
          </div>
        </section>
      )}

      <dialog
        ref={dialogRef}
        className="cookie-preferences"
        aria-labelledby={titleId}
        onClose={() => returnFocusRef.current?.focus?.()}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <form
          className="cookie-preferences-panel"
          method="dialog"
          onSubmit={(event) => {
            event.preventDefault();
            choose(draft);
          }}
        >
          <header className="cookie-preferences-head">
            <h2 id={titleId}>Cookie Settings</h2>
            <button type="button" className="cookie-preferences-close" aria-label="Close cookie settings" onClick={() => dialogRef.current?.close()}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </header>
          <p className="cookie-preferences-intro">
            Choose which cookies we may use. Essential cookies are always on; analytics and marketing stay off unless you turn them on.
          </p>
          <ul className="cookie-categories">
            {CATEGORIES.map((category) => {
              const essential = category.key === "essential";
              const checked = essential ? true : draft[category.key];
              const inputId = `cookie-category-${category.key}`;
              return (
                <li className="cookie-category" key={category.key}>
                  <div>
                    <label htmlFor={inputId}>{category.title}</label>
                    <p id={`${inputId}-text`}>{category.text}</p>
                  </div>
                  <span className={`cookie-switch${essential ? " is-locked" : ""}`}>
                    <input
                      id={inputId}
                      type="checkbox"
                      role="switch"
                      checked={checked}
                      disabled={essential}
                      aria-describedby={`${inputId}-text`}
                      onChange={(event) => {
                        if (essential) return;
                        const value = event.currentTarget.checked;
                        setDraft((current) => ({ ...current, [category.key]: value }));
                      }}
                    />
                    <span aria-hidden="true" />
                    {essential && <em>Always on</em>}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="cookie-preferences-actions">
            <button type="button" className="cookie-button" onClick={() => choose(REJECT_ALL)}>Reject All</button>
            <button type="submit" className="cookie-button is-outline">Save Preferences</button>
            <button type="button" className="cookie-button" onClick={() => choose(ACCEPT_ALL)}>Accept All</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
