"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { CaseStudy } from "@/data/case-studies";
import { EASE, reveal } from "./CaseStudyIcons";

interface CaseStudyGalleryProps {
  study: CaseStudy;
  onOpenImage: (src: string) => void;
}

export function CaseStudyGallery({ study, onOpenImage }: CaseStudyGalleryProps) {
  const [themeMode, setThemeMode] = useState<"light" | "dark">("light");

  return (
    <section id="screens" className="cs-showcase-band">
      <div className="cs-wrap cs-showcase-band-inner">
        <motion.div className="cs-band-head" {...reveal}>
          <div>
            <div className="cs-kicker">{study.galleryHeading.kicker}</div>
            <h2 className="cs-h2">
              {study.galleryHeading.heading}{" "}
              <span>{study.galleryHeading.headingMuted}</span>
            </h2>
          </div>
          <p className="cs-band-intro">{study.galleryHeading.intro}</p>
        </motion.div>

        {study.themeCompare && (
          <motion.div className="cs-theme-block" {...reveal}>
            <div className="cs-theme-bar">
              <div
                className="cs-theme-pills"
                role="tablist"
                aria-label="Theme comparison"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={themeMode === "light"}
                  className={themeMode === "light" ? "on" : undefined}
                  onClick={() => setThemeMode("light")}
                >
                  {themeMode === "light" && (
                    <motion.span
                      layoutId={`cs-theme-pill-${study.slug}`}
                      className="cs-theme-pill-bg"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span>{study.themeCompare.lightLabel}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={themeMode === "dark"}
                  className={themeMode === "dark" ? "on" : undefined}
                  onClick={() => setThemeMode("dark")}
                >
                  {themeMode === "dark" && (
                    <motion.span
                      layoutId={`cs-theme-pill-${study.slug}`}
                      className="cs-theme-pill-bg"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span>{study.themeCompare.darkLabel}</span>
                </button>
              </div>
              <p className="cs-theme-caption">{study.themeCompare.caption}</p>
            </div>

            <div
              className="cs-frame-shell"
              role="button"
              tabIndex={0}
              onClick={() =>
                onOpenImage(
                  themeMode === "light"
                    ? study.themeCompare!.lightImage
                    : study.themeCompare!.darkImage
                )
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpenImage(
                    themeMode === "light"
                      ? study.themeCompare!.lightImage
                      : study.themeCompare!.darkImage
                  );
                }
              }}
            >
              <div className="cs-frame-chrome">
                <div className="cs-chrome-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="cs-chrome-title">
                  {study.shortTitle} ·{" "}
                  {themeMode === "light"
                    ? study.themeCompare.lightLabel
                    : study.themeCompare.darkLabel}
                </div>
                <div className="cs-chrome-title">Click to zoom ↗</div>
              </div>
              <AnimatePresence mode="wait">
                <motion.img
                  key={themeMode}
                  src={
                    themeMode === "light"
                      ? study.themeCompare.lightImage
                      : study.themeCompare.darkImage
                  }
                  alt={`${study.shortTitle} ${
                    themeMode === "light"
                      ? study.themeCompare.lightLabel
                      : study.themeCompare.darkLabel
                  } preview`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                />
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {study.galleryLayout === "desktop" ? (
          <div className="cs-bento-desktop">
            {study.screens.map((screen, i) => (
              <motion.article
                key={screen.id}
                className={`cs-bento-card${
                  screen.span === "wide" ? " is-wide" : ""
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: (i % 2) * 0.07, ease: EASE }}
              >
                <div
                  className="cs-frame-shell"
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpenImage(screen.image)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenImage(screen.image);
                    }
                  }}
                >
                  <div className="cs-frame-chrome">
                    <div className="cs-chrome-dots">
                      <i />
                      <i />
                      <i />
                    </div>
                    <span className="cs-chrome-title">{screen.label}</span>
                    <span className="cs-chrome-title">↗</span>
                  </div>
                  <img src={screen.image} alt={screen.title} loading="lazy" />
                </div>

                <div className="cs-bento-meta">
                  <div className="cs-bento-meta-left">
                    <span className="cs-bento-label">{screen.label}</span>
                    <h3>{screen.title}</h3>
                  </div>
                  {screen.highlight && (
                    <span className="cs-highlight-chip">
                      {screen.highlight}
                    </span>
                  )}
                </div>
                <p>{screen.caption}</p>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="cs-bento-phone">
            {study.screens.map((screen, i) => (
              <motion.article
                key={screen.id}
                className="cs-phone-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
              >
                <div
                  className="cs-phone-frame"
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpenImage(screen.image)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenImage(screen.image);
                    }
                  }}
                >
                  <img src={screen.image} alt={screen.title} loading="lazy" />
                </div>
                <span className="cs-bento-label">{screen.label}</span>
                <h3>{screen.title}</h3>
                <p>{screen.caption}</p>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
