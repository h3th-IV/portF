"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { projectFilters, projects } from "@/data/projects";
import type { Project, ProjectKind, ProjectStatus } from "@/data/types";
import { profile } from "@/data/profile";
import { hasCaseStudyPage } from "@/lib/projects";
import { GitHubIcon } from "./icons";

const kindLabel: Record<ProjectKind, string> = {
  "case-study": "case study",
  project: "project",
  lab: "lab",
  writeup: "writeup",
};

const statusStyle: Record<ProjectStatus, { label: string; className: string }> = {
  shipped: { label: "shipped", className: "text-signal" },
  ongoing: { label: "ongoing", className: "text-warn" },
  "notes-pending": { label: "writeup pending", className: "text-faint" },
  private: { label: "private", className: "text-slate" },
};

type Filter = "all" | ProjectKind;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("all");

  const available = useMemo(
    () => projectFilters.filter((f) => f.id === "all" || projects.some((p) => p.kind === f.id)),
    [],
  );
  const visible = filter === "all" ? projects : projects.filter((p) => p.kind === filter);

  return (
    <>
      <div role="group" aria-label="Filter work" className="mb-8 flex flex-wrap gap-1.5 font-mono text-[13px]">
        {available.map((f) => {
          const active = filter === f.id;
          const count = f.id === "all" ? projects.length : projects.filter((p) => p.kind === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`rounded-md border px-3 py-1.5 transition-colors ${
                active
                  ? "border-signal/60 bg-signal/10 text-signal"
                  : "border-line text-muted hover:border-line-strong hover:text-fg"
              }`}
            >
              {f.label} <span className="text-faint">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
        <li className="flex">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full flex-col justify-between rounded-lg border border-dashed border-line-strong p-5 transition-colors hover:border-signal"
          >
            <GitHubIcon className="h-5 w-5 text-muted group-hover:text-signal" />
            <div className="mt-6">
              <p className="font-mono text-sm text-fg group-hover:text-signal">github.com/{profile.handle}</p>
              <p className="mt-1 text-sm text-muted">Code, experiments, and the occasional half-finished idea.</p>
            </div>
          </a>
        </li>
      </ul>
    </>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  const status = statusStyle[p.status];
  const caseStudyHref = hasCaseStudyPage(p.slug) ? `/work/${p.slug}` : null;
  const footerLinks =
    p.links?.filter((l) => l.href !== caseStudyHref) ?? [];

  const cardClass =
    "relative flex flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-line-strong";

  return (
    <li className={cardClass}>
      {caseStudyHref ? (
        <Link
          href={caseStudyHref}
          className="absolute inset-0 z-0 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          aria-label={`Read case study: ${p.title}`}
        />
      ) : null}

      <div className={caseStudyHref ? "pointer-events-none relative flex min-h-0 flex-1 flex-col" : "flex min-h-0 flex-1 flex-col"}>
        {p.preview ? (
          <div className="-mx-5 -mt-5 mb-4 overflow-hidden rounded-t-lg border-b border-line">
            <Image
              src={p.preview}
              alt={p.previewAlt ?? `${p.title} preview`}
              width={800}
              height={300}
              className="h-36 w-full object-cover object-top"
            />
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
          <span className="rounded border border-line px-1.5 py-0.5 text-muted">{kindLabel[p.kind]}</span>
          <span className={`inline-flex items-center gap-1 ${status.className}`}>
            {p.status === "private" ? <Lock className="h-3 w-3" aria-hidden="true" /> : <span aria-hidden="true">●</span>}
            {status.label}
          </span>
        </div>
        <h3 className="mt-4 text-[15px] font-semibold leading-snug text-fg">{p.title}</h3>
        <p className="mt-1 font-mono text-[11px] text-slate">{p.origin}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
          {p.stack.map((s) => (
            <li key={s} className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-muted">
              {s}
            </li>
          ))}
        </ul>
      </div>

      {footerLinks.length > 0 ? (
        <div className="relative z-10 mt-4 flex flex-wrap gap-3 border-t border-line pt-3 font-mono text-xs">
          {footerLinks.map((l) => {
            if (l.href.startsWith("http")) {
              return (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-fg hover:text-signal"
                >
                  {l.label}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              );
            }
            return (
              <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 text-fg hover:text-signal">
                {l.label}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      ) : null}
    </li>
  );
}