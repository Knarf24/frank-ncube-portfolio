import { experience } from "@/data/experience";
import { Chapter } from "@/components/section-heading";

// "Work experience": one row per role, newest first as in data/experience.ts.
export function ExperienceSection() {
  return (
    <Chapter id="experience" title="Work experience">
      <ol className="border-t border-[var(--border)]">
        {experience.map((item) => (
          <li key={item.title} className="grid gap-x-8 gap-y-3 border-b border-[var(--border)] py-8 sm:grid-cols-[10.5rem_minmax(0,1fr)]">
            <p className="text-sm leading-7 text-[var(--muted)]">{item.period}</p>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {[item.organization, item.location].filter(Boolean).join(" · ")}
              </p>
              <p className="mt-3 max-w-[60ch] text-base leading-7">{item.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}
