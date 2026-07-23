import { BUSINESS } from "@/lib/config";
import { ClockIcon, InstagramIcon, MapPinIcon } from "./Icons";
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

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-cream-50/10 bg-char-900 p-6 sm:p-8">
            <ClockIcon className="size-6 text-ember-400" />
            <h3 className="mt-4 text-lg font-bold text-cream-50">Delivery</h3>
            <p className="mt-2 text-sm leading-relaxed text-cream-400">
              Hot from the smoker to your door — order direct or through
              Deliveroo and Uber Eats. Delivery areas, times and fees vary a
              little by platform, so pop your postcode in at checkout to check
              yours.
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
