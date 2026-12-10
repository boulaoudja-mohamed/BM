"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, Download, Sun, Moon, Keyboard } from "lucide-react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap } from "gsap";
import { useTheme } from "@/hooks/useTheme";

const navItems = [
  { name: "Impact", href: "#impact", key: "I" },
  { name: "Projects", href: "#projects", key: "P" },
  { name: "Experience", href: "#experience", key: "E" },
  { name: "Skills", href: "#skills", key: "S" },
  { name: "Contact", href: "#contact", key: "C" },
];

export function NavigationV2() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { theme, toggleTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) {
        return;
      }

      // Modifier key check - only trigger on bare key presses
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;

      const key = e.key.toUpperCase();
      const item = navItems.find((n) => n.key === key);
      if (item) {
        e.preventDefault();
        const element = document.querySelector(item.href);
        if (element) {
          const offset = -80;
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          const offsetPosition = elementPosition + offset;
          window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
      }

      // H for Hero/Home
      if (key === "H") {
        e.preventDefault();
        const element = document.querySelector("#home");
        if (element) {
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: elementPosition, behavior: "smooth" });
        }
      }

      // Toggle shortcuts hint with `?` key
      if (e.key === "?" && e.shiftKey) {
        setShowShortcuts((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useGSAP((ctx) => {
    gsap.fromTo(
      ctx.selector(".nav-link"),
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.05 }
    );
  }, []);

  const handleNavClick = useCallback((href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const offset = -80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition + offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  }, []);

  const downloadCV = useCallback(() => {
    const link = document.createElement("a");
    link.href = "/cv.pdf";
    link.download = "Boulaoudja_Mohamed_CV.pdf";
    link.click();
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-[rgb(var(--card))]/80 border-b border-[rgb(var(--border))] backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.3)]" : "bg-transparent"
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16 md:h-14">
          {/* Logo / Brand Monogram */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-[rgb(var(--primary))] font-bold text-lg tracking-wider">
              BM.
            </span>
            <span className="hidden sm:block font-sans font-semibold text-[rgb(var(--foreground))]">
              Boulaoudja Mohamed
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className="nav-link relative px-3 py-2 text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] text-sm font-medium font-sans transition-colors duration-200 rounded-md group"
              >
                <span className="flex items-center gap-1.5">
                  {item.name}
                  <kbd className="hidden lg:inline-flex items-center justify-center w-5 h-5 text-[10px] font-mono text-[rgb(var(--muted-foreground))/60] bg-[rgb(var(--secondary))] rounded">
                    {item.key}
                  </kbd>
                </span>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-[rgb(var(--primary))] transition-all duration-300 group-hover:w-3/4" />
              </button>
            ))}

            {/* Theme Toggle + CV Download */}
            <div className="flex items-center gap-2 ml-4 pl-4 border-l border-[rgb(var(--border))]">
              <Button
                variant="ghost"
                size="sm"
                className="text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] gap-1.5"
                onClick={toggleTheme}
                aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
              >
                {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </Button>
              <Button
                onClick={downloadCV}
                className="btn-primary gap-1.5 text-sm px-4 py-2"
              >
                <Download size={16} />
                Download CV
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button + Theme Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))]"
              onClick={toggleTheme}
              aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
            >
              {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
              style={{ transition: "height 0.3s ease, opacity 0.3s ease" }}
            >
              <div className="py-4 space-y-1 border-t border-[rgb(var(--border))]">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.name}
                    onClick={() => handleNavClick(item.href)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="block w-full text-left px-3 py-3 text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] hover:bg-[rgb(var(--secondary))] rounded-lg text-sm font-medium font-sans transition-all duration-200 flex items-center justify-between"
                  >
                    <span>{item.name}</span>
                    <kbd className="px-2 py-0.5 text-[10px] font-mono text-[rgb(var(--muted-foreground))/50] bg-[rgb(var(--secondary))] rounded">
                      {item.key}
                    </kbd>
                  </motion.button>
                ))}
                <div className="pt-3 border-t border-[rgb(var(--border))] flex flex-col gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="justify-center gap-1.5 w-full"
                    onClick={downloadCV}
                  >
                    <Download size={16} />
                    Download CV
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Keyboard Shortcuts Hint Badge */}
      <AnimatePresence>
        {showShortcuts && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 z-40 bg-[rgb(var(--card))] border border-[rgb(var(--border))] rounded-lg p-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)] backdrop-blur-md"
            role="dialog"
            aria-label="Keyboard shortcuts"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5 text-[rgb(var(--primary))]">
                <Keyboard size={20} />
              </div>
              <div>
                <p className="font-sans font-medium text-[rgb(var(--foreground))] mb-2">Keyboard Shortcuts</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {navItems.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <kbd className="px-2 py-0.5 text-[10px] font-mono text-[rgb(var(--primary))] bg-[rgb(var(--primary))/15] rounded">
                        {item.key}
                      </kbd>
                      <span className="text-[rgb(var(--muted-foreground))] font-sans">{item.name}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 col-span-2">
                    <kbd className="px-2 py-0.5 text-[10px] font-mono text-[rgb(var(--primary))] bg-[rgb(var(--primary))/15] rounded">
                      H
                    </kbd>
                    <span className="text-[rgb(var(--muted-foreground))] font-sans">Hero / Home</span>
                  </div>
                  <div className="flex items-center gap-2 col-span-2">
                    <kbd className="px-2 py-0.5 text-[10px] font-mono text-[rgb(var(--primary))] bg-[rgb(var(--primary))/15] rounded">
                      Shift + ?
                    </kbd>
                    <span className="text-[rgb(var(--muted-foreground))] font-sans">Toggle this help</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowShortcuts(false)}
                className="flex-shrink-0 text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] ml-2"
                aria-label="Close shortcuts"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle hint badge (shows briefly on load) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="hidden md:block fixed bottom-6 right-6 z-30 bg-[rgb(var(--card))] border border-[rgb(var(--border))] rounded-lg px-3 py-1.5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)] backdrop-blur-md"
        style={{ animation: "fadeIn 0.5s ease-out 2s forwards, fadeOut 0.5s ease-in 8s forwards" }}
      >
        <span className="flex items-center gap-1.5 text-xs font-mono text-[rgb(var(--muted-foreground))]">
          <Keyboard size={12} />
          Press <kbd className="px-1.5 py-0.5 text-[10px] bg-[rgb(var(--secondary))] rounded">?</kbd> for shortcuts
        </span>
      </motion.div>
    </nav>
  );
}

export default NavigationV2;