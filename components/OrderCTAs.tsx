import { ORDER_LINKS } from "@/lib/config";

/**
 * The ordering CTA cluster. One destination — the live Deliveroo store —
 * with a secondary link into the menu for people still browsing.
 */

type OrderCTAsProps = {
  /** "hero" = large stacked/inline buttons, "compact" = smaller row. */
  size?: "hero" | "compact";
  /** "row" wraps on wide screens; "stack" stays a column (footer). */
  layout?: "row" | "stack";
  justify?: "start" | "center";
  className?: string;
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400";

export default function OrderCTAs({
  size = "hero",
  layout = "row",
  justify = "start",
  className = "",
}: OrderCTAsProps) {
  const isHero = size === "hero";

  const wrapper =
    layout === "stack"
      ? "flex w-full flex-col gap-3"
      : `flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center ${
          justify === "center" ? "sm:justify-center" : ""
        }`;

  const primary = `${
    isHero ? "px-8 py-4 text-lg" : "px-6 py-3 text-base"
  } inline-flex items-center justify-center gap-2.5 rounded-full bg-ember-500 font-bold text-char-950 shadow-lg shadow-ember-600/25 transition-colors hover:bg-ember-400 ${focusRing}`;

  const secondary = `${
    isHero ? "px-6 py-4 text-base" : "px-5 py-3 text-sm"
  } inline-flex items-center justify-center rounded-full border border-cream-50/25 bg-char-900/70 font-semibold text-cream-50 backdrop-blur-sm transition-colors hover:border-ember-400/70 hover:text-ember-300 ${focusRing}`;

  return (
    <div className={`${wrapper} ${className}`}>
      <a
        href={ORDER_LINKS.ORDER_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={primary}
      >
        Order on {ORDER_LINKS.ORDER_PLATFORM}
        <span className="rounded-full bg-char-950/90 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-ember-300">
          ~30 mins
        </span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      <a href="#menu" className={secondary}>
        View the menu
      </a>
    </div>
  );
}
