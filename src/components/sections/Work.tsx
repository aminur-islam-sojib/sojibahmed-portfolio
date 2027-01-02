"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { PROJECTS, SITE } from "@/data/portfolio";
import { clamp, isMobileViewport, sectionProgress, seg } from "@/lib/math";

const A0 = 0.4;
const A1 = 0.95;

const ICK =
  '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5l4 4 8-9"/></svg>';
const IAR =
  '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h14M12 5l5 5-5 5"/></svg>';
const IBM =
  '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5 3h10v14l-5-3.5L5 17z"/></svg>';

function cardVariant(
  n: number,
  d: number,
  ad: number,
  mob: boolean
): { t: string; o: number; c?: string; z?: number } {
  const c = clamp;
  switch (n) {
    case 2:
      return {
        t:
          d < 0
            ? `translateY(${d * 10}%) scale(${1 + d * 0.08})`
            : `translateY(${d * 118}%) rotate(${d * 1.5}deg)`,
        o: d < 0 ? c(1 + (d + 0.5) * 2) : c(1.6 - d),
      };
    case 3:
      return d < 0
        ? {
            t: `translateY(${d * 130}%) rotate(${d * 6}deg)`,
            o: c(1 + d * 1.4),
            z: 40,
          }
        : {
            t: `translateY(${Math.min(d, 3) * 7}%) scale(${1 - Math.min(d, 3) * 0.07})`,
            o: d > 3.2 ? 0 : 1,
            z: 30 - Math.round(d * 4),
          };
    case 4:
      return {
        t: `translateY(${d * 100}%) rotate(${d * 2}deg) scale(${1 - Math.min(ad, 1.5) * 0.22})`,
        o: c(1 - ad * (mob ? 1.2 : 0.7)),
      };
    case 5:
      return {
        t: `perspective(1400px) translateY(${d * 60}%) rotateX(${c(d, -1.2, 1.2) * -70}deg) scale(${1 - ad * 0.1})`,
        o: c(1 - ad * 1.1),
      };
    case 6:
      return d < 0
        ? { t: `scale(${1 - d * 0.35})`, o: c(1 + d * 1.6), z: 40 }
        : {
            t: `scale(${1 - Math.min(d, 2) * 0.22}) translateY(${Math.min(d, 2) * 6}%)`,
            o: c(1 - d * 0.6),
            z: 30 - Math.round(d * 4),
          };
    case 7:
      return d <= 0
        ? {
            t: `translateY(${d * 12}%) scale(${1 + d * 0.05})`,
            o: c(1 + d * 1.2),
            z: 20 + Math.round(d * 4),
          }
        : {
            t: "none",
            o: d < 1 ? 1 : 0,
            c: `inset(${c(d) * 100}% 0 0 0 round 30px)`,
            z: 30,
          };
    case 8: {
      const rot = (((Math.round(d) % 2) + 2) % 2 ? 1 : -1) * 4;
      return d < 0
        ? {
            t: `translateY(${-d * 8}px) rotate(${rot + d * 3}deg) scale(${1 + d * 0.04})`,
            o: c(1 + d * 0.3),
            z: 20 + Math.round(d * 4),
          }
        : {
            t: `translateY(${-d * 130}%) rotate(${rot + d * 12}deg)`,
            o: c(1 - d * 0.9),
            z: 30,
          };
    }
    case 9: {
      const a = d * 28;
      return {
        t: `translateX(${-(1 - Math.cos((a * Math.PI) / 180)) * 90}%) rotate(${a}deg)`,
        o: c(1 - ad * 0.45),
      };
    }
    case 10:
      return d < 0
        ? { t: `translateY(${d * 120}%)`, o: c(1 + d * 1.3) }
        : d < 1
          ? { t: `translateY(${d * 30}%) scale(${1 - d * 0.4})`, o: 1 }
          : {
              t: `translate(${d < 2 ? -26 : 26}%,78%) scale(.38)`,
              o: d > 2.5 ? 0 : 0.9,
            };
    default:
      return {
        t: `translateY(${d * 118}%) rotate(${d * 1.5}deg) scale(${1 - ad * 0.06})`,
        o: c(1 - ad * (mob ? 1.2 : 0.55)),
      };
  }
}

export function Work() {
  const secRef = useRef<HTMLElement>(null);
  const stkRef = useRef<HTMLDivElement>(null);
  const wwRef = useRef<HTMLDivElement>(null);
  const whRef = useRef<HTMLHeadingElement>(null);
  const wnRef = useRef<HTMLDivElement>(null);
  const pkRef = useRef<HTMLDivElement>(null);
  const wcRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = secRef.current;
    const st = stkRef.current;
    const ww = wwRef.current;
    const wh = whRef.current;
    const wn = wnRef.current;
    const pk = pkRef.current;
    const wc = wcRef.current;
    if (!sec || !st || !ww || !wh || !wn || !pk || !wc) return;

    const params = new URLSearchParams(window.location.search);
    const wvn = Number(params.get("wv")) || SITE.wvDefault;
    sec.dataset.wv = String(wvn);

    // Split heading into words for blur reveal
    if (!wh.querySelector(".w")) {
      wh.innerHTML = wh.innerHTML.replace(
        /(\S+)/g,
        '<span class="w">$1</span>'
      );
    }
    const wordEls = Array.from(wh.querySelectorAll<HTMLElement>(".w"));
    const piEls = Array.from(pk.querySelectorAll<HTMLElement>(".pi"));
    const wkEls = Array.from(wc.querySelectorAll<HTMLElement>(".wk"));

    let rafId = 0;
    const tick = () => {
      const r0 = sec.getBoundingClientRect();
      if (r0.bottom >= 0 && r0.top <= window.innerHeight) {
        const p = 0.44 + sectionProgress(sec) * 0.56;
        const mob = isMobileViewport();
        const W = st.clientWidth;

        const o = seg(p, 0.37, 0.42);
        ww.style.opacity = String(o);
        ww.style.pointerEvents = o > 0.5 ? "auto" : "none";

        const q = seg(p, 0.37, 0.44);
        const n = wordEls.length;
        wordEls.forEach((w, i) => {
          const k = clamp(q * (n + 3) - i, 0, 1);
          w.style.opacity = String(k);
          w.style.filter = k < 1 ? `blur(${(1 - k) * 8}px)` : "none";
          w.style.transform = `translateY(${(1 - k) * 12}px)`;
        });

        const act = seg(p, A0, A1) * (PROJECTS.length - 1);
        const ai = Math.round(act);
        wn.textContent = `${String(ai + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")}`;

        const isc = Math.min(1, W / 1400);
        piEls.forEach((e, i) => {
          const d = i - act;
          const ad = Math.abs(d);
          e.style.transform = `translate(${ad * ad * 7 * isc + ad * 26 * isc}px,${d * 62 * isc - 24}px) scale(${isc * (1 - ad * 0.03)})`;
          e.style.opacity = String(clamp(1 - ad * 0.22));
          e.style.filter = ad > 1.6 ? `blur(${(ad - 1.6) * 2.2}px)` : "none";

          const state = i === ai ? "a" : i < ai ? "c" : "b";
          if (e.dataset.s !== state) {
            e.dataset.s = state;
            e.classList.toggle("act", state === "a");
            const ic = e.querySelector<HTMLElement>(".ic");
            if (ic) {
              ic.innerHTML = state === "a" ? IAR : state === "c" ? ICK : IBM;
            }
            const existing = e.querySelector("em");
            if (state === "a" && !existing) {
              e.insertAdjacentHTML("beforeend", "<em>Read case</em>");
            } else if (state !== "a" && existing) {
              existing.remove();
            }
          }
        });

        wkEls.forEach((e, i) => {
          const d = i - act;
          const ad = Math.abs(d);
          const v = cardVariant(wvn, d, ad, mob);
          e.style.transform = v.t;
          e.style.opacity = String(v.o);
          e.style.clipPath = v.c || "";
          e.style.zIndex = String(
            v.z != null ? v.z : d < 0 ? 20 - Math.round(ad * 4) : 30 - Math.round(d * 4)
          );
          e.style.pointerEvents = ad < 0.5 ? "auto" : "none";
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
      { rootMargin: "250px 0px" }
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

  const jumpToProject = (index: number) => {
    const sec = secRef.current;
    if (!sec) return;
    const r = sec.getBoundingClientRect();
    const targetP =
      A0 + 0.02 + (index / (PROJECTS.length - 1)) * (A1 - A0 - 0.04);
    const scrollP = (targetP - 0.44) / 0.56;
    const top =
      window.scrollY +
      r.top +
      (sec.offsetHeight - window.innerHeight) * clamp(scrollP);
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section id="work" ref={secRef} data-wv={SITE.wvDefault}>
      <div className="stk" ref={stkRef}>
        <div id="ww" ref={wwRef}>
          <h2 className="wh" ref={whRef}>
            Selected work
          </h2>
          <p className="wsub">
            Six products, from first sketch to live code.
            <span>Scroll · or tap a project</span>
          </p>

          <div className="pk" ref={pkRef}>
            {PROJECTS.map((proj, i) => (
              <div
                key={proj.id}
                className="pi"
                data-i={i}
                role="button"
                tabIndex={0}
                onClick={() => jumpToProject(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    jumpToProject(i);
                  }
                }}
              >
                <span className="ic" />
                <span>{proj.title}</span>
              </div>
            ))}
          </div>

          <div className="wc" ref={wcRef}>
            {PROJECTS.map((proj, i) => (
              <article
                key={proj.id}
                className="wk"
                style={
                  {
                    "--c1": proj.gradient[2],
                    "--c2": proj.gradient[1],
                  } as React.CSSProperties
                }
              >
                <span className="tab">
                  <em>{String(i + 1).padStart(2, "0")}</em>
                  {proj.category} · {proj.platform}
                </span>
                <div className="cv">
                  <div className="res">
                    <b>{proj.metric}</b>
                    <small>{proj.metricLabel}</small>
                  </div>
                  <img
                    className="cph"
                    src={proj.image}
                    alt={`${proj.title} shown in use`}
                    width={1400}
                    height={1050}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="bd">
                  <div>
                    <div className="mt">
                      <span>{proj.category}</span>
                      <span>{proj.platform}</span>
                      <span>{proj.year}</span>
                      <span>{proj.status}</span>
                    </div>
                    <h3>{proj.title}</h3>
                    <p>{proj.description}</p>
                  </div>
                  <Link className="go" href={proj.href}>
                    Read the case study{" "}
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      width="14"
                      height="14"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="wn" ref={wnRef} />
        </div>
      </div>
    </section>
  );
}
