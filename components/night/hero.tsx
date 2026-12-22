import { Painting } from "@/components/night/painting";
import { Sketch } from "@/components/night/sketch";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="night-hero">
      <Painting name="hero" alt="" height={1355} sizes="(max-width: 760px) 280vw, 100vw" first />
      <div>
        <h1>Frank Ncube</h1>
        <p className="night-hero-role">Software and machine learning</p>
        <p>
          I started a WiFi company in Zimbabwe. Now I build tools that make
          predictions people can trust. Open to Summer 2027 internships.
        </p>
        <div className="night-actions">
          <a href="#work" className="night-button">
            See my best work <Sketch shape="button" />
          </a>
          <a href="#story" className="night-button" data-tone="web">
            Read my story <Sketch shape="button" />
          </a>
          <a href={siteConfig.projectHub} className="night-button" data-tone="cam">
            Open the project map <Sketch shape="button" />
          </a>
        </div>
      </div>
    </section>
  );
}
