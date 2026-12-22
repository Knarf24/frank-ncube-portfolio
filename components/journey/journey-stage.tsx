"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const art = "/images/journey";

// Each painted scene starts at one section and fades in as that section
// arrives. The first scene is always there, so the page is complete without
// JavaScript.
const scenes = [
  { src: `${art}/savanna.webp`, from: "top" },
  { src: `${art}/carolina.webp`, from: "education" },
  { src: `${art}/forest.webp`, from: "treehouse" },
  { src: `${art}/station.webp`, from: "contact" },
] as const;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

// The scenery behind /classic: a train that stays in view while the world
// moves past it as you scroll, and a treehouse it travels through. Decorative
// only; every word and link is in the page itself.
export function JourneyStage() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-scene]"));
    const trees = Array.from(root.querySelectorAll<HTMLElement>("[data-tree]"));
    let frame = 0;

    const footerHeight = () => document.querySelector<HTMLElement>(".journey > footer")?.offsetHeight ?? 0;

    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const y = window.scrollY;
      const topOf = (id: string) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + y : 0;
      };
      const starts = scenes.map(({ from }) => (from === "top" ? 0 : topOf(from)));
      const end = document.documentElement.scrollHeight;

      layers.forEach((layer, i) => {
        // 0 when the section's top edge is at the bottom of the screen, 1 when
        // it has climbed halfway.
        const shown = i === 0 ? 1 : clamp((y + vh - starts[i]) / (vh * 0.5));
        const span = (starts[i + 1] ?? end) - starts[i];
        const across = clamp((y + vh - starts[i]) / (span + vh));
        layer.style.opacity = String(shown);
        layer.style.transform = still.matches ? "none" : `translate3d(${-10 * across}%,0,0)`;
      });

      const stop = document.getElementById("treehouse");
      if (stop) {
        const box = stop.getBoundingClientRect();
        // -1 while the stop is still below the screen, 0 while its card is
        // held in place, 1 once it has gone by.
        const arriving = clamp((vh - box.top) / vh);
        const leaving = clamp((vh - box.bottom) / vh);
        const held = clamp(-box.top / Math.max(1, box.height - vh));
        const x = (1 - arriving) * 100 - leaving * 130;
        trees.forEach((tree) => {
          tree.style.visibility = arriving > 0 && leaving < 1 ? "visible" : "hidden";
          tree.style.transform = `translate3d(${x}vw,0,0)`;
        });
        // The train runs on through the trunk while the stop is held.
        const reach = vw < 768 ? 70 : 34;
        const pull = still.matches ? 0.5 : held;
        root.style.setProperty("--train-x", `${reach * pull * (1 - leaving)}vw`);
      }
      // At the end of the line the track rises with the footer, so the train
      // pulls in above it.
      root.style.setProperty("--footer", `${Math.max(0, y + vh - (end - footerHeight()))}px`);
      root.style.setProperty("--rail-x", still.matches ? "0px" : `${-y * 0.9}px`);
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("load", queue);
    still.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("load", queue);
      still.removeEventListener("change", queue);
    };
  }, []);

  return (
    <div ref={stage} className="journey-stage" aria-hidden="true">
      {scenes.map(({ src }, i) => (
        <div key={src} data-scene className="journey-scene" style={{ opacity: i === 0 ? 1 : 0 }}>
          <Image
            src={src}
            alt=""
            fill
            sizes="(max-aspect-ratio: 16/9) 200vh, 112vw"
            priority={i === 0}
            loading={i === 0 ? undefined : "lazy"}
          />
        </div>
      ))}
      {/* The tunnel's back wall is behind the train, the trunk in front of it. */}
      <div data-tree className="journey-tree" style={{ visibility: "hidden" }}>
        <Image className="journey-tunnel" src={`${art}/tunnel.webp`} alt="" width={310} height={397} loading="lazy" />
      </div>
      <div className="journey-rail" />
      <div className="journey-train">
        <i />
        <i />
        <i />
        <Image src={`${art}/train.webp`} alt="" width={1900} height={311} sizes="(max-width: 767px) 150vw, 62vw" />
      </div>
      <div data-tree className="journey-tree" style={{ visibility: "hidden" }}>
        <Image src={`${art}/treehouse.webp`} alt="" width={1432} height={1957} sizes="(max-width: 767px) 110vw, 69vh" loading="lazy" />
        <span>Project Hub</span>
      </div>
    </div>
  );
}
