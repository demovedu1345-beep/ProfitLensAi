"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { Section } from "@/app/page";
import {
  LayoutDashboard,
  FolderKanban,
  TrendingUp,
  Users,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  FileText,
  Activity,
} from "lucide-react";

interface SidebarProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
}

const navItems: { id: Section; label: string; icon: React.ElementType; group: string }[] = [
  { id: "overview",      label: "Overview",        icon: LayoutDashboard, group: "workspace" },
  { id: "projects",      label: "Projects",         icon: FolderKanban,    group: "workspace" },
  { id: "profitability", label: "Profitability",    icon: TrendingUp,      group: "workspace" },
  { id: "team",          label: "Team & Resources", icon: Users,           group: "workspace" },
  { id: "reports",       label: "Reports",          icon: BarChart3,       group: "analytics" },
  { id: "forecasting",   label: "Forecasting",      icon: FileText,        group: "analytics" },
  { id: "settings",      label: "Settings",         icon: Settings,        group: "system"    },
];

const groups = [
  { id: "workspace", label: "Workspace" },
  { id: "analytics", label: "Analytics" },
  { id: "system",    label: "System" },
];

export function Sidebar({ activeSection, onSectionChange, collapsed, onCollapsedChange }: SidebarProps) {
  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-sidebar flex flex-col transition-all duration-300 ease-out",
        "border-r border-sidebar-border",
        collapsed ? "w-[64px]" : "w-[240px]"
      )}
    >
      {/* Top ambient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/50 to-transparent pointer-events-none" />

      {/* Logo */}
      <div className={cn(
        "h-[60px] flex items-center shrink-0 border-b border-sidebar-border transition-all duration-300",
        collapsed ? "px-4 justify-center" : "px-5"
      )}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-8 h-8 shrink-0">
            <div className="absolute inset-0 rounded-lg bg-[#00D4FF]/15 blur-md" />
            <div className="relative w-8 h-8 rounded-lg border border-[#00D4FF]/30 bg-gradient-to-br from-[#00D4FF]/20 to-[#8B5CF6]/10 flex items-center justify-center" style={{ boxShadow: "0 0 10px rgba(0,212,255,0.25)" }}>
              <Zap className="w-4 h-4 text-primary" strokeWidth={2.5} />
            </div>
          </div>
          <div className={cn(
            "transition-all duration-300 overflow-hidden min-w-0",
            collapsed ? "opacity-0 w-0" : "opacity-100"
          )}>
            <span className="block font-bold text-[15px] tracking-tight leading-none gradient-text whitespace-nowrap">
              ProfitLens
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-success live-dot shrink-0" />
              <span className="text-[9px] text-sidebar-muted font-semibold tracking-[0.12em] uppercase">Live</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto overflow-x-hidden flex flex-col gap-4">
        {groups.map((group) => {
          const groupItems = navItems.filter((item) => item.group === group.id);
          return (
            <div key={group.id} className="px-3">
              {!collapsed && (
                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-sidebar-muted/60 mb-1.5 px-2">
                  {group.label}
                </p>
              )}
              <div className="space-y-0.5">
                {groupItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onSectionChange(item.id)}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "relative w-full flex items-center gap-3 rounded-lg transition-all duration-200 group border",
                        collapsed ? "h-10 px-0 justify-center" : "h-9 px-3",
                        isActive
                          ? "bg-[#00D4FF]/8 border-[#00D4FF]/20 text-primary"
                          : "border-transparent text-sidebar-muted hover:text-sidebar-foreground hover:bg-white/[0.03]"
                      )}
                      style={isActive ? { boxShadow: "0 0 12px rgba(0,212,255,0.08) inset" } : undefined}
                    >
                      {isActive && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-primary" />
                      )}
                      <Icon
                        className={cn(
                          "w-4 h-4 shrink-0 transition-colors duration-200",
                          isActive ? "text-primary" : "group-hover:text-sidebar-foreground"
                        )}
                      />
                      {!collapsed && (
                        <span className={cn(
                          "text-[13px] font-medium whitespace-nowrap leading-none",
                          isActive ? "text-primary" : ""
                        )}>
                          {item.label}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {/* System status chip */}
      {!collapsed && (
        <div className="px-3 pb-3">
          <div className="rounded-lg border border-[#00D4FF]/10 bg-[#00D4FF]/[0.04] px-3 py-2.5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-sidebar-muted/70">System</span>
              <Activity className="w-3 h-3 text-success" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-success live-dot shrink-0" />
              <span className="text-[11px] text-success font-medium">All operational</span>
            </div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <div className="p-3 border-t border-sidebar-border shrink-0">
        <button
          onClick={() => onCollapsedChange(!collapsed)}
          className={cn(
            "w-full h-8 flex items-center rounded-lg border border-sidebar-border text-sidebar-muted",
            "hover:text-sidebar-foreground hover:border-[#00D4FF]/20 hover:bg-[#00D4FF]/5 transition-all duration-200",
            collapsed ? "justify-center px-0" : "justify-between px-3"
          )}
        >
          {!collapsed && <span className="text-[11px] font-medium">Collapse</span>}
          {collapsed
            ? <ChevronRight className="w-3.5 h-3.5" />
            : <ChevronLeft className="w-3.5 h-3.5" />
          }
        </button>
      </div>
    </aside>
  );
}
