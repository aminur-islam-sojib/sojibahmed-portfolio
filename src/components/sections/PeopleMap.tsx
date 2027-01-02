"use client";

import { useEffect, useRef } from "react";
import { MAP_DOTS, TESTIMONIALS } from "@/data/portfolio";
import {
  easeInOutCubic,
  isMobileViewport,
  lerp,
  sectionProgress,
  seg,
} from "@/lib/math";

export function PeopleMap() {
  const secRef = useRef<HTMLElement>(null);
  const stkRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const cityRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const sec = secRef.current;
    const st = stkRef.current;
    const map = mapRef.current;
    const cardsBox = cardsRef.current;
    if (!sec || !st || !map || !cardsBox) return;

    const cardEls = Array.from(cardsBox.querySelectorAll<HTMLElement>(".ppc"));

    let rafId = 0;
    const tick = () => {
      const r0 = sec.getBoundingClientRect();
      if (r0.bottom >= 0 && r0.top <= window.innerHeight) {
        const p = sectionProgress(sec);
        const mob = isMobileViewport();
        const W = st.clientWidth;
        const H = st.clientHeight;
        const mr = map.getBoundingClientRect();
        const sr = st.getBoundingClientRect();
        const n = TESTIMONIALS.length;
        const L = 0.9 / n;
        const sm = mob ? 0.3 : 0.45;

        cardEls.forEach((d, i) => {
          const t = TESTIMONIALS[i];
          const a = 0.03 + i * L;
          const up = easeInOutCubic(seg(p, a, a + L * 0.4));
          const fly = easeInOutCubic(seg(p, a + L * 0.62, a + L * 1.05));
          const w = d.offsetWidth;
          const h = d.offsetHeight;
          const cx = W / 2;
          const cy = H * (mob ? 0.55 : 0.56);
          const pxu = mob
            ? 150 + ((t.pin[0] - 120) / 760) * 700
            : t.pin[0];
          const px = mr.left - sr.left + (pxu / 1000) * mr.width;
          const py = mr.top - sr.top + (t.pin[1] / 480) * mr.height;

          const x = lerp(cx, px, fly);
          const y = lerp(cy + (1 - up) * H, py, fly);
          const sc = lerp(1, sm, fly);
          const rot = lerp(t.angle + (1 - up) * 18, t.angle, fly);

          d.style.transform = `translate(${x - w / 2}px,${y - h / 2}px) rotate(${rot}deg) scale(${sc})`;
          d.style.opacity = up > 0 ? "1" : "0";
          d.style.zIndex = String(fly >= 1 ? 4 : 20 + i);

          const ln = lineRefs.current[i];
          if (ln) {
            ln.setAttribute("x2", String(pxu));
            ln.setAttribute("opacity", fly > 0.95 ? "0.9" : "0");
          }

          const city = cityRefs.current[i];
          if (city) {
            city.style.background = fly > 0.95 ? t.color : "#0E0E0E";
            city.style.transform = `scale(${up > 0 && fly < 1 ? 1.5 : 1})`;
          }
        });
      }
      rafId = 0;
    };

    let isVisible = false;
    const schedule = () => {
      if (!isVisible || rafId) return;
      rafId = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) schedule();
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(sec);
    tick();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="people" ref={secRef}>
      <div className="stk" ref={stkRef}>
        <div className="pmh">
          <h2>
            Trusted by teams
            <br />
            <span>in six cities.</span>
          </h2>
          <p className="pmsub">
            Six notes from people I shipped with, pinned where they work.
          </p>
        </div>

        <div className="pmap" ref={mapRef}>
          <svg viewBox="0 0 1000 480">
            {MAP_DOTS.map(([x, y], idx) => (
              <circle key={idx} cx={x} cy={y} r={2.6} fill="#D3CFC6" />
            ))}
            {TESTIMONIALS.map((t, i) => (
              <line
                key={t.city}
                ref={(el) => {
                  lineRefs.current[i] = el;
                }}
                x1={t.xy[0]}
                y1={t.xy[1]}
                x2={t.pin[0]}
                y2={t.pin[1]}
                stroke={t.color}
                strokeWidth={1.4}
                strokeDasharray="4 4"
                opacity={0}
              />
            ))}
          </svg>

          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.city}
              ref={(el) => {
                cityRefs.current[i] = el;
              }}
              className="pcity"
              style={{
                left: `${t.xy[0] / 10}%`,
                top: `${t.xy[1] / 4.8}%`,
              }}
            >
              <span>{t.city}</span>
            </div>
          ))}
        </div>

        <div ref={cardsRef}>
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="ppc"
              style={{ "--pc": t.color } as React.CSSProperties}
            >
              <img src={t.image} alt={t.name} loading="lazy" decoding="async" />
              <q>“{t.quote}”</q>
              <div className="pw2">
                <img src={t.image} alt="" loading="lazy" decoding="async" />
                <div>
                  <b>{t.name}</b>
                  <small>{t.role}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
