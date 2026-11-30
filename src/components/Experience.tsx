"use client";

import { useGSAP } from "@/hooks/useGSAP";
import { gsap } from "gsap";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Server, Database, Globe, Shield, Code, Users, Award, GraduationCap } from "lucide-react";
import { GridBackground } from "@/components/GridBackground";

const experiences = [
  {
    role: "IT Manager (Head of IT Department)",
    company: "SARL Setif Medic",
    location: "Sétif & Touggourt, Algeria",
    period: "01/2025 – Present",
    type: "current",
    description: "Leading 3-person IT team across HQ (400+ employees), subsidiary (120+), and 4 warehouses. Managing IT budget, procurement, and hiring.",
    achievements: [
      "Administer 5 enterprise servers, Active Directory, in-house email, backup/recovery, VMware virtualization, PRTG monitoring",
      "Designed dual isolated networks per site (corporate + CCTV) with site-to-site VPN tunnels connecting all branches",
      "Administer unified Compiere ERP (Java/ZK Web on Oracle 19c) serving ~375 active users + legacy Delphi/Oracle 11g",
      "Built Power BI dashboards for sales, procurement, distribution KPIs",
      "Developed Flutter mobile apps for warehouse inventory audits & executive monitoring (REST APIs: PHP, Python, Spring Boot)",
      "Designed automated GPS fleet tracking for 94 delivery trucks (speeding/unauthorized movement detection)",
      "Deployed cold-chain temperature monitoring, Dahua NVR/DVR surveillance, ZKTeco biometric access control",
    ],
    tech: ["Windows Server", "Active Directory", "Fortinet", "VMware", "PRTG", "Oracle 19c", "Compiere ERP", "Power BI", "Flutter", "Spring Boot", "Python", "PHP"],
    category: "infrastructure",
  },
  {
    role: "Software Developer",
    company: "Nelia Intelligent System",
    location: "Sétif, Algeria",
    period: "06/2023 – 12/2024",
    type: "past",
    description: "Developed enterprise solutions for government and private sector clients.",
    achievements: [
      "Built centralized queue management platform (WinDev, SQL Server) deployed at Sétif Municipality & 15 branches with real-time analytics",
      "Developed RFID smart card entry/exit tracking for Abderrahmane Mira University (WinDev, SQL Server)",
      "Built biometric ID/passport data reader (Python, PostgreSQL) and workforce attendance/payroll app (WinDev, PostgreSQL)",
      "Created Flutter warehouse order-prep app (MySQL) and retail POS/inventory management app (SQLite)",
      "Configured Cisco, Fortinet, Dahua, ZKTeco, Teletakt/Ajax alarm systems for client deployments",
    ],
    tech: ["WinDev", "SQL Server", "Python", "PostgreSQL", "Flutter", "MySQL", "SQLite", "Cisco", "Fortinet", "Dahua", "ZKTeco"],
    category: "development",
  },
  {
    role: "IT & Data Entry Specialist",
    company: "SARL Setif Medic",
    location: "Sétif, Algeria",
    period: "06/2022 – 05/2023",
    type: "past",
    description: "Daily information system support and high-volume operational data entry across pharmaceutical distribution workflows.",
    achievements: [
      "Verified database records and maintained data integrity across distribution workflows",
      "Provided first-line IT support for 300+ users",
    ],
    tech: ["Oracle", "Data Entry", "IT Support"],
    category: "operations",
  },
];

const education = [
  {
    degree: "Master's Year 1 (completed) — Network Administration & Security",
    institution: "University of Béjaïa",
    period: "2022 – 2023",
    icon: GraduationCap,
  },
  {
    degree: "Licence (Bachelor's) — Computer Science: Information Systems",
    institution: "University of Mohamed Boudiaf, M'sila",
    period: "2022",
    icon: GraduationCap,
  },
  {
    degree: "Baccalaureate — Experimental Sciences",
    institution: "Algeria",
    period: "2018",
    icon: Award,
  },
];

const certifications = [
  {
    name: "CCNAv7: Enterprise Networking, Security & Automation",
    issuer: "Cisco Networking Academy, INSFP Sétif",
    date: "03/2025",
    icon: Shield,
  },
  {
    name: "CCNAv7: Switching, Routing & Wireless Essentials",
    issuer: "Cisco Networking Academy, INSFP Sétif",
    date: "07/2024",
    icon: Shield,
  },
  {
    name: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy, INSFP Sétif",
    date: "03/2024",
    icon: Shield,
  },
  {
    name: "Master SQL - MySQL",
    issuer: "Academy Shiyar",
    date: "11/2022",
    icon: Database,
  },
  {
    name: "Cyber Security Attack Techniques (Kali Linux)",
    issuer: "Edraak",
    date: "12/2022",
    icon: Shield,
  },
];

const categoryIcons = {
  infrastructure: Building2,
  development: Code,
  operations: Server,
};

const categoryLabels = {
  infrastructure: "Infrastructure",
  development: "Development",
  operations: "Operations",
};

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP((ctx) => {
    gsap.fromTo(
      ctx.selector(".timeline-item"),
      { x: -40, opacity: 0 },
      {
        x: 0,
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
      ctx.selector(".edu-card, .cert-card"),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      <GridBackground variant="hybrid" intensity="subtle" />
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" aria-hidden="true" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-[rgb(var(--primary))] tracking-wider uppercase mb-3 block">
            Professional Timeline
          </span>
          <h2 className="section-title">Experience & Credentials</h2>
          <p className="section-subtitle mx-auto">
            Chronological journey through infrastructure leadership, software engineering, and continuous certification.
          </p>
        </div>

        {/* Experience Timeline */}
        <div ref={sectionRef} className="space-y-8 mb-20">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} exp={exp} index={index} />
          ))}
        </div>

        {/* Education & Certifications Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <Card className="glass-card overflow-hidden">
            <CardHeader className="border-b border-[rgb(var(--border))]">
              <div className="flex items-center gap-2 text-[rgb(var(--primary))]">
                <GraduationCap className="w-5 h-5" />
                <h3 className="font-sans font-semibold text-lg">Education</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {education.map((edu, i) => (
                <div key={i} className="edu-card flex items-start gap-4 p-4 glass-card rounded-lg border border-[rgb(var(--border))] group hover:border-[rgb(var(--primary))]/50 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[rgb(var(--primary))]/10 flex items-center justify-center group-hover:bg-[rgb(var(--primary))]/20 transition-colors">
                    <edu.icon className="w-5 h-5 text-[rgb(var(--primary))]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-sans font-medium text-[rgb(var(--foreground))] group-hover:text-[rgb(var(--primary))] transition-colors">
                      {edu.degree}
                    </p>
                    <p className="text-[rgb(var(--muted-foreground))] text-sm mt-1">{edu.institution}</p>
                    <span className="font-mono text-xs text-[rgb(var(--primary))] mt-1 inline-block">{edu.period}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Certifications */}
          <Card className="glass-card overflow-hidden">
            <CardHeader className="border-b border-[rgb(var(--border))]">
              <div className="flex items-center gap-2 text-[rgb(var(--emerald))]">
                <Award className="w-5 h-5" />
                <h3 className="font-sans font-semibold text-lg">Certifications</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {certifications.map((cert, i) => (
                <div key={i} className="cert-card p-4 glass-card rounded-lg border border-[rgb(var(--border))] group hover:border-[rgb(var(--emerald))]/50 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-[rgb(var(--emerald))]/10 flex items-center justify-center">
                      <cert.icon className="w-4 h-4 text-[rgb(var(--emerald))]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-sans font-medium text-[rgb(var(--foreground))] group-hover:text-[rgb(var(--emerald))] transition-colors">
                        {cert.name}
                      </p>
                      <p className="text-[rgb(var(--muted-foreground))] text-sm mt-1">{cert.issuer}</p>
                      <span className="font-mono text-xs text-[rgb(var(--emerald))] mt-1 inline-block">{cert.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const CategoryIcon = categoryIcons[exp.category as keyof typeof categoryIcons] || Building2;
  const isCurrent = exp.type === "current";

  return (
    <div className="timeline-item relative">
      {/* Timeline line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[rgb(var(--primary))] to-transparent hidden md:block" />

      <div className="ml-14 md:ml-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0">
              <div className="w-3 h-3 rounded-full border-2 border-[rgb(var(--primary))] bg-[rgb(var(--background))] z-10" />
              {isCurrent && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[rgb(var(--emerald))] animate-pulse-emerald" aria-label="Current role" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <CategoryIcon className="w-4 h-4 text-[rgb(var(--primary))]" />
                <span className="font-mono text-xs text-[rgb(var(--primary))] px-2 py-0.5 bg-[rgb(var(--primary))]/10 rounded">
                  {categoryLabels[exp.category as keyof typeof categoryLabels]}
                </span>
              </div>
              <h3 className="font-sans font-semibold text-xl text-[rgb(var(--foreground))]">{exp.role}</h3>
              <p className="text-[rgb(var(--muted-foreground))]">{exp.company} · {exp.location}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-[rgb(var(--muted-foreground))]">
            <span className="px-2 py-1 bg-[rgb(var(--secondary))] rounded">
              {exp.period}
            </span>
            {isCurrent && (
              <span className="flex items-center gap-1 text-[rgb(var(--emerald))]">
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse-emerald" />
                ACTIVE
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-[rgb(var(--muted-foreground))] mb-4 leading-relaxed">{exp.description}</p>

        {/* Achievements */}
        <ul className="space-y-2 mb-4 ml-4 border-l border-[rgb(var(--border))] pl-4">
          {exp.achievements.map((achievement, i) => (
            <li key={i} className="relative text-[rgb(var(--foreground))] text-sm leading-relaxed before:absolute before:left-[-10px] before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[rgb(var(--primary))]">
              {achievement}
            </li>
          ))}
        </ul>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {exp.tech.map((t, i) => (
            <Badge
              key={i}
              variant="outline"
              className="border-[rgb(var(--border))] text-[rgb(var(--muted-foreground))] hover:border-[rgb(var(--primary))] hover:text-[rgb(var(--primary))] transition-colors text-xs font-mono"
            >
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useRef } from "react";
export default Experience;