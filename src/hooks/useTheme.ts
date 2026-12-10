"use client";

import { useContext } from "react";
import { ThemeContext } from "@/contexts/ThemeContext";

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return {
    ...context,
    theme: context.isDark ? "dark" : "light",
    resolvedTheme: context.isDark ? "dark" : "light",
    toggleTheme: context.toggleTheme,
  };
}

export default useTheme;