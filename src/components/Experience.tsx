"use client";

import { useRef } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap } from "gsap";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Server, Database, Globe, Shield, Code, Users, Award, GraduationCap, Briefcase, BookOpen, Award as CertificateIcon } from "lucide-react";
import { GridBackground } from "@/components/GridBackground";
import { TiltCard3D, TiltCard3DFallback } from "@/components/TiltCard3D";
import { experiences, education, certifications } from "@/data/cvData";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useGSAP((ctx) => {
    gsap.fromTo(
      ctx.selector(".timeline-item, .edu-card, .cert-card"),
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
            <ExperienceCard key={index} exp={exp} index={index} isMobile={isMobile} prefersReducedMotion={prefersReducedMotion} />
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
              {education?.map((edu, i) => (
                <div
                  key={i}
                  className={`edu-card flex items-start gap-4 p-4 glass-card rounded-lg border border-[rgb(var(--border))] group hover:border-[rgb(var(--primary))]/50 transition-colors ${
                    (isMobile || prefersReducedMotion) ? "" : "transform-gpu"
                  }`}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[rgb(var(--primary))]/10 flex items-center justify-center group-hover:bg-[rgb(var(--primary))]/20 transition-colors">
                    <BookOpen className="w-5 h-5 text-[rgb(var(--primary))]" />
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
                <CertificateIcon className="w-5 h-5" />
                <h3 className="font-sans font-semibold text-lg">Certifications</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {certifications?.map((cert, i) => (
                <div
                  key={i}
                  className={`cert-card p-4 glass-card rounded-lg border border-[rgb(var(--border))] group hover:border-[rgb(var(--emerald))]/50 transition-colors ${
                    (isMobile || prefersReducedMotion) ? "" : "transform-gpu"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-[rgb(var(--emerald))]/10 flex items-center justify-center">
                      <Award className="w-4 h-4 text-[rgb(var(--emerald))]" />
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

function ExperienceCard({
  exp,
  index,
  isMobile,
  prefersReducedMotion,
}: {
  exp: typeof experiences[0];
  index: number;
  isMobile: boolean;
  prefersReducedMotion: boolean;
}) {
  const isCurrent = exp.period.includes("Present");

  const cardContent = (
    <div>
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
              <Briefcase className="w-4 h-4 text-[rgb(var(--primary))]" />
              <span className="font-mono text-xs text-[rgb(var(--primary))] px-2 py-0.5 bg-[rgb(var(--primary))]/10 rounded">
                {exp.company}
              </span>
            </div>
            <h3 className="font-sans font-semibold text-xl text-[rgb(var(--foreground))]">{exp.role}</h3>
            <p className="text-[rgb(var(--muted-foreground))]">{exp.location}</p>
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
      <p className="text-[rgb(var(--muted-foreground))] mb-4 leading-relaxed">{exp.description?.[0] || ""}</p>

      {/* Achievements */}
      <ul className="space-y-2 mb-4 ml-4 border-l border-[rgb(var(--border))] pl-4">
        {exp.achievements?.map((achievement, i) => (
          <li key={i} className="relative text-[rgb(var(--foreground))] text-sm leading-relaxed before:absolute before:left-[-10px] before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[rgb(var(--primary))]">
            {achievement}
          </li>
        ))}
      </ul>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2">
        {exp.technologies?.map((t, i) => (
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
  );

  if (isMobile || prefersReducedMotion) {
    return (
      <div className="timeline-item relative">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[rgb(var(--primary))] to-transparent hidden md:block" />
        <div className="ml-14 md:ml-20">
          <TiltCard3DFallback glowColor="rgb(var(--primary))">{cardContent}</TiltCard3DFallback>
        </div>
      </div>
    );
  }

  return (
    <div className="timeline-item relative">
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[rgb(var(--primary))] to-transparent hidden md:block" />
      <div className="ml-14 md:ml-20">
        <TiltCard3D intensity={12} scale={1.015} glowColor="rgb(var(--primary))">{cardContent}</TiltCard3D>
      </div>
    </div>
  );
}

export default Experience;