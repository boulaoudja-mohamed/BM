"use client";

import { useRef } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap } from "gsap";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Server, Database, Globe, Shield, Code, Smartphone, Cpu, HardDrive, Network, Terminal, Layers, Cloud, Lock } from "lucide-react";
import { GridBackground } from "@/components/GridBackground";

const categories = [
  {
    id: "networking-security",
    title: "Networking & Security",
    icon: Globe,
    color: "rgb(var(--primary))",
    bgColor: "rgba(56, 189, 248, 0.1)",
    skills: [
      { name: "Cisco CCNAv7 (Routing, Switching, Security)", level: 95, years: "3 courses" },
      { name: "VLANs & Inter-VLAN Routing", level: 90 },
      { name: "Site-to-Site VPN (IPsec, SSL)", level: 90 },
      { name: "Network Segmentation & ACLs", level: 85 },
      { name: "Fortinet Firewalls (FortiGate, FortiManager)", level: 90 },
      { name: "Managed Switches (Cisco, HP)", level: 85 },
      { name: "PRTG Network Monitoring", level: 85 },
      { name: "Cybersecurity Fundamentals (Kali Linux)", level: 80 },
      { name: "Intrusion Detection (Ajax, Teletakt)", level: 75 },
      { name: "Biometric Access Control (ZKTeco)", level: 80 },
    ],
  },
  {
    id: "servers-linux-devops",
    title: "Servers, Linux & DevOps",
    icon: Server,
    color: "rgb(var(--emerald))",
    bgColor: "rgba(16, 185, 129, 0.1)",
    skills: [
      { name: "Windows Server (AD, DNS, DHCP, GPO)", level: 95 },
      { name: "Active Directory & Group Policy", level: 90 },
      { name: "VMware vSphere / ESXi Virtualization", level: 85 },
      { name: "Linux Administration (Ubuntu Server)", level: 85 },
      { name: "In-house Email System Administration", level: 80 },
      { name: "Backup & Recovery Strategies", level: 85 },
      { name: "PRTG Infrastructure Monitoring", level: 85 },
      { name: "Docker Containerization", level: 75 },
      { name: "Git Version Control & CI/CD Basics", level: 80 },
      { name: "Bash / PowerShell Scripting", level: 80 },
    ],
  },
  {
    id: "backend-databases",
    title: "Backend & Databases",
    icon: Database,
    color: "#F59E0B",
    bgColor: "rgba(245, 158, 11, 0.1)",
    skills: [
      { name: "Oracle Database (11g, 19c)", level: 90 },
      { name: "Microsoft SQL Server", level: 85 },
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL / MariaDB", level: 90 },
      { name: "Java Spring Boot (REST APIs)", level: 85 },
      { name: "Python (FastAPI, Flask, Scripts)", level: 85 },
      { name: "PHP (Laravel, Legacy Systems)", level: 80 },
      { name: "WinDev / WLanguage", level: 85 },
      { name: "Compiere ERP (Java/ZK Framework)", level: 80 },
      { name: "Power BI & Data Modeling", level: 85 },
    ],
  },
  {
    id: "frontend-mobile",
    title: "Frontend & Mobile Development",
    icon: Smartphone,
    color: "#A855F7",
    bgColor: "rgba(168, 85, 247, 0.1)",
    skills: [
      { name: "React / TypeScript", level: 85 },
      { name: "Flutter / Dart (iOS, Android)", level: 85 },
      { name: "HTML5 / CSS3 / Tailwind CSS", level: 90 },
      { name: "JavaScript / ES6+", level: 85 },
      { name: "Responsive & Mobile-First Design", level: 90 },
      { name: "State Management (Context, Redux)", level: 80 },
      { name: "REST API Integration", level: 85 },
      { name: "Electron (Desktop Apps)", level: 75 },
      { name: "WinDev GUI Development", level: 85 },
      { name: "UI/UX Prototyping", level: 75 },
    ],
  },
];

export function TechnicalMatrix() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP((ctx) => {
    gsap.fromTo(
      ctx.selector(".matrix-category"),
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
          {categories.map((category, catIndex) => (
            <MatrixCategory key={category.id} category={category} index={catIndex} />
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

function MatrixCategory({ category, index }: { category: typeof categories[0]; index: number }) {
  const Icon = category.icon;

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

  return (
    <Card className="matrix-category glass-card overflow-hidden h-full flex flex-col" style={{ borderLeft: `3px solid ${category.color}` }}>
      <CardHeader className="border-b border-[rgb(var(--border))] pb-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: category.bgColor }}>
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
            {skill.years && (
              <p className="font-mono text-[10px] text-[rgb(var(--muted-foreground))] mt-1 text-right">
                {skill.years}
              </p>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default TechnicalMatrix;