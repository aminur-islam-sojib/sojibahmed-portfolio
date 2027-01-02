import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CaseStudyView } from "@/components/case-study/CaseStudyView";
import { JsonLd } from "@/components/JsonLd";
import { getAllCaseStudySlugs, getCaseStudy } from "@/data/case-studies";
import { SITE } from "@/data/portfolio";
import "../case-study.css";

const SITE_URL = "https://sojibahmed.xyz";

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
    return { title: `Case Study Not Found` };
  }
  const title = study.seoTitle ?? `${study.shortTitle} — Case Study`;
  const description = study.seoDescription ?? study.summary;
  return {
    title,
    description,
    alternates: {
      canonical: `/case-study/${study.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${title} | ${SITE.name}`,
      description,
      url: `${SITE_URL}/case-study/${study.slug}`,
      images: [{ url: study.coverImage, width: 1400, height: 1050 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.name}`,
      description,
      images: [study.coverImage],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/case-study/${study.slug}`;
  const externalUrls = [study.links.live?.href, study.links.source?.href].filter(
    (href): href is string => Boolean(href)
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#software`,
        name: study.shortTitle,
        description: study.summary,
        url: pageUrl,
        image: `${SITE_URL}${study.coverImage}`,
        applicationCategory: study.category,
        operatingSystem: study.platform,
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Aminur Islam Sojib",
          url: SITE_URL,
        },
        ...(study.links.live ? { installUrl: study.links.live.href } : {}),
        ...(externalUrls.length > 0 ? { sameAs: externalUrls } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: study.shortTitle,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Header />
      <CaseStudyView study={study} />
      <Footer />
    </>
  );
}
