\---

name: gsap-animation

description: Production-grade GSAP, ScrollTrigger, and Lenis smooth-scroll animation rules for modern portfolios.

\---



\# GSAP \& Motion Engineering Guidelines



1\. \*\*Setup \& Lenis Integration:\*\*

&#x20;  - Install `gsap` and `lenis` (plus `@gsap/react` if using React/Next.js).

&#x20;  - Register plugins explicitly: `gsap.registerPlugin(ScrollTrigger);`.

&#x20;  - Sync Lenis with GSAP ticker:

&#x20;    `lenis.on('scroll', ScrollTrigger.update);`

&#x20;    `gsap.ticker.add((time) => lenis.raf(time \* 1000));`

&#x20;    `gsap.ticker.lagSmoothing(0);`

&#x20;  - Always use `gsap.context()` or `useGSAP()` for clean teardown on unmount.



2\. \*\*Choreography \& Preventing FOUC:\*\*

&#x20;  - Prevent Flash of Unstyled Content by using `autoAlpha: 0` instead of `opacity: 0` for initial hidden states.

&#x20;  - \*\*Hero Section:\*\* Staggered entrance (`0.1s`–`0.15s`) with `power3.out` easing, plus a clean terminal typing/reveal sequence.

&#x20;  - \*\*Scroll Sections:\*\* Trigger cards, timelines, and skill matrices at `start: "top 85%"` with `once: true`.

&#x20;  - \*\*Interactive Polish:\*\* Subtle GPU-accelerated hover transitions (`y: -4`, border glow) on project and architecture cards.



3\. \*\*Performance \& Mobile Safety:\*\*

&#x20;  - Animate only `transform` (`x`, `y`, `scale`) and `autoAlpha`/`opacity`. Never animate `width`, `height`, `top`, or `left`.

&#x20;  - Use `gsap.matchMedia()` to disable heavy parallax/canvas effects on mobile (`< 768px`) and respect `(prefers-reduced-motion: reduce)`.

