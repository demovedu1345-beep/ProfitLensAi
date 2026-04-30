"use client";

import React, { useState } from "react";
import {
  FileText, Download, Calendar, TrendingUp, BarChart3,
  Clock, CheckCircle, Filter, Users, DollarSign, ArrowUpRight, Zap,
} from "lucide-react";

interface Report {
  id: string; title: string; type: string; generatedAt: string; period: string;
  status: "ready" | "generating" | "scheduled"; icon: React.ElementType;
}

const REPORTS: Report[] = [
  { id: "1", title: "Q2 Profitability Summary",    type: "Financial",  generatedAt: "Today, 09:12 AM", period: "Apr – Jun 2024", status: "ready",      icon: TrendingUp },
  { id: "2", title: "Project Margin Analysis",      type: "Projects",   generatedAt: "Today, 08:45 AM", period: "Jun 2024",       status: "ready",      icon: BarChart3  },
  { id: "3", title: "Team Utilization Report",      type: "Resources",  generatedAt: "Yesterday",       period: "Jun 2024",       status: "ready",      icon: Users      },
  { id: "4", title: "Client Revenue Breakdown",     type: "Financial",  generatedAt: "Jun 28, 2024",    period: "H1 2024",        status: "ready",      icon: DollarSign },
  { id: "5", title: "Budget vs Actuals",            type: "Financial",  generatedAt: "Generating...",   period: "Jun 2024",       status: "generating", icon: FileText   },
  { id: "6", title: "Monthly Executive Summary",    type: "Executive",  generatedAt: "Scheduled: Jul 1",period: "Jul 2024",       status: "scheduled",  icon: FileText   },
];

const TEMPLATES = [
  { title: "Monthly P&L Report",       desc: "Revenue, costs, and net margins by project",    icon: TrendingUp, tag: "Financial"  },
  { title: "Project Health Scorecard", desc: "Budget, timeline, and margin analysis",          icon: BarChart3,  tag: "Projects"   },
  { title: "Resource Utilization",     desc: "Billable hours and team efficiency",              icon: Users,      tag: "Resources"  },
  { title: "Client Profitability",     desc: "Revenue and margin by client account",            icon: DollarSign, tag: "Financial"  },
  { title: "Executive Summary",        desc: "High-level KPIs for leadership review",           icon: FileText,   tag: "Executive"  },
  { title: "Cost Leak Analysis",       desc: "Identified inefficiencies and recovery options",  icon: ArrowUpRight,tag: "Financial" },
];

const STATUS = {
  ready:      { label: "Ready",      color: "#00E5A0", bg: "rgba(0,229,160,0.08)",  border: "rgba(0,229,160,0.2)",  icon: CheckCircle },
  generating: { label: "Generating", color: "#FFB547", bg: "rgba(255,181,71,0.08)", border: "rgba(255,181,71,0.2)", icon: Clock       },
  scheduled:  { label: "Scheduled",  color: "#8B5CF6", bg: "rgba(139,92,246,0.08)", border: "rgba(139,92,246,0.2)", icon: Calendar    },
};

const TYPE_COLORS: Record<string, { color: string; bg: string; border: string }> = {
  Financial: { color: "#00D4FF", bg: "rgba(0,212,255,0.08)",  border: "rgba(0,212,255,0.2)"  },
  Projects:  { color: "#00E5A0", bg: "rgba(0,229,160,0.08)",  border: "rgba(0,229,160,0.2)"  },
  Resources: { color: "#8B5CF6", bg: "rgba(139,92,246,0.08)", border: "rgba(139,92,246,0.2)" },
  Executive: { color: "#FFB547", bg: "rgba(255,181,71,0.08)", border: "rgba(255,181,71,0.2)" },
};

const GLASS: React.CSSProperties = { background: "rgba(12,15,22,0.75)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" };

export function ReportsSection() {
  const [filterType, setFilterType] = useState("all");
  const types = ["all", "Financial", "Projects", "Resources", "Executive"];
  const filtered = REPORTS.filter(r => filterType === "all" || r.type === filterType);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-[22px] font-bold gradient-text">Reports &amp; Intelligence</h2>
        <p className="text-[12px] text-muted-foreground mt-1">Generated reports and custom templates</p>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {types.map(t => (
            <button key={t} onClick={() => setFilterType(t)}
              className="px-3 h-7 rounded-full text-[11px] font-semibold capitalize transition-all duration-150"
              style={filterType === t
                ? { background: "rgba(0,212,255,0.12)", border: "1px solid rgba(0,212,255,0.3)", color: "#00D4FF" }
                : { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", color: "#4A5568" }}>
              {t === "all" ? "All reports" : t}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-[11px] font-medium"
          style={{ ...GLASS, boxShadow: "none", color: "#4A5568" }}>
          <Filter className="w-3.5 h-3.5" />Date range
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Reports list — 2/3 */}
        <div className="lg:col-span-2 rounded-xl overflow-hidden" style={{ ...GLASS, boxShadow: "0 4px 32px rgba(0,0,0,0.4)" }}>
          <div className="px-5 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <h3 className="text-[14px] font-semibold text-foreground">Recent Reports</h3>
            <p className="text-[11px] text-muted-foreground mt-0.5">{filtered.length} results</p>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
            {filtered.map((r, i) => {
              const st = STATUS[r.status];
              const StIcon = st.icon;
              const ReportIcon = r.icon;
              const tc = TYPE_COLORS[r.type] ?? TYPE_COLORS.Financial;
              return (
                <div key={r.id}
                  className="flex items-center justify-between px-5 py-4 cursor-pointer group animate-in fade-in transition-colors"
                  style={{ animationDelay: `${i * 40}ms`, animationFillMode: "both" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = "rgba(0,212,255,0.025)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}>
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                      style={{ background: tc.bg, border: `1px solid ${tc.border}` }}>
                      <ReportIcon className="w-4 h-4" style={{ color: tc.color }} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-foreground truncate">{r.title}</p>
                      <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{ color: tc.color, background: tc.bg, border: `1px solid ${tc.border}` }}>{r.type}</span>
                        <span className="text-[11px] text-muted-foreground">{r.period}</span>
                        <span className="text-[11px] text-muted-foreground hidden sm:inline">· {r.generatedAt}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-4">
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-semibold"
                      style={{ color: st.color, background: st.bg, borderColor: st.border }}>
                      <StIcon className="w-2.5 h-2.5" />
                      <span className="hidden sm:inline">{st.label}</span>
                    </div>
                    {r.status === "ready" && (
                      <button className="w-7 h-7 flex items-center justify-center rounded-lg text-muted-foreground hover:text-primary transition-all opacity-0 group-hover:opacity-100"
                        style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Templates — 1/3 */}
        <div className="rounded-xl overflow-hidden" style={{ ...GLASS, boxShadow: "0 4px 32px rgba(0,0,0,0.4), inset 0 0 40px rgba(139,92,246,0.04)" }}>
          <div className="px-5 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" style={{ color: "#00D4FF" }} />
              <h3 className="text-[14px] font-semibold text-foreground">Generate New</h3>
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">Click a template to create</p>
          </div>
          <div className="p-3 space-y-1.5">
            {TEMPLATES.map((tpl, i) => {
              const TplIcon = tpl.icon;
              const tc = TYPE_COLORS[tpl.tag] ?? TYPE_COLORS.Financial;
              return (
                <button key={tpl.title}
                  className="w-full flex items-start gap-3 p-3 rounded-lg text-left group animate-in fade-in transition-all duration-150"
                  style={{ animationDelay: `${i * 50}ms`, animationFillMode: "both", border: "1px solid transparent" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,212,255,0.04)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(0,212,255,0.12)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.borderColor = "transparent"; }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                    style={{ background: tc.bg, border: `1px solid ${tc.border}` }}>
                    <TplIcon className="w-3.5 h-3.5" style={{ color: tc.color }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-foreground leading-tight">{tpl.title}</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">{tpl.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
