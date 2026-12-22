import Image from "next/image";
import { HeroPortrait } from "@/components/hero/hero-portrait";
import { RotatingRole } from "@/components/hero/rotating-role";
import { siteConfig } from "@/lib/site-config";

const roles = ["software", "AI systems", "cloud tools", "digital products"];

const profileItems = [
  "Livingstone College",
  "Class of 2029",
  "Software · AI · Cloud",
];

const secondaryLinkClassName =
  "inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[var(--surface-elevated)] px-2 py-3 text-sm font-bold text-[var(--text)] shadow-[0_3px_0_rgba(0,0,0,0.25)] transition-transform hover:-translate-y-0.5 sm:w-auto sm:px-5";

export function Hero() {
  return (
    <section className="relative -mt-[4.5rem] px-4 pb-28 pt-[5.5rem] sm:px-5 sm:pt-28 md:px-8 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pb-[17vw] xl:pb-[15rem]">
      <div className="mx-auto grid w-full max-w-[var(--max-width)] items-end gap-4 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,24rem)] lg:gap-12">
        <div>
          <div className="journey-card max-w-[40rem] p-3.5 pt-5 sm:p-8">
            <h1 className="journey-display mb-2 whitespace-nowrap text-[clamp(2.5rem,12vw,4.5rem)] leading-none text-[#6d1620] sm:mb-4 lg:text-[clamp(4rem,5.8vw,5.25rem)]">
              Frank Ncube
            </h1>
            <p className="text-base leading-7 text-[var(--text)] sm:text-xl sm:leading-8">
              Computer Information Sciences student building{" "}
              <RotatingRole roles={roles} suffix="." />
            </p>
            <p className="mt-2 hidden text-base leading-7 text-[var(--muted)] sm:block">
              Open to internships. I take ideas from a rough concept to something
              people can use, and many of them are live for you to try.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2.5 sm:mt-6 sm:flex sm:flex-wrap sm:gap-3">
              <a
                href="#work"
                className="col-span-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-bold text-[var(--on-accent)] shadow-[0_3px_0_rgba(0,0,0,0.3)] transition-transform hover:-translate-y-0.5 sm:col-span-1"
              >
                View my work
              </a>
              <a href={siteConfig.github} className={secondaryLinkClassName}>
                GitHub
              </a>
              <a href={siteConfig.linkedin} className={secondaryLinkClassName}>
                LinkedIn
              </a>
              <a href="/resume" className={secondaryLinkClassName}>
                Resume
              </a>
            </div>

            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 border-t border-[var(--border)] pt-3 text-[0.8125rem] text-[var(--muted)] sm:mt-6 sm:gap-x-5 sm:pt-4 sm:text-sm">
              {profileItems.map((item) => (
                <li key={item} className="flex items-center gap-2 after:hidden">
                  {item === "Livingstone College" ? (
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white p-[3px] sm:h-6 sm:w-6">
                      <Image
                        src="/logos/livingstone-college.png"
                        alt=""
                        aria-hidden="true"
                        width={48}
                        height={48}
                        className="h-full w-full object-contain"
                      />
                    </span>
                  ) : null}
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[240px] sm:max-w-[340px] lg:mx-0 lg:max-w-none lg:self-stretch">
          <HeroPortrait />
        </div>
      </div>
    </section>
  );
}
