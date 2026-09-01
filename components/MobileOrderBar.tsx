import { ORDER_PLATFORMS } from "@/lib/config";

/**
 * Thumb-reach order bar, mobile only. Both apps stay one tap away no
 * matter how far the visitor has scrolled.
 */
export default function MobileOrderBar() {
  return (
    <nav
      aria-label="Quick order"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-cream-50/10 bg-char-950/95 backdrop-blur-md md:hidden"
    >
      <div className="flex items-center gap-2 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {ORDER_PLATFORMS.map((platform, index) => (
          <a
            key={platform.id}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex flex-1 items-center justify-center rounded-full px-4 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400 ${
              index === 0
                ? "bg-ember-500 text-char-950 hover:bg-ember-400"
                : "border border-cream-50/25 font-semibold text-cream-200 hover:border-ember-400/70 hover:text-ember-300"
            }`}
          >
            {platform.name}
            <span className="sr-only"> — order (opens in a new tab)</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
