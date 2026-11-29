import Link from "next/link";
import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { ArchitectureFlow } from "@/components/case-study/architecture-flow";
import { CaseStudyFooter } from "@/components/case-study/case-study-footer";
import { CaseStudySection } from "@/components/case-study/case-study-section";
import { ContributionSection } from "@/components/case-study/contribution-section";
import { EtenMallArchitecture } from "@/components/case-study/etenmall-architecture";
import { EventSection } from "@/components/case-study/event-section";
import { LiveDemoAction } from "@/components/projects/live-demo-action";
import { EngineeringDecisions } from "@/components/case-study/engineering-decisions";
import { noBreakTerms } from "@/components/case-study/no-break-terms";
import { ProductPreview } from "@/components/case-study/product-preview";
import { ProductWalkthrough } from "@/components/case-study/product-walkthrough";
import { ProjectGlance } from "@/components/case-study/project-glance";
import { VideoLink } from "@/components/case-study/video-link";
import { ScopeLimits } from "@/components/case-study/scope-limits";
import { pageMetadata } from "@/lib/page-metadata";
import { getCaseStudyProjects, getProjectBySlug } from "@/lib/project-utils";

const linkClassName =
  "inline-flex min-h-11 items-center text-sm font-medium text-[var(--text)] underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:[outline-color:var(--accent)]";

export function generateStaticParams() {
  return getCaseStudyProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);

  if (!project || project.caseStudyPage === false) {
    return { title: "Project not found | Frank Ncube" };
  }

  return pageMetadata(
    {
      title: `${project.title} | Frank Ncube`,
      description: project.summary,
      path: `/projects/${project.slug}`,
    },
    parent,
  );
}

export default async function ProjectCaseStudyPage(
  props: PageProps<"/projects/[slug]">,
) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);

  if (!project || project.caseStudyPage === false) {
    notFound();
  }

  return (
    <main className="flex-1 px-5 py-14 sm:py-20 md:px-8 md:py-24">
      <div className="mx-auto w-full max-w-[var(--max-width)]">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--accent)]"
        >
          <span aria-hidden="true" className="mr-1">←</span> Back to projects
        </Link>

        <h1 className="mt-8 text-5xl font-semibold tracking-tight text-[var(--text)] md:text-7xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
          {noBreakTerms(project.summary)}
        </p>

        <ProjectGlance project={project} />

        <div className="mt-4 flex flex-wrap items-center gap-x-6">
          <LiveDemoAction project={project} />
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
              className={linkClassName}
            >
              GitHub <span aria-hidden="true" className="ml-1">↗</span>
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View the live ${project.title} ${project.liveKind ?? "project"} (opens in a new tab)`}
              className={linkClassName}
            >
              {project.liveKind === "demo" ? "Live demo" : "Live project"} <span aria-hidden="true" className="ml-1">↗</span>
            </a>
          ) : null}
          {project.gatedDemoUrl ? (
            <a
              href={project.gatedDemoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Hosted demo (passphrase required) for ${project.title} (opens in a new tab)`}
              className={linkClassName}
            >
              Hosted demo (passphrase required) <span aria-hidden="true" className="ml-1">↗</span>
            </a>
          ) : null}
          {project.devpostUrl ? (
            <a
              href={project.devpostUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} on Devpost (opens in a new tab)`}
              className={linkClassName}
            >
              Devpost <span aria-hidden="true" className="ml-1">↗</span>
            </a>
          ) : null}
        </div>

        <VideoLink video={project.video} />

        <ProductPreview preview={project.preview} />

        <div className="mt-14 space-y-12 sm:mt-16">
          {project.caseStudy.map((section) => (
            <CaseStudySection
              key={section.heading}
              heading={section.heading}
              body={section.body}
              items={section.items}
            />
          ))}

          <ContributionSection contribution={project.contribution} />

          <EventSection event={project.event} />

          <ProductWalkthrough walkthrough={project.walkthrough} />

          {project.architecture ? (
            <div>
              <CaseStudySection
                heading="Architecture"
                body={[project.architecture.caption]}
              />
              <div className="mt-6 max-w-[var(--max-width)]">
                <ArchitectureFlow labels={project.architecture.steps} />
              </div>
              {project.architecture.visual === "etenmall" ? <EtenMallArchitecture /> : null}
            </div>
          ) : null}

          <EngineeringDecisions decisions={project.decisions} />
          {project.evidence ? (
            <CaseStudySection
              heading={project.evidence.heading}
              body={project.evidence.body}
              items={project.evidence.items}
            />
          ) : null}
          <ScopeLimits limits={project.limits} />
          {project.roadmap ? (
            <CaseStudySection
              heading="Future development roadmap"
              body={[
                "Planned work, not implemented functionality. Items and order may change.",
              ]}
              items={project.roadmap}
            />
          ) : null}
        </div>

        <CaseStudyFooter project={project} />
      </div>
    </main>
  );
}
