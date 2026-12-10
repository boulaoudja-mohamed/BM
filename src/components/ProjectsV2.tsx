"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Server, Database, Globe, Shield, Code, Smartphone, Wifi, Cpu, HardDrive, Network, Zap, Grid } from "lucide-react";
import { projects } from "@/data/cvData";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ProjectCategory = "all" | "enterprise" | "software" | "infrastructure";

const categories: { id: ProjectCategory; label: string; icon: React.ReactNode }[] = [
  { id: "all", label: "All", icon: <Grid size={16} /> },
  { id: "enterprise", label: "Enterprise & ERP", icon: <Server size={16} /> },
  { id: "software", label: "Software & Mobile", icon: <Smartphone size={16} /> },
  { id: "infrastructure", label: "Infrastructure & IoT", icon: <Wifi size={16} /> },
];

const categoryMap: Record<string, ProjectCategory> = {
  networking: "infrastructure",
  servers: "infrastructure",
  backend: "enterprise",
  frontend: "software",
  security: "infrastructure",
};

const categoryColors: Record<ProjectCategory, string> = {
  all: "rgb(var(--primary))",
  enterprise: "rgb(var(--amber))",
  software: "#A855F7",
  infrastructure: "rgb(var(--emerald))",
};

const categoryGlow: Record<ProjectCategory, string> = {
  all: "rgba(56, 189, 248, 0.3)",
  enterprise: "rgba(245, 158, 11, 0.3)",
  software: "rgba(168, 85, 247, 0.3)",
  infrastructure: "rgba(16, 185, 129, 0.3)",
};

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
  category: ProjectCategory;
}

function ProjectCard({ project, index, category }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowColor = categoryColors[category] || categoryColors.all;
  const mousePosRef = useRef({ x: 0, y: 0 });
  const rafIdRef = useRef<number | null>(null);

  // Animate on scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.fromTo(
            cardRef.current!,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", delay: index * 0.08 }
          );
        },
      });
    }, cardRef);

    return () => ctx.revert();
  }, [index]);

  // Mouse move handler - update CSS variables directly via ref, no React state
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (rafIdRef.current) return;
    rafIdRef.current = requestAnimationFrame(() => {
      const rect = e.currentTarget.getBoundingClientRect();
      mousePosRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      if (cardRef.current) {
        cardRef.current.style.setProperty('--mouse-x', `${mousePosRef.current.x}px`);
        cardRef.current.style.setProperty('--mouse-y', `${mousePosRef.current.y}px`);
      }
      rafIdRef.current = null;
    });
  }, []);

  return (
    <motion.article
      ref={cardRef}
      className="relative group p-6 h-full"
      onMouseMove={handleMouseMove}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      initial={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
    >
      {/* Spotlight border effect - CSS handles hover via CSS variables */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(
              circle at var(--mouse-x) var(--mouse-y),
              ${glowColor} 0%,
              transparent 60%
            ),
            linear-gradient(
              hsl(var(--border)),
              hsl(var(--border))
            ) padding-box,
            linear-gradient(
              hsl(var(--border)),
              hsl(var(--border))
            ) border-box
          `,
          border: "1px solid transparent",
          borderRadius: "0.75rem",
          opacity: 0,
          transition: "opacity 0.3s ease",
        }}
        aria-hidden="true"
      />

      {/* Hairline border */}
      <div className="relative z-10 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--card))]/40 backdrop-blur-sm h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 pb-4 border-b border-[rgb(var(--border))]">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] px-2 py-0.5 rounded"
                style={{
                  color: categoryColors[categoryMap[project.category] || "all"],
                  backgroundColor: `${categoryColors[categoryMap[project.category] || "all"]}15`,
                }}
              >
                {category === "enterprise" ? "ENTERPRISE" : category === "software" ? "SOFTWARE" : "INFRASTRUCTURE"}
              </span>
            </div>
            {project.featured && (
              <span className="font-mono text-[10px] px-2 py-0.5 rounded flex items-center gap-1"
                style={{ color: "rgb(var(--amber))", backgroundColor: "rgba(245, 158, 11, 0.1)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse-emerald" />
                FEATURED
              </span>
            )}
          </div>
          <h3 className="font-sans font-semibold text-lg text-[rgb(var(--foreground))] leading-snug">
            {project.title}
          </h3>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col space-y-5 overflow-hidden">
          {/* Problem */}
          <div className="min-h-[60px]">
            <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] uppercase tracking-wider mb-2">Problem</p>
            <p className="text-[rgb(var(--foreground))] text-sm leading-relaxed line-clamp-3">{project.problem}</p>
          </div>

          {/* Architecture */}
          <div className="min-h-[60px]">
            <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] uppercase tracking-wider mb-2">Architecture</p>
            <p className="text-[rgb(var(--muted-foreground))] text-sm leading-relaxed line-clamp-3">{project.architecture}</p>
          </div>

          {/* Stack */}
          <div>
            <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] uppercase tracking-wider mb-2">Stack</p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack?.slice(0, 8).map((tech, i) => (
                <Badge
                  key={i}
                  variant="outline"
                  className="border-[rgb(var(--border))] text-[rgb(var(--muted-foreground))] hover:border-[rgb(var(--primary))] hover:text-[rgb(var(--primary))] transition-colors text-[10px] font-mono px-2 py-1"
                >
                  {tech}
                </Badge>
              ))}
              {project.stack && project.stack.length > 8 && (
                <Badge
                  variant="outline"
                  className="border-[rgb(var(--border))] text-[rgb(var(--muted-foreground))] text-[10px] font-mono px-2 py-1"
                >
                  +{project.stack.length - 8} more
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 pt-0 border-t border-[rgb(var(--border))] flex items-center justify-between">
          <span className="font-mono text-[10px] text-[rgb(var(--muted-foreground))]">
            {project.featured ? "Flagship project" : "Production system"}
          </span>
          <div className="flex items-center gap-1.5">
            <a
              href="https://github.com/boulaoudja-mohamed"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--primary))] hover:bg-[rgb(var(--secondary))] transition-colors"
              aria-label="View GitHub profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <span className="font-mono text-[10px] text-[rgb(var(--muted-foreground))/60">Private</span>
          </div>
        </div>
      </div>

      {/* Glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-xl pointer-events-none opacity-0"
        style={{
          boxShadow: `0 0 40px -10px ${glowColor}`,
          border: `1px solid ${glowColor}`,
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        aria-hidden="true"
      />
    </motion.article>
  );
}

export function ProjectsV2() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const filteredProjects = activeCategory === "all"
    ? projects
    : projects.filter((p) => categoryMap[p.category] === activeCategory);

  // Animate filter tabs on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".filter-tab"),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="font-mono text-xs text-[rgb(var(--primary))] tracking-wider uppercase mb-3 block">
            Flagship Projects
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[rgb(var(--foreground))] mb-4"
          >
            Production Systems at Enterprise Scale
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-[rgb(var(--muted-foreground))] text-lg max-w-2xl mx-auto"
          >
            Six production systems deployed across pharmaceutical distribution, municipal government,
            and enterprise infrastructure. Each solves real operational challenges at scale.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-10"
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`filter-tab relative px-4 py-2.5 rounded-lg font-mono text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  activeCategory === cat.id
                    ? "text-[rgb(var(--foreground))] bg-[rgb(var(--secondary))]"
                    : "text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] hover:bg-[rgb(var(--secondary))/50]"
                }`}
                style={{
                  border: `1px solid ${activeCategory === cat.id ? categoryColors[cat.id] : "hsl(var(--border))"}`,
                  boxShadow: activeCategory === cat.id ? `0 0 20px -5px ${categoryGlow[cat.id]}` : "none",
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span style={{ color: categoryColors[cat.id] }}>{cat.icon}</span>
                {cat.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid - Bento style */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            role="list"
            aria-label={`${categories.find(c => c.id === activeCategory)?.label} projects`}
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                category={activeCategory}
              />
            ))}
            {filteredProjects.length === 0 && (
              <div className="col-span-full text-center py-12 text-[rgb(var(--muted-foreground))]">
                No projects in this category.
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" className="btn-secondary gap-2" onClick={() => scrollTo("https://github.com/boulaoudja-mohamed")}>
            <Github className="w-4 h-4" />
            View All on GitHub
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

export default ProjectsV2;