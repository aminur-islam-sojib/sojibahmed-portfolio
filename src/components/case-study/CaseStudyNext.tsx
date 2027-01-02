import Link from "next/link";
import type { CaseStudy, HeroPalette } from "@/data/case-studies";
import { SITE } from "@/data/portfolio";
import { ArrowRightIcon } from "./CaseStudyIcons";

interface CaseStudyNextProps {
  study: CaseStudy;
  nextStudy?: CaseStudy;
  nextPalette?: HeroPalette;
}

export function CaseStudyNext({
  study,
  nextStudy,
  nextPalette,
}: CaseStudyNextProps) {
  return (
    <>
      {nextStudy && nextPalette && (
        <div className="cs-next-band">
          <Link
            href={`/case-study/${nextStudy.slug}`}
            className="cs-next-card"
            style={
              {
                "--next-bg": nextPalette.bg,
                "--next-glow": nextPalette.glow1,
              } as React.CSSProperties
            }
          >
            <div className="cs-next-left">
              <small>
                Next case study · {nextStudy.index} · {nextStudy.category}
              </small>
              <h3>{nextStudy.shortTitle}</h3>
              <p>{nextStudy.subtitle}</p>
              <span className="cs-next-cta">
                Read case study <ArrowRightIcon />
              </span>
            </div>
            <div className="cs-next-preview">
              <img
                src={nextStudy.coverImage}
                alt={`${nextStudy.shortTitle} case study preview`}
                loading="lazy"
              />
            </div>
          </Link>
        </div>
      )}

      <div className="cs-closing">
        <div>
          <h2>{study.cta.heading}</h2>
          <p>{study.cta.subtext}</p>
        </div>
        <div className="cs-closing-actions">
          <a className="btn k" href={`mailto:${SITE.email}`}>
            {study.cta.primaryLabel}
            <ArrowRightIcon />
          </a>
          <Link className="btn o" href="/#work">
            All projects
          </Link>
        </div>
      </div>
    </>
  );
}
