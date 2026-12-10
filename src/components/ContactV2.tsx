"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/data/cvData";
import { Mail, Phone, MapPin, Linkedin, Github, Copy, Check, ExternalLink, ArrowRight, Download, Clock, Globe } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Toaster, toast } from "sonner";

gsap.registerPlugin(ScrollTrigger);

export function ContactV2() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const contactCards = sectionRef.current?.querySelectorAll(".contact-card");
      const ctaCards = sectionRef.current?.querySelectorAll(".cta-card");

      if (contactCards?.length) {
        gsap.fromTo(
          contactCards,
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
      }

      if (ctaCards?.length) {
        gsap.fromTo(
          ctaCards,
          { y: 40, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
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
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      toast.success("Email copied to clipboard!", {
        description: `${personalInfo.email}`,
        duration: 3000,
        style: {
          background: "hsl(var(--card))",
          border: "1px solid hsl(var(--border))",
          color: "hsl(var(--foreground))",
        },
        iconTheme: {
          primary: "hsl(var(--emerald))",
          secondary: "hsl(var(--card))",
        },
      });
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch (err) {
      toast.error("Failed to copy email", {
        style: {
          background: "hsl(var(--card))",
          border: "1px solid hsl(var(--border))",
          color: "hsl(var(--foreground))",
        },
      });
    }
  }, []);

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      action: copyEmail,
      actionLabel: copiedEmail ? "Copied!" : "Copy",
      href: `mailto:${personalInfo.email}`,
      color: "hsl(var(--emerald))",
    },
    {
      icon: Phone,
      label: "Phone",
      value: personalInfo.phone,
      action: () => {},
      actionLabel: "Call",
      href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
      color: "hsl(var(--primary))",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Sétif, Algeria",
      subValue: "Open to International Relocation",
      action: () => {},
      actionLabel: "View Map",
      href: "#",
      color: "hsl(var(--amber))",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "mohamed-boulaoudja",
      action: () => {},
      actionLabel: "Open Profile",
      href: personalInfo.linkedin,
      external: true,
      color: "#0A66C2",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "boulaoudja-mohamed",
      action: () => {},
      actionLabel: "Open Profile",
      href: personalInfo.github,
      external: true,
      color: "#24292E",
    },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-[rgb(var(--primary))] tracking-wider uppercase mb-3 block">
            Get In Touch
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[rgb(var(--foreground))] mb-4"
          >
            Let's Build Something Together
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-[rgb(var(--muted-foreground))] text-lg max-w-2xl mx-auto"
          >
            Open to IT Manager, Infrastructure Lead, and Senior Engineering roles worldwide.
            Available for on-site, hybrid, or remote arrangements with 1-month notice.
          </motion.p>
        </div>

        {/* Contact Grid */}
        <div ref={sectionRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {contactItems.map((item, index) => (
            <motion.article
              key={item.label}
              className="contact-card relative p-6 h-full group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="relative z-10 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--card))]/40 backdrop-blur-sm h-full p-5 flex flex-col">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <item.icon size={20} style={{ color: item.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    <p className="font-sans font-medium text-[rgb(var(--foreground))] truncate">
                      {item.value}
                    </p>
                    {item.subValue && (
                      <p className="font-mono text-[10px] text-[rgb(var(--primary))] mt-1">
                        {item.subValue}
                      </p>
                    )}
                  </div>
                </div>

                {item.action && (
                  <div className="mt-4 pt-4 border-t border-[rgb(var(--border))]">
                    <button
                      onClick={item.action}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-mono text-sm font-medium transition-all duration-200"
                      style={{
                        backgroundColor: copiedEmail && item.label === "Email" ? item.color : "hsl(var(--secondary))",
                        color: copiedEmail && item.label === "Email" ? "hsl(var(--card))" : "hsl(var(--foreground))",
                        border: `1px solid ${copiedEmail && item.label === "Email" ? item.color : "hsl(var(--border))"}`,
                      }}
                      disabled={copiedEmail && item.label === "Email"}
                    >
                      {copiedEmail && item.label === "Email" ? (
                        <>
                          <Check size={16} />
                          Copied!
                        </>
                      ) : (
                        <>
                          {item.label === "Email" ? <Copy size={16} /> : <ExternalLink size={16} />}
                          {item.actionLabel}
                        </>
                      )}
                    </button>
                  </div>
                )}

                {!item.action && item.href !== "#" && (
                  <div className="mt-4 pt-4 border-t border-[rgb(var(--border))]">
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-mono text-sm font-medium transition-all duration-200 text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] hover:bg-[rgb(var(--secondary))] border border-[rgb(var(--border))]"
                    >
                      <ExternalLink size={16} />
                      {item.actionLabel}
                    </a>
                  </div>
                )}
              </div>

              {/* Hover glow */}
              <motion.div
                className="absolute inset-0 rounded-xl pointer-events-none opacity-0"
                style={{
                  boxShadow: `0 0 30px -10px ${item.color}40`,
                  border: `1px solid ${item.color}40`,
                }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </div>

        {/* CTA Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {/* Relocation CTA */}
          <motion.article
            className="cta-card relative p-8 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--card))]/40 backdrop-blur-sm group"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: "hsl(var(--primary) / 0.15)" }}
                >
                  <Globe size={24} style={{ color: "hsl(var(--primary))" }} />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-lg text-[rgb(var(--foreground))]">
                    Open to International Relocation
                  </h3>
                  <p className="font-mono text-xs text-[rgb(var(--muted-foreground))]">Visa sponsorship welcome</p>
                </div>
              </div>

              <div className="w-16 h-[1px]" style={{ backgroundColor: "hsl(var(--primary))" }} />

              <p className="text-[rgb(var(--muted-foreground))] text-sm mt-4 leading-relaxed">
                Based in Sétif, Algeria. Actively seeking opportunities in Europe, North America,
                and the GCC. Eligible for EU Blue Card, Canadian Express Entry, and GCC work visas.
                Available for on-site, hybrid, or fully remote arrangements.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="font-mono text-[10px] px-2 py-1 rounded border border-[rgb(var(--border))] text-[rgb(var(--muted-foreground))]">
                  EU Blue Card Eligible
                </span>
                <span className="font-mono text-[10px] px-2 py-1 rounded border border-[rgb(var(--border))] text-[rgb(var(--muted-foreground))]">
                  Canada Express Entry
                </span>
                <span className="font-mono text-[10px] px-2 py-1 rounded border border-[rgb(var(--border))] text-[rgb(var(--muted-foreground))]">
                  GCC Work Visa
                </span>
                <span className="font-mono text-[10px] px-2 py-1 rounded border border-[rgb(var(--border))] text-[rgb(var(--muted-foreground))]">
                  Remote First
                </span>
              </div>
            </div>

            <motion.div
              className="absolute inset-0 rounded-xl pointer-events-none opacity-0"
              style={{
                boxShadow: "0 0 30px -10px hsl(var(--primary) / 0.3)",
                border: "1px solid hsl(var(--primary) / 0.3)",
              }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              aria-hidden="true"
            />
          </motion.article>

          {/* Availability CTA */}
          <motion.article
            className="cta-card relative p-8 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--card))]/40 backdrop-blur-sm group"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: "hsl(var(--emerald) / 0.15)" }}
                >
                  <Clock size={24} style={{ color: "hsl(var(--emerald))" }} />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-lg text-[rgb(var(--foreground))]">
                    Available Now
                  </h3>
                  <p className="font-mono text-xs text-[rgb(var(--muted-foreground))]">1-Month Notice Period</p>
                </div>
              </div>

              <div className="w-16 h-[1px]" style={{ backgroundColor: "hsl(var(--emerald))" }} />

              <p className="text-[rgb(var(--muted-foreground))] text-sm mt-4 leading-relaxed">
                Currently serving as IT Manager at SARL Setif Medic (520+ employees, multi-site).
                Notice period: 1 month. Open to immediate discussions for roles starting Q1 2026.
                Portfolio and references available upon request.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="/cv.pdf"
                  download="Boulaoudja_Mohamed_CV.pdf"
                  className="btn-primary gap-2 px-5 py-2.5"
                >
                  <Download size={16} />
                  Download CV
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary gap-2 px-5 py-2.5"
                >
                  <Linkedin size={16} />
                  Connect on LinkedIn
                </a>
              </div>
            </div>

            <motion.div
              className="absolute inset-0 rounded-xl pointer-events-none opacity-0"
              style={{
                boxShadow: "0 0 30px -10px hsl(var(--emerald) / 0.3)",
                border: "1px solid hsl(var(--emerald) / 0.3)",
              }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              aria-hidden="true"
            />
          </motion.article>
        </motion.div>
      </div>

      {/* Toaster for copy notifications */}
      <Toaster
        position="bottom-right"
        theme="dark"
        className="z-50"
        toastOptions={{
          style: {
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            color: "hsl(var(--foreground))",
          },
        }}
      />
    </section>
  );
}

export default ContactV2;