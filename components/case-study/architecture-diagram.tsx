import type { ArchitectureDiagram as Diagram } from "@/lib/portfolio-types";

type ArchitectureDiagramProps = {
  diagram: Diagram;
};

// A static architecture diagram in its dark version, to match the site, with
// a link to the interactive version.
export function ArchitectureDiagram({ diagram }: ArchitectureDiagramProps) {
  return (
    <figure className="max-w-2xl">
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        {/* An SVG gains nothing from the image optimizer. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={diagram.dark}
          alt={diagram.alt}
          width={diagram.width}
          height={diagram.height}
          loading="lazy"
          className="block h-auto w-full"
        />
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
