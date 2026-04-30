"use client";

import { cn } from "@/lib/utils";
import type { Section } from "@/app/page";
import { Bell, Search, Plus } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  activeSection: Section;
}

const sectionConfig: Record<Section, { title: string; subtitle: string; tag: string; action?: string }> = {
  overview:      { title: "Overview",          subtitle: "Financial command center",          tag: "LIVE",   action: "Export" },
  projects:      { title: "Projects",           subtitle: "Portfolio & project management",    tag: "8 ACTIVE", action: "New project" },
  profitability: { title: "Profitability",      subtitle: "Margin & cost intelligence",        tag: "ANALYSIS" },
  team:          { title: "Team & Resources",   subtitle: "Allocation and performance",        tag: "24 MEMBERS" },
  reports:       { title: "Reports",            subtitle: "Financial intelligence reports",    tag: "ANALYTICS", action: "New report" },
  forecasting:   { title: "Forecasting",        subtitle: "Revenue & margin predictions",      tag: "AI-POWERED" },
  settings:      { title: "Settings",           subtitle: "Workspace configuration",           tag: "SYSTEM" },
};

export function Header({ activeSection }: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const config = sectionConfig[activeSection] ?? { title: activeSection, subtitle: "", tag: "" };

  const isLive = config.tag === "LIVE";

  return (
    <header
      className="h-[60px] sticky top-0 z-30 flex items-center justify-between px-6 border-b border-white/[0.06]"
      style={{ background: "rgba(7,9,13,0.85)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}
    >
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/20 to-transparent pointer-events-none" />

      {/* Left: breadcrumb + title */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-[15px] font-semibold text-foreground leading-tight">{config.title}</h1>
            <span
              className={cn(
                "hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold tracking-[0.1em] uppercase border",
                isLive
                  ? "border-success/30 bg-success/8 text-success"
                  : "border-white/10 bg-white/[0.04] text-muted-foreground"
              )}
            >
              {isLive && <span className="w-1 h-1 rounded-full bg-success live-dot" />}
              {config.tag}
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground leading-tight hidden sm:block mt-0.5">{config.subtitle}</p>
        </div>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div
          className={cn(
            "relative hidden md:flex items-center transition-all duration-300",
            searchFocused ? "w-56" : "w-36"
          )}
        >
          <Search className="absolute left-2.5 w-3 h-3 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            placeholder="Search..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className={cn(
              "w-full h-8 pl-7 pr-3 rounded-lg text-[12px] text-foreground placeholder:text-muted-foreground focus:outline-none transition-all duration-200",
              "border bg-white/[0.03]",
              searchFocused
                ? "border-[#00D4FF]/30 bg-[#00D4FF]/5"
                : "border-white/[0.08] hover:border-white/[0.12]"
            )}
          />
        </div>

        {/* Notifications */}
        <button className="relative w-8 h-8 flex items-center justify-center rounded-lg border border-white/[0.07] text-muted-foreground hover:text-foreground hover:border-[#00D4FF]/20 hover:bg-[#00D4FF]/5 transition-all duration-200">
          <Bell className="w-3.5 h-3.5" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#FF4D6A] rounded-full" style={{ boxShadow: "0 0 4px rgba(255,77,106,0.6)" }} />
        </button>

        {/* Divider */}
        <div className="w-px h-5 bg-white/[0.07] hidden sm:block" />

        {/* Action button */}
        {config.action && (
          <button
            className="hidden sm:flex items-center gap-1.5 h-8 px-3 rounded-lg text-[12px] font-semibold transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, rgba(0,212,255,0.15) 0%, rgba(139,92,246,0.15) 100%)",
              border: "1px solid rgba(0,212,255,0.25)",
              color: "#00D4FF",
              boxShadow: "0 0 12px rgba(0,212,255,0.1)"
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 20px rgba(0,212,255,0.25)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(0,212,255,0.45)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 12px rgba(0,212,255,0.1)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(0,212,255,0.25)";
            }}
          >
            <Plus className="w-3.5 h-3.5" />
            {config.action}
          </button>
        )}

        {/* User avatar */}
        <button className="flex items-center gap-2 h-8 pl-1 pr-2 rounded-lg hover:bg-white/[0.04] transition-all duration-200">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
            style={{
              background: "linear-gradient(135deg, rgba(0,212,255,0.3) 0%, rgba(139,92,246,0.3) 100%)",
              border: "1px solid rgba(0,212,255,0.3)",
              color: "#00D4FF"
            }}
          >
            AK
          </div>
          <span className="text-[12px] font-medium text-foreground hidden lg:block">Alex Kim</span>
        </button>
      </div>
    </header>
  );
}
