import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { profile } from "@/data/profile";
import { caseStudySlugs } from "@/data/case-study-details";
import { getCaseStudyDetail, getProject } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  const detail = getCaseStudyDetail(slug);
  if (!project || !detail) return { title: "Case study" };

  return {
    title: project.title,
    description: detail.lede,
    openGraph: {
      title: project.title,
      description: detail.lede,
      url: `${profile.siteUrl}/work/${slug}`,
      images: [{ url: detail.preview }],
    },
  };
}

export default async function WorkCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  const detail = getCaseStudyDetail(slug);
  if (!project || !detail) notFound();

  return <CaseStudyPage project={project} detail={detail} />;
}