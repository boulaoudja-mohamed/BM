"use client";

import { useRef } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap } from "gsap";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Server, Database, Globe, Shield, Code, Smartphone, Users, Building2, HardDrive, Cpu, Network } from "lucide-react";
import { GridBackground } from "@/components/GridBackground";

const projects = [
  {
    title: "Multi-Site IT Infrastructure & ERP Operations",
    problem: "Pharmaceutical distributor with 520+ employees across 3 sites + 4 warehouses needed unified infrastructure, ERP, and monitoring.",
    architecture: "Designed dual isolated networks (corporate + CCTV) per site with site-to-site VPN tunnels. 5 enterprise servers with VMware virtualization. Active Directory for 520+ identities. PRTG network monitoring. Fortinet firewalls with IPS/IDS.",
    stack: ["Windows Server", "Active Directory", "Fortinet", "VMware", "PRTG", "Site-to-Site VPN", "VLANs"],
    category: "Infrastructure",
    icons: [Server, Globe, Shield, HardDrive],
    impact: "99.9% uptime · 375 ERP users · 94 vehicles tracked",
    links: { live: null, repo: null },
    featured: true,
  },
  {
    title: "Compiere ERP Customization & Power BI Analytics",
    problem: "Legacy Compiere ERP (Java/ZK on Oracle 19c) required custom accounting features and cross-departmental reporting for 375 users.",
    architecture: "Extended Compiere modules with custom Java logic. Built Power BI dashboards connecting directly to Oracle 19c for real-time sales, procurement, and distribution KPIs. Automated data refresh pipelines.",
    stack: ["Java", "Compiere ERP", "Oracle 19c", "Power BI", "ZK Framework", "SQL"],
    category: "Backend & Analytics",
    icons: [Database, Cpu, Code, Server],
    impact: "12 dashboards · 375 users · Automated reporting",
    links: { live: null, repo: null },
    featured: true,
  },
  {
    title: "GPS Fleet Tracking & Cold-Chain Monitoring",
    problem: "94 delivery trucks needed real-time tracking with speeding/geo-fence violation alerts. Warehouse cold-chain required temperature monitoring with automated alerts.",
    architecture: "GPS trackers on 94 vehicles streaming to central server. Geo-fencing engine with rule-based alerts (speeding, unauthorized zones, idle time). IoT temperature sensors in warehouses with threshold-based SMS/email alerts. Dahua NVR/DVR for video surveillance.",
    stack: ["Python", "PostgreSQL", "IoT Sensors", "Dahua NVR", "SMS Gateway", "WebSockets"],
    category: "IoT & Monitoring",
    icons: [Globe, Database, Shield, Smartphone],
    impact: "94 vehicles · Real-time alerts · Cold-chain compliance",
    links: { live: null, repo: null },
    featured: true,
  },
  {
    title: "Flutter Mobile Apps — Warehouse Inventory & Executive Dashboard",
    problem: "Annual warehouse audits were paper-based and error-prone. Executives needed real-time KPI visibility on mobile.",
    architecture: "Flutter iOS/Android apps with offline-first SQLite cache. REST APIs (PHP, Python, Spring Boot) syncing with central Oracle/PostgreSQL. Role-based access: auditors (scan/verify) vs executives (read-only dashboards).",
    stack: ["Flutter", "Dart", "SQLite", "Spring Boot", "Python", "PHP", "Oracle", "PostgreSQL"],
    category: "Mobile",
    icons: [Smartphone, Database, Code, Users],
    impact: "2 apps · Offline-capable · Role-based access",
    links: { live: null, repo: "https://github.com/boulaoudja-mohamed" },
    featured: false,
  },
  {
    title: "Queue Management System — Sétif Municipality (15 Branches)",
    problem: "Municipality needed centralized queue management across 15 branches with real-time analytics and kiosk customization.",
    architecture: "WinDev desktop application with SQL Server backend. Centralized database with real-time sync across branches. Ticket kiosks with customizable flows. Master admin dashboard with cross-branch analytics and reporting.",
    stack: ["WinDev", "SQL Server", "Real-time Sync", "Kiosk UI", "Admin Dashboard"],
    category: "Enterprise Software",
    icons: [Users, Building2, Server, Database],
    impact: "15 branches · Real-time analytics · Centralized management",
    links: { live: null, repo: null },
    featured: false,
  },
  {
    title: "RFID Access Control & Biometric Systems",
    problem: "University and enterprises needed secure entry/exit tracking with biometric verification and RFID card management.",
    architecture: "WinDev application integrated with ZKTeco biometric terminals and RFID readers. SQL Server backend for access logs. Real-time monitoring dashboard. Payroll integration for attendance-based calculations.",
    stack: ["WinDev", "SQL Server", "ZKTeco", "RFID", "Biometric", "Payroll Integration"],
    category: "Security & Access",
    icons: [Shield, Users, Database, Code],
    impact: "University + enterprises · Biometric + RFID · Payroll integrated",
    links: { live: null, repo: null },
    featured: false,
  },
];

const categoryColors = {
  "Infrastructure": "border-l-[rgb(var(--primary))]",
  "Backend & Analytics": "border-l-[rgb(var(--emerald))]",
  "IoT & Monitoring": "border-l-amber-500",
  "Mobile": "border-l-purple-500",
  "Enterprise Software": "border-l-blue-500",
  "Security & Access": "border-l-red-500",
};

const categoryIcons = {
  "Infrastructure": Server,
  "Backend & Analytics": Database,
  "IoT & Monitoring": Globe,
  "Mobile": Smartphone,
  "Enterprise Software": Building2,
  "Security & Access": Shield,
};

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP((ctx) => {
    gsap.fromTo(
      ctx.selector(".project-card"),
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
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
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

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const CategoryIcon = categoryIcons[project.category] || Server;
  const isFeatured = project.featured;

  return (
    <article
      className={`project-card glass-card rounded-xl border border-[rgb(var(--border))] overflow-hidden transition-all duration-300 hover:border-[rgb(var(--primary))]/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] ${categoryColors[project.category]}`}
      style={{ borderLeftWidth: "3px" }}
    >
      {/* Header */}
      <div className="p-5 border-b border-[rgb(var(--border))] bg-[rgb(var(--secondary))]/30">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <CategoryIcon className="w-5 h-5 text-[rgb(var(--primary))]" />
            <span className="font-mono text-xs text-[rgb(var(--primary))] px-2 py-0.5 bg-[rgb(var(--primary))]/10 rounded">
              {project.category}
            </span>
          </div>
          {isFeatured && (
            <span className="font-mono text-[10px] text-[rgb(var(--amber))] px-2 py-0.5 bg-[rgb(var(--amber))]/10 rounded flex items-center gap-1">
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
      <div className="p-5 space-y-4">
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
            {project.stack.map((tech, i) => (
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

        {/* Impact */}
        <div className="pt-2 border-t border-[rgb(var(--border))]">
          <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] uppercase tracking-wider mb-1">Impact</p>
          <p className="text-[rgb(var(--emerald))] font-mono text-sm">{project.impact}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="p-5 border-t border-[rgb(var(--border))] bg-[rgb(var(--secondary))]/30 flex items-center justify-between">
        <span className="font-mono text-xs text-[rgb(var(--muted-foreground))]">
          {project.links.repo ? "Source available" : "Private / Client project"}
        </span>
        <div className="flex items-center gap-2">
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--primary))] hover:bg-[rgb(var(--secondary))] transition-colors"
              aria-label="View repository"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--emerald))] hover:bg-[rgb(var(--secondary))] transition-colors"
              aria-label="Live demo"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default Projects;