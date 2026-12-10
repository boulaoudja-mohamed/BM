"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ImpactMetric {
  value: number;
  suffix?: string;
  label: string;
  description: string;
  icon?: React.ReactNode;
}

const metrics: ImpactMetric[] = [
  {
    value: 520,
    suffix: "+",
    label: "Employees Supported",
    description: "Across HQ, subsidiary & 4 warehouses",
  },
  {
    value: 375,
    suffix: "~",
    label: "Active ERP Users",
    description: "On Compiere ERP (Oracle 19c)",
  },
  {
    value: 94,
    label: "Fleet Delivery Trucks",
    description: "Tracked via custom GPS system",
  },
  {
    value: 5,
    label: "Enterprise Servers",
    description: "Multi-site VPN architecture",
  },
  {
    value: 15,
    suffix: "+",
    label: "Municipal Branches",
    description: "Unified under queue platform",
  },
];

export function EnterpriseImpact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [counters, setCounters] = useState<Record<number, number>>({});

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered entrance animation for cards
      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".impact-card"),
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

      // Animate counters when in view
      metrics.forEach((_, index) => {
        const card = sectionRef.current?.querySelectorAll(".impact-card")[index];
        if (!card) return;

        ScrollTrigger.create({
          trigger: card,
          start: "top 85%",
          once: true,
          onEnter: () => {
            animateCounter(index, metrics[index].value);
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const animateCounter = (index: number, targetValue: number) => {
    const duration = 1.5;
    const startTime = Date.now();

    const updateCounter = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(easedProgress * targetValue);

      setCounters((prev) => ({ ...prev, [index]: currentValue }));

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCounters((prev) => ({ ...prev, [index]: targetValue }));
      }
    };

    requestAnimationFrame(updateCounter);
  };

  return (
    <section id="impact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-[rgb(var(--primary))] tracking-wider uppercase mb-3 block">
            Enterprise Impact
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[rgb(var(--foreground))] mb-4"
          >
            Measurable Scale Across Infrastructure & Operations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-[rgb(var(--muted-foreground))] text-lg max-w-2xl mx-auto"
          >
            Real metrics from production systems managing pharmaceutical distribution,
            municipal services, and enterprise infrastructure across multiple sites.
          </motion.p>
        </div>

        {/* Metrics Grid - 4-column hairline divided */}
        <div
          ref={sectionRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0"
          role="list"
          aria-label="Enterprise impact metrics"
        >
          {metrics.map((metric, index) => (
            <motion.article
              key={metric.label}
              className="impact-card relative p-6 md:p-8 min-h-[200px] flex flex-col items-center text-center group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                borderRight: index < metrics.length - 1 ? "1px solid hsl(var(--border))" : "none",
              }}
              role="listitem"
            >
              {/* Top accent line */}
              <motion.div
                className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-[rgb(var(--primary))] to-transparent"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ transformOrigin: "left center" }}
                aria-hidden="true"
              />

              {/* Counter */}
              <div className="relative z-10 mb-3">
                <span className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-[rgb(var(--foreground))] tabular-nums">
                  {counters[index] !== undefined ? counters[index] : 0}
                  <span className="text-[rgb(var(--primary))] text-3xl md:text-4xl lg:text-5xl">
                    {metric.suffix || ""}
                  </span>
                </span>
              </div>

              {/* Label */}
              <h3 className="font-sans font-semibold text-base md:text-lg text-[rgb(var(--foreground))] mb-1">
                {metric.label}
              </h3>

              {/* Description */}
              <p className="font-mono text-[11px] text-[rgb(var(--muted-foreground))] leading-relaxed">
                {metric.description}
              </p>

              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-[rgb(var(--primary))/10] to-transparent opacity-0 rounded-none"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </div>

        {/* Context note */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center font-mono text-[11px] text-[rgb(var(--muted-foreground))/70] max-w-3xl mx-auto"
        >
          Data reflects active production systems as of 2025. GPS fleet tracking monitors 94 vehicles in real-time
          with automated violation detection. Compiere ERP serves 375+ concurrent users on Oracle 19c across
          pharmaceutically regulated distribution workflows.
        </motion.p>
      </div>
    </section>
  );
}

export default EnterpriseImpact;