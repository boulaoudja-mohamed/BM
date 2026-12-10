"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, Building2, Server, Code, Database, Network, Shield, Users, Truck, Monitor, Smartphone, HardDrive, Zap } from "lucide-react";
import { experiences } from "@/data/cvData";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
  achievements: string[];
}

const experienceIcons: Record<string, React.ReactNode> = {
  "IT Manager": <Server size={18} />,
  "Software Developer": <Code size={18} />,
  "IT & Data Entry Specialist": <Database size={18} />,
};

const techIcons: Record<string, React.ReactNode> = {
  Fortinet: <Shield size={14} />,
  VMware: <Server size={14} />,
  "Active Directory": <Users size={14} />,
  Oracle: <Database size={14} />,
  "Compiere ERP": <Monitor size={14} />,
  "Power BI": <HardDrive size={14} />,
  Flutter: <Smartphone size={14} />,
  "Spring Boot": <Zap size={14} />,
  PRTG: <Network size={14} />,
  "Site-to-Site VPN": <Network size={14} />,
  Dahua: <Shield size={14} />,
  ZKTeco: <Shield size={14} />,
  "Cold-Chain": <HardDrive size={14} />,
  WinDev: <Code size={14} />,
  "SQL Server": <Database size={14} />,
  PostgreSQL: <Database size={14} />,
  Python: <Zap size={14} />,
  MySQL: <Database size={14} />,
  SQLite: <Database size={14} />,
  Cisco: <Network size={14} />,
  RFID: <Shield size={14} />,
  Biometric: <Shield size={14} />,
  SignalR: <Zap size={14} />,
  "ZKTeco SDK": <Shield size={14} />,
  "TCP/IP": <Network size={14} />,
  Dart: <Zap size={14} />,
  PHP: <Code size={14} />,
  REST: <Network size={14} />,
};

export function ExperienceV2() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate timeline line fill
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 1,
        onUpdate: (self) => {
          if (timelineRef.current) {
            timelineRef.current.style.setProperty("--progress", `${self.progress * 100}%`);
          }
        },
      });

      // Stagger cards
      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".experience-card"),
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      // Animate tech badges
      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".tech-badge"),
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          ease: "back.out(1.7)",
          stagger: 0.03,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-[rgb(var(--primary))] tracking-wider uppercase mb-3 block">
            Professional Experience
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[rgb(var(--foreground))] mb-4"
          >
            Leading Infrastructure & Software Delivery
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-[rgb(var(--muted-foreground))] text-lg max-w-2xl mx-auto"
          >
            4+ years scaling IT operations across pharmaceutical distribution, municipal government,
            and enterprise clients. From hands-on development to department leadership.
          </motion.p>
        </div>

        {/* Vertical Timeline */}
        <div ref={sectionRef} className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <motion.div
            ref={timelineRef}
            className="absolute left-8 top-0 bottom-0 w-[1px] bg-[rgb(var(--border))]"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.5, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              transformOrigin: 'top center',
              background: `
                linear-gradient(
                  to bottom,
                  hsl(var(--primary)) var(--progress, 0%),
                  hsl(var(--border)) var(--progress, 0%)
                )
              `,
            }}
          />

          {/* Timeline Items */}
          <div className="space-y-12 relative z-10">
            {experiences.map((exp, index) => (
              <ExperienceCard
                key={exp.role}
                experience={exp}
                index={index}
                icon={experienceIcons[exp.role] || <Building2 size={18} />}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({
  experience,
  index,
  icon,
}: {
  experience: ExperienceItem;
  index: number;
  icon: React.ReactNode;
}) {
  return (
    <motion.article
      className="experience-card relative pl-20"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Timeline Dot */}
      <div className="absolute left-8 top-2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-[rgb(var(--background))] z-10"
        style={{ backgroundColor: "hsl(var(--primary))", boxShadow: "0 0 0 2px hsl(var(--primary))" }}
      >
        <motion.div
          className="absolute inset-1 rounded-full"
          style={{ backgroundColor: "hsl(var(--primary))" }}
          animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
        />
      </div>

      {/* Card Content */}
      <div className="bg-[rgb(var(--card))]/40 border border-[rgb(var(--border))] rounded-xl p-6 md:p-8 backdrop-blur-sm">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "hsl(var(--primary) / 0.15)" }}
            >
              {icon}
            </div>
            <div>
              <h3 className="font-sans font-semibold text-lg text-[rgb(var(--foreground))]">
                {experience.role}
              </h3>
              <p className="font-medium text-[rgb(var(--primary))] text-sm">{experience.company}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[rgb(var(--muted-foreground))] text-sm font-mono">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} />
              {experience.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {experience.period}
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-3 mb-5">
          {experience.description.map((desc, i) => (
            <motion.p
              key={i}
              className="text-[rgb(var(--foreground))] text-sm leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
            >
              {desc}
            </motion.p>
          ))}
        </div>

        {/* Technologies */}
        <div>
          <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] uppercase tracking-wider mb-3">Technologies</p>
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech, i) => {
              const Icon = techIcons[tech] || <Code size={12} />;
              return (
                <motion.span
                  key={i}
                  className="tech-badge inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono"
                  style={{
                    backgroundColor: "hsl(var(--secondary))",
                    color: "hsl(var(--foreground))",
                    border: "1px solid hsl(var(--border))",
                  }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.03 }}
                >
                  <span style={{ color: "hsl(var(--primary))" }}>{Icon}</span>
                  {tech}
                </motion.span>
              );
            })}
          </div>
        </div>

        {/* Achievements */}
        {experience.achievements.length > 0 && (
          <div className="mt-5 pt-5 border-t border-[rgb(var(--border))]">
            <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] uppercase tracking-wider mb-3">Key Achievements</p>
            <ul className="space-y-2">
              {experience.achievements.map((achievement, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-2 text-[rgb(var(--muted-foreground))] text-sm leading-relaxed"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.05 }}
                >
                  <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "hsl(var(--emerald))" }} />
                  {achievement}
                </motion.li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default ExperienceV2;