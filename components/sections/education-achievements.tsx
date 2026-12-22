import Image from "next/image";
import { achievements } from "@/data/achievements";
import { education } from "@/data/education";
import { Chapter } from "@/components/section-heading";

export function EducationAchievements() {
  return (
    <Chapter id="education" title="Education & achievements">
      <div className="flex items-start gap-5">
        <Image
          src="/logos/livingstone-college.png"
          alt=""
          aria-hidden="true"
          width={64}
          height={64}
          className="h-14 w-14 shrink-0 object-contain"
        />
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">{education.institution}</h3>
          <p className="mt-1 text-base text-[var(--muted)]">
            {education.degree} · {education.graduation} · GPA {education.gpa}
          </p>
        </div>
      </div>
      <ul aria-label="Relevant coursework" className="mt-6 grid gap-x-8 gap-y-2 text-base sm:grid-cols-2">
        {education.coursework.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>

      <h3 className="mt-12 text-lg font-semibold">Achievements</h3>
      <ul className="mt-3 grid gap-x-8 border-t border-[var(--border)] sm:grid-cols-2">
        {achievements.map((achievement) => (
          <li key={achievement.title} className="border-b border-[var(--border)] py-4">
            <p className="font-medium">{achievement.title}</p>
            <p className="mt-0.5 text-sm text-[var(--muted)]">
              {[achievement.issuer, achievement.status ?? achievement.year].filter(Boolean).join(" · ")}
            </p>
          </li>
        ))}
      </ul>
    </Chapter>
  );
}
