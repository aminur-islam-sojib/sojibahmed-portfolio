import type { MetadataRoute } from "next";
import { getAllCaseStudySlugs } from "@/data/case-studies";

const HOMEPAGE_LAST_MODIFIED = "2027-01-02";

const CASE_STUDY_LAST_MODIFIED: Record<string, string> = {
  daybook: "2026-12-30",
  drivesync: "2026-12-30",
  "mashjid-hisab": "2026-12-30",
  stylqo: "2026-12-30",
  "voice-typer": "2026-12-30",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sojibahmed.xyz";

  const caseStudyEntries: MetadataRoute.Sitemap = getAllCaseStudySlugs().map(
    (slug) => ({
      url: `${baseUrl}/case-study/${slug}`,
      lastModified: CASE_STUDY_LAST_MODIFIED[slug] ?? HOMEPAGE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: baseUrl,
      lastModified: HOMEPAGE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...caseStudyEntries,
  ];
}
