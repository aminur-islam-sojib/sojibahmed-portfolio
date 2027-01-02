"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE, type LightboxSlide } from "./CaseStudyIcons";

interface CaseStudyLightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onChangeIndex: (index: number | null) => void;
}

export function CaseStudyLightbox({
  slides,
  activeIndex,
  onChangeIndex,
}: CaseStudyLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChangeIndex(null);
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % slides.length);
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, onChangeIndex, slides.length]);

  const current = activeIndex !== null ? slides[activeIndex] : undefined;

  return (
    <AnimatePresence>
      {activeIndex !== null && current && (
        <motion.div
          className="cs-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => onChangeIndex(null)}
        >
          <div
            className="cs-lightbox-top"
            onClick={(e) => e.stopPropagation()}
          >
            <span>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="cs-lightbox-btn"
              onClick={() => onChangeIndex(null)}
              aria-label="Close lightbox"
            >
              Close ✕
            </button>
          </div>

          <button
            type="button"
            className="cs-lightbox-btn cs-lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
            }}
            aria-label="Previous image"
          >
            ←
          </button>

          <motion.div
            key={current.src}
            className="cs-lightbox-stage"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={current.src} alt={current.title} />
          </motion.div>

          <button
            type="button"
            className="cs-lightbox-btn cs-lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex + 1) % slides.length);
            }}
            aria-label="Next image"
          >
            →
          </button>

          <div
            className="cs-lightbox-caption"
            onClick={(e) => e.stopPropagation()}
          >
            <strong>{current.title}</strong>
            <span>{current.caption}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
