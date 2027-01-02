"use client";

import { useEffect, useRef, useState } from "react";
import { TOOLS } from "@/data/portfolio";

function roundedRectPoint(s: number, r: number, t: number): [number, number] {
  const h = s / 2;
  const st = s - 2 * r;
  const arc = (Math.PI * r) / 2;
  const L = 4 * st + 4 * arc;
  let d = ((t % 1) + 1) % 1;
  d *= L;

  const segs: [number, (k: number) => [number, number]][] = [
    [st, (k) => [-h + r + k, -h]],
    [
      arc,
      (k) => {
        const a = -Math.PI / 2 + k / r;
        return [h - r + Math.cos(a) * r, -h + r + Math.sin(a) * r];
      },
    ],
    [st, (k) => [h, -h + r + k]],
    [
      arc,
      (k) => {
        const a = k / r;
        return [h - r + Math.cos(a) * r, h - r + Math.sin(a) * r];
      },
    ],
    [st, (k) => [h - r - k, h]],
    [
      arc,
      (k) => {
        const a = Math.PI / 2 + k / r;
        return [-h + r + Math.cos(a) * r, h - r + Math.sin(a) * r];
      },
    ],
    [st, (k) => [-h, h - r - k]],
    [
      arc,
      (k) => {
        const a = Math.PI + k / r;
        return [-h + r + Math.cos(a) * r, -h + r + Math.sin(a) * r];
      },
    ],
  ];

  for (const [len, fn] of segs) {
    if (d <= len) return fn(d);
    d -= len;
  }
  return [-h + r, -h];
}

export function MobileSkills() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const ics = Array.from(stage.querySelectorAll<HTMLElement>(".ic"));

    let lastIdx = 0;
    let rafId = 0;
    let isVisible = false;
    const loop = (tm: number) => {
      if (!isVisible || stage.offsetParent === null) {
        rafId = 0;
        return;
      }
      ics.forEach((el, i) => {
        const outer = i < 10;
        const n = outer ? 10 : 6;
        const j = outer ? i : i - 10;
        const u = j / n + tm * (outer ? 0.000022 : -0.00003);
        const [x, y] = roundedRectPoint(
          outer ? 300 : 190,
          outer ? 76 : 50,
          u
        );
        el.style.transform = `translate(${x}px,${y}px)`;
      });

      const k = Math.floor(tm / 2200) % TOOLS.length;
      if (k !== lastIdx) {
        lastIdx = k;
        setActive(k);
      }

      rafId = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible && !rafId && stage.offsetParent !== null) {
          rafId = requestAnimationFrame(loop);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "100px 0px" }
    );
    io.observe(stage);

    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const t = TOOLS[active];

  return (
    <div className="mob" id="msk">
      <div className="sec">
        <div className="sh">
          <small>Skills · 16 tools</small>
          <h2>
            My toolkit,
            <br />
            <span>from Figma to deploy.</span>
          </h2>
        </div>

        <div className="s4" ref={stageRef}>
          <div
            className="rg"
            style={{ width: 300, height: 300, borderRadius: 76 }}
          />
          <div
            className="rg"
            style={{ width: 190, height: 190, borderRadius: 50 }}
          />
          <div className="c">
            <b>16</b>
            <small>tools, zero handoffs</small>
          </div>
          {TOOLS.map((tool, i) => (
            <div
              key={tool.name}
              className="ic"
              style={{
                boxShadow:
                  i === active ? "0 0 0 2px #0E0E0E" : undefined,
              }}
              onClick={() => setActive(i)}
            >
              <img src={tool.icon} alt={tool.name} />
            </div>
          ))}
        </div>

        <div className="sinfo">
          <img src={t.icon} alt={t.name} />
          <div>
            <small>
              {t.category} · {t.years}
            </small>
            <b>{t.name}</b>
            <p>{t.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
