import { Background } from "@/components/night/background";
import { Contact } from "@/components/night/contact";
import { FactStrip, Intro } from "@/components/night/facts";
import { Hero } from "@/components/night/hero";
import { ProjectMap } from "@/components/night/project-map";
import { Story } from "@/components/night/story";
import { SelectedWork } from "@/components/projects/selected-work";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/sections/site-footer";

export default function ClassicPortfolioPage() {
  return (
    <>
      <main id="top" className="flex-1">
        <Hero />
        <FactStrip />
        <Reveal><Intro /></Reveal>
        <Reveal><SelectedWork /></Reveal>
        <Reveal><Story /></Reveal>
        <Reveal><ProjectMap /></Reveal>
        <Reveal><Background /></Reveal>
        <Reveal><Contact /></Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
