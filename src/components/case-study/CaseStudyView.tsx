"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { getCaseStudy,  type CaseStudy } from "@/data/case-studies";
import { CaseStudyHero } from "./CaseStudyHero";
import { CaseStudyRail } from "./CaseStudyRail";
import { CaseStudyGallery } from "./CaseStudyGallery";
import { CaseStudyLightbox } from "./CaseStudyLightbox";
import { CaseStudyNext } from "./CaseStudyNext";
import { EASE, reveal, type LightboxSlide } from "./CaseStudyIcons";
import { getPalette } from "@/data/case-studies/index";

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState("overview");

  const palette = getPalette(study.slug, study.accent);
  const nextStudy = study.nextSlug ? getCaseStudy(study.nextSlug) : undefined;
  const nextPalette = nextStudy
    ? getPalette(nextStudy.slug, nextStudy.accent)
    : undefined;

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Lightbox slides include cover, BOTH theme-compare images, and all screens
  const slides = useMemo<LightboxSlide[]>(() => {
    const items: LightboxSlide[] = [
      {
        src: study.coverImage,
        title: `${study.shortTitle} — Overview`,
        caption: study.subtitle,
      },
    ];
    if (study.themeCompare) {
      items.push({
        src: study.themeCompare.lightImage,
        title: `${study.shortTitle} — ${study.themeCompare.lightLabel}`,
        caption: study.themeCompare.caption,
      });
      items.push({
        src: study.themeCompare.darkImage,
        title: `${study.shortTitle} — ${study.themeCompare.darkLabel}`,
        caption: study.themeCompare.caption,
      });
    }
    study.screens.forEach((s) => {
      items.push({ src: s.image, title: s.title, caption: s.caption });
    });
    return items;
  }, [study]);

  const openLightboxBySrc = useCallback(
    (src: string) => {
      const idx = slides.findIndex((s) => s.src === src);
      setLightboxIdx(idx >= 0 ? idx : 0);
    },
    [slides]
  );

  const navSections = useMemo(() => {
    const list: { id: string; label: string }[] = [
      { id: "overview", label: "Overview" },
    ];
    if (study.versions) list.push({ id: "comparison", label: "Comparison" });
    if (study.phases && study.phases.length > 0)
      list.push({ id: "phases", label: "Build phases" });
    if (study.architecture)
      list.push({ id: "architecture", label: "Architecture" });
    list.push({ id: "screens", label: "Screens" });
    if (study.deepDives || (study.decisions && study.decisions.length > 0))
      list.push({ id: "decisions", label: "Decisions" });
    list.push({ id: "result", label: "Result" });
    return list;
  }, [study]);

  useEffect(() => {
    const elements = navSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: 0 }
    );
    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [navSections]);

  const maxMb = study.apkStages
    ? Math.max(...study.apkStages.map((s) => s.sizeMb), 1)
    : 1;

  return (
    <main
      className="cs-page"
      style={
        {
          "--cs-acc": study.accent,
          "--cs-acc-soft": study.accentSoft,
          "--cs-showcase-bg": study.showcaseBg,
          "--cs-hero-bg": palette.bg,
          "--cs-glow1": palette.glow1,
          "--cs-glow2": palette.glow2,
          "--cs-dot-color": palette.dot,
        } as React.CSSProperties
      }
    >
      <motion.div
        className="cs-progress-bar"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />

      <CaseStudyHero study={study} onOpenImage={openLightboxBySrc} />

      <div className="cs-body-shell">
        <CaseStudyRail
          label={`Case Study ${study.index}`}
          title={study.shortTitle}
          sections={navSections.filter(
            (s) => s.id !== "decisions" && s.id !== "result"
          )}
          activeSection={activeSection}
          stack={study.stack}
        />

        <div className="cs-content">
          {/* Overview / Problem & Goals */}
          <section id="overview" className="cs-section">
            <motion.div {...reveal}>
              <div className="cs-kicker">01 · The problem</div>
              <h2 className="cs-h2">
                {study.problem.heading}{" "}
                <span>{study.problem.headingMuted}</span>
              </h2>
              {study.problem.paragraphs.map((p) => (
                <p key={p} className="cs-prose">
                  {p}
                </p>
              ))}
              {study.problem.inspiration && (
                <div className="cs-quote-line">{study.problem.inspiration}</div>
              )}
            </motion.div>

            <div className="cs-goals-row">
              {study.goals.map((goal, i) => (
                <motion.div
                  key={goal.title}
                  className="cs-goal"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
                >
                  <em>{goal.metric}</em>
                  <h3>{goal.title}</h3>
                  <p>{goal.description}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Optional Comparison / Performance */}
          {study.versions && (
            <section id="comparison" className="cs-section">
              <motion.div {...reveal}>
                <div className="cs-kicker">{study.versions.kicker}</div>
                <h2 className="cs-h2">
                  {study.versions.heading}{" "}
                  <span>{study.versions.headingMuted}</span>
                </h2>
                <p className="cs-prose">{study.versions.intro}</p>
              </motion.div>

              <div className="cs-versions">
                <motion.div className="cs-ver-card" {...reveal}>
                  <div className="cs-ver-top">
                    <small>{study.versions.first.tag}</small>
                    <span className="cs-ver-size">
                      {study.versions.first.size}
                    </span>
                  </div>
                  <h3>{study.versions.first.title}</h3>
                  <div className="cs-ver-stack">
                    {study.versions.first.stack}
                  </div>
                  <p>{study.versions.first.body}</p>
                </motion.div>

                <motion.div
                  className="cs-ver-card dark"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                >
                  <div className="cs-ver-top">
                    <small>{study.versions.rebuild.tag}</small>
                    <span className="cs-ver-size">
                      {study.versions.rebuild.size}
                    </span>
                  </div>
                  <h3>{study.versions.rebuild.title}</h3>
                  <div className="cs-ver-stack">
                    {study.versions.rebuild.stack}
                  </div>
                  <p>{study.versions.rebuild.body}</p>
                </motion.div>
              </div>
            </section>
          )}

          {/* Optional Build Phases */}
          {study.phases && study.phases.length > 0 && (
            <section id="phases" className="cs-section">
              <motion.div {...reveal}>
                <div className="cs-kicker">Build sequence</div>
                <h2 className="cs-h2">
                  Shipped in focused{" "}
                  <span>incremental milestones.</span>
                </h2>
              </motion.div>

              <div className="cs-phases">
                {study.phases.map((phase, i) => (
                  <motion.div
                    key={phase.step}
                    className="cs-phase"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
                  >
                    <small>{phase.step}</small>
                    <h3>{phase.title}</h3>
                    <p>{phase.summary}</p>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {/* Optional Architecture Flow */}
          {study.architecture && (
            <section id="architecture" className="cs-section">
              <motion.div {...reveal}>
                <div className="cs-kicker">{study.architecture.kicker}</div>
                <h2 className="cs-h2">
                  {study.architecture.heading}{" "}
                  <span>{study.architecture.headingMuted}</span>
                </h2>
                <p className="cs-prose">{study.architecture.intro}</p>
              </motion.div>

              <div className="cs-arch-flow">
                {study.architecture.nodes.map((node, i) => (
                  <motion.div
                    key={node.step}
                    className="cs-arch-node"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                  >
                    <div className="cs-arch-step">{node.step}</div>
                    <h3>{node.title}</h3>
                    <div className="cs-arch-stack">{node.stack}</div>
                    <p>{node.detail}</p>
                  </motion.div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <CaseStudyGallery study={study} onOpenImage={openLightboxBySrc} />

      <div className="cs-body-shell">
        <CaseStudyRail
          label="Wrap-up"
          title={study.shortTitle}
          sections={navSections.filter(
            (s) => s.id === "decisions" || s.id === "result"
          )}
          activeSection={activeSection}
        />

        <div className="cs-content">
          {(study.deepDives ||
            (study.decisions && study.decisions.length > 0)) && (
            <section id="decisions" className="cs-section">
              {study.deepDives && (
                <>
                  <motion.div {...reveal}>
                    <div className="cs-kicker">{study.deepDives.kicker}</div>
                    <h2 className="cs-h2">
                      {study.deepDives.heading}{" "}
                      <span>{study.deepDives.headingMuted}</span>
                    </h2>
                  </motion.div>

                  <div className="cs-deep-grid">
                    {study.deepDives.items.map((item, i) => (
                      <motion.div
                        key={item.title}
                        className="cs-deep-card"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                      >
                        <div className="cs-deep-tag">{item.tag}</div>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}

              {study.decisions && study.decisions.length > 0 && (
                <div style={{ marginTop: study.deepDives ? 56 : 0 }}>
                  <motion.div {...reveal}>
                    <div className="cs-kicker">
                      {study.deepDives
                        ? "Trade-offs & choices"
                        : "Key decisions"}
                    </div>
                    <h2 className="cs-h2">
                      Engineering choices <span>that held up.</span>
                    </h2>
                  </motion.div>

                  <div className="cs-decisions-list">
                    {study.decisions.map((row) => (
                      <div key={row.decision} className="cs-decision-row">
                        <strong>{row.decision}</strong>
                        <span>{row.why}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Privacy / Data Safety */}
          <section className="cs-section">
            <motion.div {...reveal}>
              <div className="cs-kicker">{study.dataSafety.kicker}</div>
              <h2 className="cs-h2">
                {study.dataSafety.heading}{" "}
                <span>{study.dataSafety.headingMuted}</span>
              </h2>
            </motion.div>

            <motion.div className="cs-safety-box" {...reveal}>
              <div>
                <h3>{study.dataSafety.headline}</h3>
                <p>{study.dataSafety.body}</p>
              </div>
              <ul className="cs-safety-points">
                {study.dataSafety.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </motion.div>
          </section>

          {/* Optional APK Size Bars (DayBook) */}
          {study.apkStages && (
            <section className="cs-section">
              <motion.div {...reveal}>
                <div className="cs-kicker">Footprint breakdown</div>
                <h2 className="cs-h2">
                  Release APK size <span>from 35 MB down to 1.74 MB.</span>
                </h2>
              </motion.div>

              <div
                className="cs-bars"
                aria-label="Release APK size comparison from 35 MB down to 1.74 MB"
              >
                {study.apkStages.map((stage, i) => (
                  <div key={stage.label} className="cs-bar-row">
                    <div className="cs-bar-label">
                      <strong>{stage.label}</strong>
                      <small>{stage.subtitle}</small>
                    </div>
                    <div className="cs-bar-track">
                      <motion.div
                        className={`cs-bar-fill ${stage.tone}`}
                        initial={{ width: 0 }}
                        whileInView={{
                          width: `${Math.max(
                            (stage.sizeMb / maxMb) * 100,
                            5
                          )}%`,
                        }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.85, delay: i * 0.1, ease: EASE }}
                      />
                    </div>
                    <div className="cs-bar-val">{stage.displaySize}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Result & Learned */}
          <section id="result" className="cs-section">
            <motion.div {...reveal}>
              <div className="cs-kicker">{study.result.kicker}</div>
              <h2 className="cs-h2">
                {study.result.heading} <span>{study.result.headingMuted}</span>
              </h2>
              <p className="cs-prose">{study.result.body}</p>
            </motion.div>

            <div className="cs-features-grid">
              {study.features.map((feat) => (
                <div key={feat} className="cs-feature-item">
                  <i aria-hidden="true" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <motion.div className="cs-learned-box" {...reveal}>
              <small>What I learned</small>
              <p>{study.learned}</p>
            </motion.div>
          </section>
        </div>
      </div>

      <CaseStudyNext
        study={study}
        nextStudy={nextStudy}
        nextPalette={nextPalette}
      />

      <CaseStudyLightbox
        slides={slides}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
      />
    </main>
  );
}
