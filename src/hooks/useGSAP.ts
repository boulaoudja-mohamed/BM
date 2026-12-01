"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Context } from "gsap/Context";

gsap.registerPlugin();

interface UseGSAPOptions {
  scope?: React.RefObject<HTMLElement> | HTMLElement | null;
  revertOnUnmount?: boolean;
  dependencies?: unknown[];
}

export function useGSAP(
  callback: (ctx: Context) => void | (() => void),
  options: UseGSAPOptions = {}
) {
  const { scope, revertOnUnmount = true, dependencies = [] } = options;
  const contextRef = useRef<Context | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const element = scope instanceof HTMLElement ? scope : scope?.current ?? document;

    const ctx = gsap.context((self) => {
      const cleanup = callback(self);
      if (typeof cleanup === "function") {
        cleanupRef.current = cleanup;
      }
    }, element);

    contextRef.current = ctx;

    return () => {
      if (cleanupRef.current) {
        cleanupRef.current();
        cleanupRef.current = null;
      }
      if (revertOnUnmount) {
        ctx.revert();
      }
      contextRef.current = null;
    };
  }, [scope, revertOnUnmount, ...dependencies]);

  return contextRef.current;
}

export function useGSAPContext() {
  return useGSAP(() => {}, { revertOnUnmount: false });
}

interface ScrollTriggerOptions {
  trigger: string | Element;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  pin?: boolean | Element;
  pinSpacing?: boolean | "auto";
  snap?: number | number[] | "labels" | "labelsDirectional" | ((progress: number) => number);
  onEnter?: () => void;
  onLeave?: () => void;
  onEnterBack?: () => void;
  onLeaveBack?: () => void;
  onUpdate?: (self: ScrollTrigger) => void;
  once?: boolean;
  markers?: boolean;
  id?: string;
}

export function useScrollTrigger(
  animation: gsap.core.Timeline | gsap.TweenVars | (() => gsap.core.Timeline | gsap.TweenVars),
  options: ScrollTriggerOptions
) {
  useGSAP((ctx) => {
    const trigger = typeof options.trigger === "string" ? ctx.selector(options.trigger) : options.trigger;

    const st = ScrollTrigger.create({
      trigger,
      animation: typeof animation === "function" ? animation() : animation,
      start: options.start ?? "top 85%",
      end: options.end ?? "bottom 20%",
      scrub: options.scrub,
      pin: options.pin,
      pinSpacing: options.pinSpacing,
      snap: options.snap,
      onEnter: options.onEnter,
      onLeave: options.onLeave,
      onEnterBack: options.onEnterBack,
      onLeaveBack: options.onLeaveBack,
      onUpdate: options.onUpdate,
      once: options.once ?? true,
      markers: options.markers ?? false,
      id: options.id,
    });

    return () => st.kill();
  }, []);
}

export function createStaggerAnimation(
  elements: gsap.core.Timeline["targets"],
  vars: gsap.TweenVars,
  stagger: number | gsap.StaggerVars = 0.1
) {
  return gsap.to(elements, { ...vars, stagger });
}

export function createScrollReveal(
  selector: string,
  vars: gsap.TweenVars = {},
  stagger = 0.1
) {
  return (ctx: Context) => {
    const elements = ctx.selector(selector);
    gsap.fromTo(
      elements,
      { autoAlpha: 0, y: 30, ...vars },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger,
        scrollTrigger: {
          trigger: elements[0],
          start: "top 85%",
          once: true,
        },
      }
    );
  };
}

export function createTerminalTyping(
  element: HTMLElement,
  text: string,
  options: { speed?: number; onComplete?: () => void; cursor?: boolean } = {}
) {
  const { speed = 30, onComplete, cursor = true } = options;

  return gsap.fromTo(
    element,
    { text: "" },
    {
      text: { value: text, delimiter: "" },
      duration: text.length * (speed / 1000),
      ease: "none",
      onComplete: () => {
        if (cursor) {
          gsap.set(element, { "--cursor-opacity": 1 });
        }
        onComplete?.();
      },
    }
  );
}

export function matchMedia(
  queries: Record<string, (ctx: Context) => void>
): Context {
  return gsap.matchMedia(queries);
}

export function reducedMotionMediaQuery() {
  return "(prefers-reduced-motion: reduce)";
}

export function mobileMediaQuery(maxWidth = 768) {
  return `(max-width: ${maxWidth}px)`;
}

export function desktopMediaQuery(minWidth = 769) {
  return `(min-width: ${minWidth}px)`;
}

export function createHoverAnimation(
  selector: string,
  hoverVars: gsap.TweenVars,
  leaveVars: gsap.TweenVars = {}
) {
  return (ctx: Context) => {
    const elements = ctx.selector(selector);

    elements.forEach((el: HTMLElement) => {
      let hoverTween: gsap.core.Tween | null = null;

      const enter = () => {
        hoverTween?.kill();
        hoverTween = gsap.to(el, { ...hoverVars, duration: 0.3, ease: "power2.out" });
      };

      const leave = () => {
        hoverTween?.kill();
        hoverTween = gsap.to(el, { ...leaveVars, duration: 0.3, ease: "power2.out" });
      };

      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);

      return () => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
        hoverTween?.kill();
      };
    });
  };
}

export function animateCounter(
  element: HTMLElement,
  endValue: number,
  options: { duration?: number; ease?: string; decimals?: number; suffix?: string; onUpdate?: (val: number) => void } = {}
) {
  const { duration = 1.5, ease = "power2.out", decimals = 0, suffix = "", onUpdate } = options;

  const obj = { value: 0 };

  return gsap.to(obj, {
    value: endValue,
    duration,
    ease,
    onUpdate: () => {
      const val = decimals > 0 ? obj.value.toFixed(decimals) : Math.round(obj.value);
      element.textContent = `${val}${suffix}`;
      onUpdate?.(obj.value);
    },
  });
}

export function animateValue(
  startValue: number,
  endValue: number,
  options: { duration?: number; ease?: string; onUpdate: (val: number) => void } = {}
) {
  const { duration = 1, ease = "power2.out", onUpdate } = options;

  const obj = { value: startValue };

  return gsap.to(obj, {
    value: endValue,
    duration,
    ease,
    onUpdate: () => onUpdate(obj.value),
  });
}
