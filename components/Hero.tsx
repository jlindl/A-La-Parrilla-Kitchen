import Image from "next/image";
import OrderCTAs from "./OrderCTAs";
import { IMAGES } from "@/lib/images";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={IMAGES.hero.src}
          alt={IMAGES.hero.alt}
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        {/* Darkening gradient keeps text at WCAG AA over the photo. The real
            product shots are lit bright on a pale background, so this scrim
            runs heavier than a moody stock photo would need. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-char-950 via-char-950/85 to-char-950/60"
        />
        {/* Soft ember glow. */}
        <div
          aria-hidden
          className="absolute -bottom-28 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-ember-500/20 blur-[110px] motion-safe:animate-ember"
        />
      </div>

      <div className="mx-auto flex min-h-[88svh] max-w-6xl flex-col justify-end gap-6 px-4 pb-14 pt-36 sm:px-6 lg:px-8 lg:pb-20">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-ember-300">
          Colombian &amp; Latin American smokehouse · Birmingham
        </p>
        <h1
          id="hero-heading"
          className="max-w-3xl font-display text-5xl uppercase leading-none tracking-wide text-cream-50 text-balance sm:text-6xl lg:text-7xl"
        >
          Real fire. Real smoke.{" "}
          <span className="text-ember-400">Colombian soul.</span>
        </h1>
        <p className="max-w-xl text-lg text-cream-200 text-pretty">
          Brisket, pork belly, birria and empanadas — smoked low and slow over
          real fire, then straight to your door. Delivery &amp; collection only.
        </p>
        <OrderCTAs size="hero" />
        <p className="text-sm font-medium text-cream-400">
          Delivery in ~30 mins · Collection from the kitchen in B7
        </p>
      </div>
    </section>
  );
}
