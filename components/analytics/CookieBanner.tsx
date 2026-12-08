"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CONSENT_KEY, setConsent, type ConsentChoice } from "@/lib/gtag";

/** Re-read the stored choice whenever setConsent() announces a change. */
function subscribe(onChange: () => void) {
  window.addEventListener("cookie-consent-change", onChange);
  return () => window.removeEventListener("cookie-consent-change", onChange);
}

/** The stored choice, or null when the visitor has not chosen yet. */
function readStoredChoice(): ConsentChoice | null {
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    return stored === "granted" || stored === "denied" ? stored : null;
  } catch {
    return null; /* storage blocked: ask every visit */
  }
}

const buttonClass =
  "flex-1 rounded-full border border-cream-50/40 px-4 py-2.5 text-sm font-bold text-cream-50 transition-colors hover:border-ember-400 hover:text-ember-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400";

/**
 * Cookie consent banner. Accept and Reject carry equal weight (ICO guidance),
 * so both buttons share one style. Google Analytics cookies are only set
 * after "Accept". The choice is stored in localStorage and the banner can be
 * reopened from the footer via the "cookie-consent-open" event.
 */
export default function CookieBanner() {
  // "pending" on the server and during hydration, so the banner never
  // appears in the static HTML or flashes for a visitor who already chose.
  const stored = useSyncExternalStore<ConsentChoice | "pending" | null>(
    subscribe,
    readStoredChoice,
    () => "pending",
  );
  // null follows the stored choice; true/false is set by this page view
  // (reopened from the footer, or closed after a choice).
  const [override, setOverride] = useState<boolean | null>(null);

  useEffect(() => {
    const reopen = () => setOverride(true);
    window.addEventListener("cookie-consent-open", reopen);
    return () => window.removeEventListener("cookie-consent-open", reopen);
  }, []);

  if (!(override ?? stored === null)) return null;

  const choose = (choice: ConsentChoice) => {
    setConsent(choice);
    setOverride(false);
  };

  return (
    // On mobile the banner sits above the sticky order bar.
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed inset-x-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[90] mx-auto max-w-md rounded-2xl border border-cream-50/15 bg-char-850 p-5 font-sans text-cream-50 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] md:inset-x-auto md:right-6 md:bottom-6"
    >
      <p className="text-sm leading-relaxed text-cream-200">
        We use cookies to see which pages help people find us. They are only
        set if you accept.
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => choose("denied")}
          className={buttonClass}
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className={buttonClass}
        >
          Accept
        </button>
      </div>
    </div>
  );
}

/** Small footer link that reopens the banner so visitors can change their mind. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("cookie-consent-open"))}
      className={className}
    >
      Cookie settings
    </button>
  );
}
