import type { ArchitectureDiagram as Diagram } from "@/lib/portfolio-types";

type ArchitectureDiagramProps = {
  diagram: Diagram;
};

// A static architecture diagram that follows the light or dark color scheme,
// with a link to the interactive version.
export function ArchitectureDiagram({ diagram }: ArchitectureDiagramProps) {
  return (
    <figure className="max-w-2xl">
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcSet={diagram.dark} />
          <img
            src={diagram.light}
            alt={diagram.alt}
            width={diagram.width}
            height={diagram.height}
            loading="lazy"
            className="block h-auto w-full"
          />
        </picture>
      </div>
      {diagram.interactive ? (
        <figcaption className="mt-3 text-sm text-[var(--muted)]">
          <a
            href={diagram.interactive}
            target="_blank"
            rel="noopener"
            className="font-medium text-[var(--accent)] underline-offset-4 hover:underline"
          >
            Open the interactive diagram
          </a>{" "}
          to click any box and see the code behind it.
        </figcaption>
      ) : null}
    </figure>
  );
}
