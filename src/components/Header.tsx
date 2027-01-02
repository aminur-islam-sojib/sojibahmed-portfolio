"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { MOBILE_NAV_ITEMS, NAV_ITEMS, SITE } from "@/data/portfolio";
import { sectionProgress } from "@/lib/math";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isCaseStudy = pathname.startsWith("/case-study");
  const [active, setActive] = useState<string>(isCaseStudy ? "work" : "home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActive(isCaseStudy ? "work" : "");
      return;
    }

    let rafId = 0;

    const updateSpy = () => {
      rafId = 0;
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
    };

    const schedule = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateSpy);
    };

    updateSpy();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isHome, isCaseStudy]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    href: string
  ) => {
    if (!isHome) return;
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

  const resolveHref = (href: string) => (isHome ? href : `/${href}`);

  return (
    <>
      <header className="hd">
        <Link
          className="brand"
          href={resolveHref("#home")}
          onClick={(e) => handleNavClick(e, "home", "#home")}
        >
          <b>{SITE.initial}</b>
          {SITE.name}
        </Link>

        <nav className="nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <Link
                key={item.id}
                href={resolveHref(item.href)}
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
              </Link>
            );
          })}
        </nav>

        <Link
          className="cta"
          href={resolveHref("#contact")}
          onClick={(e) => handleNavClick(e, "contact", "#contact")}
        >
          <i />
          Let’s talk
        </Link>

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
          <Link
            key={item.href}
            href={resolveHref(item.href)}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </>
  );
}
