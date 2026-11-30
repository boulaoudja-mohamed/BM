"use client";

import { Github, Linkedin, Mail, MessageCircle, Heart } from "lucide-react";
import { GridBackground } from "@/components/GridBackground";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-[rgb(var(--border))]">
      <GridBackground variant="dots" intensity="subtle" />
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" aria-hidden="true" />

      <div className="section-container relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left - Copyright */}
          <div className="text-center md:text-left">
            <p className="font-sans text-sm text-[rgb(var(--muted-foreground))]">
              © {currentYear} Boulaoudja Mohamed. Built with precision.
            </p>
            <p className="font-mono text-xs text-[rgb(var(--muted-foreground))] mt-1">
              NOC Dashboard v2.4.1 · Systems Operational
            </p>
          </div>

          {/* Center - Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/boulaoudja-mohamed"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--primary))] transition-colors duration-200 group"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://www.linkedin.com/in/mohamed-boulaoudja-a74302185"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[rgb(var(--muted-foreground))] hover:text-blue-400 transition-colors duration-200 group"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="mailto:boulaoudjamohamed@gmail.com"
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

          {/* Right - Made with */}
          <div className="text-center md:text-right">
            <p className="font-sans text-sm text-[rgb(var(--muted-foreground))] flex items-center justify-center md:justify-end gap-1">
              Crafted with
              <Heart className="w-4 h-4 text-red-500" aria-hidden="true" />
              React · GSAP · Lenis · Tailwind
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;