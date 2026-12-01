"use client";

import { forwardRef, useRef, useState, useEffect, ReactNode } from "react";
import { gsap } from "gsap";

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  scale?: number;
  glowColor?: string;
  onClick?: () => void;
}

export const TiltCard3D = forwardRef<HTMLDivElement, TiltCard3DProps>(
  (
    {
      children,
      className = "",
      intensity = 15,
      scale = 1.02,
      glowColor = "rgb(var(--primary))",
      onClick,
    },
    ref
  ) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setReducedMotion(mediaQuery.matches);
      const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
      mediaQuery.addEventListener("change", handler);
      return () => mediaQuery.removeEventListener("change", handler);
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (reducedMotion || !cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const deltaX = (x - centerX) / centerX;
      const deltaY = (y - centerY) / centerY;

      gsap.to([{ x: rotateY }, { y: rotateX }], {
        x: deltaX * intensity,
        y: -deltaY * intensity,
        duration: 0.3,
        ease: "power2.out",
        onUpdate: () => {
          // This won't work directly - we need a different approach
        },
      });

      setRotateY(deltaX * intensity);
      setRotateX(-deltaY * intensity);
    };

    const handleMouseLeave = () => {
      if (reducedMotion) return;
      gsap.to([rotateX, rotateY], {
        duration: 0.5,
        ease: "elastic.out(1, 0.5)",
      });
      setRotateX(0);
      setRotateY(0);
    };

    const handleMouseEnter = () => {
      setIsHovered(true);
    };

    const handleMouseLeaveCard = () => {
      setIsHovered(false);
    };

    const transformStyle = reducedMotion
      ? {}
      : {
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${isHovered ? scale : 1})`,
          transformStyle: "preserve-3d" as const,
          transition: "transform 0.1s ease-out",
        };

    const glowStyle = isHovered && !reducedMotion
      ? {
          boxShadow: `
            0 20px 40px rgba(0, 0, 0, 0.4),
            0 0 60px ${glowColor}40,
            inset 0 1px 0 rgba(255, 255, 255, 0.1)
          `,
        }
      : {};

    return (
      <div
        ref={(el) => {
          cardRef.current = el;
          if (ref) {
            if (typeof ref === "function") ref(el);
            else ref.current = el;
          }
        }}
        className={`relative group glass-card rounded-xl overflow-hidden transition-all duration-300 ${className}`}
        style={{
          ...transformStyle,
          ...glowStyle,
          cursor: onClick ? "pointer" : "default",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          handleMouseLeave();
          handleMouseLeaveCard();
        }}
        onMouseEnter={handleMouseEnter}
        onClick={onClick}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={(e) => {
          if (onClick && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onClick();
          }
        }}
      >
        <div className="relative z-10 p-6" style={{ transform: "translateZ(20px)" }}>
          {children}
        </div>

        {/* Glow layer */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at center, ${glowColor}20 0%, transparent 70%)`,
            opacity: isHovered && !reducedMotion ? 1 : 0,
            transition: "opacity 0.3s ease",
            transform: "translateZ(-10px)",
          }}
        />

        {/* Border glow */}
        <div
          className="absolute inset-0 pointer-events-none rounded-xl"
          style={{
            border: `1px solid ${glowColor}40`,
            opacity: isHovered && !reducedMotion ? 1 : 0,
            transition: "opacity 0.3s ease",
            boxShadow: `inset 0 0 30px ${glowColor}20, 0 0 30px ${glowColor}20`,
            transform: "translateZ(-5px)",
          }}
        />
      </div>
    );
  }
);

TiltCard3D.displayName = "TiltCard3D";

interface TiltCard3DFallbackProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export function TiltCard3DFallback({
  children,
  className = "",
  glowColor = "rgb(var(--primary))",
}: TiltCard3DFallbackProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return (
    <div
      className={`group glass-card rounded-xl overflow-hidden transition-all duration-300 ${className}`}
      style={{
        boxShadow: isHovered && !reducedMotion
          ? `0 20px 40px rgba(0, 0, 0, 0.4), 0 0 60px ${glowColor}40, inset 0 1px 0 rgba(255, 255, 255, 0.1)`
          : undefined,
        borderColor: isHovered && !reducedMotion ? glowColor : undefined,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="p-6 relative z-10">{children}</div>
      <div
        className="absolute inset-0 pointer-events-none rounded-xl"
        style={{
          border: `1px solid ${glowColor}40`,
          opacity: isHovered && !reducedMotion ? 1 : 0,
          transition: "opacity 0.3s ease",
          boxShadow: `inset 0 0 30px ${glowColor}20, 0 0 30px ${glowColor}20`,
        }}
      />
    </div>
  );
}

export default TiltCard3D;