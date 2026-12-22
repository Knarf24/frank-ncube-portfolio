import Link from "next/link";
import { MobileMenu } from "@/components/mobile-menu";
import { SectionNav } from "@/components/section-nav";
import { siteConfig } from "@/lib/site-config";

// Name on the left, the train line in the middle with a stop for each section,
// and the Project Hub on the right. The colours are fixed so the header reads
// the same over every painted scene.
export function SiteHeader() {
  return (
    <header className="pointer-events-none sticky top-0 z-50">
      <div className="mx-auto flex max-w-[var(--max-width)] items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link
          href="/classic#top"
          className="pointer-events-auto inline-flex min-h-11 items-center gap-2.5 rounded-xl bg-[#fff5de] px-4 py-1.5 font-[family-name:var(--font-display)] text-lg text-[#6d1620] shadow-lg shadow-black/20 md:max-lg:hidden"
        >
          Frank Ncube
        </Link>

        <SectionNav />

        <a
          href={siteConfig.projectHub}
          target="_blank"
          rel="noreferrer"
          aria-label="Project Hub (opens in a new tab)"
          className="pointer-events-auto hidden min-h-11 items-center rounded-xl bg-[#a92a22] px-4 text-sm font-bold text-white shadow-lg shadow-black/20 transition-colors hover:bg-[#861d17] xl:inline-flex"
        >
          Project Hub <span aria-hidden="true" className="ml-1">↗</span>
        </a>

        <div className="pointer-events-auto md:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
