"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MOBILE_NAV_ITEMS, NAV_ITEMS, SITE } from "@/data/portfolio";
import { sectionProgress } from "@/lib/math";

export function Header() {
  const [active, setActive] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateSpy = () => {
      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(
          item.id === "skills" ? "idea" : item.id
        );
        if (!el) continue;
        if (el.getBoundingClientRect().top >= window.innerHeight * 0.45) {
          continue;
        }
        if (item.id === "skills" && sectionProgress(el) < 0.545) {
          continue;
        }
        current = item.id;
      }
      setActive((prev) => (prev === current ? prev : current));
      rafId = requestAnimationFrame(updateSpy);
    };

    rafId = requestAnimationFrame(updateSpy);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    href: string
  ) => {
    if (id === "skills") {
      e.preventDefault();
      const s = document.getElementById("idea");
      if (s) {
        window.scrollTo({
          top: s.offsetTop + (s.offsetHeight - window.innerHeight) * 0.6,
          behavior: "smooth",
        });
      }
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="hd">
        <a
          className="brand"
          href="#home"
          onClick={(e) => handleNavClick(e, "home", "#home")}
        >
          <b>{SITE.initial}</b>
          {SITE.name}
        </a>

        <nav className="nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                data-t={item.id}
                className={isActive ? "on" : undefined}
                onClick={(e) => handleNavClick(e, item.id, item.href)}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <a
          className="cta"
          href="#contact"
          onClick={(e) => handleNavClick(e, "contact", "#contact")}
        >
          <i />
          Let’s talk
        </a>

        <button
          className="mb"
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>

      <div className={`mm${menuOpen ? " on" : ""}`} aria-hidden={!menuOpen}>
        {MOBILE_NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </>
  );
}
