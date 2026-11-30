"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Terminal, Copy, Check, Download, ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface TerminalLine {
  text: string;
  delay?: number;
  type?: "command" | "output" | "success" | "warning" | "info";
  speed?: number;
}

interface TerminalCardProps {
  className?: string;
  lines: TerminalLine[];
  title?: string;
  showHeader?: boolean;
  autoStart?: boolean;
  loop?: boolean;
  onComplete?: () => void;
}

const TYPE_SPEEDS = {
  command: 30,
  output: 15,
  success: 20,
  warning: 20,
  info: 20,
};

const TYPE_COLORS = {
  command: "rgb(var(--primary))",
  output: "rgb(var(--foreground))",
  success: "rgb(var(--emerald))",
  warning: "rgb(var(--amber))",
  info: "rgb(var(--muted-foreground))",
};

export function TerminalCard({
  className = "",
  lines,
  title = "system.status",
  showHeader = true,
  autoStart = true,
  loop = false,
  onComplete,
}: TerminalCardProps) {
  const [displayLines, setDisplayLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const [completed, setCompleted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorBlinkRef = useRef<number>();

  useGSAP(() => {
    if (!autoStart) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 85%",
        once: true,
        onEnter: () => startTyping(),
      });
    }, containerRef);

    return () => ctx.revert();
  }, [autoStart]);

  useEffect(() => {
    cursorBlinkRef.current = window.setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);

    return () => {
      if (cursorBlinkRef.current) clearInterval(cursorBlinkRef.current);
    };
  }, []);

  const startTyping = () => {
    if (isTyping || completed) return;
    setIsTyping(true);
    typeNextLine();
  };

  const typeNextLine = () => {
    if (currentLineIndex >= lines.length) {
      setIsTyping(false);
      setCompleted(true);
      onComplete?.();
      if (loop) {
        setTimeout(() => {
          reset();
          startTyping();
        }, 3000);
      }
      return;
    }

    const line = lines[currentLineIndex];
    const text = line.text;
    const speed = line.speed || TYPE_SPEEDS[line.type || "output"];
    let charIndex = 0;

    setDisplayLines((prev) => [...prev, ""]);

    const typeChar = () => {
      if (charIndex <= text.length) {
        setDisplayLines((prev) => {
          const newLines = [...prev];
          newLines[newLines.length - 1] = text.slice(0, charIndex);
          return newLines;
        });
        charIndex++;
        setTimeout(typeChar, speed + Math.random() * 20);
      } else {
        setCurrentLineIndex((prev) => prev + 1);
        setCurrentCharIndex(0);
        setTimeout(typeNextLine, line.delay || 400);
      }
    };

    setTimeout(typeChar, line.delay || 100);
  };

  const reset = () => {
    setDisplayLines([]);
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setCompleted(false);
  };

  const copyToClipboard = () => {
    const text = displayLines.join("\n");
    navigator.clipboard.writeText(text);
  };

  const downloadOutput = () => {
    const text = displayLines.join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `terminal-output-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      ref={containerRef}
      className={`glass-card rounded-xl overflow-hidden font-mono ${className}`}
      style={{ maxWidth: "100%" }}
    >
      {showHeader && (
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgb(var(--border))] bg-[rgb(var(--secondary))]/50">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-xs text-[rgb(var(--muted-foreground))] font-sans ml-2">
            {title}
          </span>
          <div className="flex-1" />
          <div className="flex items-center gap-1">
            <button
              onClick={copyToClipboard}
              className="p-1.5 rounded hover:bg-[rgb(var(--secondary))] text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] transition-colors"
              title="Copy output"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={downloadOutput}
              className="p-1.5 rounded hover:bg-[rgb(var(--secondary))] text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] transition-colors"
              title="Download output"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="p-4 overflow-x-auto min-h-[200px] max-h-[400px]">
        <div className="terminal-text whitespace-pre-wrap break-all">
          {displayLines.map((line, index) => (
            <div
              key={index}
              className="flex items-start gap-2"
              style={{
                color: lines[index] ? TYPE_COLORS[lines[index].type || "output"] : "inherit",
              }}
            >
              {lines[index]?.type === "command" && (
                <span className="text-[rgb(var(--primary))] opacity-80">$</span>
              )}
              {lines[index]?.type !== "command" && !lines[index]?.type && (
                <span className="text-[rgb(var(--muted-foreground))] opacity-50">›</span>
              )}
              <span>{line}</span>
              {index === currentLineIndex && isTyping && showCursor && (
                <span className="animate-blink bg-current w-1.5 h-4 inline-block ml-0.5" />
              )}
            </div>
          ))}
          {completed && !isTyping && (
            <div className="flex items-center gap-2 mt-2 text-[rgb(var(--emerald))]">
              <span className="animate-pulse-emerald w-2 h-2 rounded-full bg-current" />
              <span>Sequence complete. System nominal.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function TerminalHeroCard() {
  const terminalLines: TerminalLine[] = [
    { text: "Initializing systems...", type: "info", delay: 200 },
    { text: "Loading NOC dashboard v2.4.1", type: "command", speed: 20, delay: 300 },
    { text: "Establishing secure connection...", type: "info", delay: 100 },
    { text: "[OK] TLS 1.3 handshake complete", type: "success", delay: 200 },
    { text: "Authenticating user: boulaoudja-mohamed", type: "command", delay: 200 },
    { text: "[OK] MFA verified | Role: IT Manager / Infra Lead", type: "success", delay: 300 },
    { text: "Scanning infrastructure topology...", type: "info", delay: 200 },
    { text: "[OK] 5× enterprise servers online", type: "success", delay: 150 },
    { text: "[OK] Fortinet firewalls: ACTIVE (site-to-site VPN)", type: "success", delay: 150 },
    { text: "[OK] Active Directory: 520+ identities synced", type: "success", delay: 150 },
    { text: "[OK] Compiere ERP (Oracle 19c): 375 active sessions", type: "success", delay: 150 },
    { text: "[OK] Power BI: 12 dashboards refreshing", type: "success", delay: 150 },
    { text: "[OK] GPS fleet tracking: 94 vehicles monitored", type: "success", delay: 150 },
    { text: "[OK] Cold-chain sensors: NOMINAL", type: "success", delay: 150 },
    { text: "", type: "output", delay: 100 },
    { text: "Core competencies loaded:", type: "info", delay: 200 },
    { text: "  ▸ Networking & Security (CCNAv7 ×3)", type: "output", speed: 10 },
    { text: "  ▸ Servers, Linux & DevOps (VMware, PRTG, AD)", type: "output", speed: 10 },
    { text: "  ▸ Backend & Databases (Oracle, SQL Server, PostgreSQL)", type: "output", speed: 10 },
    { text: "  ▸ Frontend & Mobile (React, Flutter, Spring Boot)", type: "output", speed: 10 },
    { text: "", type: "output", delay: 100 },
    { text: "Status: ALL SYSTEMS OPERATIONAL", type: "success", delay: 300 },
    { text: "Ready for deployment.", type: "info", delay: 200 },
  ];

  return (
    <TerminalCard
      title="noc.dashboard.status"
      lines={terminalLines}
      autoStart={true}
      loop={false}
      className="max-w-2xl mx-auto"
    />
  );
}