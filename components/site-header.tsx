import Link from "next/link";
import { MobileMenu } from "@/components/mobile-menu";
import { SectionNav } from "@/components/section-nav";
import { siteConfig } from "@/lib/site-config";

// One solid bar: name on the left, the train line in the middle with a stop for
// each section, and the Project Hub on the right. Content scrolls away behind it.
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)] px-5 text-[var(--text)] md:px-8">
      <div className="mx-auto flex h-16 max-w-[var(--max-width)] items-center justify-between gap-4">
        <Link
          href="/classic#top"
          className="inline-flex min-h-11 items-center font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight md:max-lg:hidden"
        >
          Frank Ncube
        </Link>

        <SectionNav />

        <a
          href={siteConfig.projectHub}
          target="_blank"
          rel="noreferrer"
          aria-label="Project Hub (opens in a new tab)"
          className="hidden min-h-11 items-center text-sm font-semibold text-[var(--accent)] underline-offset-4 hover:underline xl:inline-flex"
        >
          Project Hub <span aria-hidden="true" className="ml-1">↗</span>
        </a>

        <MobileMenu />
      </div>
    </header>
  );
}
