\---

name: threejs-3d-portfolio

description: Guidelines for building clean, responsive, high-FPS 3D engineering portfolios using Three.js / React Three Fiber alongside GSAP.

\---



\# 3D Engineering Portfolio Rules



1\. \*\*Stack \& Stability:\*\*

&#x20;  - Check the existing React/Vite setup in `package.json` first and install compatible versions (`three`, `@types/three`, and `@react-three/fiber` / `@react-three/drei` only if compatible with the installed React version).

&#x20;  - Always wrap 3D canvases in a React Error Boundary and a `<Suspense>` fallback so a WebGL issue never crashes the page.



2\. \*\*Visual \& Technical Direction:\*\*

&#x20;  - Craft a distinct 3D systems/network/server aesthetic: dark space/NOC canvas (`#090D16`), glowing cyan (`#38BDF8`) and emerald (`#10B981`) accents, subtle lighting, grid/node geometry, and smooth camera/orbit or pointer parallax.

&#x20;  - Keep UI typography crisp (`Plus Jakarta Sans` + `JetBrains Mono`) and ensure all CV data (experience, projects, skills, education, certifications) remains readable and scannable.



3\. \*\*Performance \& Accessibility:\*\*

&#x20;  - Dispose geometries, materials, and textures properly on unmount, and cap `dpr` (e.g. `\[1, 1.5]`).

&#x20;  - Disable heavy 3D rendering on mobile (`< 768px`) or when `prefers-reduced-motion: reduce` is active, falling back to a sleek 2D/CSS technical preview.

