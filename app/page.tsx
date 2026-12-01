import { FrankOsTerminal, type TerminalProject } from "@/components/frank-os/terminal";
import { etenMall } from "@/data/etenmall";
import { getHubProjects, HUB_URL } from "@/lib/hub-projects";
import { getFeaturedProjects } from "@/lib/project-utils";
import { siteConfig } from "@/lib/site-config";

const SHOWCASE_CASE_STUDIES = ["shopaccess-ai", "triage360", "horizon-desk"];
const SHOWCASE_APPS = ["trafficflow", "security-watch"];

export default async function Home() {
  const caseStudies = getFeaturedProjects().filter((project) =>
    SHOWCASE_CASE_STUDIES.includes(project.slug),
  );
  const allApps = await getHubProjects();
  const chosen = SHOWCASE_APPS.flatMap((slug) =>
    allApps.filter((app) => app.slug === slug),
  );
  const hubApps = [
    ...chosen,
    ...allApps.filter((app) => !SHOWCASE_APPS.includes(app.slug)),
  ].slice(0, Math.max(0, 6 - caseStudies.length - 1));

  const featured: TerminalProject[] = [
    ...caseStudies.map((project) => ({
      title: project.title,
      summary: project.summary,
      href: `/projects/${project.slug}`,
      kind: "Case study",
      status: project.statusLabel ?? project.status,
    })),
    {
      title: etenMall.title,
      summary: etenMall.summary,
      href: etenMall.demo?.enabled ? etenMall.demo.url : "/projects",
      kind: "Live app",
      status: etenMall.status,
      external: Boolean(etenMall.demo?.enabled),
    },
    ...hubApps.map((app) => ({
      title: app.title,
      summary: app.writeup?.overview ?? app.description,
      href: `/apps/${app.slug}`,
      kind: "Project Hub app",
      status: app.category,
    })),
  ];

  return (
    <FrankOsTerminal
      projects={featured}
      location="United States"
      hubUrl={HUB_URL}
      githubUrl={siteConfig.github}
      linkedinUrl={siteConfig.linkedin}
      email={siteConfig.email}
      resumeUrl="/resume/Frank_Dumoluhle_Ncube_Resume.pdf"
    />
  );
}
