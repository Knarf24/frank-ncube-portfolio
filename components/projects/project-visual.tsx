import type { Project } from "@/lib/portfolio-types";

type ProjectVisualProps = {
  slug: Project["slug"];
};

function StreetwiseVisual() {
  const steps = ["User context", "Intelligent matching", "Ranked recommendations"];

  return (
    <div className="relative flex h-full w-full items-center p-5 sm:p-7">
      <ol className="mx-auto grid w-full max-w-sm gap-5">
        {steps.map((step, index) => (
          <li
            key={step}
            className={`relative rounded-xl border px-4 py-3 text-center text-xs ${
              index === 1
                ? "border-[var(--accent-line)] bg-[var(--accent-soft)] text-[var(--text)]"
                : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--muted)]"
            }`}
          >
            {step}
            {index < steps.length - 1 ? (
              <span className="absolute -bottom-5 left-1/2 h-5 w-px -translate-x-1/2 bg-[var(--accent)] opacity-45" />
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ProjectVisual({ slug }: ProjectVisualProps) {
  return (
    <div
      aria-hidden="true"
      className="relative min-h-[250px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[radial-gradient(circle_at_50%_10%,var(--accent-soft),transparent_52%),var(--surface)]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(color-mix(in_srgb,var(--border)_32%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_srgb,var(--border)_32%,transparent)_1px,transparent_1px)] bg-[size:32px_32px] opacity-25" />
      <div className="relative h-full min-h-[250px]">
        {slug === "streetwise" ? <StreetwiseVisual /> : null}
      </div>
    </div>
  );
}
