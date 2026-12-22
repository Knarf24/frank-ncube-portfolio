"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { useEffect, useRef, useState } from "react";

const art = "/images/journey";

// The artwork is already compressed, in a full and a phone size, so it is
// served as it is instead of being resized again for every screen width.
const ready = ({ src, width }: ImageLoaderProps) =>
  width <= 1200 ? src.replace(".webp", "-small.webp") : src;

// Each painted scene starts at one section and fades in as that section
// arrives. The first scene is always there, so the page is complete without
// JavaScript.
const scenes = [
  { name: "falls", from: "top" },
  { name: "savanna", from: "about" },
  { name: "ocean", from: "flight" },
  { name: "carolina", from: "education" },
  { name: "forest", from: "treehouse" },
  { name: "station", from: "contact" },
] as const;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => value * value * (3 - 2 * value);

// The scenery behind /classic: a train that leaves Victoria Falls, a plane that
// takes over for the ocean, and the train again to a treehouse and a station.
// Everything follows the scroll position. Decorative only; every word and link
// is in the page itself.
export function JourneyStage() {
  const stage = useRef<HTMLDivElement>(null);
  // How far down the line the artwork has been asked for.
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-scene]"));
    let frame = 0;

    const footerHeight = () => document.querySelector<HTMLElement>(".journey > footer")?.offsetHeight ?? 0;

    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const y = window.scrollY;
      // How far a held stop has come: arriving and leaving run 0 to 1 as it
      // enters and exits, held runs 0 to 1 while it fills the screen.
      const stopAt = (id: string) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        if (!box) return { arriving: 0, held: 0, leaving: 0 };
        return {
          arriving: clamp((vh - box.top) / vh),
          held: clamp(-box.top / Math.max(1, box.height - vh)),
          leaving: clamp((vh - box.bottom) / vh),
        };
      };
      const starts = scenes.map(({ from }) => {
        const el = from === "top" ? null : document.getElementById(from);
        return el ? el.getBoundingClientRect().top + y : 0;
      });
      const end = document.documentElement.scrollHeight;

      layers.forEach((layer, i) => {
        // 0 when the section's top edge is at the bottom of the screen, 1 when
        // it has climbed halfway.
        const shown = i === 0 ? 1 : clamp((y + vh - starts[i]) / (vh * 0.5));
        const covered = i < layers.length - 1 && y + vh - starts[i + 1] >= vh * 0.5;
        const span = (starts[i + 1] ?? end) - starts[i];
        const across = clamp((y + vh - starts[i]) / (span + vh));
        layer.style.opacity = String(shown);
        layer.style.visibility = shown === 0 || covered ? "hidden" : "visible";
        layer.style.transform = still.matches ? "none" : `translate3d(${-10 * across}%,0,0)`;
      });
      // Ask for a scene's artwork a screen and a half before it is needed.
      setReached((now) => Math.max(now, starts.filter((start) => start < y + vh * 2.5).length - 1));

      const falls = stopAt("departure");
      const flight = stopAt("flight");
      const tree = stopAt("treehouse");

      // The train pulls away from the falls, waits out the flight, then runs on
      // through the trunk of the treehouse.
      const reach = vw < 768 ? 70 : 34;
      const pull = still.matches
        ? 0.5 * Number(tree.arriving > 0)
        : Math.max(smooth(falls.held) * (1 - falls.leaving), tree.held * (1 - tree.leaving));
      root.style.setProperty("--train-x", `${reach * pull}vw`);
      const grounded = 1 - smooth(clamp(flight.arriving * 1.6)) + smooth(flight.leaving);
      root.style.setProperty("--sink", `${(1 - clamp(grounded)) * 40}vh`);

      const trees = root.querySelectorAll<HTMLElement>("[data-tree]");
      const treeX = (1 - tree.arriving) * 100 - tree.leaving * 130;
      trees.forEach((el) => {
        el.style.visibility = tree.arriving > 0 && tree.leaving < 1 ? "visible" : "hidden";
        el.style.transform = `translate3d(${treeX}vw,0,0)`;
      });

      const sky = root.querySelector<HTMLElement>("[data-sky]");
      if (sky) {
        const flying = flight.arriving > 0.25 && flight.leaving < 0.9;
        const trip = still.matches
          ? 0.5
          : (clamp((flight.arriving - 0.25) / 0.75) + flight.held * 2 + clamp(flight.leaving / 0.9)) / 4;
        sky.style.visibility = flying ? "visible" : "hidden";
        sky.style.opacity = String(Math.min(1, (flight.arriving - 0.25) * 4, (0.9 - flight.leaving) * 4));
        // Climbs in, levels out over the ocean, then noses down to land.
        root.style.setProperty("--plane-x", `${-75 + trip * 190}vw`);
        root.style.setProperty("--plane-y", `${22 * (2 * trip - 1) ** 2}vh`);
        root.style.setProperty("--plane-tilt", `${(trip - 0.5) * 22}deg`);
        root.style.setProperty("--cloud-x", `${-trip * 50}vw`);
      }

      // At the end of the line the track rises with the footer, so the train
      // pulls in above it.
      root.style.setProperty("--footer", `${Math.max(0, y + vh - (end - footerHeight()))}px`);
      root.style.setProperty("--rail-x", still.matches ? "0px" : `${-y * 0.9}px`);
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("load", queue);
    still.addEventListener("change", queue);
    // Artwork that has just been added needs placing.
    const added = new MutationObserver(queue);
    added.observe(root, { childList: true });
    return () => {
      cancelAnimationFrame(frame);
      added.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("load", queue);
      still.removeEventListener("change", queue);
    };
  }, []);

  return (
    <div ref={stage} className="journey-stage" aria-hidden="true">
      {scenes.map(({ name }, i) => (
        <div key={name} data-scene className="journey-scene" style={{ opacity: i === 0 ? 1 : 0 }}>
          {i > reached ? null : name === "falls" ? (
            <div className="journey-falls">
              <Image loader={ready} src={`${art}/falls.webp`} alt="" fill sizes="(max-aspect-ratio: 1/1) 1200px, 112vw" priority />
              <div className="journey-water">
                <i />
                <i />
              </div>
              <i className="journey-mist" />
              <i className="journey-mist" />
              <i className="journey-mist" />
            </div>
          ) : (
            <Image loader={ready} src={`${art}/${name}.webp`} alt="" fill sizes="(max-aspect-ratio: 1/1) 1200px, 112vw" />
          )}
        </div>
      ))}
      {reached >= 2 ? (
        <div data-sky className="journey-sky" style={{ visibility: "hidden" }}>
          <div className="journey-plane">
            <Image loader={ready} src={`${art}/plane.webp`} alt="" width={1446} height={403} sizes="(max-width: 767px) 800px, 58vw" />
          </div>
          <div className="journey-clouds" />
        </div>
      ) : null}
      {/* The tunnel's back wall is behind the train, the trunk in front of it. */}
      {reached >= 4 ? (
        <div data-tree className="journey-tree" style={{ visibility: "hidden" }}>
          <Image loader={ready} className="journey-tunnel" src={`${art}/tunnel.webp`} alt="" width={310} height={397} />
        </div>
      ) : null}
      <div className="journey-rail" />
      <div className="journey-train">
        <i />
        <i />
        <i />
        <Image loader={ready} src={`${art}/train.webp`} alt="" width={1900} height={311} sizes="(max-width: 767px) 150vw, 62vw" />
      </div>
      {reached >= 4 ? (
        <div data-tree className="journey-tree" style={{ visibility: "hidden" }}>
          <Image loader={ready} src={`${art}/treehouse.webp`} alt="" width={1432} height={1957} sizes="(max-width: 767px) 110vw, 69vh" />
          <span>Project Hub</span>
        </div>
      ) : null}
    </div>
  );
}
