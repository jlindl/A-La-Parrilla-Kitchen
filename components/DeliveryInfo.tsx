import { BUSINESS, OPENING_HOURS } from "@/lib/config";
import {
  BagIcon,
  ClockIcon,
  InstagramIcon,
  MapPinIcon,
  TikTokIcon,
} from "./Icons";
import SectionHeading from "./SectionHeading";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400";

export default function DeliveryInfo() {
  return (
    <section
      id="contact"
      aria-labelledby="delivery-heading"
      className="scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          id="delivery-heading"
          eyebrow="Find us"
          title="Delivery & collection"
          sub={`We're a delivery and collection kitchen in ${BUSINESS.area} — no dine-in, just fire, smoke and food that travels.`}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {/* Opening hours lead — the question visitors arrive with. */}
          <div className="rounded-2xl border border-cream-50/10 bg-char-900 p-6 sm:p-8">
            <ClockIcon className="size-6 text-ember-400" />
            <h3 className="mt-4 text-lg font-bold text-cream-50">
              Opening hours
            </h3>
            <dl className="mt-3 space-y-2 text-sm">
              {OPENING_HOURS.display.map((row) => (
                <div key={row.days} className="flex flex-wrap justify-between gap-x-4">
                  <dt className="text-cream-400">{row.days}</dt>
                  <dd className="font-semibold text-cream-50">{row.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-cream-400">
              We cook late — the 3am close is the following morning.
            </p>
          </div>

          <div className="rounded-2xl border border-cream-50/10 bg-char-900 p-6 sm:p-8">
            <BagIcon className="size-6 text-ember-400" />
            <h3 className="mt-4 text-lg font-bold text-cream-50">Delivery</h3>
            <p className="mt-2 text-sm leading-relaxed text-cream-400">
              Hot from the smoker to your door — order through Deliveroo or
              Uber Eats and follow it the whole way. Delivery areas, times and
              fees vary a little by app and postcode, so pop yours in at
              checkout to check.
            </p>
          </div>

          <div className="rounded-2xl border border-cream-50/10 bg-char-900 p-6 sm:p-8">
            <MapPinIcon className="size-6 text-ember-400" />
            <h3 className="mt-4 text-lg font-bold text-cream-50">Collection</h3>
            <p className="mt-2 text-sm leading-relaxed text-cream-400">
              Order ahead and collect straight from the kitchen:
            </p>
            <p className="mt-3 font-semibold text-cream-50">
              {BUSINESS.addressLine}
            </p>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-2 inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-ember-400 transition-colors hover:text-ember-300 ${focusRing}`}
            >
              Get directions →<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-cream-400">
          <InstagramIcon className="size-4 shrink-0 text-ember-400" />
          <TikTokIcon className="size-4 shrink-0 text-ember-400" />
          <span>
            Questions? DM us on{" "}
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-sm font-semibold text-ember-400 transition-colors hover:text-ember-300 ${focusRing}`}
            >
              Instagram {BUSINESS.instagramHandle}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>{" "}
            or follow the smoke on{" "}
            <a
              href={BUSINESS.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-sm font-semibold text-ember-400 transition-colors hover:text-ember-300 ${focusRing}`}
            >
              TikTok {BUSINESS.tiktokHandle}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {BUSINESS.contactEmail ? (
              <>
                {" "}
                or email{" "}
                <a
                  href={`mailto:${BUSINESS.contactEmail}`}
                  className={`font-semibold text-ember-400 hover:text-ember-300 ${focusRing}`}
                >
                  {BUSINESS.contactEmail}
                </a>
              </>
            ) : null}
            {BUSINESS.phone ? <> or call {BUSINESS.phone}</> : null}
          </span>
        </p>
      </div>
    </section>
  );
}
