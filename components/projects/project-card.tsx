import Image from "next/image";
import Link from "next/link";
import { ImageCaption, ImageLabel } from "@/components/projects/image-caption";
import { ProjectVisual } from "@/components/projects/project-visual";
import { LiveDemoAction } from "@/components/projects/live-demo-action";
import { getProjectNumber } from "@/lib/project-utils";
import type { Project } from "@/lib/portfolio-types";

type ProjectCardProps = {
  project: Project;
  variant: "flagship" | "standard";
};

export const linkClassName =
  "inline-flex min-h-11 items-center text-sm font-medium text-[var(--text)] underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:[outline-color:var(--accent)]";

export function liveLinkLabel(kind: Project["liveKind"]): string {
  if (kind === "demo") return "Live demo";
  if (kind === "app") return "Open project";
  return "Live project";
}

export function ProjectCard({ project, variant }: ProjectCardProps) {
  const isFlagship = variant === "flagship";

  return (
    <article
      data-project-variant={variant}
      className={`group rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] transition-[border-color,transform] motion-safe:hover:-translate-y-1 motion-safe:hover:border-[var(--accent-line)] sm:p-5 ${
        isFlagship
          ? "md:grid md:grid-cols-[1.05fr_.95fr] md:items-stretch md:gap-6 lg:p-7"
          : "flex h-full flex-col"
      }`}
    >
      <div className={isFlagship ? "order-2 mt-4 md:order-1 md:mt-0" : ""}>
        {project.cardImage ? (
          <>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)]">
            <Image
              src={project.cardImage.src}
              alt={project.cardImage.alt}
              fill
              sizes="(min-width: 1024px) 560px, (min-width: 768px) 45vw, 90vw"
              className="object-cover"
              style={{ objectPosition: project.cardImage.objectPosition }}
            />
          <ImageLabel caption={project.cardImage.caption} />
          </div>
          <ImageCaption caption={project.cardImage.caption} />
          </>
        ) : (
          <ProjectVisual slug={project.slug} />
        )}
      </div>

      <div
        className={`flex flex-1 flex-col ${
          isFlagship
            ? "order-1 px-1 pb-2 pt-2 md:order-2 md:px-2 md:py-4"
            : "px-1 pb-2 pt-6"
        }`}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          <span className="text-[var(--accent)]">
            {isFlagship ? "01" : String(getProjectNumber(project)).padStart(2, "0")}
          </span>
          <span>{project.statusLabel ?? project.status}</span>
        </div>

        <h3
          className={`mt-4 font-medium tracking-tight text-[var(--text)] ${
            isFlagship ? "text-4xl sm:text-5xl" : "text-3xl"
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-4 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
          {project.summary}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs text-[var(--muted)]"
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 pt-7">
          {project.caseStudyPage === false ? null : (
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`Read the ${project.title} case study`}
              className={linkClassName}
            >
              {project.caseStudyLinkLabel ?? "Case study"} <span aria-hidden="true" className="ml-1">→</span>
            </Link>
          )}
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
              aria-label={
                project.liveKind === "app"
                  ? `Open the ${project.title} application (opens in a new tab)`
                  : `View the live ${project.title} ${project.liveKind ?? "project"} (opens in a new tab)`
              }
              className={linkClassName}
            >
              {liveLinkLabel(project.liveKind)} <span aria-hidden="true" className="ml-1">↗</span>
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
      </div>
    </article>
  );
}
