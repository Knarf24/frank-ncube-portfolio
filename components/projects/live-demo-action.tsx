import { linkClassName } from "@/components/projects/project-card";
import type { Project } from "@/lib/portfolio-types";

// "Try live demo" for a project with a public demo. While the demo is not
// ready (demo.enabled === false) it renders as a disabled button with a
// visible "Coming soon" status, so visitors are never sent to a page they
// cannot use yet.
export function LiveDemoAction({ project }: { project: Project }) {
  const demo = project.demo;
  if (!demo) return null;

  if (demo.enabled) {
    return (
      <a
        href={demo.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Try the ${project.title} live demo (opens in a new tab)`}
        className={linkClassName}
      >
        Try live demo <span aria-hidden="true" className="ml-1">↗</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      disabled
      aria-describedby={`${project.slug}-demo-status`}
      className="inline-flex min-h-11 cursor-not-allowed items-center gap-2 text-sm font-medium text-[var(--muted)]"
    >
      Try live demo
      <span
        id={`${project.slug}-demo-status`}
        className="rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]"
      >
        Coming soon
      </span>
    </button>
  );
}
