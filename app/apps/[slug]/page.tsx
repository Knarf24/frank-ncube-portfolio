import Image from "next/image";
import Link from "next/link";
import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/case-study/architecture-diagram";
import { ArchitectureFlow } from "@/components/case-study/architecture-flow";
import { CaseStudySection } from "@/components/case-study/case-study-section";
import { EngineeringDecisions } from "@/components/case-study/engineering-decisions";
import { noBreakTerms } from "@/components/case-study/no-break-terms";
import { ProductWalkthrough } from "@/components/case-study/product-walkthrough";
import { GlanceStrip } from "@/components/case-study/project-glance";
import { ScopeLimits } from "@/components/case-study/scope-limits";
import { SiteFooter } from "@/components/sections/site-footer";
import { appCaseStudies } from "@/data/app-case-studies";
import { hubWriteups } from "@/data/hub-writeups";
import {
  getAdjacentHubProjects,
  getHubProject,
  getHubProjects,
  HUB_URL,
} from "@/lib/hub-projects";
import { pageMetadata } from "@/lib/page-metadata";

// Same refresh as the hub data, so a new hub app gets a page without a rebuild.
export const revalidate = 21600;
export const dynamicParams = true;

export function generateStaticParams() {
  return Object.keys(hubWriteups).map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/apps/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await props.params;
  const app = await getHubProject(slug);
  const writeup = hubWriteups[slug];
  const title = app?.title ?? slug;

  if (!app && !writeup) {
    return { title: "Project not found | Frank Ncube" };
  }

  return pageMetadata(
    {
      title: `${title} | Frank Ncube`,
      description: writeup?.overview ?? app?.description ?? "",
      path: `/apps/${slug}`,
    },
    parent,
  );
}

const linkClassName =
  "inline-flex min-h-11 items-center text-sm font-medium text-[var(--text)] underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:[outline-color:var(--accent)]";

const neighborClassName =
  "group flex min-h-11 flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-4 transition-[border-color] hover:border-[var(--accent-line)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--accent)]";

const sectionHeadingClassName =
  "text-xl font-medium tracking-tight text-[var(--text)] sm:text-2xl";

const bodyClassName =
  "text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8";

function yearOf(date: string): string {
  return date.match(/\d{4}/)?.[0] ?? date;
}

export default async function HubAppPage(props: PageProps<"/apps/[slug]">) {
  const { slug } = await props.params;
  const app = await getHubProject(slug);

  if (!app) {
    notFound();
  }

  const writeup = app.writeup;
  const study = appCaseStudies[slug];
  const adjacent = getAdjacentHubProjects(await getHubProjects(), slug);
  const stack = study?.stack ?? [];

  const glance = [
    ...(study?.glance ?? []),
    ...(app.date ? [{ label: "Year", value: yearOf(app.date) }] : []),
    { label: "Status", value: "Live" },
    ...(app.category ? [{ label: "Type", value: app.category }] : []),
    ...(stack.length > 0 ? [{ label: "Stack", value: stack.join(" · ") }] : []),
  ];

  return (
    <>
      <main className="flex-1 px-5 py-14 sm:py-20 md:px-8 md:py-24">
        <article className="mx-auto w-full max-w-[var(--max-width)]">
          <Link
            href="/#work"
            className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--accent)]"
          >
            <span aria-hidden="true" className="mr-1">←</span> Back to projects
          </Link>

          <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            Live app · Project Hub
          </p>
          <h1 className="mt-3 text-5xl font-semibold tracking-tight text-[var(--text)] md:text-7xl">
            {app.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
            {noBreakTerms(writeup?.overview ?? app.description)}
          </p>

          <GlanceStrip title={app.title} items={glance} />

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={app.demoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Try ${app.title} live (opens in a new tab)`}
              className="inline-flex min-h-11 items-center rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--on-accent)] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--accent)]"
            >
              Try it live <span aria-hidden="true" className="ml-1">↗</span>
            </a>
            <a
              href={app.codeUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${app.title} on GitHub (opens in a new tab)`}
              className={linkClassName}
            >
              GitHub <span aria-hidden="true" className="ml-1">↗</span>
            </a>
            <a
              href={HUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="See all apps on the Project Hub (opens in a new tab)"
              className={linkClassName}
            >
              Project Hub <span aria-hidden="true" className="ml-1">↗</span>
            </a>
          </div>

          {app.image ? (
            <figure className="mt-8 sm:mt-10">
              <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <Image
                  src={app.image}
                  alt={`Screenshot of ${app.title}`}
                  fill
                  priority
                  sizes="(min-width: 1280px) 1180px, (min-width: 768px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
                  className="object-cover object-top"
                />
              </div>
            </figure>
          ) : null}

          <div className="mt-14 space-y-12 sm:mt-16">
            {writeup ? (
              <>
                <CaseStudySection heading="Problem" body={[writeup.problem]} />

                <section className="max-w-2xl">
                  <h2 className={sectionHeadingClassName}>The system</h2>
                  <div className="mt-4 space-y-4">
                    {(study?.system ?? []).map((paragraph) => (
                      <p key={paragraph} className={bodyClassName}>
                        {noBreakTerms(paragraph)}
                      </p>
                    ))}
                    <p className={bodyClassName}>
                      Developed using {writeup.builtWith}.
                    </p>
                  </div>
                  <h3 className="mt-6 text-base font-medium text-[var(--text)]">
                    What it does
                  </h3>
                  <ul className="mt-3 space-y-3">
                    {writeup.features.map((feature) => (
                      <li key={feature} className={`flex gap-3 ${bodyClassName}`}>
                        <span aria-hidden="true" className="text-[var(--accent)]">
                          •
                        </span>
                        <span>{noBreakTerms(feature)}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {writeup.howItWorks ? (
                  <section className="max-w-2xl">
                    <h2 className={sectionHeadingClassName}>How it works</h2>
                    <ol className="mt-4 space-y-3">
                      {writeup.howItWorks.map((step, index) => (
                        <li key={step} className={`flex gap-3 ${bodyClassName}`}>
                          <span className="font-mono text-sm text-[var(--accent)]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span>{noBreakTerms(step)}</span>
                        </li>
                      ))}
                    </ol>
                  </section>
                ) : null}

                <ProductWalkthrough walkthrough={study?.walkthrough} />

                {study?.architecture ? (
                  <div>
                    <CaseStudySection
                      heading="Architecture"
                      body={[study.architecture.caption]}
                    />
                    <div className="mt-6 max-w-[var(--max-width)]">
                      {study.architecture.diagram ? (
                        <ArchitectureDiagram diagram={study.architecture.diagram} />
                      ) : (
                        <ArchitectureFlow labels={study.architecture.steps} />
                      )}
                    </div>
                  </div>
                ) : null}

                <EngineeringDecisions decisions={study?.decisions} />

                {study?.evidence ? (
                  <CaseStudySection
                    heading={study.evidence.heading}
                    body={study.evidence.body}
                    items={study.evidence.items}
                  />
                ) : null}

                {writeup.combines.length > 0 ? (
                  <section className="max-w-2xl">
                    <h2 className={sectionHeadingClassName}>Built by combining</h2>
                    <p className={`mt-4 ${bodyClassName}`}>
                      {writeup.combines.length} GeeksforGeeks Python projects, turned into one
                      app that solves a real problem:
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {writeup.combines.map((source) => (
                        <li
                          key={source}
                          className="rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-sm text-[var(--muted)]"
                        >
                          {source}
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : null}

                <ScopeLimits
                  limits={[
                    ...(study?.limits ?? []),
                    ...(writeup.note && !(study?.limits ?? []).includes(writeup.note)
                      ? [writeup.note]
                      : []),
                  ]}
                />
              </>
            ) : (
              <p className="max-w-2xl text-lg leading-8 text-[var(--text)]">
                {app.description}
              </p>
            )}
          </div>

          <footer className="mt-16 border-t border-[var(--border)] pt-8 sm:mt-20">
            {adjacent ? (
              <nav aria-label="More live apps" className="grid gap-3 sm:grid-cols-2">
                <Link href={`/apps/${adjacent.previous.slug}`} className={neighborClassName}>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                    <span aria-hidden="true">← </span>Previous app
                  </span>
                  <span className="mt-2 text-base font-medium text-[var(--text)]">
                    {adjacent.previous.title}
                  </span>
                </Link>
                <Link
                  href={`/apps/${adjacent.next.slug}`}
                  className={`${neighborClassName} sm:items-end sm:text-right`}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                    Next app<span aria-hidden="true"> →</span>
                  </span>
                  <span className="mt-2 text-base font-medium text-[var(--text)]">
                    {adjacent.next.title}
                  </span>
                </Link>
              </nav>
            ) : null}

            <div className="mt-5 flex flex-wrap items-center gap-x-6">
              <a
                href={app.demoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open the ${app.title} live demo (opens in a new tab)`}
                className={linkClassName}
              >
                Open the live demo <span aria-hidden="true" className="ml-1">↗</span>
              </a>
              <Link href="/projects" className={linkClassName}>
                All projects
              </Link>
              <a
                href={HUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="See all apps on the Project Hub (opens in a new tab)"
                className={linkClassName}
              >
                See all apps on the Project Hub <span aria-hidden="true" className="ml-1">↗</span>
              </a>
              <Link href="/#contact" className={linkClassName}>
                Contact me
              </Link>
            </div>
          </footer>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
