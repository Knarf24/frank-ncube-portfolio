"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { achievements } from "@/data/achievements";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { BlockBanner } from "./block-banner";

export type TerminalProject = {
  title: string;
  summary: string;
  href: string;
  kind: string;
  status?: string;
  external?: boolean;
  codeUrl?: string;
};

type Props = {
  projects: TerminalProject[];
  location: string;
  hubUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  resumeUrl: string;
};

type Entry = { command: string; output: ReactNode };

const commandHelp = [
  ["about", "About Frank and his background"],
  ["projects", "View six selected projects"],
  ["hub", "Explore the complete Project Hub catalogue"],
  ["experience", "Professional and entrepreneurial experience"],
  ["education", "Academic background"],
  ["skills", "Technical skills and tools"],
  ["certifications", "Certifications and programs"],
  ["resume", "Open or download the résumé"],
  ["contact", "Contact and professional links"],
  ["classic", "Open the traditional portfolio"],
  ["clear", "Clear the terminal"],
];


export function FrankOsTerminal({
  projects,
  location,
  hubUrl,
  githubUrl,
  linkedinUrl,
  email,
  resumeUrl,
}: Props) {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [entries]);

  function runCommand(raw: string) {
    const command = raw.trim().toLowerCase().replace(/\s+/g, " ");
    if (!command) return;
    setHistory((current) => [...current, raw.trim()]);
    setHistoryIndex(-1);
    setInput("");

    if (command === "clear" || command === "cls") {
      setEntries([]);
      return;
    }

    let output: ReactNode;
    switch (command) {
      case "help":
      case "commands":
        output = (
          <div className="frank-os-help">
            <p className="frank-os-green">FRANK.OS — AVAILABLE COMMANDS</p>
            <div className="frank-os-command-table">
              {commandHelp.map(([name, description]) => (
                <div className="frank-os-command-row" key={name}>
                  <button type="button" onClick={() => runCommand(name)}>{name}</button>
                  <span>{description}</span>
                </div>
              ))}
            </div>
            <p className="frank-os-muted">Tip: select a command or type it at the prompt. Use ↑ and ↓ to browse command history.</p>
          </div>
        );
        break;
      case "whoami":
      case "about":
        output = (
          <div className="frank-os-output">
            <p className="frank-os-green">Frank Ncube — Computer Information Sciences student</p>
            <p>Building practical software products, AI systems and web experiences.</p>
            <p className="frank-os-muted">Focus areas: software engineering · AI · cloud · product development</p>
            <p>Based in {location}.</p>
          </div>
        );
        break;
      case "projects":
      case "projects --featured":
        output = (
          <div className="frank-os-output">
            <p className="frank-os-green">SELECTED WORK ({projects.length})</p>
            <p className="frank-os-muted">A curated selection. Open a case study or project page to explore the details.</p>
            <div className="frank-os-project-list">
              {projects.map((project, index) => (
                <div className="frank-os-project" key={project.title}>
                  <div className="frank-os-project-main">
                    <span className="frank-os-project-number">{String(index + 1).padStart(2, "0")}.</span>
                    <div>
                      <a href={project.href} target={project.external ? "_blank" : undefined} rel={project.external ? "noreferrer" : undefined}>{project.title}</a>
                      <p>{project.summary}</p>
                      <span className="frank-os-tag">{project.status ?? project.kind}</span>
                    </div>
                  </div>
                  <span className="frank-os-project-kind">{project.kind}</span>
                </div>
              ))}
            </div>
            <p className="frank-os-hint">Want to see more? Type <button type="button" onClick={() => runCommand("hub")}>hub</button> to open the full Project Hub.</p>
          </div>
        );
        break;
      case "hub":
      case "projects --all":
      case "all projects":
        output = (
          <div className="frank-os-output">
            <p className="frank-os-green">PROJECT HUB</p>
            <p>The complete, growing catalogue of projects and deployed applications is maintained separately.</p>
            <a className="frank-os-action" href={hubUrl} target="_blank" rel="noreferrer">Open Project Hub ↗</a>
          </div>
        );
        break;
      case "experience":
        output = (
          <div className="frank-os-output">
            <p className="frank-os-green">EXPERIENCE</p>
            {experience.map((item) => (
              <div className="frank-os-data-item" key={item.title}>
                <p><strong>{item.title}</strong> · {item.organization} · {item.period}</p>
                {item.location ? <p className="frank-os-muted">{item.location}</p> : null}
                <p>{item.summary}</p>
              </div>
            ))}
          </div>
        );
        break;
      case "education":
        output = (
          <div className="frank-os-output">
            <p className="frank-os-green">EDUCATION</p>
            <p><strong>{education.institution}</strong></p>
            <p>{education.degree} · Expected {education.graduation}</p>
            <p>GPA: {education.gpa}</p>
            <p>Coursework: {education.coursework.join(" · ")}</p>
          </div>
        );
        break;
      case "skills":
        output = (
          <div className="frank-os-output">
            <p className="frank-os-green">TECHNICAL SKILLS</p>
            {skillGroups.map((group) => (
              <p key={group.label}><strong>{group.label}:</strong> {group.skills.join(" · ")}</p>
            ))}
          </div>
        );
        break;
      case "certifications":
        output = (
          <div className="frank-os-output">
            <p className="frank-os-green">CERTIFICATIONS & ACHIEVEMENTS</p>
            {achievements.map((item) => (
              <p key={item.title}><strong>{item.title}</strong> · {item.issuer} · {item.status ?? item.year}</p>
            ))}
          </div>
        );
        break;
      case "resume":
        output = (
          <div className="frank-os-output">
            <p className="frank-os-green">RÉSUMÉ</p>
            <p>View or download the current résumé PDF.</p>
            <a className="frank-os-action" href={resumeUrl} target="_blank" rel="noreferrer">Open résumé ↗</a>
            <a className="frank-os-action" href={resumeUrl} download>Download PDF ↓</a>
          </div>
        );
        break;
      case "contact":
        output = (
          <div className="frank-os-output">
            <p className="frank-os-green">CONTACT</p>
            <p>Email: <a href={`mailto:${email}`}>{email}</a></p>
            <p>GitHub: <a href={githubUrl} target="_blank" rel="noreferrer">github.com/Knarf24 ↗</a></p>
            <p>LinkedIn: <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn profile ↗</a></p>
          </div>
        );
        break;
      case "classic":
        router.push("/classic");
        return;
      default:
        output = (
          <div className="frank-os-output">
            <p className="frank-os-error">Command not found: {command}</p>
            <p>Type <button type="button" onClick={() => runCommand("help")}>help</button> to see available commands.</p>
          </div>
        );
    }
    setEntries((current) => [...current, { command: raw.trim(), output }]);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCommand(input);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Tab" && input.trim()) {
      const typed = input.trim().toLowerCase();
      const names = ["help", ...commandHelp.map(([name]) => name)];
      const match = names.filter((name) => name.startsWith(typed));
      if (match.length === 1) {
        event.preventDefault();
        setInput(match[0]);
      }
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const next = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setInput(history[next] ?? "");
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = historyIndex + 1;
      setHistoryIndex(next);
      setInput(next >= history.length ? "" : history[next] ?? "");
    }
  }

  return (
    <main className="frank-os-shell frank-os-editorial" id="top">
      <header className="frank-os-topbar">
        <Link className="frank-os-brand" href="/" aria-label="FRANK.OS home">FRANK<span>.OS</span></Link>
        <span className="frank-os-online"><i /> ONLINE</span>
      </header>

      <nav className="frank-os-nav" aria-label="Portfolio sections">
        {[
          ["about", "ABOUT"],
          ["experience", "EXPERIENCE"],
          ["projects", "PROJECTS"],
          ["skills", "SKILLS"],
          ["resume", "RESUME"],
        ].map(([command, label]) => (
          <button type="button" key={command} onClick={() => runCommand(command)}>{label}</button>
        ))}
        <a href="/classic">CLASSIC VIEW</a>
      </nav>

      <section className="frank-os-hero" aria-labelledby="frank-os-hero-title">
        <p className="frank-os-system-status"><i /> SYSTEM ONLINE</p>
        <BlockBanner id="frank-os-hero-title" />
        <p className="frank-os-hero-name">FRANK DUMOLUHLE NCUBE</p>
        <div className="frank-os-hero-rule" />
        <p className="frank-os-role">COMPUTER INFORMATION SCIENCES</p>
        <p className="frank-os-focus">AI <i>·</i> WEB <i>·</i> CLOUD <i>·</i> SYSTEMS</p>
      </section>

      <section className="frank-os-console" aria-label="Interactive portfolio terminal">
        <div className="frank-os-input-line">
          <form onSubmit={onSubmit}>
            <label htmlFor="frank-os-command"><span className="frank-os-green">frank@portfolio</span> ~ %</label>
            <input
              ref={inputRef}
              id="frank-os-command"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              spellCheck={false}
              aria-label="Enter a portfolio command"
            />
            <button type="submit" aria-label="Run command">↵</button>
          </form>
          <p className="frank-os-console-hint">Type <button type="button" onClick={() => runCommand("help")}>help</button> to explore <span>·</span> ↑↓ history <span>·</span> Tab autocomplete</p>
        </div>

        {entries.length > 0 && (
          <div className="frank-os-output-area">
            {entries.map((entry, index) => (
              <div className="frank-os-entry" key={index}>
                <p className="frank-os-command-line"><span className="frank-os-green">frank@portfolio</span> ~ % {entry.command}</p>
                <div className="frank-os-entry-output">{entry.output}</div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
        )}
      </section>

      <footer className="frank-os-editorial-footer">
        <span>An interactive portfolio by Frank Ncube</span>
        <a href={githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a href={hubUrl} target="_blank" rel="noreferrer">Project Hub ↗</a>
      </footer>
    </main>
  );
}
