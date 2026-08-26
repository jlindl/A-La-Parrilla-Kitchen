import Image from "next/image";
import { ORDER_LINKS } from "@/lib/config";
import { IMAGES } from "@/lib/images";
import { HIGHLIGHTS, formatPrice } from "@/lib/menu";
import OrderCTAs from "./OrderCTAs";
import SectionHeading from "./SectionHeading";

export default function MenuHighlights() {
  return (
    <section id="menu" aria-labelledby="menu-heading" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          id="menu-heading"
          eyebrow="Straight from the smoker"
          title="Smokehouse favourites"
          sub="The plates Birmingham keeps coming back for — fire-cooked, generously portioned and built to travel."
        />

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((dish) => {
            const image = IMAGES[dish.image];
            return (
              <li key={dish.name}>
                <a
                  href={ORDER_LINKS.ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${dish.name}, ${formatPrice(dish.price)} — order on ${ORDER_LINKS.ORDER_PLATFORM} (opens in a new tab)`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream-50/10 bg-char-900 transition-colors hover:border-ember-500/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                    <span className="absolute right-3 top-3 rounded-full bg-char-950/85 px-3 py-1 text-sm font-bold text-cream-50 backdrop-blur-sm">
                      {formatPrice(dish.price)}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 p-4">
                    <h3 className="text-base font-bold text-cream-50">
                      {dish.name}
                    </h3>
                    <p className="text-sm text-cream-400">{dish.blurb}</p>
                    <span className="mt-auto pt-2 text-sm font-semibold text-ember-400 transition-colors group-hover:text-ember-300">
                      Order this →
                    </span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-cream-400">
            Seen something you like? It&apos;s two taps away.
          </p>
          <OrderCTAs size="compact" justify="center" />
        </div>
      </div>
    </section>
  );
}
