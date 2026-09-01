import { ORDER_PLATFORMS } from "@/lib/config";

/**
 * The ordering CTA cluster — one button per live app. Deliveroo leads,
 * since the on-site menu mirrors its listing.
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
  } inline-flex items-center justify-center rounded-full bg-ember-500 font-bold text-char-950 shadow-lg shadow-ember-600/25 transition-colors hover:bg-ember-400 ${focusRing}`;

  const secondary = `${
    isHero ? "px-6 py-4 text-base" : "px-5 py-3 text-sm"
  } inline-flex items-center justify-center rounded-full border border-cream-50/25 bg-char-900/70 font-semibold text-cream-50 backdrop-blur-sm transition-colors hover:border-ember-400/70 hover:text-ember-300 ${focusRing}`;

  return (
    <div className={`${wrapper} ${className}`}>
      {ORDER_PLATFORMS.map((platform, index) => (
        <a
          key={platform.id}
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className={index === 0 ? primary : secondary}
        >
          Order on {platform.name}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}
