"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { Wifi, Server, Database, Shield, AlertTriangle, CheckCircle } from "lucide-react";

interface StatusItem {
  label: string;
  status: "online" | "degraded" | "offline" | "maintenance";
  icon?: React.ReactNode;
  detail?: string;
}

interface StatusIndicatorProps {
  items?: StatusItem[];
  className?: string;
  compact?: boolean;
  showLabels?: boolean;
  animate?: boolean;
}

const STATUS_COLORS = {
  online: "rgb(var(--emerald))",
  degraded: "rgb(var(--amber))",
  offline: "#EF4444",
  maintenance: "rgb(var(--primary))",
};

const STATUS_LABELS = {
  online: "ONLINE",
  degraded: "DEGRADED",
  offline: "OFFLINE",
  maintenance: "MAINT",
};

export function StatusIndicator({
  items = defaultStatusItems,
  className = "",
  compact = false,
  showLabels = true,
  animate = true,
}: StatusIndicatorProps) {
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    if (!animate) return;
    const interval = setInterval(() => setPulse((p) => !p), 2000);
    return () => clearInterval(interval);
  }, [animate]);

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`} role="status" aria-live="polite">
      {items.map((item, index) => (
        <div
          key={index}
          className={`flex items-center gap-2 ${compact ? "px-2 py-1" : "px-3 py-2"} glass-card rounded-lg border-[rgb(var(--border))] transition-all duration-300 hover:border-[rgb(var(--primary))]/50`}
          style={{
            animationDelay: `${index * 80}ms`,
          }}
        >
          <div className="relative flex items-center">
            {item.icon && (
              <span
                className={`text-lg transition-colors duration-300 ${compact ? "text-sm" : ""}`}
                style={{ color: STATUS_COLORS[item.status] }}
              >
                {item.icon}
              </span>
            )}
            <span
              className={`status-dot ml-1 ${compact ? "w-1.5 h-1.5" : ""}`}
              style={{
                backgroundColor: STATUS_COLORS[item.status],
                opacity: pulse && item.status === "online" ? 1 : 0.6,
                boxShadow: pulse && item.status === "online"
                  ? `0 0 8px ${STATUS_COLORS.online}, 0 0 16px ${STATUS_COLORS.online}`
                  : "none",
                transition: "all 0.5s ease",
              }}
              aria-hidden="true"
            />
          </div>

          {showLabels && (
            <>
              <span
                className={`font-mono text-xs font-medium tracking-wider ${compact ? "text-[10px]" : ""}`}
                style={{ color: STATUS_COLORS[item.status] }}
              >
                {STATUS_LABELS[item.status]}
              </span>
              <span className={`text-[rgb(var(--muted-foreground))] font-sans ${compact ? "text-xs" : "text-sm"}`}>
                {item.label}
              </span>
            </>
          )}

          {item.detail && !compact && (
            <span className="text-[rgb(var(--muted-foreground))] text-xs font-mono ml-2">
              {item.detail}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

const defaultStatusItems: StatusItem[] = [
  { label: "Core Network", status: "online", icon: <Wifi className="w-4 h-4" />, detail: "99.99% uptime" },
  { label: "App Servers", status: "online", icon: <Server className="w-4 h-4" />, detail: "5/5 healthy" },
  { label: "Databases", status: "online", icon: <Database className="w-4 h-4" />, detail: "Oracle 19c / SQL Server" },
  { label: "Security", status: "online", icon: <Shield className="w-4 h-4" />, detail: "Fortinet active" },
];

export function StatusBadge({
  status = "online",
  label,
  className = "",
  size: _size = "md",
}: {
  status?: "online" | "degraded" | "offline" | "maintenance";
  label?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    if (status === "online") {
      const interval = setInterval(() => setPulse((p) => !p), 2000);
      return () => clearInterval(interval);
    }
  }, [status]);

  const sizeClasses = {
    sm: "px-2 py-0.5 text-[10px] gap-1",
    md: "px-3 py-1 text-xs gap-1.5",
    lg: "px-4 py-1.5 text-sm gap-2",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono font-medium rounded-full border glass-card ${sizeClasses.md} ${className}`}
      style={{ borderColor: STATUS_COLORS[status] }}
    >
      <span
        className={`rounded-full ${_size === "sm" ? "w-1.5 h-1.5" : _size === "lg" ? "w-2.5 h-2.5" : "w-2 h-2"}`}
        style={{
          backgroundColor: STATUS_COLORS[status],
          opacity: pulse && status === "online" ? 1 : 0.6,
          boxShadow: pulse && status === "online"
            ? `0 0 6px ${STATUS_COLORS.online}, 0 0 12px ${STATUS_COLORS.online}`
            : "none",
          transition: "all 0.5s ease",
        }}
        aria-hidden="true"
      />
      {label || STATUS_LABELS[status]}
    </span>
  );
}

export function SystemHealthBar({
  className = "",
  showDetails = true,
}: {
  className?: string;
  showDetails?: boolean;
}) {
  const health = [
    { name: "Network", value: 99.99, status: "online" as const },
    { name: "Compute", value: 99.95, status: "online" as const },
    { name: "Storage", value: 99.9, status: "online" as const },
    { name: "Security", value: 100, status: "online" as const },
  ];

  const avgHealth = health.reduce((acc, h) => acc + h.value, 0) / health.length;

  return (
    <div className={`glass-card p-4 rounded-xl border border-[rgb(var(--border))] ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-sans font-semibold text-[rgb(var(--foreground))]">System Health</h3>
        <span
          className="font-mono font-bold text-lg"
          style={{ color: avgHealth > 99.5 ? STATUS_COLORS.online : STATUS_COLORS.degraded }}
        >
          {avgHealth.toFixed(2)}%
        </span>
      </div>

      <div className="space-y-3">
        {health.map((h, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-24 text-[rgb(var(--muted-foreground))] text-xs font-mono">
              {h.name}
            </div>
            <div className="flex-1 h-2 bg-[rgb(var(--secondary))] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: `${h.value}%`,
                  backgroundColor: STATUS_COLORS[h.status],
                  boxShadow: `0 0 8px ${STATUS_COLORS[h.status]}`,
                }}
              />
            </div>
            {showDetails && (
              <span
                className="font-mono text-xs text-[rgb(var(--muted-foreground))] w-16 text-right"
                style={{ color: STATUS_COLORS[h.status] }}
              >
                {h.value.toFixed(2)}%
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}