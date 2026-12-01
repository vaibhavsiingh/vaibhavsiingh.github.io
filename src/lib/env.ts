// plain feature flags, kept apart from motion.ts so pages that don't animate don't pull in gsap

export const reducedMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isTouch = typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

export const isSmallScreen = typeof window !== "undefined" && window.innerWidth < 768;
