"use client";

import React, { useState } from "react";
import {
  Search, Filter, MoreHorizontal, ChevronDown,
  AlertTriangle, CheckCircle, XCircle, Clock,
} from "lucide-react";

interface Project {
  id: string; name: string; client: string; type: string; manager: string;
  revenue: number; budget: number; spent: number; margin: number;
  status: "on-track" | "at-risk" | "critical" | "completed"; team: number;
}

const PROJECTS: Project[] = [
  { id: "1", name: "Spark AI Platform",   client: "Nexus Corp",     type: "Software Dev",   manager: "Alex Kim",     revenue: 248000, budget: 310000, spent: 81840,  margin: 67, status: "on-track",  team: 6 },
  { id: "2", name: "Nova CX Suite",        client: "Meridian Bank",  type: "Consulting",     manager: "Sarah Chen",   revenue: 312000, budget: 350000, spent: 131040, margin: 58, status: "on-track",  team: 5 },
  { id: "3", name: "Lens BI Dashboard",    client: "Vortex Media",   type: "Analytics",      manager: "Mike Johnson", revenue: 175000, budget: 190000, spent: 82250,  margin: 53, status: "on-track",  team: 4 },
  { id: "4", name: "Atlas ERP Migration",  client: "Fortis Group",   type: "Integration",    manager: "Emily Davis",  revenue: 421000, budget: 440000, spent: 244180, margin: 42, status: "at-risk",   team: 9 },
  { id: "5", name: "Orbit Cloud Infra",    client: "Apex Retail",    type: "Infrastructure", manager: "James Wilson", revenue: 198000, budget: 175000, spent: 196000, margin: 31, status: "critical",  team: 5 },
  { id: "6", name: "Bridge API Gateway",   client: "TechForward",    type: "Software Dev",   manager: "Lisa Park",    revenue: 156000, budget: 170000, spent: 118560, margin: 24, status: "at-risk",   team: 4 },
  { id: "7", name: "Helix Data Pipeline",  client: "DataStream Inc", type: "Analytics",      manager: "Alex Kim",     revenue: 134000, budget: 145000, spent: 67000,  margin: 50, status: "on-track",  team: 3 },
  { id: "8", name: "Prism UX Redesign",    client: "Luminos Co",     type: "Design",         manager: "Sarah Chen",   revenue: 89000,  budget: 95000,  spent: 35600,  margin: 60, status: "completed", team: 3 },
];

const STATUS = {
  "on-track":  { label: "On track",  color: "#00E5A0", bg: "rgba(0,229,160,0.08)",  border: "rgba(0,229,160,0.2)",  icon: CheckCircle   },
  "at-risk":   { label: "At risk",   color: "#FFB547", bg: "rgba(255,181,71,0.08)", border: "rgba(255,181,71,0.2)", icon: AlertTriangle },
  "critical":  { label: "Critical",  color: "#FF4D6A", bg: "rgba(255,77,106,0.08)", border: "rgba(255,77,106,0.2)", icon: XCircle       },
  "completed": { label: "Completed", color: "#8B5CF6", bg: "rgba(139,92,246,0.08)", border: "rgba(139,92,246,0.2)", icon: CheckCircle   },
};

function marginColor(m: number) {
  if (m >= 55) return "#00E5A0";
  if (m >= 40) return "#00D4FF";
  if (m >= 30) return "#FFB547";
  return "#FF4D6A";
}

function fmt(n: number) { return "$" + (n >= 1000 ? (n / 1000).toFixed(0) + "k" : n); }

function BudgetBar({ spent, budget }: { spent: number; budget: number }) {
  const pct = Math.min((spent / budget) * 100, 100);
  const over = spent > budget;
  const color = over ? "#FF4D6A" : pct > 80 ? "#FFB547" : "#00D4FF";
  return (
    <div className="w-24">
      <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color, boxShadow: `0 0 6px ${color}50` }} />
      </div>
      <span className="text-[10px] mt-0.5 block" style={{ color: over ? "#FF4D6A" : "#4A5568" }}>{pct.toFixed(0)}% used</span>
    </div>
  );
}

export function ProjectsSection() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"margin" | "revenue">("margin");

  const filters = ["all", "on-track", "at-risk", "critical", "completed"];

  const filtered = PROJECTS
    .filter((p) => {
      const q = search.toLowerCase();
      return (filter === "all" || p.status === filter) &&
        (p.name.toLowerCase().includes(q) || p.client.toLowerCase().includes(q));
    })
    .sort((a, b) => b[sortBy] - a[sortBy]);

  const glassStyle = { background: "rgba(12,15,22,0.75)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-[22px] font-bold gradient-text">Project Portfolio</h2>
        <p className="text-[12px] text-muted-foreground mt-1">8 projects active · {PROJECTS.filter(p => p.status === "critical").length} critical · {PROJECTS.filter(p => p.status === "at-risk").length} at-risk</p>
      </div>

      {/* Summary chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Revenue", value: fmt(PROJECTS.reduce((s, p) => s + p.revenue, 0)), color: "#00D4FF" },
          { label: "Avg Margin",    value: (PROJECTS.reduce((s, p) => s + p.margin, 0) / PROJECTS.length).toFixed(1) + "%", color: "#8B5CF6" },
          { label: "On Track",      value: String(PROJECTS.filter(p => p.status === "on-track").length), color: "#00E5A0" },
          { label: "At Risk / Critical", value: String(PROJECTS.filter(p => p.status === "at-risk" || p.status === "critical").length), color: "#FF4D6A" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl px-4 py-3" style={{ ...glassStyle, boxShadow: `0 4px 16px rgba(0,0,0,0.3), inset 0 0 30px ${s.color}08` }}>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{s.label}</p>
            <p className="text-[22px] font-bold mt-0.5" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}99)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="rounded-xl p-3 flex flex-col sm:flex-row items-start sm:items-center gap-2.5" style={glassStyle}>
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
          <input type="text" placeholder="Search projects..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full h-8 pl-8 pr-3 rounded-lg text-[12px] text-foreground placeholder:text-muted-foreground focus:outline-none transition-all duration-200"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
            onFocus={e => { e.currentTarget.style.borderColor = "rgba(0,212,255,0.3)"; }}
            onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
          />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className="px-2.5 h-7 rounded-full text-[11px] font-semibold capitalize transition-all duration-150"
              style={filter === f
                ? { background: "rgba(0,212,255,0.12)", border: "1px solid rgba(0,212,255,0.3)", color: "#00D4FF" }
                : { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", color: "#4A5568" }}
            >
              {f === "all" ? "All" : f.replace("-", " ")}
            </button>
          ))}
        </div>
        <button onClick={() => setSortBy(s => s === "margin" ? "revenue" : "margin")}
          className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-[11px] font-medium ml-auto transition-all"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", color: "#4A5568" }}>
          <Filter className="w-3 h-3" />Sort: {sortBy}<ChevronDown className="w-3 h-3" />
        </button>
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={glassStyle}>
        {/* Head */}
        <div className="px-5 py-3 border-b grid gap-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground"
          style={{ borderColor: "rgba(255,255,255,0.05)", gridTemplateColumns: "minmax(160px,2fr) minmax(120px,1fr) 80px 80px 100px 90px 40px" }}>
          <span>Project</span><span className="hidden md:block">Client</span><span className="hidden sm:block">Revenue</span>
          <span>Margin</span><span className="hidden lg:block">Budget</span><span>Status</span><span />
        </div>
        <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
          {filtered.map((p, i) => {
            const st = STATUS[p.status];
            const StIcon = st.icon;
            return (
              <div key={p.id}
                className="grid gap-4 px-5 py-3.5 items-center cursor-pointer animate-in fade-in transition-colors"
                style={{ gridTemplateColumns: "minmax(160px,2fr) minmax(120px,1fr) 80px 80px 100px 90px 40px", animationDelay: `${i * 40}ms`, animationFillMode: "both" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = "rgba(0,212,255,0.025)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-foreground truncate">{p.name}</p>
                  <p className="text-[10px] text-muted-foreground">{p.type} · {p.team} members</p>
                </div>
                <p className="text-[12px] text-muted-foreground truncate hidden md:block">{p.client}</p>
                <p className="text-[13px] font-semibold text-foreground hidden sm:block">{fmt(p.revenue)}</p>
                <span className="text-[13px] font-bold" style={{ background: `linear-gradient(135deg,${marginColor(p.margin)},${marginColor(p.margin)}99)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{p.margin}%</span>
                <div className="hidden lg:block"><BudgetBar spent={p.spent} budget={p.budget} /></div>
                <div className="flex items-center gap-1 px-2 py-1 rounded-full border w-fit text-[10px] font-semibold" style={{ color: st.color, background: st.bg, borderColor: st.border }}>
                  <StIcon className="w-2.5 h-2.5" />
                  <span className="hidden sm:inline">{st.label}</span>
                </div>
                <button className="w-6 h-6 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground transition-colors">
                  <MoreHorizontal className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
        <div className="px-5 py-3 border-t flex items-center justify-between" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <span className="text-[11px] text-muted-foreground">Showing {filtered.length} of {PROJECTS.length} projects</span>
          <div className="flex items-center gap-1.5"><Clock className="w-3 h-3 text-muted-foreground" /><span className="text-[11px] text-muted-foreground">Updated 2m ago</span></div>
        </div>
      </div>
    </div>
  );
}
