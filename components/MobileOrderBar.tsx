import { ORDER_LINKS } from "@/lib/config";

/**
 * Thumb-reach order bar, mobile only. Keeps the primary CTA one tap away
 * no matter how far the visitor has scrolled.
 */
export default function MobileOrderBar() {
  return (
    <nav
      aria-label="Quick order"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-cream-50/10 bg-char-950/95 backdrop-blur-md md:hidden"
    >
      <div className="flex items-center gap-2 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <a
          href={ORDER_LINKS.ORDER_DIRECT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center rounded-full bg-ember-500 px-4 py-3 text-sm font-bold text-char-950 transition-colors hover:bg-ember-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400"
        >
          Order direct · skip the fees
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a
          href="#order"
          aria-label="See all ordering options, including Deliveroo and Uber Eats"
          className="inline-flex items-center justify-center rounded-full border border-cream-50/25 px-4 py-3 text-sm font-semibold text-cream-200 transition-colors hover:border-ember-400/70 hover:text-ember-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400"
        >
          Apps
        </a>
      </div>
    </nav>
  );
}
