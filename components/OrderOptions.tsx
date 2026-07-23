import { ORDER_LINKS } from "@/lib/config";
import SectionHeading from "./SectionHeading";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400";

const secondaryButton = `inline-flex w-full items-center justify-center rounded-full border border-cream-50/25 bg-char-850 px-6 py-3.5 font-semibold text-cream-50 transition-colors hover:border-ember-400/70 hover:text-ember-300 ${focusRing}`;

export default function OrderOptions() {
  return (
    <section id="order" aria-labelledby="order-heading" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          id="order-heading"
          eyebrow="Get it while it's smoking"
          title="How to order"
          sub="Three ways to get the parrilla to your table. Ordering direct always gets you the best value."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {/* Order Direct — the primary route. */}
          <div className="relative flex flex-col gap-4 rounded-2xl border-2 border-ember-500 bg-char-900 p-6 pt-9 shadow-xl shadow-ember-600/10">
            <p className="absolute -top-3.5 left-6 rounded-full bg-ember-500 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-char-950">
              Best value
            </p>
            <h3 className="font-display text-2xl uppercase tracking-wide text-cream-50">
              Order direct
            </h3>
            <p className="flex-1 text-sm text-cream-400">
              Straight from our own kitchen site — skip the extra marketplace
              fees, and more of every pound goes into the food.
            </p>
            <a
              href={ORDER_LINKS.ORDER_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex w-full items-center justify-center rounded-full bg-ember-500 px-6 py-3.5 font-bold text-char-950 shadow-lg shadow-ember-600/25 transition-colors hover:bg-ember-400 ${focusRing}`}
            >
              Order direct &amp; save
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          {/* Deliveroo */}
          <div className="flex flex-col gap-4 rounded-2xl border border-cream-50/10 bg-char-900 p-6">
            <h3 className="font-display text-2xl uppercase tracking-wide text-cream-50">
              Deliveroo
            </h3>
            <p className="flex-1 text-sm text-cream-400">
              Already on Deliveroo? Find us there for delivery with live rider
              tracking.
            </p>
            <a
              href={ORDER_LINKS.DELIVEROO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              Order on Deliveroo
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          {/* Uber Eats */}
          <div className="flex flex-col gap-4 rounded-2xl border border-cream-50/10 bg-char-900 p-6">
            <h3 className="font-display text-2xl uppercase tracking-wide text-cream-50">
              Uber Eats
            </h3>
            <p className="flex-1 text-sm text-cream-400">
              Prefer Uber Eats? We&apos;re on there too — same fire, same
              flavour, straight through the app.
            </p>
            <a
              href={ORDER_LINKS.UBER_EATS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              Order on Uber Eats
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-cream-400">
          Same smokehouse food on every route — ordering direct just keeps it
          the best value.
        </p>
      </div>
    </section>
  );
}
