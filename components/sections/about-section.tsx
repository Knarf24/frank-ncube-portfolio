import { Download } from "lucide-react";

const RESUME_PDF = "/resume/Frank_Dumoluhle_Ncube_Resume.pdf";

// Who I am, in one statement and one short paragraph. Ways to reach me are in
// the hero and in the contact section.
export function AboutSection() {
  return (
    <section id="about" className="px-5 pb-14 pt-20 md:px-8 md:pb-20 md:pt-32">
      <div className="mx-auto w-full max-w-[var(--max-width)]">
        <h2 className="journey-display max-w-[18ch] text-4xl leading-[1.08] text-balance sm:text-5xl lg:text-6xl">
          I build technology around real problems.
        </h2>
        <p className="mt-7 max-w-[60ch] text-lg leading-8 text-[var(--muted)]">
          I build software, AI systems, and digital products end to end, from
          client-facing projects to my own ventures. I like taking an idea from
          a rough concept to something people can actually use.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={RESUME_PDF} download="Frank_Dumoluhle_Ncube_Resume.pdf" className="journey-button">
            <Download aria-hidden="true" size={16} /> Download résumé
          </a>
          <a href="/resume" className="journey-button-quiet">Open résumé</a>
        </div>
      </div>
    </section>
  );
}
