"use client";

import { useRef, Suspense } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { Download, ExternalLink, Github, Linkedin, Mail, MessageCircle, ArrowRight } from "lucide-react";
import { TerminalHeroCard } from "@/components/TerminalCard";
import { StatusBadge, SystemHealthBar } from "@/components/StatusIndicator";
import { GridBackground } from "@/components/GridBackground";
import { Hero3DCanvas } from "@/components/Hero3DScene";
import { ThreeDErrorBoundary } from "@/components/ThreeDErrorBoundary";
import { personalInfo, terminalHeroLines } from "@/data/cvData";

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const terminalRef = useRef<HTMLElement>(null);

  useGSAP((ctx) => {
    // Hero entrance animation
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      ctx.selector(".hero-title"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 }
    )
    .fromTo(
      ctx.selector(".hero-subtitle"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 },
      "-=0.4"
    )
    .fromTo(
      ctx.selector(".hero-bio"),
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 },
      "-=0.3"
    )
    .fromTo(
      ctx.selector(".hero-cta"),
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
      "-=0.3"
    )
    .fromTo(
      ctx.selector(".hero-social"),
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 },
      "-=0.3"
    )
    .fromTo(
      ctx.selector(".hero-terminal"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      "-=0.6"
    )
    .fromTo(
      ctx.selector(".hero-status"),
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5 },
      "-=0.4"
    )
    .fromTo(
      ctx.selector(".hero-3d-canvas"),
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
      "-=0.8"
    );

    // Subtle floating animation for terminal card
    gsap.to(ctx.selector(".hero-terminal"), {
      y: -8,
      duration: 4,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
    });

    // Scroll indicator animation
    gsap.to(ctx.selector(".scroll-indicator"), {
      y: 10,
      duration: 1.5,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
    });
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = "/cv.pdf";
    link.download = "Boulaoudja_Mohamed_CV.pdf";
    link.click();
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background layers */}
      <GridBackground variant="hybrid" intensity="subtle" />

      {/* Radial glow overlay */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" aria-hidden="true" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="text-center lg:text-left">
            {/* Status badges */}
            <div className="hero-status flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6">
              <StatusBadge status="online" label="SYSTEMS OPERATIONAL" size="md" />
              <span className="font-mono text-xs text-[rgb(var(--muted-foreground))] hidden sm:inline">
                Last sync: <span id="last-sync" className="text-[rgb(var(--primary))]">Just now</span>
              </span>
            </div>

            {/* Name/Title */}
            <h1 className="hero-title text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight font-sans mb-4">
              <span className="text-gradient-cyan">{personalInfo.name}</span>
            </h1>

            <p className="hero-subtitle text-lg md:text-xl lg:text-2xl font-medium mb-6" style={{ color: "rgb(var(--primary))" }}>
              {personalInfo.title}
            </p>

            {/* Bio */}
            <p className="hero-bio text-[rgb(var(--muted-foreground))] text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              {personalInfo.summary.split(". ").slice(0, 2).join(". ")}.
            </p>

            {/* CTAs */}
            <div className="hero-cta flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
              <Button
                onClick={() => scrollToSection("#projects")}
                className="btn-primary group gap-2"
              >
                View Projects
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                onClick={downloadCV}
                className="btn-secondary gap-2"
              >
                <Download className="w-4 h-4" />
                Download CV
              </Button>
            </div>

            {/* Social links */}
            <div className="hero-social flex items-center justify-center lg:justify-start gap-6">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--primary))] transition-colors duration-200 group"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[rgb(var(--muted-foreground))] hover:text-blue-400 transition-colors duration-200 group"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--emerald))] transition-colors duration-200 group"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://wa.me/213675247393"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[rgb(var(--muted-foreground))] hover:text-green-400 transition-colors duration-200 group"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right side - 3D Scene + Terminal Card + System Health */}
          <div className="hero-terminal relative">
            <div className="hero-3d-canvas relative h-[500px] w-full max-w-xl mx-auto lg:mx-0 lg:max-w-none">
              <Suspense fallback={
                <div className="w-full h-full flex items-center justify-center bg-[rgb(var(--card))]/50 border border-[rgb(var(--border))] rounded-xl">
                  <div className="text-center p-8">
                    <div className="w-12 h-12 border-4 border-[rgb(var(--primary))] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-[rgb(var(--muted-foreground))]">Loading 3D topology...</p>
                  </div>
                </div>
              }>
                <ThreeDErrorBoundary
                  fallback={
                    <div className="w-full h-full flex items-center justify-center bg-[rgb(var(--card))]/50 border border-[rgb(var(--border))] rounded-xl">
                      <div className="text-center p-8">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[rgb(var(--destructive))]/20 flex items-center justify-center">
                          <svg className="w-8 h-8 text-[rgb(var(--destructive))]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-medium text-[rgb(var(--foreground))] mb-2">3D Scene Unavailable</h3>
                        <p className="text-[rgb(var(--muted-foreground))] max-w-sm mx-auto">WebGL not supported or disabled. Showing fallback view.</p>
                      </div>
                    </div>
                  }
                >
                  <Hero3DCanvas />
                </ThreeDErrorBoundary>
              </Suspense>
            </div>

            {/* Terminal Card */}
            <div className="mt-8">
              <TerminalHeroCard ref={terminalRef} />
            </div>

            {/* System health bar below terminal */}
            <div className="hero-status mt-6">
              <SystemHealthBar />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[rgb(var(--muted-foreground))] hidden md:block">
          <span className="font-mono text-xs tracking-wider">SCROLL</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;