import { ORDER_LINKS } from "@/lib/config";

const NAV = [
  { label: "Menu", href: "#menu" },
  { label: "How to Order", href: "#order" },
  { label: "Contact", href: "#contact" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-cream-50/10 bg-char-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="A La Parrilla Kitchen — back to top"
          className={`flex flex-col leading-none ${focusRing}`}
        >
          <span className="font-display text-xl uppercase tracking-wide text-cream-50">
            A La Parrilla
          </span>
          <span className="text-[0.6rem] font-bold uppercase tracking-[0.3em] text-ember-400">
            Kitchen<span className="text-parrilla-400"> · </span>Birmingham
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold text-cream-200 transition-colors hover:text-ember-300 ${focusRing}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={ORDER_LINKS.ORDER_DIRECT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex shrink-0 items-center rounded-full bg-ember-500 px-5 py-2.5 text-sm font-bold text-char-950 transition-colors hover:bg-ember-400 ${focusRing}`}
        >
          Order Now
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </header>
  );
}
