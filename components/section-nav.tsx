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
    <nav aria-label="Primary navigation" className="hidden h-full max-lg:mx-auto md:block">
      <ul className="relative flex h-full items-stretch text-sm font-medium before:absolute before:inset-x-9 before:top-[1.55rem] before:h-px before:bg-[var(--border)]">
        {sectionLinks.map(([label, href, id]) => {
          const isActive = pathname === "/classic" && active === id;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "true" : undefined}
                className={`relative flex h-full flex-col items-center justify-end gap-1 px-2.5 pb-2.5 transition-colors hover:text-[var(--accent)] focus-visible:-outline-offset-2 lg:px-3.5 ${
                  isActive ? "text-[var(--accent)]" : "text-[var(--muted)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rounded-full border-2 ${isActive ? "border-[var(--accent)] bg-[var(--accent)]" : "border-[var(--muted)] bg-[var(--surface)]"}`}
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
