import { BUSINESS, ORDER_PLATFORMS } from "@/lib/config";
import SectionHeading from "./SectionHeading";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400";

export default function OrderOptions() {
  return (
    <section id="order" aria-labelledby="order-heading" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          id="order-heading"
          eyebrow="Get it while it's smoking"
          title="How to order"
          sub="Order on Deliveroo or Uber Eats — whichever app you already have. Same fire, same food, either way."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {ORDER_PLATFORMS.map((platform, index) => (
            <div
              key={platform.id}
              className={`flex flex-col gap-4 rounded-2xl bg-char-900 p-6 sm:p-8 ${
                index === 0
                  ? "border-2 border-ember-500 shadow-xl shadow-ember-600/10"
                  : "border border-cream-50/10"
              }`}
            >
              <h3 className="font-display text-2xl uppercase tracking-wide text-cream-50">
                {platform.name}
              </h3>
              <p className="flex-1 text-sm leading-relaxed text-cream-400">
                {platform.blurb}
              </p>
              <a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 font-bold transition-colors ${focusRing} ${
                  index === 0
                    ? "bg-ember-500 text-char-950 shadow-lg shadow-ember-600/25 hover:bg-ember-400"
                    : "border border-cream-50/25 bg-char-850 font-semibold text-cream-50 hover:border-ember-400/70 hover:text-ember-300"
                }`}
              >
                Order on {platform.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          ))}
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
