import { MENU, formatPrice } from "@/lib/menu";
import OrderCTAs from "./OrderCTAs";
import SectionHeading from "./SectionHeading";

/** The full menu, with the same dish descriptions the apps show. */
export default function MenuSection() {
  return (
    <section
      id="full-menu"
      aria-labelledby="full-menu-heading"
      className="scroll-mt-20 border-t border-cream-50/10 bg-char-900/60"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          id="full-menu-heading"
          eyebrow="Take your pick"
          title="The full menu"
          sub="Everything coming off the fire — from half-rack ribs to Colombian empanadas and house-made sauces."
        />

        <div className="mt-12 grid items-start gap-x-10 gap-y-12 md:grid-cols-2">
          {MENU.map((category) => (
            <section key={category.id} aria-label={category.name}>
              <h3 className="font-display text-2xl uppercase tracking-wide text-ember-400">
                {category.name}
              </h3>
              {category.note ? (
                <p className="mt-1 text-xs text-cream-400">{category.note}</p>
              ) : null}
              <ul className="mt-5 space-y-5">
                {category.items.map((item) => (
                  <li key={item.name}>
                    <div className="flex items-baseline gap-2 text-sm">
                      <span className="font-semibold text-cream-100">
                        {item.name}
                        {item.note ? (
                          <span className="font-normal text-cream-400">
                            {" "}
                            · {item.note}
                          </span>
                        ) : null}
                      </span>
                      <span
                        aria-hidden
                        className="min-w-4 flex-1 border-b border-dotted border-cream-50/25"
                      />
                      <span className="font-semibold text-cream-50">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    {item.description ? (
                      <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-cream-400">
                        {item.description}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-cream-400">
          Prices shown are as listed on Deliveroo and can vary slightly on Uber
          Eats — the app you order in is the final word on price.
        </p>

        <div className="mt-6 flex flex-col items-center gap-4 rounded-2xl border border-ember-500/30 bg-char-900 p-6 text-center sm:p-8">
          <h3 className="font-display text-3xl uppercase tracking-wide text-cream-50">
            Hungry yet?
          </h3>
          <p className="max-w-md text-sm text-cream-400">
            Pick whichever app you already have — we&apos;re on both, cooking
            the same food over the same fire.
          </p>
          <OrderCTAs size="compact" justify="center" />
        </div>
      </div>
    </section>
  );
}
