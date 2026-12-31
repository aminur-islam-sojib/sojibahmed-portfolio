import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CaseStudyView } from "@/components/case-study/CaseStudyView";
import {
  getAllCaseStudySlugs,
  getCaseStudy,
} from "@/data/case-studies";
import { SITE } from "@/data/portfolio";
import "../case-study.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) {
    return { title: `Case Study Not Found — ${SITE.name}` };
  }
  return {
    title: `${study.shortTitle} — Case Study | ${SITE.name}`,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  return (
    <>
      <Header />
      <CaseStudyView study={study} />
      <Footer />
    </>
  );
}
