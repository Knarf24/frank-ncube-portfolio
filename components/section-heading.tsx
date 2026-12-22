import type { ReactNode } from "react";

// Every section on the classic page shares one frame: the heading in a left
// column and the content in a wide right column, lined up from sheet to sheet.
export function Chapter({
  id,
  title,
  intro,
  children,
}: {
  id?: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid w-full max-w-[var(--max-width)] gap-x-14 gap-y-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <SectionHeading title={title} intro={intro} />
        <div>{children}</div>
      </div>
    </section>
  );
}

export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="journey-display text-3xl leading-[1.15] text-[var(--text)] text-balance md:text-[2.125rem]">
        {title}
      </h2>
      {intro ? <p className="mt-3 text-base leading-7 text-[var(--muted)]">{intro}</p> : null}
    </div>
  );
}
