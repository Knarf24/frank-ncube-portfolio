import Link from "next/link";
import { Painting } from "@/components/night/painting";
import { Rule, Sketch } from "@/components/night/sketch";
import { districts, lights } from "@/data/project-map";
import { siteConfig } from "@/lib/site-config";

export function ProjectMap() {
  return (
    <section id="map" className="night-wrap night-section">
      <Rule />
      <h2>The project map</h2>
      <p>All {lights.length} projects, in four districts of one city. Pick a district to see what is in it.</p>
      <div className="night-panel night-map">
        <div>
          <Painting
            name="map"
            alt="An illustrated city at night with an observatory, a market, workshops and a campus"
            height={1355}
            sizes="(max-width: 760px) 160vw, 1170px"
          />
          {/* A shortcut for pointers. Keyboard and screen-reader users reach the
              same pages through the districts and "View all case studies". */}
          <div aria-hidden="true" className="night-lights">
            {lights.map((light) => (
              <Link
                key={light.title}
                href={light.href}
                prefetch={false}
                tabIndex={-1}
                data-tone={light.tone}
                style={{ left: `${light.x}%`, top: `${light.y}%` }}
              >
                <span>{light.title}</span>
              </Link>
            ))}
          </div>
          {districts.map((district) => (
            <a
              key={district.name}
              href={`${siteConfig.projectHub}${district.hash}`}
              className="night-district"
              data-tone={district.tone}
              data-side={district.x > 50 ? "right" : "left"}
              style={{ left: `${district.x}%`, top: `${district.y}%` }}
            >
              {district.name}
            </a>
          ))}
        </div>
        <Sketch />
      </div>
      <div className="night-actions night-more">
        <a href={siteConfig.projectHub} className="night-button" data-tone="cam">
          Open the project map <Sketch shape="button" />
        </a>
      </div>
    </section>
  );
}
