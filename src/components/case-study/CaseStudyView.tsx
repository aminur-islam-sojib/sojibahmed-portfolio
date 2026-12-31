"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { CaseStudy } from "@/data/case-studies";
import { SITE } from "@/data/portfolio";

const EASE = [0.2, 0.8, 0.2, 1] as const;

const reveal = {
  initial: { opacity: 0, y: 18, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: EASE },
};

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

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const maxMb = Math.max(...study.apkStages.map((s) => s.sizeMb), 1);

  return (
    <main
      className="cs-page"
      style={
        {
          "--cs-acc": study.accent,
          "--cs-acc-soft": study.accentSoft,
        } as React.CSSProperties
      }
    >
      <div className="cs-wrap">
        {/* Top breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <Link href="/#work" className="cs-back">
            ← Selected work
          </Link>
        </motion.div>

        {/* Hero */}
        <section className="cs-hero">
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

          <motion.div
            className="cs-hero-actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25, ease: EASE }}
          >
            {study.links.live && (
              <a
                className="btn k"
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
                className="btn o"
                href={study.links.source.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {study.links.source.label}
                <ArrowUpRightIcon />
              </a>
            )}
          </motion.div>

          <motion.div
            className="cs-meta-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
          >
            <div className="cs-meta-cell">
              <small>Role</small>
              <span>{study.role}</span>
            </div>
            <div className="cs-meta-cell">
              <small>Platform</small>
              <span>{study.platform}</span>
            </div>
            <div className="cs-meta-cell">
              <small>Test device</small>
              <span>{study.testDevice}</span>
            </div>
            <div className="cs-meta-cell">
              <small>Stack</small>
              <span>{study.stack.join(" · ")}</span>
            </div>
          </motion.div>
        </section>

        {/* Dark Folder-Tab Showcase Card */}
        <motion.div
          className="cs-showcase"
          initial={{ opacity: 0, y: 28, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.32, ease: EASE }}
        >
          <span className="cs-showcase-tab">
            <em>{study.index}</em>
            {study.shortTitle} · {study.platform}
          </span>
          <div className="cs-showcase-inner">
            <img
              src={study.coverImage}
              alt={`${study.shortTitle} screens preview`}
            />
            <div className="cs-hero-badge">
              <b>{study.heroBadge.value}</b>
              <small>{study.heroBadge.label}</small>
            </div>
          </div>
        </motion.div>

        {/* Highlight Stats Strip */}
        <div className="cs-stats">
          {study.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="cs-stat-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
            >
              <b>{stat.value}</b>
              <span>{stat.label}</span>
              {stat.note && <small>{stat.note}</small>}
            </motion.div>
          ))}
        </div>

        {/* 01 · Problem & Goals */}
        <section className="cs-section">
          <motion.div className="cs-section-head" {...reveal}>
            <div className="cs-kicker">01 · The problem</div>
            <div>
              <h2 className="cs-h2">
                Everyday money moves across accounts.{" "}
                <span>Recording it should feel instant.</span>
              </h2>
              {study.problem.paragraphs.map((p) => (
                <p key={p} className="cs-prose">
                  {p}
                </p>
              ))}
              <div className="cs-note-pill">{study.problem.inspiration}</div>
            </div>
          </motion.div>

          <div className="cs-goals">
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

        {/* 02 · First Version -> Rebuild & Phases */}
        <section className="cs-section">
          <motion.div className="cs-section-head" {...reveal}>
            <div className="cs-kicker">02 · The rebuild</div>
            <div>
              <h2 className="cs-h2">
                Exact copy first, <span>improvements later.</span>
              </h2>
              <p className="cs-prose">
                The rebuild happened in six shippable phases. Every phase had to
                build, install, and work cleanly on its own before moving to the
                next.
              </p>
            </div>
          </motion.div>

          <div className="cs-versions">
            <motion.div className="cs-ver-card" {...reveal}>
              <div className="cs-ver-top">
                <small>{study.versions.first.tag}</small>
                <span className="cs-ver-size">{study.versions.first.size}</span>
              </div>
              <h3>{study.versions.first.title}</h3>
              <div className="cs-ver-stack">{study.versions.first.stack}</div>
              <p>{study.versions.first.body}</p>
            </motion.div>

            <motion.div
              className="cs-ver-card dark"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            >
              <div className="cs-ver-top">
                <small>{study.versions.rebuild.tag}</small>
                <span className="cs-ver-size">
                  {study.versions.rebuild.size}
                </span>
              </div>
              <h3>{study.versions.rebuild.title}</h3>
              <div className="cs-ver-stack">{study.versions.rebuild.stack}</div>
              <p>{study.versions.rebuild.body}</p>
            </motion.div>
          </div>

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
                <em>Phase {phase.step}</em>
                <h4>{phase.title}</h4>
                <p>{phase.summary}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 03 · App Screens Gallery */}
        <section className="cs-section">
          <motion.div className="cs-section-head" {...reveal}>
            <div className="cs-kicker">03 · Core screens</div>
            <div>
              <h2 className="cs-h2">
                Designed for speed, <span>drawn without bloat.</span>
              </h2>
              <p className="cs-prose">
                Four core surfaces from the Kotlin build — home entry, custom
                Compose Canvas statistics, per-person lending, and multi-account
                transfers.
              </p>
            </div>
          </motion.div>

          <div className="cs-gallery-grid">
            {study.screens.map((screen, i) => (
              <motion.article
                key={screen.id}
                className="cs-screen-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: i * 0.07, ease: EASE }}
              >
                <div className="cs-phone-frame">
                  <div className="cs-phone-screen">
                    <img src={screen.image} alt={`${study.shortTitle} ${screen.title}`} />
                  </div>
                </div>
                <div className="cs-screen-meta">
                  <div className="cs-screen-label">
                    <span>{screen.label}</span>
                    {screen.highlight && <b>{screen.highlight}</b>}
                  </div>
                  <h3>{screen.title}</h3>
                  <p>{screen.caption}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 04 · Key Engineering Decisions */}
        <section className="cs-section">
          <motion.div className="cs-section-head" {...reveal}>
            <div className="cs-kicker">04 · Key decisions</div>
            <div>
              <h2 className="cs-h2">
                Every dependency had to <span>earn its bytes.</span>
              </h2>
            </div>
          </motion.div>

          <motion.div className="cs-decisions" {...reveal}>
            {study.decisions.map((row) => (
              <div key={row.decision} className="cs-decision-row">
                <strong>{row.decision}</strong>
                <span>{row.why}</span>
              </div>
            ))}
          </motion.div>
        </section>

        {/* 05 · Keeping Data Safe */}
        <section className="cs-section">
          <motion.div className="cs-section-head" {...reveal}>
            <div className="cs-kicker">05 · Data safety</div>
            <div>
              <h2 className="cs-h2">
                Zero balance drift <span>across the rewrite.</span>
              </h2>
            </div>
          </motion.div>

          <motion.div className="cs-safety" {...reveal}>
            <div>
              <h3>{study.dataSafety.headline}</h3>
              <p>{study.dataSafety.body}</p>
            </div>
            <ul className="cs-safety-list">
              {study.dataSafety.points.map((point) => (
                <li key={point}>
                  <i>✓</i>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        {/* 06 · What It Does */}
        <section className="cs-section">
          <motion.div className="cs-section-head" {...reveal}>
            <div className="cs-kicker">06 · Capabilities</div>
            <div>
              <h2 className="cs-h2">
                Focused features <span>for daily use.</span>
              </h2>
            </div>
          </motion.div>

          <div className="cs-features">
            {study.features.map((item, i) => (
              <motion.div
                key={item}
                className="cs-feature-item"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.04, ease: EASE }}
              >
                <span />
                {item}
              </motion.div>
            ))}
          </div>
        </section>

        {/* 07 · Result (Animated APK Comparison) */}
        <section className="cs-section">
          <motion.div className="cs-section-head" {...reveal}>
            <div className="cs-kicker">07 · Result</div>
            <div>
              <h2 className="cs-h2">
                35 MB down to <span>1.74 MB.</span>
              </h2>
              <p className="cs-prose">{study.resultNote}</p>
            </div>
          </motion.div>

          <div className="cs-chart" role="img" aria-label="Release APK size comparison from 35 MB down to 1.74 MB">
            {study.apkStages.map((stage, i) => {
              const pct = Math.max(4, (stage.sizeMb / maxMb) * 100);
              return (
                <div key={stage.label} className="cs-bar-row">
                  <div className="cs-bar-label">
                    <strong>{stage.label}</strong>
                    <small>{stage.subtitle}</small>
                  </div>
                  <div className="cs-bar-track">
                    <motion.div
                      className={`cs-bar-fill ${stage.tone}`}
                      initial={{ width: "0%" }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.9,
                        delay: i * 0.1,
                        ease: EASE,
                      }}
                    />
                  </div>
                  <div className="cs-bar-val">{stage.displaySize}</div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 08 · What I Learned */}
        <section className="cs-section">
          <motion.div className="cs-section-head" {...reveal}>
            <div className="cs-kicker">08 · What I learned</div>
            <div>
              <p className="cs-learned">“{study.learned}”</p>
            </div>
          </motion.div>

          <motion.div className="cs-cta-card" {...reveal}>
            <div>
              <h2>{study.cta.heading}</h2>
              <p>{study.cta.subtext}</p>
            </div>
            <div className="cs-cta-buttons">
              <a className="btn k" href={`mailto:${SITE.email}`}>
                {study.cta.primaryLabel}
                <ArrowRightIcon />
              </a>
              <Link className="btn o" href="/#work">
                Back to Selected work
              </Link>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
