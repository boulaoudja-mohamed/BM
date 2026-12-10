"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, Github, Linkedin, Mail, ArrowRight, MapPin, Clock, Globe } from "lucide-react";
import { ScrollProgress } from "@/components/ScrollProgress";
import { personalInfo } from "@/data/cvData";
import BentoOverview from "@/components/BentoOverview";
import heroPortrait from "../assets/hero-portrait.jpg";

export function HeroV2() {
  const scrollToProjects = useCallback(() => {
    const element = document.getElementById("projects");
    if (element) {
      const offset = -80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition + offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  }, []);

  return (
    <section id="home" className="relative min-h-[75vh] flex items-center overflow-hidden bg-[#07090d] pt-28 pb-24">
      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Hero Portrait Background */}
      <div className="absolute top-16 bottom-0 right-0 md:right-auto md:w-[60%] w-full left-1/2 -translate-x-1/2">
        <img
          src={heroPortrait}
          alt="Boulaoudja Mohamed"
          className="pointer-events-none h-full w-full object-contain object-top object-right-bottom opacity-90"
        />
        {/* Left-to-right gradient overlay for text contrast */}
        <div className="absolute inset-0 top-0 left-0 right-0 pointer-events-none bg-gradient-to-b from-[#07090d] via-transparent to-transparent h-24" />
        {/* Bottom-to-top gradient overlay for seamless fade */}
        <div className="absolute inset-0 bottom-0 left-0 right-0 pointer-events-none bg-gradient-to-t from-[#07090d] via-[#07090d]/50 to-transparent" />
      </div>

      <div className="section-container relative z-10 w-full">
        {/* Left-aligned hero content only */}
        <div className="text-center lg:text-left relative z-10 max-w-xl">
          {/* Name/Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight font-sans mb-2 leading-[1.1]"
          >
            <span className="bg-gradient-to-r from-[rgb(var(--foreground))] via-[rgb(var(--primary))] to-[rgb(var(--emerald))] bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-lg md:text-xl lg:text-2xl font-medium mb-4"
            style={{ color: "rgb(var(--primary))" }}
          >
            IT Manager — Enterprise Infrastructure & Software Engineering
          </motion.p>

          {/* Short summary */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-[rgb(var(--muted-foreground))] text-base leading-relaxed mb-6"
          >
            4+ years leading multi-site IT operations, network security, and custom software delivery for a 520+ employee pharmaceutical distribution enterprise.
          </motion.p>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex items-center gap-3 mb-8"
          >
            <Button onClick={scrollToProjects} className="btn-primary">
              Explore Case Studies →
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroV2;