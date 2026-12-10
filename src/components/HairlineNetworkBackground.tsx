"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";

interface HairlineNetworkBackgroundProps {
  className?: string;
  gridSize?: number;
  pulseCount?: number;
  paused?: boolean;
}

interface Pulse {
  x: number;
  y: number;
  progress: number;
  speed: number;
  lineIndex: number;
  isHorizontal: boolean;
  color: string;
  opacity: number;
  tail: number;
}

interface GridIntersection {
  x: number;
  y: number;
  brightness: number;
}

const PULSE_COLORS = [
  "rgba(34, 211, 238, 0.9)",   // cyan
  "rgba(16, 185, 129, 0.9)",   // emerald
  "rgba(34, 211, 238, 0.7)",   // cyan lighter
  "rgba(16, 185, 129, 0.7)",   // emerald lighter
];

const GRID_COLOR = "rgba(255, 255, 255, 0.07)";
const GRID_SIZE = 48;
const SPOTLIGHT_RADIUS = 260;
const MAX_DPR = 1.5;

export function HairlineNetworkBackground({
  className = "",
  gridSize = GRID_SIZE,
  pulseCount = 16,
  paused = false,
}: HairlineNetworkBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const dimensionsRef = useRef({ width: 0, height: 0, dpr: 1 });
  const mousePosRef = useRef({ x: -1000, y: -1000 });
  const reducedMotionRef = useRef(false);
  const pulsesRef = useRef<Pulse[]>([]);
  const intersectionsRef = useRef<GridIntersection[]>([]);
  const lastTimeRef = useRef<number>(0);

  // Initialize pulses
  const initPulses = useCallback((width: number, height: number) => {
    const pulses: Pulse[] = [];
    const maxLines = Math.max(width, height) / gridSize;

    for (let i = 0; i < pulseCount; i++) {
      const isHorizontal = Math.random() > 0.5;
      const lineIndex = Math.floor(Math.random() * maxLines);
      const isForward = Math.random() > 0.5;
      const color = PULSE_COLORS[Math.floor(Math.random() * PULSE_COLORS.length)];

      pulses.push({
        x: isHorizontal ? (isForward ? 0 : width) : lineIndex * gridSize,
        y: isHorizontal ? lineIndex * gridSize : (isForward ? 0 : height),
        progress: 0,
        speed: 0.008 + Math.random() * 0.012,
        lineIndex,
        isHorizontal,
        color,
        opacity: 0.6 + Math.random() * 0.4,
        tail: 60 + Math.random() * 100,
      });
    }
    pulsesRef.current = pulses;
  }, [gridSize, pulseCount]);

  // Generate grid intersections
  const initIntersections = useCallback((width: number, height: number) => {
    const intersections: GridIntersection[] = [];
    const cols = Math.ceil(width / gridSize) + 1;
    const rows = Math.ceil(height / gridSize) + 1;

    for (let col = 0; col < cols; col++) {
      for (let row = 0; row < rows; row++) {
        intersections.push({
          x: col * gridSize,
          y: row * gridSize,
          brightness: 0,
        });
      }
    }
    intersectionsRef.current = intersections;
  }, [gridSize]);

  // Check reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;
    const handler = (e: MediaQueryListEvent) => { reducedMotionRef.current = e.matches; };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Global mousemove listener - no React state
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mousePosRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseLeave = () => {
      mousePosRef.current = { x: -1000, y: -1000 };
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Animation loop
  const animate = useCallback((currentTime: number) => {
    if (paused || reducedMotionRef.current) {
      animationRef.current = requestAnimationFrame(animate);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = dimensionsRef.current;
    const deltaTime = currentTime - lastTimeRef.current;
    lastTimeRef.current = currentTime;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid lines
    ctx.strokeStyle = GRID_COLOR;
    ctx.lineWidth = 1;

    // Vertical lines
    for (let x = 0; x <= width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    // Horizontal lines
    for (let y = 0; y <= height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Update and draw intersections with spotlight
    const mx = mousePosRef.current.x;
    const my = mousePosRef.current.y;
    const hasMouse = mx >= 0 && my >= 0;

    intersectionsRef.current.forEach((intersection) => {
      let brightness = 0;

      if (hasMouse) {
        const dx = intersection.x - mx;
        const dy = intersection.y - my;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < SPOTLIGHT_RADIUS) {
          const intensity = 1 - distance / SPOTLIGHT_RADIUS;
          brightness = intensity * 0.9;
        }
      }

      intersection.brightness = brightness * 0.95 + intersection.brightness * 0.05;

      if (intersection.brightness > 0.01) {
        const alpha = Math.min(0.6, intersection.brightness * 0.7);
        const size = 1.5 + intersection.brightness * 2;

        // Outer glow ring
        ctx.beginPath();
        ctx.arc(intersection.x, intersection.y, size + 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 211, 238, ${alpha * 0.3})`;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(intersection.x, intersection.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      } else {
        // Default dim intersection
        ctx.beginPath();
        ctx.arc(intersection.x, intersection.y, 1, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.fill();
      }
    });

    // Update and draw pulses
    pulsesRef.current.forEach((pulse) => {
      const maxDistance = pulse.isHorizontal ? width : height;
      pulse.progress += pulse.speed * deltaTime;

      if (pulse.progress >= 1) {
        // Reset pulse
        pulse.progress = 0;
        pulse.lineIndex = Math.floor(Math.random() * (maxDistance / gridSize));
        pulse.opacity = 0.6 + Math.random() * 0.4;
        pulse.tail = 60 + Math.random() * 100;
      }

      if (pulse.isHorizontal) {
        pulse.x = pulse.progress * width;
        pulse.y = pulse.lineIndex * gridSize;
      } else {
        pulse.x = pulse.lineIndex * gridSize;
        pulse.y = pulse.progress * height;
      }

      // Draw pulse with tail using layered strokes (no shadowBlur)
      const tailLength = pulse.tail;

      if (pulse.isHorizontal) {
        const startX = Math.max(0, pulse.x - tailLength);
        const endX = pulse.x;

        // Tail gradient - multiple strokes for glow effect
        for (let i = 3; i >= 0; i--) {
          const strokeOpacity = pulse.opacity * (1 - i * 0.2) * 0.15;
          const strokeWidth = 1 + i * 0.5;

          ctx.strokeStyle = pulse.color.replace('0.9', String(strokeOpacity)).replace('0.7', String(strokeOpacity));
          ctx.lineWidth = strokeWidth;
          ctx.lineCap = 'round';

          ctx.beginPath();
          ctx.moveTo(startX, pulse.y);
          ctx.lineTo(endX, pulse.y);
          ctx.stroke();
        }

        // Pulse head
        const headSize = 3;
        const gradient = ctx.createRadialGradient(
          pulse.x, pulse.y, 0,
          pulse.x, pulse.y, headSize * 4
        );
        gradient.addColorStop(0, pulse.color.replace('0.9', String(pulse.opacity)).replace('0.7', String(pulse.opacity)));
        gradient.addColorStop(0.5, pulse.color.replace('0.9', String(pulse.opacity * 0.3)).replace('0.7', String(pulse.opacity * 0.3)));
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, headSize * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      } else {
        const startY = Math.max(0, pulse.y - tailLength);
        const endY = pulse.y;

        // Tail gradient
        for (let i = 3; i >= 0; i--) {
          const strokeOpacity = pulse.opacity * (1 - i * 0.2) * 0.15;
          const strokeWidth = 1 + i * 0.5;

          ctx.strokeStyle = pulse.color.replace('0.9', String(strokeOpacity)).replace('0.7', String(strokeOpacity));
          ctx.lineWidth = strokeWidth;
          ctx.lineCap = 'round';

          ctx.beginPath();
          ctx.moveTo(pulse.x, startY);
          ctx.lineTo(pulse.x, endY);
          ctx.stroke();
        }

        // Pulse head
        const headSize = 3;
        const gradient = ctx.createRadialGradient(
          pulse.x, pulse.y, 0,
          pulse.x, pulse.y, headSize * 4
        );
        gradient.addColorStop(0, pulse.color.replace('0.9', String(pulse.opacity)).replace('0.7', String(pulse.opacity)));
        gradient.addColorStop(0.5, pulse.color.replace('0.9', String(pulse.opacity * 0.3)).replace('0.7', String(pulse.opacity * 0.3)));
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, headSize * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }
    });

    animationRef.current = requestAnimationFrame(animate);
  }, [gridSize, paused]);

  // Initialize and handle resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
      }

      dimensionsRef.current = { width: rect.width, height: rect.height, dpr };
      initPulses(rect.width, rect.height);
      initIntersections(rect.width, rect.height);
    };

    resize();
    window.addEventListener('resize', resize);

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate, initPulses, initIntersections]);

  return (
    <motion.canvas
      ref={canvasRef}
      className={`fixed inset-0 z-0 pointer-events-none ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
    />
  );
}

export default HairlineNetworkBackground;