"use client";

import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  subtitle?: string;
  icon: LucideIcon;
  /** "cyan" | "violet" | "success" | "warning" | "danger" */
  variant?: "cyan" | "violet" | "success" | "warning" | "danger";
  delay?: number;
}

const variantStyles = {
  cyan: {
    iconBg: "rgba(0,212,255,0.1)",
    iconBorder: "rgba(0,212,255,0.2)",
    iconColor: "#00D4FF",
    cardBorder: "rgba(0,212,255,0.12)",
    cardGlow: "rgba(0,212,255,0.06)",
    valueCss: "linear-gradient(135deg, #00D4FF 0%, #7EC8E3 100%)",
    hoverGlow: "0 0 24px rgba(0,212,255,0.1), 0 8px 32px rgba(0,0,0,0.4)",
  },
  violet: {
    iconBg: "rgba(139,92,246,0.12)",
    iconBorder: "rgba(139,92,246,0.2)",
    iconColor: "#8B5CF6",
    cardBorder: "rgba(139,92,246,0.12)",
    cardGlow: "rgba(139,92,246,0.06)",
    valueCss: "linear-gradient(135deg, #8B5CF6 0%, #C4B5FD 100%)",
    hoverGlow: "0 0 24px rgba(139,92,246,0.12), 0 8px 32px rgba(0,0,0,0.4)",
  },
  success: {
    iconBg: "rgba(0,229,160,0.1)",
    iconBorder: "rgba(0,229,160,0.2)",
    iconColor: "#00E5A0",
    cardBorder: "rgba(0,229,160,0.12)",
    cardGlow: "rgba(0,229,160,0.05)",
    valueCss: "linear-gradient(135deg, #00E5A0 0%, #6EE7B7 100%)",
    hoverGlow: "0 0 24px rgba(0,229,160,0.1), 0 8px 32px rgba(0,0,0,0.4)",
  },
  warning: {
    iconBg: "rgba(255,181,71,0.1)",
    iconBorder: "rgba(255,181,71,0.2)",
    iconColor: "#FFB547",
    cardBorder: "rgba(255,181,71,0.12)",
    cardGlow: "rgba(255,181,71,0.04)",
    valueCss: "linear-gradient(135deg, #FFB547 0%, #FDD68A 100%)",
    hoverGlow: "0 0 24px rgba(255,181,71,0.1), 0 8px 32px rgba(0,0,0,0.4)",
  },
  danger: {
    iconBg: "rgba(255,77,106,0.1)",
    iconBorder: "rgba(255,77,106,0.2)",
    iconColor: "#FF4D6A",
    cardBorder: "rgba(255,77,106,0.12)",
    cardGlow: "rgba(255,77,106,0.05)",
    valueCss: "linear-gradient(135deg, #FF4D6A 0%, #FCA5A5 100%)",
    hoverGlow: "0 0 24px rgba(255,77,106,0.1), 0 8px 32px rgba(0,0,0,0.4)",
  },
};

export function MetricCard({
  title,
  value,
  change,
  changeType = "neutral",
  subtitle,
  icon: Icon,
  variant = "cyan",
  delay = 0,
}: MetricCardProps) {
  const v = variantStyles[variant];

  return (
    <div
      className="group relative rounded-xl overflow-hidden cursor-default transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
      style={{
        animationDelay: `${delay * 80}ms`,
        animationFillMode: "both",
        background: "rgba(12,15,22,0.8)",
        border: `1px solid ${v.cardBorder}`,
        boxShadow: `0 4px 24px rgba(0,0,0,0.3), inset 0 0 40px ${v.cardGlow}`,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = v.hoverGlow; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 24px rgba(0,0,0,0.3), inset 0 0 40px ${v.cardGlow}`; (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}
    >
      {/* Top gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${v.iconColor}60, transparent)` }} />

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-start justify-between mb-4">
          <span className="text-[12px] font-medium text-muted-foreground tracking-wide leading-none">{title}</span>
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: v.iconBg, border: `1px solid ${v.iconBorder}` }}
          >
            <Icon className="w-4 h-4" style={{ color: v.iconColor }} />
          </div>
        </div>

        {/* Value */}
        <p
          className="text-[28px] font-bold tracking-tight leading-none mb-1.5"
          style={{
            background: v.valueCss,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {value}
        </p>

        {subtitle && (
          <p className="text-[11px] text-muted-foreground leading-none mb-3">{subtitle}</p>
        )}

        {/* Change badge */}
        {change && (
          <div className="flex items-center gap-1.5 mt-3">
            <div
              className={cn(
                "flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full",
                changeType === "positive" && "text-success bg-success/10 border border-success/20",
                changeType === "negative" && "text-destructive bg-destructive/10 border border-destructive/20",
                changeType === "neutral"  && "text-muted-foreground bg-white/[0.04] border border-white/[0.08]",
              )}
            >
              {changeType === "positive" && <TrendingUp className="w-2.5 h-2.5" />}
              {changeType === "negative" && <TrendingDown className="w-2.5 h-2.5" />}
              {changeType === "neutral"  && <Minus className="w-2.5 h-2.5" />}
              {change}
            </div>
            <span className="text-[10px] text-muted-foreground">vs last period</span>
          </div>
        )}
      </div>
    </div>
  );
}
