"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { Painting } from "@/components/night/painting";
import { Rule, Sketch } from "@/components/night/sketch";
import { story } from "@/data/story";
import { siteConfig } from "@/lib/site-config";

// Where each chapter's light sits on the painted line, in percent.
const lights = [
  [16.6, 27.5],
  [33, 16.5],
  [50, 12.5],
  [67, 19],
  [83.3, 44],
];

// Every chapter is in the page. With JavaScript, night.css shows one at a time;
// without it, they simply follow each other.
export function Story() {
  const [current, setCurrent] = useState(0);
  const chapters = useRef<HTMLDivElement>(null);

  // "Next" is hidden along with its chapter, so focus moves to the new title.
  function next(index: number) {
    setCurrent(index);
    requestAnimationFrame(() => {
      chapters.current?.querySelectorAll<HTMLElement>("h3")[index]?.focus({ preventScroll: true });
    });
  }

  return (
    <section id="story" className="night-wrap night-section">
      <Rule />
      <h2>One question, carried across an ocean</h2>
      <p>Follow the lights from left to right.</p>
      <div className="night-panel night-story">
        <div className="night-route">
          <Painting
            name="route"
            alt="A line of light crosses the ocean from a Zimbabwean town to an American college"
            height={1200}
            sizes="(max-width: 760px) 100vw, 1170px"
          />
          <div role="group" aria-label="Chapters">
            {story.map((chapter, index) => (
              <button
                key={chapter.light}
                type="button"
                style={{ "--x": `${lights[index][0]}%`, "--y": `${lights[index][1]}%` } as CSSProperties}
                aria-label={chapter.title}
                aria-current={index === current ? "step" : undefined}
                onClick={() => setCurrent(index)}
              >
                <span aria-hidden="true">{chapter.light}</span>
              </button>
            ))}
          </div>
        </div>
        <div ref={chapters}>
          {story.map((chapter, index) => (
            <article key={chapter.title} className="night-chapter" data-current={index === current ? "" : undefined}>
              <div>
                <h3 tabIndex={-1}>{chapter.title}</h3>
                {chapter.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {index < story.length - 1 ? (
                  <button type="button" className="night-button night-next" onClick={() => next(index + 1)}>
                    Next: {story[index + 1].title} <Sketch shape="button" />
                  </button>
                ) : (
                  <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="night-button">
                    Talk to me on LinkedIn <Sketch shape="button" />
                  </a>
                )}
              </div>
              {chapter.picture ? (
                <figure>
                  <Image src={chapter.picture.src} alt={chapter.picture.alt} width={960} height={600} sizes="(max-width: 760px) 90vw, 330px" />
                  <figcaption>{chapter.picture.caption}</figcaption>
                </figure>
              ) : null}
              {chapter.facts ? (
                <dl className="night-chapter-facts">
                  {chapter.facts.map((fact) => (
                    <div key={fact.value}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </article>
          ))}
        </div>
        <Sketch />
      </div>
    </section>
  );
}
