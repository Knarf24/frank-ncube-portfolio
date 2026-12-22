"use client";

import { BookOpen, FileText, Home, Map, Star } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site-config";

// [label, short label for phones, address, icon, section it marks on /classic]
const links = [
  ["Portfolio", "Home", "/classic#top", Home, "top"],
  ["Best work", "Work", "/classic#work", Star, "work"],
  ["My story", "Story", "/classic#story", BookOpen, "story"],
  ["Project map", "Map", siteConfig.projectHub, Map, ""],
  ["Résumé", "Résumé", "/resume", FileText, ""],
] as const;

export function SiteNav() {
  const pathname = usePathname();
  const [section, setSection] = useState("top");

  useEffect(() => {
    if (pathname !== "/classic") return;
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = "top";
      for (const [, , , , id] of links) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (id && id !== "top" && top !== undefined && top <= line) current = id;
      }
      setSection(current);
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
    <nav aria-label="Primary navigation">
      <ul>
        {links.map(([label, short, href, Icon, id]) => {
          const here = pathname === "/classic" ? id === section : pathname === href;
          return (
            <li key={label}>
              <Link href={href} aria-label={label} aria-current={here ? (id ? "true" : "page") : undefined}>
                <i aria-hidden="true">
                  <Icon size={19} strokeWidth={1.6} />
                </i>
                <span className="night-nav-long">{label}</span>
                <span className="night-nav-short">{short}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
