import Image from "next/image";
import { IMAGES } from "@/lib/images";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-cream-50/10 bg-char-900/60"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-2 lg:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-cream-50/10 md:order-last md:aspect-[4/5]">
          <Image
            src={IMAGES.story.src}
            alt={IMAGES.story.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-5">
          <SectionHeading
            id="about-heading"
            eyebrow="Our story"
            title="Cooked over fire, like back home"
            align="left"
          />
          <p className="text-base text-cream-200 text-pretty">
            A La Parrilla started with a simple idea: cook the way it&apos;s
            done back home in Colombia — over real fire, with time, patience
            and plenty of smoke. From our kitchen in Vauxhall, we season
            brisket, pork belly and bondiola by hand and smoke them low and
            slow until they&apos;re tender enough to give up at the touch of a
            fork.
          </p>
          <p className="text-base text-cream-200 text-pretty">
            We&apos;re delivery and collection only, so every ounce of our
            energy goes into the food — generous portions, house-made sauces
            and Latin flavour that travels well. Follow the smoke.
          </p>
          <p className="mt-2">
            <span
              lang="es"
              className="font-display text-2xl uppercase tracking-wide text-ember-400"
            >
              &ldquo;Fuego lento, sabor grande.&rdquo;
            </span>
            <span className="mt-1 block text-sm text-cream-400">
              Slow fire, big flavour.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
