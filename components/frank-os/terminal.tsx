"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";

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

const quickCommands = ["help", "projects", "hub", "about"];

export function FrankOsTerminal({
  projects,
  location,
  hubUrl,
  githubUrl,
  linkedinUrl,
  email,
  resumeUrl,
}: Props) {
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
            <p><strong>Software & product development</strong> · Independent projects and client work · 2026–Present</p>
            <p>Designing and building software products, AI systems, websites and production-facing digital experiences.</p>
            <p><strong>Founder & operator, Frank WiFi</strong> · Gweru, Zimbabwe · May 2024–Present</p>
            <p>Founded and operate a voucher-based community internet service.</p>
            <p><strong>Math & science tutor</strong> · Livingstone College · Feb 2026–Present</p>
            <p>Supporting students through structured explanations and one-on-one learning.</p>
          </div>
        );
        break;
      case "education":
        output = (
          <div className="frank-os-output">
            <p className="frank-os-green">EDUCATION</p>
            <p><strong>Livingstone College</strong></p>
            <p>B.S. Computer Information Sciences · Expected December 2029</p>
            <p>Coursework: Programming Fundamentals, Computer Information Systems, Networks & Telecommunications, Introduction to Computing.</p>
          </div>
        );
        break;
      case "skills":
        output = (
          <div className="frank-os-output">
            <p className="frank-os-green">TECHNICAL SKILLS</p>
            <p>Python · JavaScript · TypeScript · HTML · React · Next.js · PostgreSQL · Supabase · AWS fundamentals · Git · Web development</p>
            <p className="frank-os-muted">Tools and technologies reflect the projects and portfolio records.</p>
          </div>
        );
        break;
      case "certifications":
        output = (
          <div className="frank-os-output">
            <p className="frank-os-green">CERTIFICATIONS & PROGRAMS</p>
            <p>AWS Academy — Generative AI Foundations (2026)</p>
            <p>Datafrik — Advanced AI & MLOps Bootcamp (in progress)</p>
            <p>HBCUniverse — Campus Ambassador (2026)</p>
            <p>Livingstone College — International Presidential Scholar (2026)</p>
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
        window.location.assign("/classic");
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
    <main className="frank-os-shell" id="top">
      <section className="frank-os-window" aria-label="Frank OS interactive portfolio terminal">
        <div className="frank-os-titlebar">
          <div className="frank-os-window-dots" aria-hidden="true"><i /><i /><i /></div>
          <span>FRANK.OS <em>— Portfolio Terminal</em></span>
          <a href="/classic">Classic view ↗</a>
        </div>
        <div className="frank-os-layout">
          <div className="frank-os-main">
            <div className="frank-os-welcome">
              <p><span className="frank-os-prompt">›</span> <span className="frank-os-green">frank@frank-os</span>:~$ whoami</p>
              <p className="frank-os-indent"><strong>Frank Ncube — Computer Information Sciences student</strong></p>
              <p className="frank-os-indent">Building practical software solutions with AI, cloud and modern web technologies.</p>
              <p className="frank-os-muted frank-os-indent">Type <button type="button" onClick={() => runCommand("help")}>help</button> to explore the portfolio.</p>
            </div>

            {entries.map((entry, index) => (
              <div className="frank-os-entry" key={index}>
                <p className="frank-os-command-line"><span className="frank-os-prompt">›</span> <span className="frank-os-green">frank@frank-os</span>:~$ {entry.command}</p>
                <div className="frank-os-entry-output">{entry.output}</div>
              </div>
            ))}

            <form className="frank-os-input-line" onSubmit={onSubmit}>
              <label htmlFor="frank-os-command"><span className="frank-os-prompt">›</span> <span className="frank-os-green">frank@frank-os</span>:~$</label>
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
            <div ref={bottomRef} />
          </div>

          <aside className="frank-os-sidebar">
            <div className="frank-os-sidebar-top"><span><i /> FRANK.OS</span><span>v1.0.0</span></div>
            <div className="frank-os-profile">
              <div className="frank-os-terminal-icon">›_</div>
              <div><strong>Frank Ncube</strong><span>Computer Information Sciences</span><span>AI · Web · Cloud · Systems</span></div>
            </div>
            <div className="frank-os-side-section">
              <h2>ⓘ System info</h2>
              <p><span>Location</span><b>{location}</b></p>
              <p><span>Focus</span><b>Software · AI · Cloud</b></p>
              <p><span>Portfolio</span><b>FRANK.OS</b></p>
            </div>
            <div className="frank-os-side-section">
              <h2>↯ Quick start</h2>
              {quickCommands.map((command, index) => (
                <button type="button" className="frank-os-quick" key={command} onClick={() => runCommand(command)}>
                  <span>{index + 1}</span><code>{command}</code>
                </button>
              ))}
            </div>
            <div className="frank-os-tip">
              <strong>✦ Tip</strong>
              <p>Type a command, select a quick-start option, or use ↑ and ↓ to browse your command history.</p>
            </div>
            <a className="frank-os-hub-link" href={hubUrl} target="_blank" rel="noreferrer">Explore all projects on Project Hub ↗</a>
          </aside>
        </div>
      </section>
      <p className="frank-os-footnote">An interactive portfolio by Frank Ncube · <a href={githubUrl} target="_blank" rel="noreferrer">GitHub</a> · <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a></p>
    </main>
  );
}
