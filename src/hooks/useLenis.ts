"use client";

import { useEffect, useCallback } from "react";

export function useLenis() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Use native smooth scrolling - no Lenis
    document.documentElement.style.scrollBehavior = "smooth";

    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  const scrollTo = useCallback((target: string | HTMLElement, options?: { offset?: number; immediate?: boolean }) => {
    const element = typeof target === "string" ? document.querySelector(target) : target;
    if (!element) return;

    const offset = options?.offset ?? 0;
    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - offset;

    if (options?.immediate) {
      window.scrollTo(0, offsetPosition);
    } else {
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  }, []);

  const stop = useCallback(() => {
    // No-op for native scrolling
  }, []);

  const start = useCallback(() => {
    // No-op for native scrolling
  }, []);

  return {
    lenis: null,
    scrollTo,
    stop,
    start,
  };
}

// Keep the exported functions for compatibility but make them no-ops
export function getLenis() {
  return null;
}

export function scrollTo(target: string | HTMLElement | number, options?: { offset?: number; duration?: number; easing?: (t: number) => number; onComplete?: () => void }) {
  const element = typeof target === "string" ? document.querySelector(target) : target instanceof HTMLElement ? target : null;
  if (!element && typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
    return;
  }
  if (!element) return;

  const offset = options?.offset ?? 0;
  const elementPosition = element.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = elementPosition - offset;

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth",
  });
}

export function stopLenis() {
  // No-op
}

export function startLenis() {
  // No-op
}

export default useLenis;