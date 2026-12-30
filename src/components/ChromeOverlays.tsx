"use client";

import { useEffect, useRef } from "react";

export function ChromeOverlays() {
  const sbarRef = useRef<HTMLDivElement>(null);
  const grainRef = useRef<HTMLDivElement>(null);
  const curRef = useRef<HTMLDivElement>(null);
  const curdRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sbar = sbarRef.current;
    const grain = grainRef.current;
    const cur = curRef.current;
    const curd = curdRef.current;
    if (!sbar || !cur || !curd) return;

    let mx = -99;
    let my = -99;
    let cx = -99;
    let cy = -99;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      cur.classList.add("on");
      curd.classList.add("on");
      curd.style.transform = `translate(${mx}px,${my}px)`;
    };

    const onLeave = () => {
      cur.classList.remove("on");
      curd.classList.remove("on");
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      cur.classList.toggle(
        "big",
        !!target?.closest("a,button,.pi,.wli li,.pcd,.ico")
      );
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mouseover", onOver);

    // Magnetic buttons
    const mags = Array.from(
      document.querySelectorAll<HTMLElement>(".cta, .brand, #cbt .btn")
    );
    const magHandlers = mags.map((b) => {
      b.classList.add("mg");
      const move = (e: MouseEvent) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
      };
      const leave = () => {
        b.style.transform = "";
      };
      b.addEventListener("mousemove", move);
      b.addEventListener("mouseleave", leave);
      return { b, move, leave };
    });

    let rafId = 0;
    const tick = () => {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      cur.style.transform = `translate(${cx}px,${cy}px)`;

      if (grain) {
        const idea = document.getElementById("idea");
        const threshold = idea
          ? idea.offsetTop + idea.offsetHeight - window.innerHeight * 0.5
          : window.innerHeight * 1.1;
        grain.style.opacity = window.scrollY < threshold ? "0" : "";
      }

      const h = document.documentElement;
      const denom = Math.max(1, h.scrollHeight - window.innerHeight);
      sbar.style.transform = `scaleX(${window.scrollY / denom})`;

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mouseover", onOver);
      magHandlers.forEach(({ b, move, leave }) => {
        b.removeEventListener("mousemove", move);
        b.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return (
    <>
      <div className="grain" ref={grainRef} aria-hidden="true" />
      <div className="sbar" ref={sbarRef} aria-hidden="true" />
      <div className="cur" ref={curRef} aria-hidden="true" />
      <div className="curd" ref={curdRef} aria-hidden="true" />
    </>
  );
}
