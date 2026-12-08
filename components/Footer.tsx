import { BUSINESS, OPENING_HOURS } from "@/lib/config";
import { CookieSettingsLink } from "./analytics/CookieBanner";
import { InstagramIcon, TikTokIcon } from "./Icons";
import OrderCTAs from "./OrderCTAs";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400";

const EXPLORE = [
  { label: "Menu highlights", href: "#menu" },
  { label: "Full menu", href: "#full-menu" },
  { label: "How to order", href: "#order" },
  { label: "Our story", href: "#about" },
  { label: "Delivery & collection", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    // Extra bottom padding on mobile clears the sticky order bar.
    <footer className="border-t border-cream-50/10 bg-char-900 pb-32 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="flex flex-col leading-none">
              <span className="font-display text-2xl uppercase tracking-wide text-cream-50">
                A La Parrilla
              </span>
              <span className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-ember-400">
                Kitchen<span className="text-parrilla-400"> · </span>Birmingham
              </span>
            </p>
            <p className="mt-4 text-sm text-cream-400">{BUSINESS.tagline}</p>
            <p className="mt-1 text-sm text-cream-400">{BUSINESS.addressLine}</p>
            <p className="mt-1 text-sm text-cream-400">{OPENING_HOURS.summary}</p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-cream-200 transition-colors hover:text-ember-300 ${focusRing}`}
              >
                <InstagramIcon className="size-4 text-ember-400" />
                {BUSINESS.instagramHandle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={BUSINESS.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-cream-200 transition-colors hover:text-ember-300 ${focusRing}`}
              >
                <TikTokIcon className="size-4 text-ember-400" />
                {BUSINESS.tiktokHandle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-cream-400">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`rounded-sm text-sm text-cream-200 transition-colors hover:text-ember-300 ${focusRing}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-cream-400">
              Hungry now?
            </h3>
            <OrderCTAs size="compact" layout="stack" className="mt-4" />
          </div>
        </div>

        <div className="mt-10 border-t border-cream-50/10 pt-6 text-xs leading-relaxed text-cream-400">
          <p>
            <strong className="font-semibold text-cream-200">Allergens:</strong>{" "}
            allergen information is available for every dish. If you have a
            food allergy or intolerance, please check the allergen details on
            Deliveroo or Uber Eats — or message us — before you place your
            order.
          </p>
          <p className="mt-3">
            © {year} {BUSINESS.name} · Delivery &amp; collection only ·{" "}
            {BUSINESS.addressLine}
          </p>
          <p className="mt-2">
            <CookieSettingsLink
              className={`cursor-pointer rounded-sm underline underline-offset-4 hover:opacity-80 ${focusRing}`}
            />
          </p>
          <p className="mt-2">
            Website by{" "}
            <a href="https://www.integrate-tech.co.uk" target="_blank" rel="noopener" className="underline underline-offset-4 hover:opacity-80">
              Integrate Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
