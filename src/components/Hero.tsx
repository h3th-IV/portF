import Image from "next/image";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { GitHubIcon, LinkedInIcon } from "./icons";

const linkBase =
  "inline-flex items-center gap-2 rounded-md border px-3.5 py-2 font-mono text-[13px] transition-colors";

export function Hero() {
  const current = experience.find((e) => e.end === null);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-14 sm:px-6 md:pb-24 md:pt-20">
        <div className="grid items-start gap-12 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="min-w-0">
            <p className="font-mono text-sm text-muted">
              <span className="text-signal">$</span> whoami
            </p>
            <h1 id="hero-title" className="mt-4 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-3 font-mono text-sm text-faint">
              aka {profile.aliases.join(" / ")} · <span className="text-slate">@{profile.handle}</span>
            </p>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-fg sm:text-xl">{profile.headline}</p>
            <div className="mt-5 max-w-2xl space-y-4 text-[15px] leading-relaxed text-muted">
              {profile.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-2.5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkBase} border-line-strong bg-surface text-fg hover:border-signal hover:text-signal`}
              >
                <GitHubIcon className="h-4 w-4" /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkBase} border-line-strong bg-surface text-fg hover:border-signal hover:text-signal`}
              >
                <LinkedInIcon className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className={`${linkBase} border-line-strong bg-surface text-fg hover:border-signal hover:text-signal`}
              >
                <Mail className="h-4 w-4" aria-hidden="true" /> Email
              </a>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener"
                className={`${linkBase} border-signal/60 bg-signal/10 text-signal hover:bg-signal hover:text-bg`}
              >
                <Download className="h-4 w-4" aria-hidden="true" /> Download CV
              </a>
            </div>
          </div>

          {/* Avatar + status card */}
          <aside className="w-full max-w-[280px] justify-self-start md:justify-self-end" aria-label="Status">
            <figure className="overflow-hidden rounded-lg border border-line-strong bg-surface">
              <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                <span className="ml-2 font-mono text-[11px] text-faint">{profile.handle}.png</span>
              </div>
              <Image
                src={profile.avatar}
                alt={`Pixel-art portrait of ${profile.shortName}`}
                width={512}
                height={512}
                priority
                unoptimized
                className="pixelated block h-auto w-full"
              />
              <figcaption className="space-y-1.5 border-t border-line px-3 py-3 font-mono text-[12px] leading-relaxed">
                <p className="flex items-center gap-1.5 text-muted">
                  <MapPin className="h-3.5 w-3.5 text-slate" aria-hidden="true" />
                  {profile.location}
                </p>
                {current ? (
                  <p className="text-muted">
                    <span className="text-faint">now:</span> {current.role.toLowerCase()} @{" "}
                    <span className="text-fg">{current.company}</span>
                  </p>
                ) : null}
                <p className="text-muted">
                  <span className="text-faint">status:</span>{" "}
                  <span className="text-signal">● {profile.status}</span>
                </p>
              </figcaption>
            </figure>
          </aside>
        </div>

        {/* Focus areas */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
          {profile.pillars.map((p, i) => (
            <div key={p.id} className="bg-bg p-5 sm:p-6">
              <p className="font-mono text-xs text-signal-dim">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-[15px] font-semibold text-fg">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.blurb}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${p.title} tools`}>
                {p.tags.map((t) => (
                  <li key={t} className="rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-6 font-mono text-xs text-faint">
          <a href="#experience" className="inline-flex items-center gap-1 hover:text-signal">
            scroll for the receipts <ArrowUpRight className="h-3 w-3 rotate-90" aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}
