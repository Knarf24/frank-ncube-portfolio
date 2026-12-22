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

const secondaryLinkClassName = "journey-button-quiet max-sm:w-full max-sm:px-2";

export function Hero() {
  return (
    <section className="min-h-[100svh] px-4 pt-4 sm:px-5 sm:pt-[10svh] md:px-8">
      <div className="mx-auto w-full max-w-[var(--max-width)]">
        <div data-in-scene className="journey-card overflow-hidden sm:flex sm:max-w-[44rem]">
          <HeroPortrait />
          <div className="p-5 sm:p-8 lg:p-9">
            <h1 className="journey-display text-[clamp(2.25rem,4.2vw,3.25rem)] leading-[1.05]">
              Frank Ncube
            </h1>
            <p className="mt-3 text-base leading-7 sm:text-lg sm:leading-7">
              Computer Information Sciences student building{" "}
              <RotatingRole roles={roles} suffix="." />
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2.5 sm:mt-6 sm:flex sm:flex-wrap">
              <a href="#work" className="journey-button col-span-3 sm:w-full">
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

            <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[0.8125rem] text-[var(--muted)] sm:gap-x-4 sm:text-sm sm:mt-6">
              {profileItems.map((item) => (
                <li key={item} className="flex items-center gap-2 after:hidden">
                  {item === "Livingstone College" ? (
                    <Image
                      src="/logos/livingstone-college.png"
                      alt=""
                      aria-hidden="true"
                      width={48}
                      height={48}
                      className="h-5 w-5 object-contain"
                    />
                  ) : null}
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
