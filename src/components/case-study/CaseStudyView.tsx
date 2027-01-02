"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { getCaseStudy, type CaseStudy } from "@/data/case-studies";
import { SITE } from "@/data/portfolio";

const EASE = [0.2, 0.8, 0.2, 1] as const;

const reveal = {
  initial: { opacity: 0, y: 20, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.65, ease: EASE },
};

interface HeroPalette {
  bg: string;
  glow1: string;
  glow2: string;
  dot: string;
}

const HERO_PALETTES: Record<string, HeroPalette> = {
  daybook: {
    bg: "#130A05",
    glow1: "#F2541B",
    glow2: "#FF9F43",
    dot: "#FF7847",
  },
  drivesync: {
    bg: "#070D1C",
    glow1: "#1D5EE6",
    glow2: "#38BDF8",
    dot: "#60A5FA",
  },
  "mashjid-hisab": {
    bg: "#05140F",
    glow1: "#0A6B4D",
    glow2: "#34D399",
    dot: "#34D399",
  },
  stylqo: {
    bg: "#140D09",
    glow1: "#8B6248",
    glow2: "#D4A373",
    dot: "#D4A373",
  },
  "voice-typer": {
    bg: "#070814",
    glow1: "#38BDF8",
    glow2: "#7C3AED",
    dot: "#818CF8",
  },
};

function getPalette(slug: string, fallbackAccent: string): HeroPalette {
  return (
    HERO_PALETTES[slug] ?? {
      bg: "#0B0C12",
      glow1: fallbackAccent,
      glow2: fallbackAccent,
      dot: fallbackAccent,
    }
  );
}

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 11L11 5M6 5h5v5" />
    </svg>
  );
}

interface LightboxSlide {
  src: string;
  title: string;
  caption: string;
}

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const [themeMode, setThemeMode] = useState<"light" | "dark">("light");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState("overview");

  const palette = getPalette(study.slug, study.accent);
  const nextStudy = study.nextSlug ? getCaseStudy(study.nextSlug) : undefined;
  const nextPalette = nextStudy
    ? getPalette(nextStudy.slug, nextStudy.accent)
    : undefined;

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Hero stage parallax
  const heroStageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroStageRef,
    offset: ["start end", "end start"],
  });
  const heroImgY = useTransform(heroProgress, [0, 1], [-18, 22]);
  const heroImgScale = useTransform(heroProgress, [0, 0.5, 1], [1.05, 1.0, 1.04]);

  // Lightbox slides: hero cover + optional theme compare + all screens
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
        src:
          themeMode === "light"
            ? study.themeCompare.lightImage
            : study.themeCompare.darkImage,
        title: `${study.shortTitle} — ${
          themeMode === "light"
            ? study.themeCompare.lightLabel
            : study.themeCompare.darkLabel
        }`,
        caption: study.themeCompare.caption,
      });
    }
    study.screens.forEach((s) => {
      items.push({ src: s.image, title: s.title, caption: s.caption });
    });
    return items;
  }, [study, themeMode]);

  const openLightboxBySrc = useCallback(
    (src: string) => {
      const idx = slides.findIndex((s) => s.src === src);
      setLightboxIdx(idx >= 0 ? idx : 0);
    },
    [slides]
  );

  // Keyboard controls for lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % slides.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + slides.length) % slides.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIdx, slides.length]);

  // Rail sections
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

  // Track active section in sticky rail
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
      {/* Top scroll progress indicator */}
      <motion.div
        className="cs-progress-bar"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />

      {/* ──────────────────────────────
          1. FULL-BLEED ADAPTIVE HERO
         ────────────────────────────── */}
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
            onClick={() => openLightboxBySrc(study.coverImage)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openLightboxBySrc(study.coverImage);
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

      {/* ──────────────────────────────
          2. STICKY RAIL + STORY FLOW
         ────────────────────────────── */}
      <div className="cs-body-shell">
        <aside className="cs-rail" aria-label="Case study sections">
          <div className="cs-rail-brand">
            <small>Case Study {study.index}</small>
            <strong>{study.shortTitle}</strong>
          </div>

          <nav className="cs-rail-nav">
            {navSections
              .filter((s) => s.id !== "decisions" && s.id !== "result")
              .map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`cs-rail-link${
                    activeSection === sec.id ? " is-active" : ""
                  }`}
                >
                  {sec.label}
                </a>
              ))}
          </nav>

          <div className="cs-rail-meta">
            <div className="cs-rail-stack">
              {study.stack.slice(0, 6).map((tech) => (
                <span key={tech} className="cs-rail-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </aside>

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

      {/* ──────────────────────────────
          3. FULL-BLEED DARK PRODUCT SHOWCASE BAND
         ────────────────────────────── */}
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

          {/* Interactive theme compare switcher */}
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
                  openLightboxBySrc(
                    themeMode === "light"
                      ? study.themeCompare!.lightImage
                      : study.themeCompare!.darkImage
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightboxBySrc(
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

          {/* Gallery: Desktop Bento vs Phone Row */}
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
                    onClick={() => openLightboxBySrc(screen.image)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openLightboxBySrc(screen.image);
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
                    onClick={() => openLightboxBySrc(screen.image)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openLightboxBySrc(screen.image);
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

      {/* ──────────────────────────────
          4. DECISIONS, SAFETY & RESULT
         ────────────────────────────── */}
      <div className="cs-body-shell">
        <aside className="cs-rail" aria-label="Case study bottom sections">
          <div className="cs-rail-brand">
            <small>Wrap-up</small>
            <strong>{study.shortTitle}</strong>
          </div>
          <nav className="cs-rail-nav">
            {navSections
              .filter((s) => s.id === "decisions" || s.id === "result")
              .map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`cs-rail-link${
                    activeSection === sec.id ? " is-active" : ""
                  }`}
                >
                  {sec.label}
                </a>
              ))}
          </nav>
        </aside>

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
                      {study.deepDives ? "Trade-offs & choices" : "Key decisions"}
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

      {/* ──────────────────────────────
          5. ADAPTIVE NEXT CASE STUDY BANNER
         ────────────────────────────── */}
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
                alt={`${nextStudy.shortTitle} cover preview`}
                loading="lazy"
              />
            </div>
          </Link>
        </div>
      )}

      {/* Closing CTA */}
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

      {/* ──────────────────────────────
          6. FULLSCREEN LIGHTBOX
         ────────────────────────────── */}
      <AnimatePresence>
        {lightboxIdx !== null && slides[lightboxIdx] && (
          <motion.div
            className="cs-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={slides[lightboxIdx].title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className="cs-lightbox-top"
              onClick={(e) => e.stopPropagation()}
            >
              <span>
                {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                {String(slides.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="cs-lightbox-btn"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
              >
                Close ✕
              </button>
            </div>

            <button
              type="button"
              className="cs-lightbox-btn cs-lightbox-nav prev"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx(
                  (lightboxIdx - 1 + slides.length) % slides.length
                );
              }}
              aria-label="Previous image"
            >
              ←
            </button>

            <motion.div
              key={slides[lightboxIdx].src}
              className="cs-lightbox-stage"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={slides[lightboxIdx].src}
                alt={slides[lightboxIdx].title}
              />
            </motion.div>

            <button
              type="button"
              className="cs-lightbox-btn cs-lightbox-nav next"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % slides.length);
              }}
              aria-label="Next image"
            >
              →
            </button>

            <div
              className="cs-lightbox-caption"
              onClick={(e) => e.stopPropagation()}
            >
              <strong>{slides[lightboxIdx].title}</strong>
              <span>{slides[lightboxIdx].caption}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
