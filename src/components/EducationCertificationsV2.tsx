"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { education, certifications, additionalTraining, languages } from "@/data/cvData";
import { GraduationCap, Award, Globe, CheckCircle, BookOpen, Flag } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function EducationCertificationsV2() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".edu-card"),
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

      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".cert-item"),
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.4,
          ease: "power3.out",
          stagger: 0.05,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".lang-item"),
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          ease: "back.out(1.7)",
          stagger: 0.1,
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
    <section id="education" className="relative py-24 md:py-32 overflow-hidden">
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-[rgb(var(--primary))] tracking-wider uppercase mb-3 block">
            Education & Credentials
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[rgb(var(--foreground))] mb-4"
          >
            Academic Foundation & Certifications
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-[rgb(var(--muted-foreground))] text-lg max-w-2xl mx-auto"
          >
            Formal education in network administration and computer science, complemented by
            industry-recognized certifications and multilingual capabilities.
          </motion.p>
        </div>

        {/* Two-column split: Education/Certifications | Languages */}
        <div ref={sectionRef} className="grid lg:grid-cols-2 gap-12">
          {/* Left Column: Education & Certifications */}
          <motion.div className="space-y-8">
            {/* Education */}
            <motion.article
              className="edu-card bg-[rgb(var(--card))]/40 border border-[rgb(var(--border))] rounded-xl p-6 md:p-8 backdrop-blur-sm"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: "hsl(var(--primary) / 0.15)" }}>
                  <GraduationCap size={20} style={{ color: "hsl(var(--primary))" }} />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-lg text-[rgb(var(--foreground))]">Education</h3>
                  <p className="font-mono text-xs text-[rgb(var(--muted-foreground))]">Academic background</p>
                </div>
              </div>

              <div className="w-16 h-[1px]" style={{ backgroundColor: "hsl(var(--primary))" }} />

              <div className="space-y-6 mt-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={`${edu.degree}-${edu.institution}`}
                    className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 last:pb-0 border-b border-[rgb(var(--border))] last:border-0"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-sans font-medium text-[rgb(var(--foreground))]">{edu.degree}</p>
                      <p className="text-[rgb(var(--muted-foreground))] text-sm mt-1">{edu.institution}</p>
                      {edu.location && (
                        <p className="font-mono text-xs text-[rgb(var(--muted-foreground))/70] mt-1 flex items-center gap-1.5">
                          <Flag size={12} />
                          {edu.location}
                        </p>
                      )}
                    </div>
                    <div className="flex-shrink-0 text-right md:text-left">
                      <p className="font-mono text-sm text-[rgb(var(--primary))]">{edu.period}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.article>

            {/* Certifications */}
            <motion.article
              className="edu-card bg-[rgb(var(--card))]/40 border border-[rgb(var(--border))] rounded-xl p-6 md:p-8 backdrop-blur-sm"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: "hsl(var(--amber) / 0.15)" }}>
                  <Award size={20} style={{ color: "hsl(var(--amber))" }} />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-lg text-[rgb(var(--foreground))]">Certifications</h3>
                  <p className="font-mono text-xs text-[rgb(var(--muted-foreground))]">Industry credentials</p>
                </div>
              </div>

              <div className="w-16 h-[1px]" style={{ backgroundColor: "hsl(var(--amber))" }} />

              <div className="space-y-4 mt-6">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert.name}
                    className="cert-item flex flex-col md:flex-row md:items-start md:justify-between gap-3 p-4 rounded-lg"
                    style={{ backgroundColor: "hsl(var(--secondary))", border: "1px solid hsl(var(--border))" }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-sans font-medium text-[rgb(var(--foreground))]">{cert.name}</p>
                      <p className="text-[rgb(var(--muted-foreground))] text-sm mt-1">{cert.issuer}</p>
                      {cert.credentialId && (
                        <p className="font-mono text-xs text-[rgb(var(--muted-foreground))/70] mt-1">{cert.credentialId}</p>
                      )}
                    </div>
                    <div className="flex-shrink-0 flex items-center gap-2">
                      <span className="font-mono text-sm text-[rgb(var(--amber))]">{cert.date}</span>
                      <CheckCircle size={16} style={{ color: "hsl(var(--emerald))" }} />
                    </div>
                  </motion.div>
                ))}

                {/* Additional Training */}
                {additionalTraining.length > 0 && (
                  <motion.div
                    className="pt-4 border-t border-[rgb(var(--border))]"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                  >
                    <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] uppercase tracking-wider mb-3">Additional Training</p>
                    <div className="space-y-2">
                      {additionalTraining.map((training, index) => (
                        <motion.div
                          key={training.name}
                          className="flex items-center justify-between gap-3 p-3 rounded-lg text-sm"
                          style={{ backgroundColor: "hsl(var(--secondary))", border: "1px solid hsl(var(--border))" }}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: 0.5 + index * 0.03 }}
                        >
                          <span className="text-[rgb(var(--foreground))]">{training.name}</span>
                          <span className="font-mono text-xs text-[rgb(var(--muted-foreground))] flex items-center gap-1.5">
                            <BookOpen size={12} />
                            {training.issuer} · {training.date}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.article>
          </motion.div>

          {/* Right Column: Languages */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.article
              className="edu-card bg-[rgb(var(--card))]/40 border border-[rgb(var(--border))] rounded-xl p-6 md:p-8 backdrop-blur-sm h-full"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: "hsl(var(--emerald) / 0.15)" }}>
                  <Globe size={20} style={{ color: "hsl(var(--emerald))" }} />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-lg text-[rgb(var(--foreground))]">Languages</h3>
                  <p className="font-mono text-xs text-[rgb(var(--muted-foreground))]">Proficiency levels</p>
                </div>
              </div>

              <div className="w-16 h-[1px]" style={{ backgroundColor: "hsl(var(--emerald))" }} />

              <div className="space-y-4 mt-6">
                {languages.map((lang, index) => (
                  <motion.div
                    key={lang.name}
                    className="lang-item flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 rounded-lg"
                    style={{ backgroundColor: "hsl(var(--secondary))", border: "1px solid hsl(var(--border))" }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.3 + index * 0.1 }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: "hsl(var(--emerald) / 0.15)" }}>
                        <Globe size={18} style={{ color: "hsl(var(--emerald))" }} />
                      </div>
                      <div>
                        <p className="font-sans font-medium text-[rgb(var(--foreground))]">{lang.name}</p>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <span className="font-mono text-sm px-3 py-1.5 rounded-lg"
                        style={{ backgroundColor: "hsl(var(--emerald) / 0.15)", color: "hsl(var(--emerald))" }}
                      >
                        {lang.proficiency}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default EducationCertificationsV2;