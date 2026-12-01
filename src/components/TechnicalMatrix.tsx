"use client";

import { useRef } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap } from "gsap";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Server, Database, Globe, Shield, Code, Smartphone, Cpu, HardDrive, Network, Terminal, Layers, Cloud, Lock, Wifi, Cpu as CpuIcon } from "lucide-react";
import { GridBackground } from "@/components/GridBackground";
import { TiltCard3D, TiltCard3DFallback } from "@/components/TiltCard3D";
import { skillCategories } from "@/data/cvData";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function TechnicalMatrix() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useGSAP((ctx) => {
    gsap.fromTo(
      ctx.selector(".matrix-category-wrapper"),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      ctx.selector(".skill-bar-fill"),
      { width: 0 },
      {
        width: (i, el) => `${el.dataset.level}%`,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.05,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      <GridBackground variant="hybrid" intensity="subtle" />
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" aria-hidden="true" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-[rgb(var(--primary))] tracking-wider uppercase mb-3 block">
            Technical Matrix
          </span>
          <h2 className="section-title">Core Competencies</h2>
          <p className="section-subtitle mx-auto">
            Categorized proficiency across the full infrastructure-to-application stack.
            Levels reflect production experience, not just theoretical knowledge.
          </p>
        </div>

        {/* Matrix Grid */}
        <div ref={sectionRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, catIndex) => (
            <MatrixCategory
              key={category.name}
              category={category}
              index={catIndex}
              isMobile={isMobile}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* Legend */}
        <div className="mt-12 p-6 glass-card rounded-xl border border-[rgb(var(--border))]">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-1.5 bg-gradient-to-r from-[rgb(var(--primary))] to-[rgb(var(--emerald))] rounded" />
              <span className="font-mono text-[rgb(var(--muted-foreground))]">Proficiency Level</span>
            </div>
            <div className="flex items-center gap-1 font-mono text-[rgb(var(--muted-foreground))]">
              <span className="text-[rgb(var(--primary))]">██████████</span> Expert (90-100%)
            </div>
            <div className="flex items-center gap-1 font-mono text-[rgb(var(--muted-foreground))]">
              <span className="text-[rgb(var(--emerald))]">████████</span> Advanced (75-89%)
            </div>
            <div className="flex items-center gap-1 font-mono text-[rgb(var(--muted-foreground))]">
              <span className="text-amber-500">██████</span> Proficient (60-74%)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MatrixCategory({
  category,
  index,
  isMobile,
  prefersReducedMotion,
}: {
  category: typeof skillCategories[0];
  index: number;
  isMobile: boolean;
  prefersReducedMotion: boolean;
}) {
  const IconMap: Record<string, typeof Server> = {
    "Networking & Security": Wifi,
    "Servers, Linux & DevOps": Server,
    "Backend & Databases": Database,
    "Frontend & Mobile Development": Smartphone,
  };
  const Icon = IconMap[category.name] || Server;

  const getLevelColor = (level: number) => {
    if (level >= 90) return "rgb(var(--primary))";
    if (level >= 75) return "rgb(var(--emerald))";
    return "#F59E0B";
  };

  const getLevelLabel = (level: number) => {
    if (level >= 90) return "EXPERT";
    if (level >= 75) return "ADVANCED";
    return "PROFICIENT";
  };

  const cardContent = (
    <Card className="matrix-category glass-card overflow-hidden h-full flex flex-col" style={{ borderLeft: `3px solid ${category.color}` }}>
      <CardHeader className="border-b border-[rgb(var(--border))] pb-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${category.color}15` }}>
            <Icon className="w-5 h-5" style={{ color: category.color }} />
          </div>
          <h3 className="font-sans font-semibold text-lg text-[rgb(var(--foreground))]">{category.title}</h3>
        </div>
        <p className="font-mono text-xs text-[rgb(var(--muted-foreground))]">
          {category.skills.length} technologies tracked
        </p>
      </CardHeader>
      <CardContent className="flex-1 space-y-4 overflow-y-auto pr-2">
        {category.skills.map((skill, skillIndex) => (
          <div key={skillIndex} className="skill-item">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-sans text-sm text-[rgb(var(--foreground))] truncate pr-2">
                {skill.name}
              </span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="font-mono text-xs" style={{ color: getLevelColor(skill.level) }}>
                  {skill.level}%
                </span>
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded" style={{ backgroundColor: `${getLevelColor(skill.level)}20`, color: getLevelColor(skill.level) }}>
                  {getLevelLabel(skill.level)}
                </span>
              </div>
            </div>
            <div className="h-1.5 bg-[rgb(var(--secondary))] rounded-full overflow-hidden">
              <div
                className="skill-bar-fill h-full rounded-full transition-all duration-1000 ease-out"
                style={{
                  backgroundColor: getLevelColor(skill.level),
                  boxShadow: `0 0 8px ${getLevelColor(skill.level)}`,
                  width: "0%",
                }}
                data-level={skill.level}
              />
            </div>
            {skill.description && (
              <p className="font-mono text-[10px] text-[rgb(var(--muted-foreground))] mt-1 text-right">
                {skill.description}
              </p>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );

  if (isMobile || prefersReducedMotion) {
    return (
      <div className="matrix-category-wrapper">
        <TiltCard3DFallback glowColor={category.color} className="h-full">{cardContent}</TiltCard3DFallback>
      </div>
    );
  }

  return (
    <div className="matrix-category-wrapper">
      <TiltCard3D intensity={10} scale={1.01} glowColor={category.color} className="h-full">{cardContent}</TiltCard3D>
    </div>
  );
}

export default TechnicalMatrix;