"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Download } from "lucide-react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap } from "gsap";
import { StatusBadge } from "@/components/StatusIndicator";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useGSAP((ctx) => {
    gsap.fromTo(
      ctx.selector(".nav-link"),
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.05 }
    );
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Technical Matrix", href: "#skills" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "glass-nav shadow-[0_4px_20px_rgba(0,0,0,0.3)]" : "bg-transparent"
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16 md:h-14">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-[rgb(var(--primary))] font-bold text-lg tracking-wider">
              BM
            </span>
            <span className="hidden sm:block font-sans font-semibold text-[rgb(var(--foreground))]">
              Boulaoudja Mohamed
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="nav-link text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] text-sm font-medium relative group transition-colors duration-200 font-sans"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[rgb(var(--primary))] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}

            {/* Status indicator + CV download */}
            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-[rgb(var(--border))]">
              <StatusBadge status="online" label="LIVE" size="sm" />
              <Button
                variant="ghost"
                size="sm"
                className="text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] gap-1.5 font-sans text-sm"
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = "/cv.pdf";
                  link.download = "Boulaoudja_Mohamed_CV.pdf";
                  link.click();
                }}
              >
                <Download className="w-4 h-4" />
                CV
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? "max-h-96 opacity-100 pb-4" : "max-h-0 opacity-0"}`}>
          <div className="py-4 space-y-1">
            {navItems.map((item, index) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left px-3 py-2.5 text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] hover:bg-[rgb(var(--secondary))] rounded-lg text-sm font-medium font-sans transition-all duration-200"
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                {item.name}
              </button>
            ))}
            <div className="pt-3 border-t border-[rgb(var(--border))] flex items-center gap-3">
              <StatusBadge status="online" label="LIVE" size="sm" />
              <Button
                variant="outline"
                size="sm"
                className="flex-1 justify-center gap-1.5"
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = "/cv.pdf";
                  link.download = "Boulaoudja_Mohamed_CV.pdf";
                  link.click();
                }}
              >
                <Download className="w-4 h-4" />
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;