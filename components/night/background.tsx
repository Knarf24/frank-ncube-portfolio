import { Rule } from "@/components/night/sketch";
import { achievements } from "@/data/achievements";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { skillGroups } from "@/data/skills";

// Work, study and skills side by side, for a reader who is checking facts.
export function Background() {
  return (
    <section className="night-wrap night-section">
      <Rule />
      <h2>Work, study and skills</h2>
      <div className="night-columns">
        <div id="experience">
          <h3>Work</h3>
          <ol>
            {experience.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <small>{[item.organization, item.location].filter(Boolean).join(", ")}</small>
                <small>{item.period}</small>
                <p>{item.summary}</p>
              </li>
            ))}
          </ol>
        </div>
        <div id="education">
          <h3>Study</h3>
          <p>
            <strong>{education.institution}</strong>
            <small>{education.degree}</small>
            <small>
              {education.graduation}, GPA {education.gpa}
            </small>
          </p>
          <h4>Coursework</h4>
          <ul>
            {education.coursework.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
          <h4>Awards and training</h4>
          <ul>
            {achievements.map((achievement) => (
              <li key={achievement.title}>
                {achievement.title}
                <small>
                  {[achievement.issuer, achievement.status ?? achievement.year].filter(Boolean).join(", ")}
                </small>
              </li>
            ))}
          </ul>
        </div>
        <div id="skills">
          <h3>Skills</h3>
          <dl>
            {skillGroups.map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                <dd>{group.skills.join(", ")}</dd>
              </div>
            ))}
            <div>
              <dt>Currently deepening</dt>
              <dd>Python engineering, machine learning, system design</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
