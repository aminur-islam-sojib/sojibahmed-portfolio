"use client";

import { useEffect, useRef } from "react";
import { SITE, SOCIAL_LINKS } from "@/data/portfolio";
import { clamp, sectionProgress, seg } from "@/lib/math";

export function Contact() {
  const secRef = useRef<HTMLElement>(null);
  const cavRef = useRef<HTMLDivElement>(null);
  const chRef = useRef<HTMLHeadingElement>(null);
  const cbtRef = useRef<HTMLDivElement>(null);
  const cpRef = useRef<HTMLParagraphElement>(null);
  const csoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = secRef.current;
    const cav = cavRef.current;
    const ch = chRef.current;
    const cbt = cbtRef.current;
    const cp = cpRef.current;
    const cso = csoRef.current;
    if (!sec || !cav || !ch || !cbt || !cp || !cso) return;

    if (!ch.querySelector(".w")) {
      ch.innerHTML = ch.innerHTML
        .split(/(<span[^>]*>|<\/span>|<br>)/)
        .map((tok) =>
          /^</.test(tok)
            ? tok
            : tok.replace(/(\S+)/g, '<span class="w">$1</span>')
        )
        .join("");
    }
    const wordEls = Array.from(ch.querySelectorAll<HTMLElement>(".w"));

    let rafId = 0;
    let isVisible = false;
    const render = () => {
      rafId = 0;
      const r = sec.getBoundingClientRect();
      if (r.bottom >= 0 && r.top <= window.innerHeight) {
        const p = sectionProgress(sec);

        const q = seg(p, 0, 0.35);
        const n = wordEls.length;
        wordEls.forEach((w, i) => {
          const k = clamp(q * (n + 3) - i, 0, 1);
          w.style.opacity = String(k);
          w.style.filter = k < 1 ? `blur(${(1 - k) * 8}px)` : "none";
          w.style.transform = `translateY(${(1 - k) * 12}px)`;
        });

        cbt.style.opacity = String(seg(p, 0.3, 0.5));
        cp.style.opacity = String(seg(p, 0.4, 0.6));

        const cq = seg(p, 0, 0.25);
        cav.style.opacity = String(cq);
        cav.style.transform = `translateX(-50%) scale(${0.7 + 0.3 * cq})`;
        cso.style.opacity = String(seg(p, 0.5, 0.7));
      }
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
    io.observe(sec);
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

  return (
    <section id="contact" ref={secRef}>
      <div className="stk">
        <div className="cav" ref={cavRef}>
          <img
            src={SITE.portrait}
            alt={SITE.name}
            width={1200}
            height={1200}
            loading="lazy"
            decoding="async"
          />
          <i />
        </div>

        <h2 className="ch" ref={chRef}>
          Have something to build?
          <span className="g2">Let’s make it real.</span>
        </h2>

        <div className="cbt" id="cbt" ref={cbtRef}>
          <a className="btn k" href={`mailto:${SITE.email}`}>
            Email Sojib{" "}
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>

        <p className="cp" ref={cpRef}>
          {SITE.contactNote}
        </p>

        <div className="cso" ref={csoRef}>
          {SOCIAL_LINKS.map((s) => (
            <a key={s.label} href={s.href}>
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
