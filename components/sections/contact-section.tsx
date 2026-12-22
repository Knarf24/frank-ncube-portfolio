import { ContactForm } from "@/components/sections/contact-form";
import { Chapter } from "@/components/section-heading";
import { siteConfig } from "@/lib/site-config";

const profiles = [
  { label: "LinkedIn", href: siteConfig.linkedin },
  { label: "GitHub", href: siteConfig.github },
  { label: "Devpost", href: siteConfig.devpost },
];

const linkClassName =
  "inline-flex min-h-11 items-center font-medium underline decoration-[var(--border)] underline-offset-4 hover:text-[var(--accent)] hover:decoration-[var(--accent)]";

export function ContactSection() {
  return (
    <Chapter
      id="contact"
      title="Have an internship, project, or interesting problem?"
      intro="I’m looking for places where I can learn quickly and work on products people use."
    >
      <ContactForm email={siteConfig.email} />
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-6">
        <a href={`mailto:${siteConfig.email}`} className="journey-button-quiet">Email me</a>
        {profiles.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${label} (opens in a new tab)`}
            className={linkClassName}
          >
            {label}
          </a>
        ))}
        <a href="/resume" className={linkClassName}>View resume</a>
        <span className="text-sm text-[var(--muted)]">{siteConfig.email}</span>
      </div>
    </Chapter>
  );
}
