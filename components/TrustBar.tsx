import { BagIcon, FlameIcon, SparklesIcon, TagIcon } from "./Icons";

const POINTS = [
  {
    icon: FlameIcon,
    title: "Slow-smoked over real fire",
    sub: "Low and slow, no shortcuts",
  },
  {
    icon: SparklesIcon,
    title: "Fresh Colombian flavours",
    sub: "Chimichurri, guac & house sauces",
  },
  {
    icon: BagIcon,
    title: "Delivery & collection",
    sub: "Across Birmingham",
  },
  {
    icon: TagIcon,
    title: "Order direct & save",
    sub: "Skip the marketplace fees",
  },
];

export default function TrustBar() {
  return (
    <section
      aria-label="Why order from A La Parrilla"
      className="border-y border-cream-50/10 bg-char-900"
    >
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
        {POINTS.map(({ icon: Icon, title, sub }) => (
          <li key={title} className="flex items-start gap-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-ember-400" />
            <div>
              <p className="text-sm font-semibold text-cream-50">{title}</p>
              <p className="mt-0.5 text-xs text-cream-400">{sub}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
