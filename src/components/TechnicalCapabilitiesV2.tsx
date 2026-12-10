"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { skillCategories } from "@/data/cvData";
import { Server, Database, Monitor, Shield, Network, Users, Code, HardDrive, Zap, Globe, Smartphone, Cpu } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const categoryIcons = {
  "Networking & Security": Network,
  "Servers, Linux & DevOps": Server,
  "Backend & Databases": Database,
  "Frontend & Mobile Development": Smartphone,
  "IT Leadership": Users,
  "Security & Smart Systems": Shield,
};

const categoryColors = {
  "Networking & Security": "rgb(var(--primary))",
  "Servers, Linux & DevOps": "rgb(var(--emerald))",
  "Backend & Databases": "rgb(var(--amber))",
  "Frontend & Mobile Development": "#A855F7",
  "IT Leadership": "rgb(var(--primary))",
  "Security & Smart Systems": "#EF4444",
};

export function TechnicalCapabilitiesV2() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".skill-card"),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      // Animate skill items
      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".skill-item"),
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.4,
          ease: "power3.out",
          stagger: 0.02,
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
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-[rgb(var(--primary))] tracking-wider uppercase mb-3 block">
            Technical Capabilities
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[rgb(var(--foreground))] mb-4"
          >
            Core Competencies Matrix
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-[rgb(var(--muted-foreground))] text-lg max-w-2xl mx-auto"
          >
            Six capability domains spanning infrastructure, enterprise systems, software development,
            and IT leadership. No percentage bars — only proven production experience.
          </motion.p>
        </div>

        {/* Skills Grid - 6 hairline cells (2x3 on desktop, stacked on mobile) */}
        <div ref={sectionRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0" role="list">
          {skillCategories.map((category, catIndex) => (
            <SkillCategoryCard
              key={category.name}
              category={category}
              index={catIndex}
            />
          ))}

          {/* IT Leadership - Extra category not in cvData */}
          <SkillCategoryCard
            key="leadership"
            category={{
              name: "IT Leadership",
              icon: "users",
              color: "rgb(var(--primary))",
              skills: [
                { name: "Team Leadership", level: 90, description: "Lead 3-person IT team across multi-site operations" },
                { name: "Budget & Procurement", level: 85, description: "Own IT budget, server/hardware purchasing, vendor negotiation" },
                { name: "Recruitment & Hiring", level: 80, description: "Conduct technical interviews for IT department roles" },
                { name: "Project Management", level: 85, description: "End-to-end delivery of infrastructure & software projects" },
                { name: "Vendor Coordination", level: 80, description: "Manage ISP, hardware, cloud, and security vendors" },
                { name: "Strategic Planning", level: 80, description: "IT roadmap, capacity planning, disaster recovery" },
              ],
            }}
            index={skillCategories.length}
          />

          {/* Security & Smart Systems - Extra category */}
          <SkillCategoryCard
            key="security"
            category={{
              name: "Security & Smart Systems",
              icon: "shield",
              color: "#EF4444",
              skills: [
                { name: "Network Security", level: 85, description: "Fortinet firewalls, IPsec VPN, intrusion prevention" },
                { name: "Dahua NVR/DVR", level: 80, description: "IP camera management, recording, remote access" },
                { name: "ZKTeco Biometrics", level: 80, description: "Fingerprint/face recognition, time attendance" },
                { name: "RFID Access Control", level: 75, description: "Smart card entry/exit tracking systems" },
                { name: "Ajax/Teletakt Alarms", level: 75, description: "Perimeter security, intrusion alarm monitoring" },
                { name: "Cold-Chain Monitoring", level: 80, description: "IoT temperature sensors, LoRaWAN, automated alerting" },
              ],
            }}
            index={skillCategories.length + 1}
          />
        </div>
      </div>
    </section>
  );
}

function SkillCategoryCard({
  category,
  index,
}: {
  category: { name: string; icon: string; color: string; skills: { name: string; level: number; description?: string }[] };
  index: number;
}) {
  const IconComponent = categoryIcons[category.name as keyof typeof categoryIcons] || Code;
  const categoryColor = categoryColors[category.name as keyof typeof categoryColors] || category.color;

  return (
    <motion.article
      className="skill-card relative p-6 md:p-8 min-h-[320px] flex flex-col"
      style={{
        borderRight: "1px solid hsl(var(--border))",
        borderBottom: "1px solid hsl(var(--border))",
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      role="listitem"
    >
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${categoryColor}15` }}
          >
            <IconComponent size={20} style={{ color: categoryColor }} />
          </div>
          <h3 className="font-sans font-semibold text-lg text-[rgb(var(--foreground))]">
            {category.name}
          </h3>
        </div>

        {/* Hairline divider */}
        <div className="w-16 h-[1px]" style={{ backgroundColor: categoryColor }} />
      </div>

      {/* Skills List */}
      <div className="flex-1 space-y-3">
        {category.skills.map((skill, skillIndex) => (
          <SkillItem
            key={skill.name}
            skill={skill}
            index={skillIndex}
            color={categoryColor}
          />
        ))}
      </div>

      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 rounded-none pointer-events-none opacity-0"
        style={{
          boxShadow: `0 0 40px -10px ${categoryColor}40`,
          border: `1px solid ${categoryColor}40`,
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        aria-hidden="true"
      />
    </motion.article>
  );
}

function SkillItem({
  skill,
  index,
  color,
}: {
  skill: { name: string; level: number; description?: string };
  index: number;
  color: string;
}) {
  return (
    <motion.div
      className="skill-item group relative p-4 rounded-lg transition-all duration-200 cursor-default"
      style={{ backgroundColor: "hsl(var(--secondary))", border: "1px solid hsl(var(--border))" }}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.02 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="font-mono text-sm font-medium text-[rgb(var(--foreground))] truncate">
            {skill.name}
          </p>
          {skill.description && (
            <p className="font-mono text-[10px] text-[rgb(var(--muted-foreground))] mt-1 truncate">
              {skill.description}
            </p>
          )}
        </div>
        {/* Proficiency indicator - subtle dots instead of bars */}
        <div className="flex-shrink-0 flex items-center gap-1" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((level) => (
            <motion.span
              key={level}
              className="w-1.5 h-1.5 rounded-full transition-all duration-200"
              style={{
                backgroundColor: level <= Math.ceil(skill.level / 20) ? color : "hsl(var(--border))",
                boxShadow: level <= Math.ceil(skill.level / 20) ? `0 0 8px ${color}60` : "none",
              }}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 300, damping: 20, delay: index * 0.02 + level * 0.03 }}
            />
          ))}
        </div>
      </div>

      {/* Hover effect */}
      <motion.div
        className="absolute inset-0 rounded-lg pointer-events-none opacity-0"
        style={{ backgroundColor: `${color}10` }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  );
}

export default TechnicalCapabilitiesV2;