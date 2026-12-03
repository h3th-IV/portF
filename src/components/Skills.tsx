import { skills } from "@/data/skills";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-24">
        <SectionHeading
          id="skills"
          index="03"
          command="cat /etc/toolbox.conf"
          title="Skills"
          lede="Grouped by what they're for. No progress bars; nobody is 87% at Kubernetes."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.id} className="rounded-lg border border-line bg-surface">
              <div className="border-b border-line px-5 py-4">
                <h3 className="text-[15px] font-semibold text-fg">{group.title}</h3>
                {group.note ? <p className="mt-1 text-sm text-muted">{group.note}</p> : null}
              </div>
              <dl className="divide-y divide-line px-5 font-mono text-[13px]">
                {group.groups.map((row) => (
                  <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3">
                    <dt className="text-slate">{row.label}</dt>
                    <dd className="text-fg/90">{row.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
