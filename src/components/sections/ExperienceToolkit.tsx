/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import {
  EXPERIENCE_LABELS,
  ROLES,
  SITE,
  TOOL_SLOTS,
  TOOLS,
} from "@/data/portfolio";
import {
  clamp,
  easeInOutCubic,
  easeOutCubic,
  isMobileViewport,
  lerp,
  sectionProgress,
  seg,
} from "@/lib/math";

const N = 16;

export function ExperienceToolkit() {
  const secRef = useRef<HTMLElement>(null);
  const stkRef = useRef<HTMLDivElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const icosRef = useRef<HTMLDivElement>(null);
  const ctrRef = useRef<HTMLDivElement>(null);
  const ct1Ref = useRef<HTMLHeadingElement>(null);
  const skhRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLDivElement>(null);
  const xhRef = useRef<HTMLDivElement>(null);
  const xpRef = useRef<HTMLDivElement>(null);
  const xsvgRef = useRef<SVGSVGElement>(null);
  const xbbsRef = useRef<HTMLDivElement>(null);
  const xndRef = useRef<HTMLDivElement>(null);
  const xcwRef = useRef<HTMLDivElement>(null);
  const xarRef = useRef<HTMLButtonElement>(null);
  const xcntRef = useRef<HTMLDivElement>(null);
  const xbarRef = useRef<HTMLElement>(null);

  const [hoveredTool, setHoveredTool] = useState<number>(-1);
  const activeToolRef = useRef(-1);
  const pRef = useRef(0);
  const activeRoleRef = useRef(-1);
  const xlockRef = useRef(0);
  const setRoleFnRef = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const sec = secRef.current;
    const st = stkRef.current;
    const dial = dialRef.current;
    const svg = svgRef.current;
    const icosBox = icosRef.current;
    const ctr = ctrRef.current;
    const ct1 = ct1Ref.current;
    const skh = skhRef.current;
    const node = nodeRef.current;
    const xh = xhRef.current;
    const xp = xpRef.current;
    const xsvg = xsvgRef.current;
    const xbbs = xbbsRef.current;
    const xnd = xndRef.current;
    const xcw = xcwRef.current;
    const xar = xarRef.current;
    const xcnt = xcntRef.current;
    const xbar = xbarRef.current;
    if (
      !sec ||
      !st ||
      !dial ||
      !svg ||
      !icosBox ||
      !ctr ||
      !ct1 ||
      !skh ||
      !node ||
      !xh ||
      !xp ||
      !xsvg ||
      !xbbs ||
      !xnd ||
      !xcw ||
      !xar ||
      !xcnt ||
      !xbar
    ) {
      return;
    }

    // Build dial SVG ticks, needles, dots
    let h =
      '<defs><linearGradient id="nd" gradientUnits="userSpaceOnUse" x1="0" y1="-40" x2="0" y2="-82"><stop offset="0" stop-color="#F6F5F1" stop-opacity="0"/><stop offset="1" stop-color="#555"/></linearGradient></defs><g id="dring">';
    for (let i = 0; i < 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      h += `<line class="tk" x1="${Math.sin(a) * 78}" y1="${-Math.cos(a) * 78}" x2="${Math.sin(a) * 80.5}" y2="${-Math.cos(a) * 80.5}" stroke="#C9C9C9" stroke-width=".35"/>`;
    }
    for (let i = 0; i < N; i++) {
      const rot = (i / N) * 360;
      h += `<g transform="rotate(${rot})"><line class="nl" x1="0" y1="-38" x2="0" y2="-74" stroke="url(#nd)" stroke-width=".45"/><line class="ps" x1="0" y1="-85" x2="0" y2="-${i % 2 ? 95 : 91}" stroke="#111" stroke-width=".9"/><circle class="pd" cx="0" cy="-${i % 2 ? 97 : 93}" r="3.1" fill="#111"/></g>`;
    }
    for (let i = 0; i < N; i++) {
      const a = ((i + 0.5) / N) * Math.PI * 2;
      h += `<circle class="sd" cx="${Math.sin(a) * 99}" cy="${-Math.cos(a) * 99}" r="1.1" fill="#C4C4C4"/>`;
    }
    svg.innerHTML = h + "</g>";

    const pd = Array.from(svg.querySelectorAll<SVGCircleElement>(".pd"));
    const ps = Array.from(svg.querySelectorAll<SVGLineElement>(".ps"));
    const nl = Array.from(svg.querySelectorAll<SVGLineElement>(".nl"));
    const sd = Array.from(svg.querySelectorAll<SVGCircleElement>(".sd"));
    const tk = Array.from(svg.querySelectorAll<SVGLineElement>(".tk"));
    const dring = svg.querySelector<SVGGElement>("#dring");

    // Word split for ct1
    if (!ct1.querySelector(".w")) {
      ct1.innerHTML = ct1.innerHTML.replace(
        /(\S+)/g,
        '<span class="w">$1</span>'
      );
    }
    const ct1Words = Array.from(ct1.querySelectorAll<HTMLElement>(".w"));

    const icEls = Array.from(icosBox.querySelectorAll<HTMLElement>(".ico"));
    const xbEls = Array.from(xbbs.querySelectorAll<HTMLElement>(".xbb"));
    const xcEls = Array.from(xcw.querySelectorAll<HTMLElement>(".xlt"));

    let geom = { W: 0, H: 0, mob: false, nx: 0, ny: 0, cx: 0, cy: 0, ch: 0, cwW: 0 };

    const layout = () => {
      const W = st.clientWidth;
      const H = st.clientHeight;
      const mob = W < 900;
      const nx = mob ? W * 0.27 : W * 0.5;
      const ny = mob ? H * 0.8 : H * 0.62;
      xnd.style.left = `${nx}px`;
      xnd.style.top = `${ny}px`;

      const cwW = mob ? W * 0.4 : Math.min(260, W * 0.18);
      const ch = cwW;
      xcw.style.width = `${cwW}px`;
      xcw.style.height = `${ch}px`;
      const cx = mob ? W * 0.54 : W * 0.66;
      const cy = mob ? H * 0.8 - ch / 2 : ny - ch / 2;
      xcw.style.left = `${cx}px`;
      xcw.style.top = `${cy}px`;

      xar.style.left = `${W * 0.5 - 22}px`;
      xar.style.top = `${mob ? H * 0.93 - 22 : H * 0.9 - 22}px`;
      xcnt.style.left = `${mob ? 20 : cx}px`;
      xcnt.style.top = `${mob ? H * 0.93 : cy - 30}px`;

      const mw = Math.max(...xbEls.map((b) => b.offsetWidth || 200));
      const hs = xbEls.map((b) => b.offsetHeight || 40);
      const gp = mob ? 6 : 14;
      const tot = hs.reduce((a, b) => a + b, 0) + gp * (hs.length - 1);
      let y = mob ? H * 0.2 : ny - tot / 2;
      xbEls.forEach((b, i) => {
        const x = mob ? 16 : W * 0.33 - mw;
        b.style.left = `${x}px`;
        b.style.top = `${mob ? y : y + hs[i] / 2}px`;
        y += hs[i] + gp;
      });

      geom = { W, H, mob, nx, ny, cx, cy, ch, cwW };
    };

    const placeCards = () => {
      const xa = activeRoleRef.current;
      xcEls.forEach((c, k) => {
        const d = k - xa;
        c.style.transform = geom.mob
          ? `translateY(${d * 30}px)`
          : `translateY(${d * 40}px) scale(${d ? 0.9 : 1})`;
        c.style.opacity = d ? "0" : "1";
        c.style.zIndex = String(10 - Math.abs(d));
      });
    };

    const fillBubbles = (i: number, anim: boolean) => {
      const r = ROLES[i];
      const vals = [
        r.role + (r.type === "Education" ? " · Student" : ""),
        `${r.co === "BSc in CSE" ? "University of Scholars" : `${r.co} · ${r.city}`}`,
        `${r.yr} · ${r.dur}`,
        r.about,
        r.mainProject,
      ];
      xbEls.forEach((b, k) => {
        const put = () => {
          const v = b.querySelector<HTMLElement>(".v");
          if (v) v.innerHTML = vals[k];
          b.classList.remove("sw");
          layout();
        };
        if (anim) {
          b.classList.add("sw");
          window.setTimeout(put, 220 + k * 40);
        } else {
          put();
        }
      });
    };

    const setRole = (i: number) => {
      if (i === activeRoleRef.current) return;
      const first = activeRoleRef.current < 0;
      activeRoleRef.current = i;
      fillBubbles(i, !first);
      xnd.classList.remove("pulse");
      void xnd.offsetWidth;
      xnd.classList.add("pulse");
      xcnt.textContent = `${String(i + 1).padStart(2, "0")} / ${String(ROLES.length).padStart(2, "0")} · ${ROLES[i].co}`;
      placeCards();
    };
    setRoleFnRef.current = setRole;

    const drawCurves = () => {
      if (!geom.W) return;
      const { W, H, nx, ny, cx, cy, ch, mob } = geom;
      xsvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const sr = st.getBoundingClientRect();
      const nr = mob ? 48 : 75;
      let s = "";
      xbEls.forEach((b, i) => {
        const r = b.getBoundingClientRect();
        const x = mob ? r.left - sr.left + 18 + i * 14 : r.right - sr.left;
        const y = mob ? r.bottom - sr.top : r.top - sr.top + r.height / 2;
        if (mob) {
          if (i === xbEls.length - 1) {
            s += `<path class="on" d="M${W / 2} ${y + 6} C ${W / 2} ${y + 60}, ${nx} ${ny - 120}, ${nx} ${ny - nr}"/><circle cx="${W / 2}" cy="${y + 6}" r="3"/>`;
          }
        } else {
          const ex = nx - nr;
          const x1 = x + 22;
          const m = (x1 + ex) / 2;
          s += `<path class="on" d="M${x} ${y} H ${x1} C ${m} ${y}, ${m} ${ny}, ${ex} ${ny}"/><circle class="st" cx="${x}" cy="${y}" r="2.5"/>`;
        }
      });
      s += mob
        ? `<path class="out" d="M${nx + nr} ${ny} L ${cx} ${ny}"/>`
        : `<path class="out" d="M${nx + nr} ${ny} C ${nx + 140} ${ny}, ${cx - 80} ${cy + ch / 2}, ${cx} ${cy + ch / 2}"/><circle cx="${cx}" cy="${cy + ch / 2}" r="3"/>`;
      xsvg.innerHTML = s;
    };

    const onResize = () => {
      layout();
      placeCards();
    };
    window.addEventListener("resize", onResize);
    document.fonts.ready.then(() => {
      layout();
      setRole(0);
      placeCards();
    });

    let rafId = 0;
    const tick = () => {
      const r = sectionProgress(sec);
      const p = r < 0.55 ? 0.4 + (r / 0.55) * (0.995 - 0.4) : 0.07 + ((r - 0.55) / 0.45) * 0.22;
      pRef.current = p;

      const mob = isMobileViewport();
      const W = st.clientWidth;
      const H = st.clientHeight;

      skh.style.opacity = r >= 0.55 ? "1" : "0";

      if (activeToolRef.current >= 0 && (p <= 0.12 || p >= 0.3)) {
        activeToolRef.current = -1;
        setHoveredTool(-1);
      }

      // Word reveal on center heading
      const q = seg(p, 0, 0.04);
      const wn = ct1Words.length;
      ct1Words.forEach((w, i) => {
        const k = clamp(q * (wn + 3) - i, 0, 1);
        w.style.opacity = String(k);
        w.style.filter = k < 1 ? `blur(${(1 - k) * 8}px)` : "none";
        w.style.transform = `translateY(${(1 - k) * 12}px)`;
      });

      const nf = seg(p, 0.03, 0.15) * N;
      pd.forEach((e, i) => {
        const k = clamp(nf - i);
        e.style.opacity = String(k);
        e.setAttribute("r", String(3.1 * (0.5 + 0.5 * k)));
      });
      ps.forEach((e, i) => {
        e.style.opacity = String(clamp(nf - i - 0.3));
      });
      sd.forEach((e, i) => {
        e.style.opacity = String(clamp(nf - i - 0.5));
      });

      const nd = seg(p, 0.15, 0.21);
      nl.forEach((e, i) => {
        e.style.opacity = String(clamp(nd * 1.4 - i * 0.02));
      });
      tk.forEach((e, i) => {
        e.style.opacity = String(clamp(nd * 96 * 1.2 - i));
      });

      const RR = seg(p, 0.13, 0.32) * 30;
      dring?.setAttribute("transform", `rotate(${RR})`);

      const c = easeInOutCubic(seg(p, 0.3, 0.37));
      const dw = dial.clientWidth || 1;
      const ppu = dw / 220;
      const cy0 = H * 0.52;

      dial.style.transform = `translate(-50%,-50%) scale(${lerp(1, (140 / dw) * 0.9, c)})`;
      dial.style.opacity = String(1 - seg(p, 0.35, 0.38));
      ctr.style.opacity = String(1 - seg(p, 0.3, 0.33));

      const no = seg(p, 0.35, 0.39) * (1 - seg(p, 0.42, 0.46));
      node.style.top = `${lerp(cy0, mob ? H * 0.47 : H * 0.62, easeInOutCubic(seg(p, 0.38, 0.44)))}px`;
      node.style.opacity = String(no);
      node.style.transform = `translate(-50%,-50%) scale(${0.6 + 0.4 * easeOutCubic(seg(p, 0.35, 0.4))})`;

      const hq = easeOutCubic(seg(p, 0.36, 0.41));
      xh.style.opacity = String(hq);
      xh.style.transform = `translateX(-50%) translateY(${(1 - hq) * 24}px)`;

      // Scatter icons
      const foIco = 1 - seg(p, 0.29, 0.33);
      icEls.forEach((e, i) => {
        const k = clamp((nf - i - 0.4) * 1.5);
        let x: number;
        let y: number;
        let sz: number;
        if (mob) {
          const a = (((i / N) * 360 + RR) * Math.PI) / 180;
          const rr = (i % 2 ? 97 : 93) * ppu;
          x = W / 2 + Math.sin(a) * rr;
          y = cy0 - Math.cos(a) * rr;
          sz = 26;
        } else {
          const [sg, sl] = TOOL_SLOTS[i];
          const R0 = 106 * ppu + 30;
          const AW = Math.max(60, W / 2 - R0 - 70);
          x = W / 2 + sg * (R0 + sl[0] * AW);
          y = cy0 + sl[1] * Math.min(H * 0.36, dw * 0.5);
          sz = sl[2];
        }
        e.style.transform = `translate(-50%,-50%) translate(${x}px,${y + (1 - easeOutCubic(k)) * 18}px)`;
        e.style.opacity = String(k * foIco);
        e.style.pointerEvents = k * foIco > 0.5 ? "auto" : "none";
        const im = e.firstElementChild as HTMLElement | null;
        if (im) {
          im.style.width = `${sz}px`;
          im.style.height = `${sz}px`;
        }
        const sp = e.lastElementChild as HTMLElement | null;
        if (sp) sp.style.display = mob ? "none" : "";
      });

      // Experience layer
      const xq = easeOutCubic(seg(p, 0.43, 0.47));
      xp.style.opacity = String(xq);
      xp.style.pointerEvents = xq > 0.5 ? "auto" : "none";

      if (Date.now() - xlockRef.current > 2500) {
        setRole(
          Math.min(
            ROLES.length - 1,
            Math.floor(seg(p, 0.45, 0.98) * ROLES.length)
          )
        );
      }
      if (xq > 0) drawCurves();
      xbar.style.width = `${seg(p, 0.45, 0.98) * 100}%`;

      // Cross-fade & blur between Experience and Toolkit at r = 0.55
      const fo = r < 0.55 ? 1 - easeInOutCubic(seg(r, 0.49, 0.55)) : 0;
      const fi = r >= 0.55 ? easeInOutCubic(seg(r, 0.55, 0.59)) : 1;

      xp.style.opacity = String(Number(xp.style.opacity) * fo);
      xp.style.transform = `translateY(${-(1 - fo) * 60}px)`;
      xh.style.opacity = String(Number(xh.style.opacity) * fo);
      xh.style.translate = `0 ${-(1 - fo) * 40}px`;

      if (r >= 0.55) {
        [dial, ctr, skh].forEach((el) => {
          const cur = el.style.opacity === "" ? 1 : Number(el.style.opacity);
          el.style.opacity = String(cur * fi);
        });
        icosBox.style.opacity = String(fi);
        icosBox.style.transform = `scale(${0.92 + 0.08 * fi})`;
        dial.style.filter = `blur(${(1 - fi) * 8}px)`;
      } else {
        dial.style.filter = "";
        icosBox.style.transform = "";
        icosBox.style.opacity = "";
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
      window.removeEventListener("resize", onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNextRole = () => {
    xlockRef.current = Date.now();
    setRoleFnRef.current((activeRoleRef.current + 1) % ROLES.length);
  };

  const activeTool = hoveredTool >= 0 ? TOOLS[hoveredTool] : null;

  return (
    <section
      id="idea"
      ref={secRef}
      className={hoveredTool >= 0 ? "hv" : undefined}
    >
      <div className="stk" ref={stkRef}>
        <div className="dial" ref={dialRef}>
          <svg viewBox="-110 -110 220 220" ref={svgRef} />
        </div>

        <div ref={icosRef}>
          {TOOLS.map((tool, i) => (
            <div
              key={tool.name}
              className={`ico${hoveredTool === i ? " on" : ""}`}
              data-i={i}
              onMouseEnter={() => {
                if (pRef.current > 0.12 && pRef.current < 0.3) {
                  activeToolRef.current = i;
                  setHoveredTool(i);
                }
              }}
              onMouseLeave={() => {
                activeToolRef.current = -1;
                setHoveredTool(-1);
              }}
              onClick={() => {
                if (pRef.current > 0.12 && pRef.current < 0.3) {
                  const next = activeToolRef.current === i ? -1 : i;
                  activeToolRef.current = next;
                  setHoveredTool(next);
                }
              }}
            >
              <img src={tool.icon} alt={tool.name} />
              <span>{tool.name}</span>
            </div>
          ))}
        </div>

        <div className="skh capitalize" ref={skhRef}>
          <span>My toolkit</span>the tools I design and ship with.
        </div>

        <div className="ctr" ref={ctrRef}>
          <h2 ref={ct1Ref}>16 tools. Zero handoffs.</h2>
          <div className="tinfo">
            {activeTool ? (
              <>
                <img src={activeTool.icon} alt={activeTool.name} />
                <small className="mono">{activeTool.category}</small>
                <h3>{activeTool.name}</h3>
                <p>{activeTool.description}</p>
                <em>{activeTool.years}</em>
              </>
            ) : (
              <>
                <img alt="" />
                <small className="mono" />
                <h3 />
                <p />
                <em />
              </>
            )}
          </div>
        </div>

        <div className="node" ref={nodeRef}>
          <b>
            <img src={SITE.portrait} alt="" />
          </b>
        </div>

        <div className="xh capitalize" ref={xhRef}>
          <span>My experience</span>Where I’ve worked, and what I shipped.
        </div>

        <div className="xp" ref={xpRef}>
          <svg className="xcs" ref={xsvgRef} />
          <div className="xbbs" ref={xbbsRef}>
            {EXPERIENCE_LABELS.map((label) => (
              <div key={label} className="xbb">
                <span className="tx">
                  <small>{label}</small>
                  <span className="v" />
                </span>
                <i className="dt" />
              </div>
            ))}
          </div>

          <div className="xnd" ref={xndRef}>
            <span className="dr" />
            <span className="gd" />
            <span className="lg">
              <img src={SITE.portrait} alt="Sojib" />
            </span>
          </div>

          <div className="xcw" ref={xcwRef}>
            {ROLES.map((r) => (
              <div key={r.co} className="xlt">
                <span className="ty">{r.type}</span>
                <div className="lgm">
                  <img src={r.logoSrc} alt={r.co} />
                </div>
                <span className="nm">{r.co}</span>
              </div>
            ))}
          </div>

          <button
            ref={xarRef}
            type="button"
            className="xar"
            aria-label="Next role"
            onClick={handleNextRole}
          >
            ›
          </button>

          <div className="xcnt mono" ref={xcntRef} />
          <div className="xbar">
            <i ref={xbarRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
