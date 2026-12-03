import { SectionHeading } from "./SectionHeading";
import { Projects } from "./Projects";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-24">
        <SectionHeading
          id="work"
          index="02"
          command="ls -la projects/ lab/"
          title="Projects, lab & systems work"
          lede="Production case studies first; most of that code belongs to someone else, so the details stay high-level. The lab and writeups are mine to overshare."
        />
        <Projects />
      </div>
    </section>
  );
}
