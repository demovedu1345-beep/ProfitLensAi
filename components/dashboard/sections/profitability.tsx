"use client";

import React, { useState, useEffect } from "react";
import { MetricCard } from "@/components/dashboard/metric-card";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Percent, Info } from "lucide-react";

const monthlyData = [
  { month: "Jan", gross: 38, net: 34 }, { month: "Feb", gross: 41, net: 36 },
  { month: "Mar", gross: 44, net: 38 }, { month: "Apr", gross: 40, net: 35 },
  { month: "May", gross: 46, net: 41 }, { month: "Jun", gross: 49, net: 44 },
  { month: "Jul", gross: 51, net: 45 }, { month: "Aug", gross: 48, net: 43 },
  { month: "Sep", gross: 53, net: 47 }, { month: "Oct", gross: 55, net: 49 },
  { month: "Nov", gross: 57, net: 51 }, { month: "Dec", gross: 59, net: 53 },
];

const costBreakdown = [
  { name: "Labor",          value: 58, color: "#00D4FF" },
  { name: "Overhead",       value: 18, color: "#8B5CF6" },
  { name: "Tools & Infra",  value: 9,  color: "#FFB547" },
  { name: "Subcontractors", value: 11, color: "#00E5A0" },
  { name: "Other",          value: 4,  color: "#FF4D6A" },
];

const projectComparison = [
  { name: "Spark AI",  revenue: 248, cost: 82,  profit: 166 },
  { name: "Nova CX",   revenue: 312, cost: 131, profit: 181 },
  { name: "Lens BI",   revenue: 175, cost: 82,  profit: 93  },
  { name: "Atlas ERP", revenue: 421, cost: 244, profit: 177 },
  { name: "Orbit",     revenue: 198, cost: 137, profit: 61  },
  { name: "Bridge API",revenue: 156, cost: 119, profit: 37  },
];

const costLeaks = [
  { project: "Atlas ERP",   issue: "Unplanned overtime — 3 engineers",         impact: 18400, category: "Labor"  },
  { project: "Orbit Cloud", issue: "Scope creep — Phase 3 additions",           impact: 24100, category: "Scope"  },
  { project: "Bridge API",  issue: "Premium cloud infra, unused capacity",       impact: 8700,  category: "Infra"  },
  { project: "Atlas ERP",   issue: "Subcontractor rate above approved",          impact: 11200, category: "Vendor" },
];

const GLASS = { background: "rgba(12,15,22,0.75)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" };

const LEAK_CAT: Record<string, { color: string; bg: string; border: string }> = {
  Labor:  { color: "#FF4D6A", bg: "rgba(255,77,106,0.07)",  border: "rgba(255,77,106,0.2)"  },
  Scope:  { color: "#FFB547", bg: "rgba(255,181,71,0.07)",  border: "rgba(255,181,71,0.2)"  },
  Infra:  { color: "#8B5CF6", bg: "rgba(139,92,246,0.07)",  border: "rgba(139,92,246,0.2)"  },
  Vendor: { color: "#00D4FF", bg: "rgba(0,212,255,0.07)",   border: "rgba(0,212,255,0.2)"   },
};

function GlassPanel({ children, className = "", glow = "rgba(0,212,255,0.04)" }: { children: React.ReactNode; className?: string; glow?: string }) {
  return (
    <div className={`rounded-xl overflow-hidden ${className}`}
      style={{ ...GLASS, boxShadow: `0 4px 32px rgba(0,0,0,0.4), inset 0 0 60px ${glow}` }}>
      {children}
    </div>
  );
}

function PanelHead({ title, sub, right }: { title: string; sub?: string; right?: React.ReactNode }) {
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

function ChartTip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string; color: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "rgba(7,9,13,0.95)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: "8px", padding: "10px 14px", fontSize: "12px", backdropFilter: "blur(16px)" }}>
      <p style={{ color: "#A3ADC2", marginBottom: "6px", fontWeight: 600 }}>{label}</p>
      {payload.map(p => (
        <div key={p.name} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px" }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: p.color, display: "inline-block" }} />
          <span style={{ color: "#EDF0F7", fontWeight: 600 }}>{p.value}%</span>
          <span style={{ color: "#4A5568", textTransform: "capitalize" }}>{p.name}</span>
        </div>
      ))}
    </div>
  );
}

export function ProfitabilitySection() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 150); return () => clearTimeout(t); }, []);
  const totalLeakage = costLeaks.reduce((s, l) => s + l.impact, 0);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-[22px] font-bold gradient-text">Profitability Analysis</h2>
        <p className="text-[12px] text-muted-foreground mt-1">Margin intelligence, cost breakdown &amp; leak detection</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Gross Margin (Avg)" value="49.3%" change="+5.2 pp" changeType="positive" subtitle="vs last year"        icon={Percent}    variant="cyan"    delay={0} />
        <MetricCard title="Net Margin (Avg)"   value="43.1%" change="+3.8 pp" changeType="positive" subtitle="after overhead"      icon={TrendingUp}  variant="violet"  delay={1} />
        <MetricCard title="Revenue per FTE"    value="$142k" change="+9.3%"   changeType="positive" subtitle="annualized"          icon={DollarSign}  variant="success" delay={2} />
        <MetricCard title="Cost Leakage"        value="$62.4k" change="4 issues" changeType="negative" subtitle="this quarter"    icon={TrendingDown} variant="danger"  delay={3} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Margin trend — 2/3 */}
        <GlassPanel className="lg:col-span-2" glow="rgba(0,212,255,0.03)">
          <PanelHead
            title="Margin Trend"
            sub="Gross vs net margin over 12 months"
            right={
              <div className="flex items-center gap-4">
                {[{ label: "Gross", color: "#00D4FF" }, { label: "Net", color: "#8B5CF6" }].map(({ label, color }) => (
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
              <AreaChart data={monthlyData} margin={{ top: 4, right: 8, left: -4, bottom: 0 }}>
                <defs>
                  <linearGradient id="pgGross" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="pgNet" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.16} />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#4A5568", fontSize: 11 }} dy={8} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#4A5568", fontSize: 11 }} tickFormatter={v => `${v}%`} domain={[20, 70]} dx={-4} />
                <Tooltip content={<ChartTip />} />
                <Area type="monotone" dataKey="net"   name="net"   stroke="#8B5CF6" strokeWidth={2} fill="url(#pgNet)"   dot={false} activeDot={{ r: 4, fill: "#8B5CF6", strokeWidth: 0 }} />
                <Area type="monotone" dataKey="gross" name="gross" stroke="#00D4FF" strokeWidth={2} fill="url(#pgGross)" dot={false} activeDot={{ r: 4, fill: "#00D4FF", strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>

        {/* Cost donut — 1/3 */}
        <GlassPanel glow="rgba(139,92,246,0.04)">
          <PanelHead title="Cost Breakdown" sub="Share of total costs" />
          <div className={`h-[140px] mt-3 transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={costBreakdown} cx="50%" cy="50%" innerRadius={44} outerRadius={64} paddingAngle={2} dataKey="value" stroke="none">
                  {costBreakdown.map((e) => <Cell key={e.name} fill={e.color} />)}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => active && payload?.length ? (
                    <div style={{ background: "rgba(7,9,13,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "8px 12px", fontSize: "12px" }}>
                      <p style={{ color: payload[0].payload.color, fontWeight: 600 }}>{payload[0].name}: {payload[0].value}%</p>
                    </div>
                  ) : null}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="px-5 pb-5 space-y-2 mt-1">
            {costBreakdown.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
                <span className="font-semibold text-foreground">{item.value}%</span>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>

      {/* Project comparison bar chart */}
      <GlassPanel glow="rgba(0,229,160,0.03)">
        <PanelHead
          title="Revenue, Cost &amp; Profit by Project"
          sub="Current period — in thousands"
          right={
            <div className="flex items-center gap-4">
              {[{ label: "Revenue", color: "#00D4FF" }, { label: "Cost", color: "#FF4D6A" }, { label: "Profit", color: "#00E5A0" }].map(({ label, color }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-sm" style={{ background: color }} />
                  <span className="text-[11px] text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          }
        />
        <div className={`h-[240px] px-4 pb-4 mt-3 transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={projectComparison} margin={{ top: 4, right: 8, left: -4, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#4A5568", fontSize: 11 }} dy={8} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#4A5568", fontSize: 11 }} tickFormatter={v => `$${v}k`} dx={-4} />
              <Tooltip
                content={({ active, payload, label }) => active && payload?.length ? (
                  <div style={{ background: "rgba(7,9,13,0.95)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: "8px", padding: "10px 14px", fontSize: "12px" }}>
                    <p style={{ color: "#A3ADC2", fontWeight: 600, marginBottom: "6px" }}>{label}</p>
                    {payload.map(p => <p key={p.name as string} style={{ color: p.fill as string, marginBottom: 2 }}>{p.name}: ${p.value}k</p>)}
                  </div>
                ) : null}
              />
              <Bar dataKey="revenue" fill="#00D4FF" radius={[3, 3, 0, 0]} opacity={0.8} />
              <Bar dataKey="cost"    fill="#FF4D6A" radius={[3, 3, 0, 0]} opacity={0.75} />
              <Bar dataKey="profit"  fill="#00E5A0" radius={[3, 3, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassPanel>

      {/* Cost leaks */}
      <GlassPanel glow="rgba(255,77,106,0.04)">
        <PanelHead
          title="Identified Cost Leaks"
          sub="Flagged inefficiencies this quarter"
          right={
            <div className="flex items-center gap-2">
              <Info className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-[12px] font-semibold" style={{ color: "#FF4D6A" }}>${totalLeakage.toLocaleString()} recoverable</span>
            </div>
          }
        />
        <div className="p-4 space-y-2.5">
          {costLeaks.map((leak, i) => {
            const cat = LEAK_CAT[leak.category] ?? LEAK_CAT.Vendor;
            return (
              <div key={i}
                className="flex items-center justify-between p-3.5 rounded-xl border animate-in fade-in transition-all duration-150 cursor-pointer"
                style={{ background: cat.bg, borderColor: cat.border, animationDelay: `${i * 60}ms`, animationFillMode: "both" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.filter = "brightness(1.15)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.filter = "brightness(1)"; }}>
                <div className="flex items-start gap-3 min-w-0">
                  <span className="mt-0.5 px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-widest shrink-0"
                    style={{ background: "rgba(255,255,255,0.06)", color: cat.color, border: `1px solid ${cat.border}` }}>
                    {leak.category}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-foreground">{leak.issue}</p>
                    <p className="text-[10px] text-muted-foreground">{leak.project}</p>
                  </div>
                </div>
                <span className="text-[14px] font-bold ml-4 shrink-0" style={{ color: cat.color }}>
                  −${leak.impact.toLocaleString()}
                </span>
              </div>
            );
          })}
        </div>
      </GlassPanel>
    </div>
  );
}
