import { BUSINESS, ORDER_LINKS } from "@/lib/config";
import SectionHeading from "./SectionHeading";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400";

/** Supporting points shown beside the single ordering CTA. */
const POINTS = [
  {
    title: "Delivery to your door",
    body: "Hot from the smoker, with live rider tracking the whole way. Pop your postcode in to check your area.",
  },
  {
    title: "Collection from the kitchen",
    body: `Order ahead and pick it up yourself at ${BUSINESS.addressLine}.`,
  },
  {
    title: "Allergen info as you order",
    body: "Every dish carries its allergen details on the listing — check before you check out.",
  },
];

export default function OrderOptions() {
  return (
    <section id="order" aria-labelledby="order-heading" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          id="order-heading"
          eyebrow="Get it while it's smoking"
          title="How to order"
          sub={`Ordering is on ${ORDER_LINKS.ORDER_PLATFORM} — one tap and the parrilla is on its way.`}
        />

        <div className="mt-12 grid items-center gap-6 rounded-2xl border-2 border-ember-500 bg-char-900 p-6 shadow-xl shadow-ember-600/10 sm:p-8 md:grid-cols-[1fr_auto] md:gap-10">
          <ul className="grid gap-5 sm:grid-cols-3 md:gap-6">
            {POINTS.map((point) => (
              <li key={point.title}>
                <h3 className="font-display text-lg uppercase tracking-wide text-cream-50">
                  {point.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-cream-400">
                  {point.body}
                </p>
              </li>
            ))}
          </ul>

          <a
            href={ORDER_LINKS.ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex w-full items-center justify-center rounded-full bg-ember-500 px-8 py-4 text-lg font-bold text-char-950 shadow-lg shadow-ember-600/25 transition-colors hover:bg-ember-400 md:w-auto ${focusRing}`}
          >
            Order on {ORDER_LINKS.ORDER_PLATFORM}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <p className="mt-8 text-center text-sm text-cream-400">
          Collecting instead?{" "}
          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-sm font-semibold text-ember-400 transition-colors hover:text-ember-300 ${focusRing}`}
          >
            Get directions to the kitchen
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          in {BUSINESS.area}.
        </p>
      </div>
    </section>
  );
}
