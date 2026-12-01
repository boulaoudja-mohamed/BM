"use client";

import { useRef } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap } from "gsap";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Server, Database, Globe, Shield, Code, Smartphone, Users, Building2, HardDrive, Cpu, Network, Zap, Wifi } from "lucide-react";
import { GridBackground } from "@/components/GridBackground";
import { TiltCard3D, TiltCard3DFallback } from "@/components/TiltCard3D";
import { projects } from "@/data/cvData";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const categoryIcons = {
  networking: Wifi,
  servers: Server,
  backend: Database,
  frontend: Smartphone,
  security: Shield,
};

const categoryLabels = {
  networking: "Networking & Security",
  servers: "Servers & DevOps",
  backend: "Backend & Databases",
  frontend: "Frontend & Mobile",
  security: "Security & Access",
};

const categoryGlowColors = {
  networking: "rgb(var(--primary))",
  servers: "rgb(var(--emerald))",
  backend: "rgb(var(--amber))",
  frontend: "#A855F7",
  security: "#EF4444",
};

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useGSAP((ctx) => {
    gsap.fromTo(
      ctx.selector(".project-card-wrapper"),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <GridBackground variant="hybrid" intensity="subtle" />
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" aria-hidden="true" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-[rgb(var(--primary))] tracking-wider uppercase mb-3 block">
            Featured Projects
          </span>
          <h2 className="section-title">Engineering Solutions</h2>
          <p className="section-subtitle mx-auto">
            Production systems deployed across enterprise, government, and IoT environments.
            Each project solves real infrastructure challenges at scale.
          </p>
        </div>

        {/* Projects Grid - Bento style */}
        <div ref={sectionRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects?.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              index={index}
              isMobile={isMobile}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="btn-secondary">
            <Github className="w-4 h-4" />
            View on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  isMobile,
  prefersReducedMotion,
}: {
  project: typeof projects[0];
  index: number;
  isMobile: boolean;
  prefersReducedMotion: boolean;
}) {
  const CategoryIcon = categoryIcons[project.category] || Server;
  const glowColor = categoryGlowColors[project.category] || "rgb(var(--primary))";
  const isFeatured = project.featured;

  const cardContent = (
    <div className="h-full">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <CategoryIcon className="w-5 h-5" style={{ color: glowColor }} />
            <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ color: glowColor, backgroundColor: `${glowColor}15` }}>
              {categoryLabels[project.category as keyof typeof categoryLabels] || project.category}
            </span>
          </div>
          {isFeatured && (
            <span className="font-mono text-[10px] px-2 py-0.5 rounded flex items-center gap-1" style={{ color: "rgb(var(--amber))", backgroundColor: "rgb(var(--amber))/10" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse-emerald" />
              FEATURED
            </span>
          )}
        </div>
        <h3 className="font-sans font-semibold text-lg text-[rgb(var(--foreground))] leading-snug mb-3">
          {project.title}
        </h3>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {/* Problem */}
        <div>
          <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] uppercase tracking-wider mb-1">Problem</p>
          <p className="text-[rgb(var(--foreground))] text-sm leading-relaxed">{project.problem}</p>
        </div>

        {/* Architecture */}
        <div>
          <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] uppercase tracking-wider mb-1">Architecture</p>
          <p className="text-[rgb(var(--muted-foreground))] text-sm leading-relaxed">{project.architecture}</p>
        </div>

        {/* Stack */}
        <div>
          <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] uppercase tracking-wider mb-2">Stack</p>
          <div className="flex flex-wrap gap-1.5">
            {project.stack?.map((tech, i) => (
              <Badge
                key={i}
                variant="outline"
                className="border-[rgb(var(--border))] text-[rgb(var(--muted-foreground))] hover:border-[rgb(var(--primary))] hover:text-[rgb(var(--primary))] transition-colors text-[11px] font-mono px-2 py-1"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="pt-2 border-t border-[rgb(var(--border))]">
          <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] uppercase tracking-wider mb-1">Description</p>
          <p className="text-[rgb(var(--emerald))] font-mono text-sm">{project.description}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-[rgb(var(--border))] flex items-center justify-between">
        <span className="font-mono text-xs text-[rgb(var(--muted-foreground))]">
          {project.featured ? "Featured project" : "Project"}
        </span>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/boulaoudja-mohamed"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--primary))] hover:bg-[rgb(var(--secondary))] transition-colors"
            aria-label="View GitHub profile"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );

  if (isMobile || prefersReducedMotion) {
    return (
      <div className="project-card-wrapper">
        <TiltCard3DFallback glowColor={glowColor} className="h-full">{cardContent}</TiltCard3DFallback>
      </div>
    );
  }

  return (
    <div className="project-card-wrapper">
      <TiltCard3D intensity={12} scale={1.015} glowColor={glowColor} className="h-full">{cardContent}</TiltCard3D>
    </div>
  );
}

export default Projects;