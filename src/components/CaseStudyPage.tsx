import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { CaseStudyDetail } from "@/data/case-study-details";
import type { Project } from "@/data/types";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function CaseStudyPage({ project, detail }: { project: Project; detail: CaseStudyDetail }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="border-b border-line">
        <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-signal"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            back to work
          </Link>

          <p className="mt-8 font-mono text-xs text-signal-dim">case study · {project.origin}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{project.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{detail.lede}</p>

          <figure className="mt-10 overflow-hidden rounded-lg border border-line bg-surface">
            <Image
              src={detail.preview}
              alt={detail.previewAlt}
              width={800}
              height={450}
              className="h-auto w-full object-cover object-top"
              priority
            />
          </figure>

          <div className="mt-10 space-y-10 text-[15px] leading-relaxed text-muted">
            <section>
              <h2 className="font-mono text-xs text-faint">context</h2>
              <p className="mt-3 text-fg/90">{detail.context}</p>
            </section>
            <section>
              <h2 className="font-mono text-xs text-faint">problem</h2>
              <p className="mt-3 text-fg/90">{detail.problem}</p>
            </section>
            <section>
              <h2 className="font-mono text-xs text-faint">approach</h2>
              <ul className="mt-3 space-y-2.5">
                {detail.approach.map((item) => (
                  <li key={item} className="flex gap-3 text-fg/90">
                    <span className="mt-[3px] font-mono text-xs text-signal-dim">&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="font-mono text-xs text-faint">what I owned</h2>
              <ul className="mt-3 space-y-2.5">
                {detail.ownership.map((item) => (
                  <li key={item} className="flex gap-3 text-fg/90">
                    <span className="mt-[3px] font-mono text-xs text-signal-dim">&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="font-mono text-xs text-faint">outcomes</h2>
              <ul className="mt-4 space-y-4">
                {detail.outcomes.map((o) => (
                  <li key={o.label} className="rounded-lg border border-line bg-surface p-4">
                    <p className="font-mono text-sm text-signal">{o.label}</p>
                    <p className="mt-2 text-sm text-muted">{o.detail}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="font-mono text-xs text-faint">constraints</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
                {detail.constraints.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>
          </div>

          <ul className="mt-10 flex flex-wrap gap-1.5" aria-label="Stack">
            {project.stack.map((s) => (
              <li key={s} className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-muted">
                {s}
              </li>
            ))}
          </ul>

          {detail.links.length > 0 ? (
            <div className="mt-8 flex flex-wrap gap-4 border-t border-line pt-6 font-mono text-sm">
              {detail.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-fg hover:text-signal"
                >
                  {l.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}