import Link from "next/link";
import { ProjectVisual } from "@/components/projects/project-visual";
import { WorkCard, type WorkItem } from "@/components/projects/work-card";
import { SectionHeading } from "@/components/section-heading";
import { getHubProjects, HUB_URL } from "@/lib/hub-projects";
import { etenMall } from "@/data/etenmall";
import { getFeaturedProjects } from "@/lib/project-utils";

// The homepage shows only the strongest work: two case studies, EtenMall
// (in development, with a public demo) and three live apps. The full catalogue
// lives on the Project Hub.
const SHOWCASE_CASE_STUDIES = ["shopaccess-ai", "horizon-desk"];
const SHOWCASE_APPS = ["potluck", "trafficflow", "security-watch"];
const SHOWCASE_SIZE = 6;

export async function SelectedWork() {
  const caseStudies = getFeaturedProjects().filter((project) =>
    SHOWCASE_CASE_STUDIES.includes(project.slug),
  );
  const allApps = await getHubProjects();
  // The chosen apps in the order above, topped up from the rest of the hub
  // if one of them is ever missing from the hub's data.
  const chosen = SHOWCASE_APPS.flatMap((slug) =>
    allApps.filter((app) => app.slug === slug),
  );
  const hubApps = [
    ...chosen,
    ...allApps.filter((app) => !SHOWCASE_APPS.includes(app.slug)),
  ].slice(0, Math.max(0, SHOWCASE_SIZE - caseStudies.length - 1));

  // EtenMall has no page on this site: its card opens the public demo when it
  // is enabled, and otherwise the project archive, where its card says
  // "Coming soon".
  const etenMallDemo = etenMall.demo?.enabled ? etenMall.demo.url : null;
  const etenMallItem: WorkItem = {
    key: etenMall.slug,
    title: etenMall.title,
    href: etenMallDemo ?? "/projects",
    external: Boolean(etenMallDemo),
    category: etenMall.categories[0] ?? "Project",
    date: String(etenMall.year),
    summary: etenMall.summary,
    kind: "Live app",
    label: etenMallDemo ? `Live demo · ${etenMall.status}` : etenMall.status,
    image: etenMall.cardImage
      ? {
          src: etenMall.cardImage.src,
          alt: etenMall.cardImage.alt,
          objectPosition: etenMall.cardImage.objectPosition,
        }
      : null,
  };

  const items: { item: WorkItem; slug?: string }[] = [
    ...caseStudies.map((project) => ({
      slug: project.cardImage ? undefined : project.slug,
      item: {
        key: project.slug,
        title: project.title,
        href: `/projects/${project.slug}`,
        category: project.categories[0] ?? "Project",
        date: String(project.year),
        summary: project.summary,
        kind: "Case study" as const,
        image: project.cardImage
          ? {
              src: project.cardImage.src,
              alt: project.cardImage.alt,
              objectPosition: project.cardImage.objectPosition,
            }
          : null,
      },
    })),
    { item: etenMallItem },
    ...hubApps.map((app) => ({
      item: {
        key: app.slug,
        title: app.title,
        href: `/apps/${app.slug}`,
        category: app.category,
        date: app.date,
        summary: app.writeup?.overview ?? app.description,
        kind: "Live app" as const,
        image: app.image ? { src: app.image, alt: "" } : null,
      },
    })),
  ];

  return (
    <section id="work" className="px-5 pb-14 pt-20 md:px-8 md:pb-20 md:pt-28">
      <div className="mx-auto w-full max-w-[var(--max-width)]">
        <SectionHeading
          title="Projects built around real problems."
          intro="Case studies and live apps. Open any one for the full write-up."
        />

        <div id="live-apps" className="mt-10 grid gap-x-7 gap-y-11 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ item, slug }) => (
            <WorkCard
              key={item.key}
              item={item}
              visual={slug ? <ProjectVisual slug={slug} /> : undefined}
            />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <a
            href={HUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="See all projects on the Project Hub (opens in a new tab)"
            className="journey-button"
          >
            See all projects
          </a>
          <Link href="/projects" className="journey-button-quiet">
            View all case studies
          </Link>
        </div>
      </div>
    </section>
  );
}
