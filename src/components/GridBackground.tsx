import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface GridBackgroundProps {
  className?: string;
  variant?: "grid" | "dots" | "hybrid";
  intensity?: "subtle" | "medium" | "strong";
}

export function GridBackground({
  className = "",
  variant = "hybrid",
  intensity = "subtle",
}: GridBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  const intensityConfig = {
    subtle: { gridOpacity: 0.02, dotOpacity: 0.03, glowOpacity: 0.04, speed: 0.0005 },
    medium: { gridOpacity: 0.04, dotOpacity: 0.06, glowOpacity: 0.07, speed: 0.0008 },
    strong: { gridOpacity: 0.06, dotOpacity: 0.09, glowOpacity: 0.1, speed: 0.001 },
  };

  const config = intensityConfig[intensity];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctxRef.current = ctx;

    let width = 0;
    let height = 0;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawGrid = (time: number) => {
      const { gridOpacity, speed } = config;
      const gridSize = 60;
      const offset = (time * speed * 100) % gridSize;

      ctx.strokeStyle = `rgba(56, 189, 248, ${gridOpacity})`;
      ctx.lineWidth = 0.5;

      ctx.beginPath();
      for (let x = -offset; x <= width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = -offset; y <= height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    };

    const drawDots = (time: number) => {
      const { dotOpacity, speed } = config;
      const dotSize = 40;
      const offset = (time * speed * 80) % dotSize;

      ctx.fillStyle = `rgba(56, 189, 248, ${dotOpacity})`;

      for (let x = -offset; x <= width; x += dotSize) {
        for (let y = -offset; y <= height; y += dotSize) {
          const dist = Math.sqrt(
            Math.pow(x - width / 2, 2) + Math.pow(y - height / 2, 2)
          );
          const maxDist = Math.sqrt(Math.pow(width / 2, 2) + Math.pow(height / 2, 2));
          const pulse = Math.sin(time * 0.001 + dist * 0.01) * 0.5 + 0.5;
          const alpha = pulse * (1 - dist / maxDist) * 0.5 + 0.5;

          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const drawGlows = (time: number) => {
      const { glowOpacity } = config;

      const gradients = [
        { x: width * 0.5, y: -height * 0.2, r: Math.max(width, height) * 0.8, color: "56, 189, 248" },
        { x: width * 0.8, y: height * 1.0, r: Math.max(width, height) * 0.6, color: "16, 185, 129" },
        { x: width * 0.1, y: height * 0.5, r: Math.max(width, height) * 0.4, color: "245, 158, 11" },
      ];

      gradients.forEach((g, i) => {
        const pulse = Math.sin(time * 0.0008 + i * 2) * 0.3 + 0.7;
        const gradient = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
        gradient.addColorStop(0, `rgba(${g.color}, ${glowOpacity * pulse})`);
        gradient.addColorStop(1, `rgba(${g.color}, 0)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
      });
    };

    const animate = (timestamp: number) => {
      if (!ctxRef.current) return;

      const ctx = ctxRef.current;
      timeRef.current = timestamp;

      ctx.clearRect(0, 0, width, height);

      if (variant === "grid" || variant === "hybrid") {
        drawGrid(timestamp);
      }
      if (variant === "dots" || variant === "hybrid") {
        drawDots(timestamp);
      }
      if (variant === "hybrid") {
        drawGlows(timestamp);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [variant, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 -z-10 pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}

export function CSSGridBackground({
  className = "",
  showGrid = true,
  showDots = true,
  showGlows = true,
}: {
  className?: string;
  showGrid?: boolean;
  showDots?: boolean;
  showGlows?: boolean;
}) {
  return (
    <div
      className={`fixed inset-0 -z-10 pointer-events-none ${className}`}
      aria-hidden="true"
      style={{
        background: `
          ${showGrid ? `
            linear-gradient(rgba(56, 189, 248, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56, 189, 248, 0.02) 1px, transparent 1px)
          ` : ""}
          ${showDots ? `
            ${showGrid ? "," : ""}
            radial-gradient(rgba(56, 189, 248, 0.04) 1px, transparent 1px)
          ` : ""}
          ${showGlows ? `
            ${showGrid || showDots ? "," : ""}
            radial-gradient(ellipse 80% 50% at 50% -20%, rgba(56, 189, 248, 0.06), transparent),
            radial-gradient(ellipse 60% 40% at 80% 100%, rgba(16, 185, 129, 0.04), transparent),
            radial-gradient(ellipse 40% 30% at 10% 50%, rgba(245, 158, 11, 0.03), transparent)
          ` : ""}
        `.replace(/\s+/g, " ").trim(),
        backgroundSize: `
          ${showGrid ? "60px 60px" : ""}
          ${showGrid && showDots ? ", " : ""}
          ${showDots ? "40px 40px" : ""}
          ${(showGrid || showDots) && showGlows ? ", " : ""}
          ${showGlows ? "cover, cover, cover" : ""}
        `.replace(/\s+/g, " ").trim(),
      }}
    />
  );
}