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
import { DepartureStop, FlightStop } from "@/components/journey/journey-stops";
import { TreehouseStop } from "@/components/journey/treehouse-stop";
import "./journey.css";

export default function ClassicPortfolioPage() {
  return (
    <div className="journey flex flex-1 flex-col">
      <JourneyStage />
      <main id="top" className="flex-1">
        <Hero />
        <HeroStats />
        <DepartureStop />
        <Reveal><AboutSection /></Reveal>
        <FlightStop />
        <Reveal><EducationAchievements /></Reveal>
        <Reveal><ExperienceSection /></Reveal>
        <Reveal><TechnicalToolkit /></Reveal>
        <Reveal><SelectedWork /></Reveal>
        <TreehouseStop />
        <Reveal><ContactSection /></Reveal>
      </main>
      <SiteFooter />
    </div>
  );
}
