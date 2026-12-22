"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Sketch } from "@/components/night/sketch";
import { topWork, type TopWork } from "@/data/top-work";

const picture = (id: string) => `/images/night/work/${id}.webp`;

// Six cards. Each is a plain link to the project's case study, so it works
// without JavaScript and opens in a new tab as usual. A normal click opens a
// short summary on top of the page instead.
export function WorkGrid() {
  const [open, setOpen] = useState<TopWork | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!open || !dialog.current) return;
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }, [open]);

  function preview(event: MouseEvent, work: TopWork) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setOpen(work);
  }

  return (
    <>
      <div className="night-grid">
        {topWork.map((work) => (
          <Link
            key={work.id}
            href={work.caseStudy}
            prefetch={false}
            className="night-card"
            data-tone={work.tone}
            aria-label={`${work.title}: why I built it and what it does`}
            onClick={(event) => preview(event, work)}
          >
            <Image src={picture(work.id)} alt="" width={960} height={600} sizes="(max-width: 760px) 50vw, 400px" />
            <h3>{work.title}</h3>
            <span>{work.summary}</span>
            <strong>
              {work.results[0].value} {work.results[0].label}
            </strong>
            <Sketch />
          </Link>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="night-dialog"
        aria-labelledby="work-title"
        onClose={() => setOpen(null)}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        {open ? (
          <>
            <button type="button" className="night-close" aria-label="Close" onClick={() => dialog.current?.close()}>
              ×
            </button>
            <div className="night-dialog-body">
              <div>
                <Image src={picture(open.id)} alt="" width={960} height={600} sizes="(max-width: 760px) 95vw, 520px" />
                <dl className="night-results">
                  {open.results.map((result) => (
                    <div key={result.label}>
                      <dt>{result.label}</dt>
                      <dd>{result.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h2 id="work-title">{open.title}</h2>
                <p>{open.summary}</p>
                <h3>Why I built it</h3>
                <p>{open.why}</p>
                <h3>What it does</h3>
                <ul>
                  {open.does.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <h3>What to know</h3>
                <p>{open.note}</p>
                <p className="night-stack">{open.stack}</p>
                <div className="night-actions">
                  <Link href={open.caseStudy} className="night-plain-button" data-main={open.demo ? undefined : true}>
                    Case study
                  </Link>
                  {open.demo ? (
                    <a href={open.demo.href} target="_blank" rel="noreferrer" className="night-plain-button" data-main>
                      {open.demo.label}
                    </a>
                  ) : null}
                  {open.code ? (
                    <a href={open.code.href} target="_blank" rel="noreferrer" className="night-plain-button">
                      {open.code.label}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </>
        ) : null}
      </dialog>
    </>
  );
}
