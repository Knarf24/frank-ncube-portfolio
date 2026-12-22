"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { useEffect, useRef, useState } from "react";

const art = "/images/journey";

// The artwork is already compressed, in a full and a phone size, so it is
// served as it is instead of being resized again for every screen width.
const ready = ({ src, width }: ImageLoaderProps) =>
  width <= 1200 ? src.replace(".webp", "-small.webp") : src;

// One painted scene for each opening between the sheets, in page order. An
// opening names its scene with data-scene-from; the first scene is the top of
// the page.
const scenes = ["falls", "ocean", "carolina", "forest", "station"] as const;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => value * value * (3 - 2 * value);
const mix = (from: number, to: number, t: number) => from + (to - from) * t;

// The scenery of /classic, in three depths: the paintings at the back, the
// sheets of content sliding over them, and the train in its own lane in front.
// The train crosses the screen once over the whole page, so it also shows how
// far along the reader is. Everything follows the scroll position. Decorative
// only; every word and link is in the page itself.
export function JourneyStage() {
  const back = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
  // How far down the line the artwork has been asked for.
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const paintings = back.current;
    const lane = front.current;
    const page = paintings?.parentElement;
    if (!paintings || !lane || !page) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      const vw = document.documentElement.clientWidth;
      const y = window.scrollY;
      const set = (name: string, value: string) => page.style.setProperty(name, value);

      // The part of the screen no sheet covers. Only one opening is ever on
      // screen, because every sheet is taller than the screen.
      let top = 0;
      let bottom = vh;
      for (const sheet of page.querySelectorAll("[data-sheet]")) {
        const box = sheet.getBoundingClientRect();
        if (box.bottom <= 0 || box.top >= vh) continue;
        if (box.top <= 0) top = Math.max(top, box.bottom);
        else bottom = Math.min(bottom, box.top);
      }
      const open = Math.max(0, bottom - top);

      const openings = Array.from(page.querySelectorAll<HTMLElement>("[data-scene-from]"));
      const starts = [0, ...openings.map((el) => el.getBoundingClientRect().top + y)];
      let current = 0;
      starts.forEach((start, i) => {
        if (start < y + vh - 1) current = i;
      });
      // Ask for a scene's artwork a screen and a half before it is needed.
      setReached((now) => Math.max(now, starts.filter((start) => start < y + vh * 2.5).length - 1));
      paintings.querySelectorAll<HTMLElement>("[data-scene]").forEach((layer, i) => {
        layer.style.visibility = i === current && open > 0 ? "visible" : "hidden";
      });

      // The train grows into an open scene and is back to lane size before a
      // sheet's text can reach it.
      const small = lane.querySelector<HTMLElement>(".journey-train")!.offsetWidth;
      const phone = vw < 768;
      const large = small * (phone ? (scenes[current] === "forest" ? 1 : 1.3) : 1.55);
      const footer = page.querySelector("footer")?.getBoundingClientRect().top ?? vh;
      const lift = Math.max(0, vh - footer);
      const size = clamp((vh - top) / (vh * 0.6)) * clamp(1 - (vh - lift - bottom) / 90);
      const room = top > 0 || bottom < vh - lift ? size : 1;
      const width = mix(small, large, open > 0 ? smooth(room) : 0);

      // The trunk the train runs through, and the train's place on the line.
      const tree = paintings.querySelector<HTMLElement>(".journey-tree");
      const treeStop = openings.find((el) => el.dataset.sceneFrom === "forest");
      const margin = vw * 0.03;
      const tunnel = tree ? tree.offsetLeft + tree.offsetWidth * 0.38 : vw * 0.7;
      const far = vw - large - margin;
      const before = clamp((tunnel - large - margin * 1.4) / Math.max(1, far - margin));
      let along = 0;
      if (treeStop) {
        const from = treeStop.offsetTop;
        const until = from + treeStop.offsetHeight - vh;
        const end = document.documentElement.scrollHeight - vh;
        if (y < from) along = before * (y / from);
        else if (y < until) along = mix(before, 0.96, still.matches ? 0 : smooth((y - from) / (until - from)));
        else along = mix(0.96, 1, clamp((y - until) / Math.max(1, end - until)));
      }
      set("--train-x", `${mix(margin, vw - width - margin, along)}px`);
      set("--train-scale", String(width / small));
      set("--rail-x", still.matches ? "0px" : `${-y * 0.35}px`);
      set("--lift", `${lift}px`);

      // No track over the ocean: it goes down as the sheet before it leaves
      // and comes up with the sheet after it.
      const sea = scenes[current] === "ocean" && open > 0;
      const laneHeight = lane.offsetHeight;
      const ashore = sea ? Math.max(clamp((vh * 0.5 - (vh - top)) / (vh * 0.3)), clamp((vh - bottom) / laneHeight)) : 1;
      set("--sink", `${(1 - ashore) * laneHeight * 1.7}px`);

      const sky = paintings.querySelector<HTMLElement>("[data-sky]");
      const flight = openings.find((el) => el.dataset.sceneFrom === "ocean");
      if (sky && flight) {
        const box = flight.getBoundingClientRect();
        const trip = still.matches ? 0.5 : clamp((vh * 0.6 - box.top) / (box.height - vh * 0.2));
        sky.style.visibility = sea ? "visible" : "hidden";
        // Slows down in the middle of the screen, where it is worth looking at.
        const t = 2 * trip - 1;
        const across = (0.45 * t + 0.55 * t ** 3 + 1) / 2;
        set("--plane-x", `${mix(-60, 112, across)}vw`);
        set("--plane-y", `${12 * t * t}vh`);
        set("--plane-tilt", `${t * 7}deg`);
        set("--cloud-x", `${-trip * 40}vw`);
      }

      // Words in an open scene stay out of sight until they are clear of the
      // train, the plane, and the tree where the screen is too narrow for both.
      const trainTop = vh - lane.offsetHeight - (large - small) * 0.17;
      const plane = paintings.querySelector<HTMLElement>(".journey-plane");
      for (const words of page.querySelectorAll<HTMLElement>("[data-in-scene]")) {
        const box = words.getBoundingClientRect();
        let limit = trainTop;
        if (plane && words.closest("#flight")) limit = plane.offsetTop;
        if (tree && words.closest("#treehouse") && box.right > tree.offsetLeft + tree.offsetWidth * 0.12) {
          limit = tree.offsetTop + 40;
        }
        words.style.opacity = String(clamp((limit - box.bottom) / 24));
      }

      // The near side of the trunk is in front of the train, so it is trimmed
      // to the opening or it would show on top of the sheets.
      const trunk = lane.parentElement!.querySelector<HTMLElement>("[data-trunk]");
      if (trunk) {
        trunk.style.visibility = scenes[current] === "forest" && open > 0 ? "visible" : "hidden";
        trunk.style.clipPath = `inset(${top}px 0 ${vh - bottom}px)`;
      }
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
    added.observe(paintings, { childList: true, subtree: true });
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
    <>
      <div ref={back} className="journey-stage" aria-hidden="true">
        {scenes.map((name, i) => (
          <div key={name} data-scene={name} className="journey-scene" style={{ visibility: i === 0 ? "visible" : "hidden" }}>
            {i > reached ? null : name === "falls" ? (
              <div className="journey-falls">
                <Image loader={ready} src={`${art}/falls.webp`} alt="" fill sizes="(max-aspect-ratio: 1/1) 1200px, 100vw" priority />
                <div className="journey-water">
                  <i />
                  <i />
                </div>
                <i className="journey-mist" />
                <i className="journey-mist" />
                <i className="journey-mist" />
              </div>
            ) : (
              <Image loader={ready} src={`${art}/${name}.webp`} alt="" fill sizes="(max-aspect-ratio: 1/1) 1200px, 100vw" />
            )}
            {name === "ocean" && i <= reached ? (
              <div data-sky className="journey-sky">
                <div className="journey-plane">
                  <Image loader={ready} src={`${art}/plane.webp`} alt="" width={1446} height={403} sizes="(max-width: 767px) 800px, 58vw" />
                </div>
                <div className="journey-clouds" />
              </div>
            ) : null}
            {name === "forest" && i <= reached ? (
              <div className="journey-tree">
                <Image loader={ready} className="journey-tunnel" src={`${art}/tunnel.webp`} alt="" width={310} height={397} />
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div ref={front} className="journey-front" aria-hidden="true">
        <div className="journey-rail" />
        <div className="journey-train">
          <div>
            <i />
            <i />
            <i />
            <Image loader={ready} src={`${art}/train.webp`} alt="" width={1900} height={311} sizes="(max-width: 767px) 400px, 62vw" priority />
          </div>
        </div>
      </div>

      {reached >= scenes.indexOf("forest") ? (
        <div data-trunk className="journey-stage journey-trunk" aria-hidden="true" style={{ visibility: "hidden" }}>
          <div className="journey-tree">
            <Image loader={ready} src={`${art}/treehouse.webp`} alt="" width={1432} height={1957} sizes="(max-width: 767px) 110vw, 69vh" />
            <span>Project Hub</span>
          </div>
        </div>
      ) : null}
    </>
  );
}
