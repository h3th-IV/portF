import { ArrowUpRight, GraduationCap } from "lucide-react";
import { education, experience } from "@/data/experience";
import { formatDuration, formatMonth, formatPeriod } from "@/lib/format";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-24">
        <SectionHeading
          id="experience"
          index="01"
          command="git log --oneline --since=2023"
          title="Experience"
          lede="Numbers below come from production systems, not a pitch deck. Client specifics stay high-level; the engineering doesn't."
        />

        <ol className="relative border-l border-line">
          {experience.map((job) => {
            const isCurrent = job.end === null || job.periodLabel === "Ongoing";
            const duration = job.end ? formatDuration(job.start, job.end) : null;
            return (
              <li key={job.id} className="relative pb-12 pl-6 last:pb-0 sm:pl-8">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full border ${
                    isCurrent ? "border-signal bg-signal" : "border-line-strong bg-bg"
                  }`}
                />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="text-lg font-semibold text-fg">
                    {job.role} <span className="font-normal text-faint">@</span>{" "}
                    <span className="text-fg">{job.company}</span>
                  </h3>
                  <p className="shrink-0 font-mono text-xs text-muted">
                    {formatPeriod(job.start, job.end, job.periodLabel)}
                    {duration ? <span className="text-faint"> · {duration}</span> : null}
                  </p>
                </div>
                {job.context ? <p className="mt-1 font-mono text-xs text-slate">{job.context}</p> : null}
                <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">{job.summary}</p>

                <ul className="mt-4 max-w-3xl space-y-2.5">
                  {job.highlights.map((h) => (
                    <li key={h.text} className="flex gap-3 text-[14.5px] leading-relaxed text-fg/90">
                      <span aria-hidden="true" className="mt-[3px] select-none font-mono text-xs text-signal-dim">
                        &gt;
                      </span>
                      <span className="min-w-0">
                        {h.text}
                        {h.metric ? (
                          <span className="ml-2 inline-block whitespace-nowrap rounded border border-signal/30 bg-signal/5 px-1.5 py-px align-[1px] font-mono text-[11px] text-signal">
                            {h.metric}
                          </span>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
                  {job.stack.map((s) => (
                    <li key={s} className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-muted">
                      {s}
                    </li>
                  ))}
                </ul>

                {job.links && job.links.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-3 font-mono text-xs">
                    {job.links.map((l) => (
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
                    ))}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>

        <div className="mt-14 rounded-lg border border-line bg-surface p-5 sm:p-6">
          {education.map((ed) => (
            <div key={ed.degree} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-slate" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-fg">{ed.degree}</p>
                  <p className="text-sm text-muted">
                    {ed.school}, {ed.location}
                  </p>
                </div>
              </div>
              <p className="pl-8 font-mono text-xs text-muted sm:pl-0 sm:text-right">
                {formatMonth(ed.start)} — {formatMonth(ed.end)}
                {ed.note ? <span className="block text-signal">{ed.note}</span> : null}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
