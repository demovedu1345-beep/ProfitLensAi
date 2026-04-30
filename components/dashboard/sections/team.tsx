"use client";

import React, { useState, useEffect } from "react";
import { MetricCard } from "@/components/dashboard/metric-card";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from "recharts";
import { Mail, Phone, MoreHorizontal, AlertTriangle, TrendingUp, TrendingDown, Users } from "lucide-react";

interface TeamMember {
  id: string; name: string; role: string; dept: string; initials: string;
  rate: number; utilization: number; billable: number; revenue: number;
  projects: string[]; status: "active" | "overloaded" | "underutilized";
}

const TEAM: TeamMember[] = [
  { id: "1", name: "Sarah Chen",    role: "Senior Consultant",  dept: "Strategy",    initials: "SC", rate: 195, utilization: 94, billable: 158, revenue: 30810, projects: ["Nova CX", "Atlas ERP"], status: "overloaded" },
  { id: "2", name: "Alex Kim",      role: "Tech Lead",          dept: "Engineering", initials: "AK", rate: 185, utilization: 88, billable: 148, revenue: 27380, projects: ["Spark AI", "Helix"],    status: "active"     },
  { id: "3", name: "Mike Johnson",  role: "Data Analyst",       dept: "Analytics",   initials: "MJ", rate: 145, utilization: 82, billable: 138, revenue: 20010, projects: ["Lens BI", "Spark AI"],  status: "active"     },
  { id: "4", name: "Emily Davis",   role: "Project Manager",    dept: "Operations",  initials: "ED", rate: 165, utilization: 91, billable: 153, revenue: 25245, projects: ["Atlas ERP", "Orbit"],   status: "active"     },
  { id: "5", name: "James Wilson",  role: "Backend Engineer",   dept: "Engineering", initials: "JW", rate: 155, utilization: 62, billable: 104, revenue: 16120, projects: ["Bridge API"],           status: "underutilized" },
  { id: "6", name: "Lisa Park",     role: "UX Designer",        dept: "Design",      initials: "LP", rate: 135, utilization: 78, billable: 131, revenue: 17685, projects: ["Prism UX", "Nova CX"],  status: "active"     },
];

const STATUS = {
  active:       { label: "Active",         color: "#00E5A0", bg: "rgba(0,229,160,0.08)",  border: "rgba(0,229,160,0.2)"  },
  overloaded:   { label: "Overloaded",     color: "#FFB547", bg: "rgba(255,181,71,0.08)", border: "rgba(255,181,71,0.2)" },
  underutilized:{ label: "Under-utilized", color: "#8B5CF6", bg: "rgba(139,92,246,0.08)", border: "rgba(139,92,246,0.2)" },
};

function utilColor(u: number) {
  if (u > 90) return "#FFB547";
  if (u < 70) return "#8B5CF6";
  return "#00E5A0";
}

const GLASS = (glow = "rgba(0,212,255,0.04)") => ({
  background: "rgba(12,15,22,0.75)",
  border: "1px solid rgba(255,255,255,0.07)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow: `0 4px 32px rgba(0,0,0,0.4), inset 0 0 60px ${glow}`,
} as React.CSSProperties);

function MemberCard({ m, i }: { m: TeamMember; i: number }) {
  const st = STATUS[m.status];
  return (
    <div
      className="group rounded-xl p-5 animate-in fade-in slide-in-from-bottom-3 transition-all duration-300 cursor-pointer"
      style={{ ...GLASS(), animationDelay: `${i * 70}ms`, animationFillMode: "both" }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,212,255,0.2)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 24px rgba(0,212,255,0.08), 0 8px 32px rgba(0,0,0,0.4)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLDivElement).style.boxShadow = GLASS().boxShadow as string; }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-11 h-11 rounded-full flex items-center justify-center text-[13px] font-bold"
              style={{ background: "linear-gradient(135deg,rgba(0,212,255,0.2),rgba(139,92,246,0.2))", border: "1px solid rgba(0,212,255,0.3)", color: "#00D4FF" }}>
              {m.initials}
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#07090D]"
              style={{ background: utilColor(m.utilization) }} />
          </div>
          <div>
            <p className="text-[13px] font-semibold text-foreground leading-tight">{m.name}</p>
            <p className="text-[11px] text-muted-foreground leading-tight">{m.role}</p>
            <p className="text-[10px] text-muted-foreground">{m.dept}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-semibold"
            style={{ color: st.color, background: st.bg, borderColor: st.border }}>
            {st.label}
          </span>
          <button className="w-6 h-6 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-all">
            <MoreHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: "Rate",     value: `$${m.rate}/h` },
          { label: "Billable", value: `${m.billable}h` },
          { label: "Revenue",  value: `$${(m.revenue / 1000).toFixed(1)}k` },
        ].map((s) => (
          <div key={s.label} className="rounded-lg p-2.5 text-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <p className="text-[9px] text-muted-foreground uppercase tracking-widest font-semibold">{s.label}</p>
            <p className="text-[13px] font-semibold text-foreground mt-0.5">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Utilization bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-[11px] mb-1.5">
          <span className="text-muted-foreground">Utilization</span>
          <span className="font-bold" style={{ color: utilColor(m.utilization) }}>{m.utilization}%</span>
        </div>
        <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${m.utilization}%`, background: utilColor(m.utilization), boxShadow: `0 0 8px ${utilColor(m.utilization)}60` }} />
        </div>
        {m.status === "overloaded" && (
          <p className="text-[10px] mt-1 flex items-center gap-1" style={{ color: "#FFB547" }}>
            <AlertTriangle className="w-2.5 h-2.5" /> Risk of burnout — review allocation
          </p>
        )}
      </div>

      {/* Projects */}
      <div className="mb-4">
        <p className="text-[9px] font-semibold uppercase tracking-widest text-muted-foreground mb-1.5">Active Projects</p>
        <div className="flex flex-wrap gap-1.5">
          {m.projects.map((p) => (
            <span key={p} className="px-2 py-0.5 rounded-md text-[11px] font-medium"
              style={{ background: "rgba(0,212,255,0.07)", border: "1px solid rgba(0,212,255,0.15)", color: "#00D4FF" }}>
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center gap-1.5 pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
        {[Mail, Phone].map((Icon, idx) => (
          <button key={idx} className="w-7 h-7 flex items-center justify-center rounded-md transition-all"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(0,212,255,0.25)"; (e.currentTarget as HTMLButtonElement).style.color = "#00D4FF"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLButtonElement).style.color = ""; }}>
            <Icon className="w-3.5 h-3.5 text-muted-foreground" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function TeamSection() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 150); return () => clearTimeout(t); }, []);

  const totalRevenue   = TEAM.reduce((s, m) => s + m.revenue, 0);
  const avgUtil        = Math.round(TEAM.reduce((s, m) => s + m.utilization, 0) / TEAM.length);
  const overloaded     = TEAM.filter(m => m.status === "overloaded").length;
  const underutilized  = TEAM.filter(m => m.status === "underutilized").length;

  const chartData = TEAM.map(m => ({ name: m.initials, utilization: m.utilization, target: 80 }));

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-[22px] font-bold gradient-text">Team &amp; Resources</h2>
        <p className="text-[12px] text-muted-foreground mt-1">{TEAM.length} members · {overloaded} overloaded · {underutilized} under-utilized</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Team Revenue (MTD)"  value={`$${(totalRevenue / 1000).toFixed(0)}k`}  change="+11.2%"       changeType="positive" subtitle="Billable output"    icon={TrendingUp}  variant="cyan"    delay={0} />
        <MetricCard title="Avg Utilization"     value={`${avgUtil}%`}                             change="+2.4 pp"      changeType="positive" subtitle="vs 80% target"    icon={Users}       variant="violet"  delay={1} />
        <MetricCard title="Overloaded"          value={String(overloaded)}                         change="Review now"   changeType="negative" subtitle="Risk of burnout"  icon={AlertTriangle} variant="warning" delay={2} />
        <MetricCard title="Under-utilized"      value={String(underutilized)}                      change="Reallocate"   changeType="neutral"  subtitle="Spare capacity"   icon={TrendingDown} variant="danger"  delay={3} />
      </div>

      {/* Utilization chart */}
      <div className="rounded-xl overflow-hidden" style={GLASS()}>
        <div className="px-5 pt-5 pb-4 flex items-start justify-between border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <div>
            <h3 className="text-[14px] font-semibold text-foreground">Team Utilization vs Target</h3>
            <p className="text-[11px] text-muted-foreground mt-0.5">Target: 80% billable utilization</p>
          </div>
          <div className="flex items-center gap-4">
            {[{ label: "Utilization", color: "#00D4FF" }, { label: "Target", color: "rgba(255,255,255,0.12)" }].map(({ label, color }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm" style={{ background: color }} />
                <span className="text-[11px] text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={`h-[200px] px-4 pb-4 mt-3 transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 4, right: 8, left: -4, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#4A5568", fontSize: 11 }} dy={8} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#4A5568", fontSize: 11 }} tickFormatter={v => `${v}%`} domain={[0, 110]} dx={-4} />
              <Tooltip
                content={({ active, payload, label }) => active && payload?.length ? (
                  <div style={{ background: "rgba(7,9,13,0.95)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: "8px", padding: "8px 12px", fontSize: "12px" }}>
                    <p style={{ color: "#A3ADC2", fontWeight: 600, marginBottom: 4 }}>{label}</p>
                    {payload.map(p => <p key={p.name as string} style={{ color: p.fill as string }}>{p.name}: {p.value}%</p>)}
                  </div>
                ) : null}
              />
              <Bar dataKey="target"      fill="rgba(255,255,255,0.08)" radius={[3, 3, 0, 0]} />
              <Bar dataKey="utilization" radius={[3, 3, 0, 0]}>
                {chartData.map((e) => <Cell key={e.name} fill={utilColor(e.utilization)} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Team cards */}
      <div>
        <h3 className="text-[14px] font-semibold text-foreground mb-4">Team Members</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {TEAM.map((m, i) => <MemberCard key={m.id} m={m} i={i} />)}
        </div>
      </div>
    </div>
  );
}
