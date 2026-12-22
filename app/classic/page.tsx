import { Hero } from "@/components/hero/hero";
import { HeroStats } from "@/components/hero/hero-stats";
import { SelectedWork } from "@/components/projects/selected-work";
import { AboutSection } from "@/components/sections/about-section";
import { EducationAchievements } from "@/components/sections/education-achievements";
import { ExperienceSection } from "@/components/sections/experience-section";
import { TechnicalToolkit } from "@/components/sections/technical-toolkit";
import { ContactSection } from "@/components/sections/contact-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { Reveal } from "@/components/reveal";
import { JourneyStage } from "@/components/journey/journey-stage";
import { CarolinaStop, DepartureStop, FlightStop, StationStop } from "@/components/journey/journey-stops";
import { Sheet } from "@/components/journey/sheet";
import { TreehouseStop } from "@/components/journey/treehouse-stop";
import "./journey.css";

// Scenery and reading take turns: an open scene, then a sheet with one topic
// after another, then the next scene.
export default function ClassicPortfolioPage() {
  return (
    <div className="journey flex flex-1 flex-col">
      <JourneyStage />
      <main id="top" className="flex-1">
        <Hero />
        <DepartureStop />
        <Sheet>
          <Reveal><AboutSection /></Reveal>
          <HeroStats />
        </Sheet>
        <FlightStop />
        <Sheet>
          <Reveal><EducationAchievements /></Reveal>
          <Reveal><ExperienceSection /></Reveal>
        </Sheet>
        <CarolinaStop />
        <Sheet>
          <Reveal><SelectedWork /></Reveal>
          <Reveal><TechnicalToolkit /></Reveal>
        </Sheet>
        <TreehouseStop />
        <Sheet night>
          <Reveal><ContactSection /></Reveal>
        </Sheet>
        <StationStop />
      </main>
      <SiteFooter />
    </div>
  );
}
