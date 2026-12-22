"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const sectionLinks = [
  ["Home", "/classic#top", "top"],
  ["About", "/classic#about", "about"],
  ["Education", "/classic#education", "education"],
  ["Experience", "/classic#experience", "experience"],
  ["Projects", "/classic#work", "work"],
  ["Treehouse", "/classic#treehouse", "treehouse"],
  ["Contact", "/classic#contact", "contact"],
] as const;

// The train line: one stop per section, filled in at the section in view.
export function SectionNav() {
  const pathname = usePathname();
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    if (pathname !== "/classic") return;
    const sections = sectionLinks
      .map(([, , id]) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = "top";
      for (const section of sections) {
        if (section.id === "top") continue;
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <nav
      aria-label="Primary navigation"
      className="pointer-events-auto hidden rounded-xl bg-[#fff5de] px-4 shadow-lg shadow-black/20 max-lg:mx-auto md:block"
    >
      <ul className="relative flex items-stretch text-sm font-semibold text-[#2b1a24] before:absolute before:inset-x-6 before:top-[0.8rem] before:h-1 before:rounded-full before:bg-[#dfc793]">
        {sectionLinks.map(([label, href, id]) => {
          const isActive = pathname === "/classic" && active === id;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "true" : undefined}
                className={`relative flex min-h-12 flex-col items-center justify-end gap-0.5 px-2.5 pb-1.5 pt-1 transition-colors hover:text-[#a92a22] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:[outline-color:#a92a22] lg:px-3 ${
                  isActive ? "text-[#a92a22]" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-4 w-4 rounded-full border-[3px] border-[#a92a22] ${isActive ? "bg-[#a92a22]" : "bg-[#fff5de]"}`}
                />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
