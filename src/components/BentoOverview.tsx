"use client";

import { useState, type ReactNode } from "react";
import { Copy, Check, Download, Github, Linkedin, Network } from "lucide-react";

const FOCUS_TAGS = [
  "Cisco / Fortinet",
  "VMware / Linux",
  "ERP & Power BI",
  "REST APIs",
];

const TECH_STACK: { name: string; icon: ReactNode }[] = [
  {
    name: "Java",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4Z" />
        <path d="M16 11h2a2 2 0 0 1 0 4h-2" />
        <path d="M8 6.5c0-1 1-1.5 1-2.5M12 6.5c0-1 1-1.5 1-2.5" />
      </svg>
    ),
  },
  {
    name: "Python",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3c-3.5 0-3.5 1.5-3.5 3.2V8h3.8v.8H7.2C5.2 8.8 4 10 4 12.2c0 2.2 1 3.3 2.8 3.3h1.7v-2c0-1.6 1.2-2.8 2.9-2.8h4.2c1.4 0 2.4-1 2.4-2.4V6.2C18 4.4 16.4 3 12 3Z" />
        <path d="M12 21c3.5 0 3.5-1.5 3.5-3.2V16h-3.8v-.8h5.1c2 0 3.2-1.2 3.2-3.4 0-2.2-1-3.3-2.8-3.3h-1.7v2c0 1.6-1.2 2.8-2.9 2.8H8.4C7 13.3 6 14.3 6 15.7v2.1C6 19.6 7.6 21 12 21Z" />
        <circle cx="10" cy="5.8" r="0.7" fill="currentColor" stroke="none" />
        <circle cx="14" cy="18.2" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Flutter",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 3 5 12.5l3 3L20.5 3h-6Z" />
        <path d="M14.5 11.5 9.5 16.5l5 5h6l-5-5 5-5h-6Z" />
      </svg>
    ),
  },
  {
    name: "Oracle",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
        <path d="M4.5 6v12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6" />
        <path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" />
      </svg>
    ),
  },
  {
    name: "Docker",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 13.5h15.5c1.2 0 2.3-.5 3-1.4-.6-.8-1.8-1-2.7-.7-.2-1-.9-1.8-1.8-2.2-.6.8-.8 1.9-.4 2.8H3c-.2 3.5 2.2 6.5 6.8 6.5 4.4 0 7.7-2.2 9.2-5" />
        <rect x="6" y="9.5" width="2.5" height="2.2" />
        <rect x="9.5" y="9.5" width="2.5" height="2.2" />
        <rect x="13" y="9.5" width="2.5" height="2.2" />
        <rect x="9.5" y="6.5" width="2.5" height="2.2" />
        <rect x="13" y="6.5" width="2.5" height="2.2" />
      </svg>
    ),
  },
  {
    name: "Linux",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="m7.5 9.5 3 2.5-3 2.5" />
        <path d="M12.5 14.5h4" />
      </svg>
    ),
  },
  {
    name: "Git",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" transform="rotate(45 12 12)" />
        <path d="M10.5 7.5 12 9v6" />
        <path d="M12 11.5 14.5 14" />
        <circle cx="12" cy="9" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="14.8" cy="14.2" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function BentoOverview() {
  const [copied, setCopied] = useState(false);
  const email = "boulaoudjamohamed@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* العمود الأيسر (3 بطاقات) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* 1. بطاقة التخصص */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f14]/80 backdrop-blur-md p-6 transition-colors hover:border-white/25">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                  IT Leadership &amp; Systems
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white leading-snug">
                  Enterprise Infrastructure
                  <br />
                  &amp; Software Engineering
                </h3>
              </div>
              <Network
                className="h-10 w-10 text-zinc-500 stroke-[1.25] shrink-0"
                aria-hidden="true"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {FOCUS_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 2. بطاقة التقنيات */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f14]/80 backdrop-blur-md p-6 transition-colors hover:border-white/25">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
              Tech Stack
            </p>
            <div className="mt-5 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.name}
                  className="flex flex-col items-center gap-2 text-center"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-400 transition-colors group-hover:text-white">
                    {tech.icon}
                  </div>
                  <span className="text-[10px] text-zinc-400 transition-colors group-hover:text-zinc-200 whitespace-nowrap">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 3. بطاقة السيرة الذاتية */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f14]/80 backdrop-blur-md p-6 transition-colors hover:border-white/25 flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                Resume / CV
              </p>
              <a
                href="/Boulaoudja_Mohamed_CV.pdf"
                download
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-zinc-300" />
                Download CV
              </a>
              <p className="mt-2.5 text-xs font-mono text-zinc-500">
                PDF • 2 Pages
              </p>
            </div>

            <div className="hidden sm:flex h-20 w-28 flex-col gap-2 rounded-lg border border-white/10 bg-white/[0.01] p-3">
              <div className="h-1.5 w-10 rounded bg-white/15" />
              <div className="h-1.5 w-16 rounded bg-white/10" />
              <div className="h-1.5 w-12 rounded bg-white/10" />
            </div>
          </div>
        </div>

        {/* العمود الأيمن (بطاقتان) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* 4. بطاقة الحالة الحالية */}
          <div className="flex-1 rounded-2xl border border-white/10 bg-[#0c0f14]/80 backdrop-blur-md p-6 transition-colors hover:border-white/25 flex flex-col justify-between">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
              Current Status
            </p>

            <div className="my-6 flex items-center gap-4">
              <span className="relative flex h-3 w-3 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
              </span>
              <h3 className="text-xl font-semibold text-white leading-snug">
                Open to international
                <br />
                relocation &amp; roles
              </h3>
            </div>

            <p className="text-xs text-zinc-400">
              On-site, hybrid &amp; remote • 1-month notice
            </p>
          </div>

          {/* 5. بطاقة التواصل */}
          <div className="flex-1 rounded-2xl border border-white/10 bg-[#0c0f14]/80 backdrop-blur-md p-6 transition-colors hover:border-white/25 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                Contact / Connect
              </p>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 w-full flex items-center justify-between text-left group"
              >
                <div className="min-w-0 pr-2">
                  <p className="text-sm font-medium text-white">
                    {copied ? "Email Copied!" : "Copy Email"}
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5 truncate">
                    {email}
                  </p>
                </div>
                <span className="rounded-lg border border-white/10 p-2 text-zinc-400 transition-colors group-hover:border-white/25 group-hover:text-white shrink-0">
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </span>
              </button>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex flex-col gap-3">
              <a
                href="https://github.com/boulaoudja-mohamed"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-sm text-zinc-300 hover:text-white transition-colors"
              >
                <Github className="h-4 w-4 text-zinc-400" />
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/mohamed-boulaoudja"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-sm text-zinc-300 hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4 text-zinc-400" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}