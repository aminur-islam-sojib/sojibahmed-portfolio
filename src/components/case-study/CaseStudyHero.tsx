"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import type { CaseStudy } from "@/data/case-studies";
import { ArrowUpRightIcon, EASE } from "./CaseStudyIcons";

interface CaseStudyHeroProps {
  study: CaseStudy;
  onOpenImage: (src: string) => void;
}

export function CaseStudyHero({ study, onOpenImage }: CaseStudyHeroProps) {
  const heroStageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroStageRef,
    offset: ["start end", "end start"],
  });
  const heroImgY = useTransform(heroProgress, [0, 1], [-18, 22]);
  const heroImgScale = useTransform(heroProgress, [0, 0.5, 1], [1.05, 1.0, 1.04]);

  return (
    <section className="cs-hero-band">
      <div className="cs-hero-glow-a" aria-hidden="true" />
      <div className="cs-hero-glow-b" aria-hidden="true" />
      <div className="cs-hero-grid-bg" aria-hidden="true" />

      <div className="cs-wrap cs-hero-inner">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <Link href="/#work" className="cs-back">
            ← Selected work
          </Link>
        </motion.div>

        <div className="cs-hero-top-grid">
          <div>
            <motion.div
              className="cs-meta-row"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
            >
              <span className="cs-status-pill">
                <i />
                {study.status}
              </span>
              <span className="cs-dot" />
              <span>Case study {study.index}</span>
              <span className="cs-dot" />
              <span>{study.category}</span>
              <span className="cs-dot" />
              <span>{study.dateLabel}</span>
            </motion.div>

            <motion.h1
              className="cs-title"
              initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            >
              {study.title}
            </motion.h1>

            <motion.p
              className="cs-summary"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
            >
              {study.summary}
            </motion.p>
          </div>

          <motion.div
            className="cs-hero-side"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
          >
            <div className="cs-hero-actions">
              {study.links.live && (
                <a
                  className="cs-btn cs-btn-primary"
                  href={study.links.live.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {study.links.live.label}
                  <ArrowUpRightIcon />
                </a>
              )}
              {study.links.source && (
                <a
                  className="cs-btn cs-btn-glass"
                  href={study.links.source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {study.links.source.label}
                  <ArrowUpRightIcon />
                </a>
              )}
            </div>

            <div className="cs-hero-specs">
              <div className="cs-hero-spec-row">
                <small>Role</small>
                <span>{study.role}</span>
              </div>
              <div className="cs-hero-spec-row">
                <small>Platform</small>
                <span>{study.platform}</span>
              </div>
              <div className="cs-hero-spec-row">
                <small>{study.environmentLabel}</small>
                <span>{study.environmentValue}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Parallax hero stage */}
        <motion.div
          ref={heroStageRef}
          className="cs-hero-stage"
          role="button"
          tabIndex={0}
          aria-label={`Open ${study.shortTitle} cover preview`}
          onClick={() => onOpenImage(study.coverImage)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenImage(study.coverImage);
            }
          }}
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.28, ease: EASE }}
        >
          <div className="cs-hero-stage-inner">
            <motion.img
              src={study.coverImage}
              alt={`${study.shortTitle} product showcase`}
              width={1400}
              height={1050}
              fetchPriority="high"
              decoding="sync"
              style={{ y: heroImgY, scale: heroImgScale }}
            />
            <span className="cs-hero-zoom-hint">Click to inspect ↗</span>
            <div className="cs-hero-badge">
              <b>{study.heroBadge.value}</b>
              <small>{study.heroBadge.label}</small>
            </div>
          </div>
        </motion.div>

        {/* Integrated glass KPI ribbon */}
        <div className="cs-hero-kpis">
          {study.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="cs-hero-kpi"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 + i * 0.06, ease: EASE }}
            >
              <b>{stat.value}</b>
              <span>{stat.label}</span>
              {stat.note && <small>{stat.note}</small>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
