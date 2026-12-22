type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  // On the painted classic page a heading outside a card sits on its own sign.
  sign?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  sign = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} ${sign ? "journey-card journey-sign" : ""}`}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">{eyebrow}</p>
      <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl leading-[1.08] text-[var(--text)] text-balance md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-[var(--muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
