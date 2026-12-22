"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

export type WorkItem = {
  key: string;
  title: string;
  href: string;
  category: string;
  date: string;
  summary: string;
  kind: "Case study" | "Live app";
  // Badge text when it should say more than the kind (e.g. "In development").
  label?: string;
  // Opens an outside site (such as a live demo) in a new tab instead of a page
  // on this site.
  external?: boolean;
  image?: { src: string; alt: string; objectPosition?: string } | null;
};

// One card in the "Selected work" grid: picture, title, category and
// date, and a chevron that expands a short summary in place. The picture and
// title open the project's own page.
function CardLink({
  item,
  children,
  ...props
}: {
  item: WorkItem;
  children: ReactNode;
  className?: string;
  tabIndex?: number;
  "aria-hidden"?: "true";
  "aria-label"?: string;
}) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={item.href} {...props}>
      {children}
    </Link>
  );
}

export function WorkCard({ item, visual }: { item: WorkItem; visual?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const summaryId = useId();

  return (
    <article
      data-work-kind={item.kind}
      className="group flex flex-col"
    >
      <CardLink
        item={item}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]"
      >
        {item.image ? (
          <Image
            src={item.image.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
            style={{ objectPosition: item.image.objectPosition ?? "50% 0%" }}
          />
        ) : visual ? (
          <span className="flex h-full items-center justify-center p-4">{visual}</span>
        ) : (
          <span className="flex h-full items-center justify-center bg-[image:var(--hub-gradient)] px-6 text-center text-xl font-semibold text-white">
            {item.title}
          </span>
        )}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-[rgba(17,24,39,0.82)] px-2 py-1 text-[0.7rem] font-semibold text-white">
          {item.kind === "Live app" ? (
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
          ) : null}
          {item.label ?? item.kind}
        </span>
      </CardLink>

      <div className="flex flex-1 flex-col pt-4">
        <h3 className="text-lg font-semibold leading-snug text-[var(--text)]">
          <CardLink
            item={item}
            aria-label={
              item.external
                ? `Try the ${item.title} live demo (opens in a new tab)`
                : item.kind === "Case study"
                  ? `Read the ${item.title} case study`
                  : `${item.title}: read more and try it`
            }
            className="hover:text-[var(--accent)]"
          >
            {item.title}
          </CardLink>
        </h3>

        <div className="mt-1 flex items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-x-4 text-sm text-[var(--muted)]" aria-label="Category and date">
            {[item.category, item.date].filter(Boolean).map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={summaryId}
            aria-label={open ? `Hide summary of ${item.title}` : `Show summary of ${item.title}`}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <ChevronDown
              aria-hidden="true"
              size={16}
              className={`transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        <div id={summaryId} hidden={!open} className="mt-2">
          <p className="text-sm leading-6 text-[var(--muted)]">{item.summary}</p>
          <CardLink
            item={item}
            tabIndex={-1}
            aria-hidden="true"
            className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            {item.external
              ? "Try the live demo"
              : item.kind === "Live app"
                ? "Read more and try it"
                : "Read the case study"}
            <span aria-hidden="true" className="ml-1">{item.external ? "↗" : "→"}</span>
          </CardLink>
        </div>
      </div>
    </article>
  );
}
