import { caseStudyDetails, caseStudySlugs } from "@/data/case-study-details";
import { projects } from "@/data/projects";

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getCaseStudyDetail(slug: string) {
  return caseStudyDetails[slug];
}

export function hasCaseStudyPage(slug: string) {
  return caseStudySlugs.includes(slug);
}