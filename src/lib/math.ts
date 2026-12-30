export const clamp = (v: number, a = 0, b = 1) =>
  Math.min(b, Math.max(a, v));

export const seg = (p: number, a: number, b: number) =>
  clamp((p - a) / (b - a));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function sectionProgress(el: HTMLElement | null): number {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  const denom = el.offsetHeight - window.innerHeight;
  if (denom <= 0) return 0;
  return clamp(-r.top / denom);
}

export function isMobileViewport(): boolean {
  return typeof window !== "undefined" && window.innerWidth < 900;
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
