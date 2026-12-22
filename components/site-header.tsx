import Link from "next/link";
import { Sketch } from "@/components/night/sketch";
import { SiteNav } from "@/components/site-nav";

export function SiteHeader() {
  return (
    <header className="night-header">
      <div className="night-wrap">
        <Link href="/classic#top" className="night-name" aria-label="Frank Ncube">
          Frank <span>Ncube</span>
        </Link>
        <SiteNav />
        <div className="night-header-line">
          <Sketch shape="line" />
        </div>
      </div>
    </header>
  );
}
