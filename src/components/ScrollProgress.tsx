"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollY / docHeight : 0;
      setProgress(progress);
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[100] h-[1px] pointer-events-none"
      style={{
        background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--emerald)))",
        boxShadow: "0 0 20px hsl(var(--primary) / 0.5), 0 0 40px hsl(var(--emerald) / 0.3)",
        transformOrigin: "left center",
      }}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: progress }}
      transition={{ duration: 0.1, ease: "linear" }}
      aria-hidden="true"
    />
  );
}

export default ScrollProgress;