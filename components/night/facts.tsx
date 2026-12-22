import Image from "next/image";
import { Sketch } from "@/components/night/sketch";
import { education } from "@/data/education";
import { getHubProjects } from "@/lib/hub-projects";

const gpa = education.gpa.split(" ")[0];

// The live-app count comes from the Project Hub. When the hub can't be reached
// the count is left out instead of guessed.
async function countLiveApps() {
  return (await getHubProjects()).length;
}

// A strip of results that drifts past. It stops when pointed at, and stands
// still for visitors who prefer reduced motion. The copy that fills the loop is
// hidden from screen readers.
export async function FactStrip() {
  const live = await countLiveApps();
  const facts = [
    "24% less error than “same time last week”, on weeks the model had never seen",
    "100 to 200 households online with Frank WiFi",
    "4,412 unit tests pass on EtenMall",
    `A ${gpa} GPA at ${education.institution}`,
    ...(live > 0 ? [`${live} live apps, free to try`] : []),
    "Weekly stock calls: 54.4% right, and “always up” gets 54.1%",
  ];
  const run = facts.map((fact) => <li key={fact}>{fact}</li>);

  return (
    <div className="night-strip">
      <ul aria-label="Results in brief">{run}</ul>
      <ul aria-hidden="true">{run}</ul>
    </div>
  );
}

export async function Intro() {
  const live = await countLiveApps();
  const stats = [
    ...(live > 0 ? [{ value: `${live} apps`, label: "live today" }] : []),
    { value: `${gpa} GPA`, label: `graduating ${education.graduation}` },
    { value: "100 to 200", label: "households online" },
    { value: "3 hackathons", label: "two with a team" },
  ];

  return (
    <section id="about" className="night-wrap night-intro">
      <div className="night-portrait">
        <Image
          src="/images/frank-ncube-portrait-cutout.webp"
          alt="Portrait of Frank Ncube"
          width={1100}
          height={1000}
          sizes="340px"
        />
        <Sketch />
      </div>
      <div>
        <h2>Founder first, then engineer</h2>
        <p>
          I founded Frank WiFi in Gweru in May 2024. About 30 people work with me
          to keep it running, and I still fix the network from North Carolina.
        </p>
        <p>
          I’m studying Computer Information Sciences at {education.institution},
          and I want to become a machine learning scientist.
        </p>
        <dl className="night-stats">
          {stats.map((stat) => (
            <div key={stat.value}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
