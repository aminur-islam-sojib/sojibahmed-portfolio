"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { HERO_CHIPS, HERO_STATS, SITE } from "@/data/portfolio";
import { prefersReducedMotion, sectionProgress, seg } from "@/lib/math";

const ROLE_WORDS = SITE.roleWords;

export function Hero() {
  const secRef = useRef<HTMLElement>(null);
  const bwRef = useRef<HTMLDivElement>(null);
  const hlayRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<0 | 1>(0);
  const [hintHidden, setHintHidden] = useState(false);
  const autoRef = useRef(true);
  const modeRef = useRef<0 | 1>(0);

  // Swap background word DOM nodes with clip-path vertical letter stagger
  const renderRoleWord = useRef<(m: 0 | 1, first?: boolean) => void>(() => {});

  useEffect(() => {
    const bw = bwRef.current;
    if (!bw) return;

    const fit = () => {
      bw.style.fontSize = "100px";
      let maxW = 0;
      ROLE_WORDS.forEach((word) => {
        const probe = document.createElement("span");
        probe.style.cssText =
          "position:absolute;visibility:hidden;white-space:nowrap;font:800 100px/.9 var(--font-bg),sans-serif;letter-spacing:-0.035em;text-transform:uppercase";
        probe.textContent = word;
        bw.appendChild(probe);
        maxW = Math.max(maxW, probe.getBoundingClientRect().width);
        probe.remove();
      });
      if (maxW <= 0) return;
      const fs = (100 * window.innerWidth * 0.97) / maxW;
      bw.style.fontSize = `${fs}px`;
      const parentH = bw.parentElement?.clientHeight || window.innerHeight;
      const mob = window.innerWidth < 900;
      bw.style.top = `${parentH * (mob ? 0.49 : 0.44) - fs * 0.9}px`;
    };

    const swapWord = (m: 0 | 1, first = false) => {
      const old = bw.querySelector<HTMLElement>(".ln:not(.gone)");
      const ln = document.createElement("div");
      ln.className = "ln wait";
      ln.innerHTML = [...ROLE_WORDS[m]]
        .map(
          (ch, i) =>
            `<span><i style="--d:${(first ? 0.05 : 0.18) + i * 0.04}s">${ch}</i></span>`
        )
        .join("");
      bw.appendChild(ln);
      fit();

      if (old) {
        old.querySelectorAll<HTMLElement>("i").forEach((el, i) => {
          el.style.setProperty("--d", `${i * 0.035}s`);
        });
        old.classList.add("gone");
        window.setTimeout(() => old.remove(), 1400);
      }
      requestAnimationFrame(() =>
        requestAnimationFrame(() => ln.classList.remove("wait"))
      );
    };

    renderRoleWord.current = swapWord;
    document.fonts.ready.then(() => swapWord(0, true));
    window.addEventListener("resize", fit);

    // Scroll parallax + fade for big word and overlay (single throttled rAF)
    let rafId = 0;
    const renderHero = () => {
      rafId = 0;
      const p = sectionProgress(secRef.current);
      bw.style.transform = `translateY(${p * -18}vh) scale(${1 - p * 0.08})`;
      bw.style.opacity = String(1 - p * 1.2);
      const hlay = hlayRef.current;
      if (hlay) {
        const f = 1 - seg(p, 0.15, 0.55);
        hlay.style.opacity = String(f);
        hlay.style.translate = `0 ${-p * 120}px`;
      }
    };
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(renderHero);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    renderHero();

    // Auto-switch at 1.5s, then cycle every 2.8s until user interaction or scroll > 0.6
    let intervalId: number | undefined;
    const firstTimer = window.setTimeout(() => {
      if (
        autoRef.current &&
        !prefersReducedMotion() &&
        sectionProgress(secRef.current) < 0.6
      ) {
        modeRef.current = 1;
        setMode(1);
        swapWord(1);
      }
      intervalId = window.setInterval(() => {
        if (
          autoRef.current &&
          !prefersReducedMotion() &&
          sectionProgress(secRef.current) < 0.6
        ) {
          const next: 0 | 1 = modeRef.current === 0 ? 1 : 0;
          modeRef.current = next;
          setMode(next);
          swapWord(next);
        }
      }, 2800);
    }, 1500);

    return () => {
      window.removeEventListener("resize", fit);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(firstTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleToggle = (next: 0 | 1) => {
    autoRef.current = false;
    setHintHidden(true);
    if (next === modeRef.current) return;
    modeRef.current = next;
    setMode(next);
    renderRoleWord.current(next, false);
  };

  return (
    <section id="home" ref={secRef} className={mode === 1 ? "cm" : undefined}>
      <div className="stk">
        <div className="bw" ref={bwRef} aria-hidden="true" />
        <img
          className="pt"
          src={SITE.portrait}
          alt={SITE.portraitAlt}
          fetchPriority="high"
          decoding="sync"
        />

        <div className="tg" role="group" aria-label="Role view toggle">
          <button
            type="button"
            className={mode === 0 ? "on" : undefined}
            onClick={() => handleToggle(0)}
          >
            {mode === 0 && (
              <motion.span
                layoutId="hero-toggle-knob"
                className="tg-knob"
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 32,
                }}
              />
            )}
           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-square-terminal preview-icon"><path d="m7 11 2-2-2-2"/><path d="M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/></svg>
            Developer
          </button>

          <button
            type="button"
            className={mode === 1 ? "on" : undefined}
            onClick={() => handleToggle(1)}
          >
            {mode === 1 && (
              <motion.span
                layoutId="hero-toggle-knob"
                className="tg-knob"
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 32,
                }}
              />
            )}
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            >
              <path d="M2 4.5a1 1 0 0 1 1-1h3.2l1.3 1.5H13a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />
            </svg>
            Portfolio
          </button>
        </div>

        <div className="tgh" style={{ opacity: hintHidden ? 0 : undefined }}>
          tap to switch
        </div>

        <div className="scr mono">
          <span />
          Scroll
        </div>

        <div className="hlay" ref={hlayRef}>
          <div
            className="hcl hin"
            style={{ "--hd": ".25s" } as React.CSSProperties}
          >
            <h1>
              I build it in Next.js.
              <br />
              <span>From UI to database.</span>
            </h1>
            <div className="hav">
              <i />
              {SITE.availability}
            </div>
          </div>

          <div
            className="hst hin"
            style={{ "--hd": ".45s" } as React.CSSProperties}
          >
            {HERO_STATS.map((s) => (
              <div key={s.label}>
                <b>{s.value}</b>
                <small>{s.label}</small>
              </div>
            ))}
          </div>

          {HERO_CHIPS.map((chip) => (
            <div
              key={chip.id}
              className={`hch hin ${chip.className}`}
              style={{ "--hd": chip.delay } as React.CSSProperties}
            >
              <i className={chip.isGreenDot ? "g" : undefined}>{chip.glyph}</i>
              {chip.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
