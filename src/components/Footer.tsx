"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FOOTER_WORK_LINKS, SITE, SOCIAL_LINKS } from "@/data/portfolio";
import { clamp, easeOutCubic, lerp } from "@/lib/math";

const LETTERS = "SOJIB AHMED".split("");
const AMP = [1.6, 0.5, 2.2, 0.9, 1.4, 1.9, 0.7, 1.2];

function formatDhakaTime(): string {
  return new Date().toLocaleTimeString("en-US", {
    timeZone: SITE.timezone,
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function Footer() {
  const fbigRef = useRef<HTMLDivElement>(null);
  const [clock, setClock] = useState<string>("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setClock(formatDhakaTime());
    const id = window.setInterval(() => {
      setClock(formatDhakaTime());
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const f = fbigRef.current;
    if (!f) return;
    const spans = Array.from(f.querySelectorAll<HTMLSpanElement>("span")).filter(
      (s) => s.textContent && s.textContent.trim().length > 0
    );

    let rafId = 0;
    let isVisible = false;
    const render = () => {
      rafId = 0;
      const r = f.getBoundingClientRect();
      const q = clamp(
        1 - (r.bottom - window.innerHeight + 40) / (window.innerHeight * 0.75)
      );
      spans.forEach((s, i) => {
        const k =
          lerp(0.18, 1, easeOutCubic(q)) +
          AMP[i % AMP.length] * Math.sin(q * Math.PI) * 0.55;
        s.style.transform = `scaleY(${k.toFixed(3)})`;
      });
    };
    const schedule = () => {
      if (!isVisible || rafId) return;
      rafId = requestAnimationFrame(render);
    };
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) schedule();
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(f);
    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer>
      <div className="fg">
        <div>
          <div className="fm">
            {SITE.email}
            <small>
              {SITE.location} ·{" "}
              <span suppressHydrationWarning>{clock}</span> local time
            </small>
          </div>
        </div>

        <div>
          <h3>Work</h3>
          {FOOTER_WORK_LINKS.map((l) => (
            <Link key={l.label} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>

        <div>
          <h3>Elsewhere</h3>
          {SOCIAL_LINKS.map((l) =>
            l.href.startsWith("http") ? (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {l.label}
              </a>
            ) : (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            )
          )}
        </div>

        <div>
          <h3>Contact</h3>
          <a href={`mailto:${SITE.email}`}>Email</a>
          <a href="#">Resume (PDF)</a>
          <a href="#">Book a call</a>
          <a href="#top" onClick={handleBackToTop}>
            Back to top ↑
          </a>
        </div>
      </div>

      <div className="fbig" ref={fbigRef} aria-label={SITE.name}>
        {LETTERS.map((ch, idx) =>
          ch === " " ? (
            <span key={idx} style={{ width: "3vw" }} />
          ) : (
            <span key={idx}>{ch}</span>
          )
        )}
      </div>

      <div className="fbt">
        <span>{SITE.credit}</span>
        <span>{SITE.copyright}</span>
      </div>
    </footer>
  );
}
