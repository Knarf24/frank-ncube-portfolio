import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/section-heading";

// "Work experience": one row of the departure board per role, newest first as
// in data/experience.ts.
export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 px-5 py-16 sm:py-24 md:px-8">
      <div className="mx-auto w-full max-w-[var(--max-width)]">
        <SectionHeading eyebrow="Career" title="Work experience" sign />

        <ol className="journey-board mt-6 divide-y divide-[var(--border)] px-6 sm:px-9">
          {experience.map((item) => (
            <li key={item.title} className="grid gap-x-8 gap-y-2 py-7 lg:grid-cols-[13rem_minmax(0,1fr)]">
              <div>
                <p className="text-base font-bold text-[var(--accent)]">{item.period}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{item.kind}</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--text)]">{item.title}</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {[item.organization, item.location].filter(Boolean).join(" · ")}
                </p>
                <p className="mt-3 max-w-[68ch] text-base leading-7 text-[var(--text)]">
                  {item.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
