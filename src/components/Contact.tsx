import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { CopyEmail } from "./CopyEmail";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const links = [
    { label: "GitHub", value: `github.com/${profile.handle}`, href: profile.github, Icon: GitHubIcon },
    { label: "LinkedIn", value: "in/samuel-bonu", href: profile.linkedin, Icon: LinkedInIcon },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-24">
        <SectionHeading
          id="contact"
          index="04"
          command="nc -v samuel 443"
          title="Get in touch"
          lede="Backend, security or infrastructure work, a role, or a system that needs a second pair of eyes. Email is the fastest route; I read it and I reply."
        />

        <CopyEmail email={profile.email} />

        <ul className="mt-6 grid max-w-xl gap-2 sm:grid-cols-2">
          {links.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-lg border border-line px-4 py-3 transition-colors hover:border-signal"
              >
                <Icon className="h-4 w-4 text-muted group-hover:text-signal" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-fg">{label}</span>
                  <span className="block truncate font-mono text-xs text-muted">{value}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-faint group-hover:text-signal" aria-hidden="true" />
              </a>
            </li>
          ))}
          <li className="sm:col-span-2">
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener"
              className="group flex items-center gap-3 rounded-lg border border-line px-4 py-3 transition-colors hover:border-signal"
            >
              <Download className="h-4 w-4 text-muted group-hover:text-signal" aria-hidden="true" />
              <span className="flex-1 text-sm text-fg">Download CV</span>
              <span className="font-mono text-xs text-muted">pdf</span>
            </a>
          </li>
        </ul>

        <p className="mt-8 font-mono text-xs text-faint">Based in {profile.location} (WAT, UTC+1). Remote-friendly.</p>
      </div>
    </section>
  );
}
