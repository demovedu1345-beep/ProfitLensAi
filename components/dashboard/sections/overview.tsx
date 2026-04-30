"use client";

import React, { useState, useEffect } from "react";
import { MetricCard } from "@/components/dashboard/metric-card";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell,
} from "recharts";
import {
  DollarSign, TrendingUp, AlertTriangle, Layers,
  ArrowUpRight, Clock, CheckCircle, XCircle, Activity,
} from "lucide-react";

const revenueData = [
  { month: "Jan", revenue: 312, cost: 198 },
  { month: "Feb", revenue: 348, cost: 215 },
  { month: "Mar", revenue: 391, cost: 234 },
  { month: "Apr", revenue: 367, cost: 228 },
  { month: "May", revenue: 425, cost: 251 },
  { month: "Jun", revenue: 478, cost: 267 },
  { month: "Jul", revenue: 512, cost: 284 },
  { month: "Aug", revenue: 489, cost: 272 },
  { month: "Sep", revenue: 534, cost: 291 },
  { month: "Oct", revenue: 571, cost: 308 },
  { month: "Nov", revenue: 608, cost: 319 },
  { month: "Dec", revenue: 647, cost: 332 },
];

const marginByProject = [
  { name: "Atlas ERP",   margin: 42 },
  { name: "Nova CX",     margin: 58 },
  { name: "Orbit Cloud", margin: 31 },
  { name: "Spark AI",    margin: 67 },
  { name: "Bridge API",  margin: 24 },
  { name: "Lens BI",     margin: 53 },
];

const recentAlerts = [
  { id: 1, project: "Orbit Cloud",  message: "Budget overrun at 112% — review scope",          severity: "high",    time: "2h ago" },
  { id: 2, project: "Bridge API",   message: "Margin below threshold (24%)",                   severity: "medium",  time: "5h ago" },
  { id: 3, project: "Atlas ERP",    message: "Resource utilization at 94% — risk of overtime", severity: "medium",  time: "1d ago" },
  { id: 4, project: "Spark AI",     message: "Phase 2 milestone delivered on time",            severity: "success", time: "1d ago" },
];

const topProjects = [
  { name: "Spark AI Platform",  client: "Nexus Corp",    margin: 67, revenue: "$248k", status: "on-track" },
  { name: "Nova CX Suite",      client: "Meridian Bank", margin: 58, revenue: "$312k", status: "on-track" },
  { name: "Lens BI Dashboard",  client: "Vortex Media",  margin: 53, revenue: "$175k", status: "on-track" },
  { name: "Atlas ERP",          client: "Fortis Group",  margin: 42, revenue: "$421k", status: "at-risk"  },
  { name: "Orbit Cloud Infra",  client: "Apex Retail",   margin: 31, revenue: "$198k", status: "critical" },
];

const STATUS = {
  "on-track": { label: "On track", color: "#00E5A0", bg: "rgba(0,229,160,0.08)",  border: "rgba(0,229,160,0.2)"  },
  "at-risk":  { label: "At risk",  color: "#FFB547", bg: "rgba(255,181,71,0.08)", border: "rgba(255,181,71,0.2)" },
  "critical": { label: "Critical", color: "#FF4D6A", bg: "rgba(255,77,106,0.08)", border: "rgba(255,77,106,0.2)" },
};

const ALERT = {
  high:    { icon: XCircle,       color: "#FF4D6A", bg: "rgba(255,77,106,0.06)",  border: "rgba(255,77,106,0.15)"  },
  medium:  { icon: AlertTriangle, color: "#FFB547", bg: "rgba(255,181,71,0.06)",  border: "rgba(255,181,71,0.15)"  },
  success: { icon: CheckCircle,   color: "#00E5A0", bg: "rgba(0,229,160,0.06)",   border: "rgba(0,229,160,0.15)"   },
};

function barColor(m: number) {
  if (m >= 55) return "#00E5A0";
  if (m >= 40) return "#00D4FF";
  if (m >= 30) return "#FFB547";
  return "#FF4D6A";
}

function GlassPanel({ children, className = "", glow = "rgba(0,212,255,0.05)" }: { children: React.ReactNode; className?: string; glow?: string }) {
  return (
    <div
      className={`rounded-xl overflow-hidden ${className}`}
      style={{
        background: "rgba(12,15,22,0.75)",
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow: `0 4px 32px rgba(0,0,0,0.4), inset 0 0 60px ${glow}`,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      {children}
    </div>
  );
}

function PanelHeader({ title, sub, right }: { title: string; sub?: string; right?: React.ReactNode }) {
  return (
    <div className="px-5 pt-5 pb-4 flex items-start justify-between border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
      <div>
        <h3 className="text-[14px] font-semibold text-foreground">{title}</h3>
        {sub && <p className="text-[11px] text-muted-foreground mt-0.5">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string; color: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "rgba(7,9,13,0.95)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: "8px", padding: "10px 14px", fontSize: "12px", backdropFilter: "blur(16px)" }}>
      <p style={{ color: "#A3ADC2", marginBottom: "6px", fontWeight: 600 }}>{label}</p>
      {payload.map((p) => (
        <div key={p.name} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px" }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: p.color, display: "inline-block" }} />
          <span style={{ color: "#EDF0F7", fontWeight: 600 }}>{p.value}k</span>
          <span style={{ color: "#4A5568", textTransform: "capitalize" }}>{p.name}</span>
        </div>
      ))}
    </div>
  );
}

export function OverviewSection() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 150); return () => clearTimeout(t); }, []);

  return (
    <div className="space-y-5">

      {/* Hero headline */}
      <div className="mb-1">
        <h2 className="text-[22px] font-bold leading-tight tracking-tight">
          <span className="gradient-text">Financial Intelligence</span>
          <span className="text-foreground/40 font-normal"> — Q2 2024</span>
        </h2>
        <p className="text-[12px] text-muted-foreground mt-1">Real-time profitability across all active projects</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Revenue (YTD)" value="$2.13M"  change="+18.4%"   changeType="positive" subtitle="Recognized revenue"   icon={DollarSign}    variant="cyan"    delay={0} />
        <MetricCard title="Avg Gross Margin"     value="44.2%"   change="+2.1 pp"  changeType="positive" subtitle="Blended across projects" icon={TrendingUp}  variant="violet"  delay={1} />
        <MetricCard title="Active Projects"      value="8"       change="+2 new"   changeType="positive" subtitle="3 flagged at-risk"    icon={Layers}        variant="success" delay={2} />
        <MetricCard title="Budget Overrun"       value="$67k"    change="+$12k"    changeType="negative" subtitle="Exposure this quarter" icon={AlertTriangle} variant="warning" delay={3} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Revenue vs Cost — 2/3 */}
        <GlassPanel className="lg:col-span-2" glow="rgba(0,212,255,0.04)">
          <PanelHeader
            title="Revenue vs Cost"
            sub="12-month trend — 2024"
            right={
              <div className="flex items-center gap-4">
                {[{ label: "Revenue", color: "#00D4FF" }, { label: "Cost", color: "#8B5CF6" }].map(({ label, color }) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ background: color }} />
                    <span className="text-[11px] text-muted-foreground">{label}</span>
                  </div>
                ))}
              </div>
            }
          />
          <div className={`h-[220px] px-2 pb-4 mt-3 transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 4, right: 8, left: -4, bottom: 0 }}>
                <defs>
                  <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gCost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#4A5568", fontSize: 11 }} dy={8} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#4A5568", fontSize: 11 }} tickFormatter={(v) => `${v}k`} dx={-4} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke="#00D4FF" strokeWidth={2} fill="url(#gRev)" dot={false} activeDot={{ r: 4, fill: "#00D4FF", strokeWidth: 0 }} />
                <Area type="monotone" dataKey="cost"    stroke="#8B5CF6" strokeWidth={2} fill="url(#gCost)" dot={false} activeDot={{ r: 4, fill: "#8B5CF6", strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>

        {/* Margin by project — 1/3 */}
        <GlassPanel glow="rgba(139,92,246,0.04)">
          <PanelHeader title="Project Margins" sub="Gross margin %" />
          <div className={`h-[220px] px-3 pb-4 mt-3 transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marginByProject} layout="vertical" margin={{ top: 0, right: 12, left: 0, bottom: 0 }} barSize={9}>
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: "#4A5568", fontSize: 10 }} tickFormatter={(v) => `${v}%`} domain={[0, 80]} />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#A3ADC2", fontSize: 10 }} width={68} />
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                <Tooltip
                  content={({ active, payload, label }) =>
                    active && payload?.length ? (
                      <div style={{ background: "rgba(7,9,13,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "8px 12px", fontSize: "12px" }}>
                        <p style={{ color: "#EDF0F7", fontWeight: 600 }}>{label}</p>
                        <p style={{ color: payload[0].fill as string }}>{payload[0].value}% margin</p>
                      </div>
                    ) : null
                  }
                />
                <Bar dataKey="margin" radius={[0, 4, 4, 0]}>
                  {marginByProject.map((e) => <Cell key={e.name} fill={barColor(e.margin)} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Top projects — 2/3 */}
        <GlassPanel className="lg:col-span-2">
          <PanelHeader
            title="Top Projects"
            sub="By gross margin"
            right={
              <button className="flex items-center gap-1 text-[11px] text-primary hover:opacity-75 transition-opacity">
                View all <ArrowUpRight className="w-3 h-3" />
              </button>
            }
          />
          <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
            {topProjects.map((p, i) => {
              const st = STATUS[p.status as keyof typeof STATUS];
              return (
                <div
                  key={p.name}
                  className="flex items-center justify-between px-5 py-3 cursor-pointer transition-colors duration-150 animate-in fade-in"
                  style={{ animationDelay: `${i * 55}ms`, animationFillMode: "both" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = "rgba(0,212,255,0.025)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 text-[11px] font-bold" style={{ background: "rgba(0,212,255,0.08)", color: "#00D4FF" }}>
                      {i + 1}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-foreground truncate">{p.name}</p>
                      <p className="text-[11px] text-muted-foreground">{p.client}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0 ml-4">
                    <span className="text-[13px] font-semibold text-foreground hidden sm:block">{p.revenue}</span>
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-semibold" style={{ color: st.color, background: st.bg, borderColor: st.border }}>
                      <span className="w-1 h-1 rounded-full" style={{ background: st.color }} />
                      {st.label}
                    </span>
                    <span
                      className="text-[13px] font-bold w-10 text-right"
                      style={{ background: `linear-gradient(135deg, ${barColor(p.margin)}, ${barColor(p.margin)}99)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                    >
                      {p.margin}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassPanel>

        {/* Live alerts — 1/3 */}
        <GlassPanel glow="rgba(255,77,106,0.04)">
          <PanelHeader
            title="Live Alerts"
            right={
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full" style={{ background: "rgba(255,77,106,0.08)", border: "1px solid rgba(255,77,106,0.2)" }}>
                <span className="w-1.5 h-1.5 rounded-full live-dot" style={{ background: "#FF4D6A" }} />
                <span className="text-[9px] font-bold tracking-wider uppercase" style={{ color: "#FF4D6A" }}>Live</span>
              </div>
            }
          />
          <div className="p-4 space-y-2.5">
            {recentAlerts.map((alert, i) => {
              const ac = ALERT[alert.severity as keyof typeof ALERT];
              const AlertIcon = ac.icon;
              return (
                <div
                  key={alert.id}
                  className="rounded-lg p-3 border animate-in fade-in"
                  style={{ background: ac.bg, borderColor: ac.border, animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
                >
                  <div className="flex items-start gap-2.5">
                    <AlertIcon className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: ac.color }} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-[11px] font-semibold truncate" style={{ color: ac.color }}>{alert.project}</span>
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground shrink-0">
                          <Clock className="w-2.5 h-2.5" />
                          {alert.time}
                        </div>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-snug">{alert.message}</p>
                    </div>
                  </div>
                </div>
              );
            })}
            <button
              className="w-full mt-1 flex items-center justify-center gap-1.5 h-8 rounded-lg text-[11px] font-medium transition-all duration-200"
              style={{ border: "1px solid rgba(255,255,255,0.07)", color: "#4A5568" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(0,212,255,0.2)"; (e.currentTarget as HTMLButtonElement).style.color = "#00D4FF"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLButtonElement).style.color = "#4A5568"; }}
            >
              <Activity className="w-3.5 h-3.5" />
              View all activity
            </button>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
