"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface UseLenisOptions {
  smooth?: boolean;
  lerp?: number;
  duration?: number;
  easing?: (t: number) => number;
  direction?: "vertical" | "horizontal";
  gestureDirection?: "vertical" | "horizontal";
  smoothTouch?: boolean;
  touchMultiplier?: number;
  infinite?: boolean;
  wheelMultiplier?: number;
  autoRaf?: boolean;
  anchorType?: "start" | "center" | "end" | "nearest";
}

let lenisInstance: Lenis | null = null;

export function useLenis(options: UseLenisOptions = {}) {
  const lenisRef = useRef<Lenis | null>(null);
  const rafIdRef = useRef<number>();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      lenisInstance = null;
      return;
    }

    if (lenisInstance) {
      lenisRef.current = lenisInstance;
      return;
    }

    const lenis = new Lenis({
      smooth: options.smooth ?? true,
      lerp: options.lerp ?? 0.08,
      duration: options.duration ?? 1.2,
      easing: options.easing ?? ((t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))),
      direction: options.direction ?? "vertical",
      gestureDirection: options.gestureDirection ?? "vertical",
      smoothTouch: options.smoothTouch ?? false,
      touchMultiplier: options.touchMultiplier ?? 2,
      infinite: options.infinite ?? false,
      wheelMultiplier: options.wheelMultiplier ?? 1,
      autoRaf: false,
      anchorType: options.anchorType ?? "start",
    });

    lenisInstance = lenis;
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    const raf = (time: number) => {
      lenis.raf(time);
      rafIdRef.current = requestAnimationFrame(raf);
    };

    rafIdRef.current = requestAnimationFrame(raf);

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      lenis.destroy();
      lenisInstance = null;
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, [
    options.smooth,
    options.lerp,
    options.duration,
    options.direction,
    options.gestureDirection,
    options.smoothTouch,
    options.touchMultiplier,
    options.infinite,
    options.wheelMultiplier,
    options.anchorType,
  ]);

  return lenisRef.current;
}

export function getLenis() {
  return lenisInstance;
}

export function scrollTo(target: string | HTMLElement | number, options?: { offset?: number; duration?: number; easing?: (t: number) => number; onComplete?: () => void }) {
  if (!lenisInstance) return;

  if (typeof target === "string") {
    const element = document.querySelector(target);
    if (element) {
      lenisInstance.scrollTo(element, options);
    }
  } else if (target instanceof HTMLElement) {
    lenisInstance.scrollTo(target, options);
  } else if (typeof target === "number") {
    lenisInstance.scrollTo(target, options);
  }
}

export function stopLenis() {
  if (lenisInstance) {
    lenisInstance.stop();
  }
}

export function startLenis() {
  if (lenisInstance) {
    lenisInstance.start();
  }
}