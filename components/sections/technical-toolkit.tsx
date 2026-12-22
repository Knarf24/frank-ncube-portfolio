import { Chapter } from "@/components/section-heading";
import { TechLogoIcon, techLogos } from "@/components/sections/tech-logos";
import { skillGroups } from "@/data/skills";

const rowClassName = "grid gap-x-8 gap-y-1.5 border-b border-[var(--border)] py-4 sm:grid-cols-[10.5rem_minmax(0,1fr)]";

export function TechnicalToolkit() {
  return (
    <Chapter title="Tools I build with">
      <div aria-hidden="true" className="flex flex-wrap gap-x-7 gap-y-5 pb-8">
        {techLogos.map((logo) => (
          <TechLogoIcon key={logo.name} path={logo.path} color="currentColor" className="h-6 w-auto text-[var(--muted)]" />
        ))}
      </div>
      <dl className="border-t border-[var(--border)]">
        {skillGroups.map((group) => (
          <div key={group.label} className={rowClassName}>
            <dt className="text-sm leading-6 text-[var(--muted)]">{group.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
        <div className={rowClassName}>
          <dt className="text-sm leading-6 text-[var(--muted)]">Currently deepening</dt>
          <dd>Python engineering · Machine learning · System design</dd>
        </div>
      </dl>
    </Chapter>
  );
}
