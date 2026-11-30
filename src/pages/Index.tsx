import { useEffect } from "react";
import { useLenis } from "@/hooks/useLenis";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import TechnicalMatrix from "@/components/TechnicalMatrix";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const lenis = useLenis();

  useEffect(() => {
    // Initialize Lenis on mount
    return () => {
      // Cleanup handled by useLenis hook
    };
  }, [lenis]);

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))] relative">
      <Navigation />
      <main>
        <div id="home">
          <Hero />
        </div>
        <Experience />
        <TechnicalMatrix />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;