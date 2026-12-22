import { Rule } from "@/components/night/sketch";
import { ContactForm } from "@/components/sections/contact-form";
import { siteConfig } from "@/lib/site-config";

const profiles = [
  { label: "LinkedIn", href: siteConfig.linkedin },
  { label: "GitHub", href: siteConfig.github },
  { label: "Devpost", href: siteConfig.devpost },
];

export function Contact() {
  return (
    <section id="contact" className="night-wrap night-section">
      <Rule />
      <h2>Say hello</h2>
      <p>I’m looking for a Summer 2027 internship in software, AI or research.</p>
      <div className="night-contact">
        <div>
          <p>Write to me at {siteConfig.email}, or find me here.</p>
          <div className="night-actions">
            <a href={`mailto:${siteConfig.email}`} className="night-plain-button" data-main>
              Email me
            </a>
            {profiles.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                className="night-plain-button"
              >
                {label}
              </a>
            ))}
            <a href="/resume" className="night-plain-button">
              View resume
            </a>
          </div>
        </div>
        <ContactForm email={siteConfig.email} />
      </div>
    </section>
  );
}
