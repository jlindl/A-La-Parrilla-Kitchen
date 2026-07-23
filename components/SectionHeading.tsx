type SectionHeadingProps = {
  /** id for the h2, referenced by the section's aria-labelledby. */
  id: string;
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  id,
  eyebrow,
  title,
  sub,
  align = "center",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-ember-400">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-4xl uppercase leading-none tracking-wide text-cream-50 text-balance sm:text-5xl"
      >
        {title}
      </h2>
      {sub ? (
        <p className="max-w-2xl text-base text-cream-400 text-pretty sm:text-lg">
          {sub}
        </p>
      ) : null}
    </div>
  );
}
