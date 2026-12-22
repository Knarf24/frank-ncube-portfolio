import Link from "next/link";
import { Rule, Sketch } from "@/components/night/sketch";
import { WorkGrid } from "@/components/night/work-grid";

// The classic page shows only the strongest work. The full catalogue lives on
// the Project Hub.
export function SelectedWork() {
  return (
    <section id="work" className="night-wrap night-section">
      <Rule />
      <h2>Six projects to start with</h2>
      <p>Open any of them to see why I built it, what it does and where it falls short.</p>
      <WorkGrid />
      <div className="night-actions night-more">
        <Link href="/projects" className="night-button">
          View all case studies <Sketch shape="button" />
        </Link>
      </div>
    </section>
  );
}
