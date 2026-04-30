"use client";

import React, { useState } from "react";
import {
  TrendingUp, TrendingDown, Target, Calendar,
  AlertTriangle, ChevronUp, ChevronDown, Minus,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";

const forecastData = [
  { month: "Jan", actual: 312, forecast: 305 },
  { month: "Feb", actual: 295, forecast: 290 },
  { month: "Mar", actual: 340, forecast: 330 },
  { month: "Apr", actual: 380, forecast: 370 },
  { month: "May", actual: 410, forecast: 395 },
  { month: "Jun", actual: 445, forecast: 430 },
  { month: "Jul", actual: null, forecast: 465 },
  { month: "Aug", actual: null, forecast: 490 },
  { month: "Sep", actual: null, forecast: 520 },
];

const SCENARIOS = [
  { scenario: "Conservative", revenue: 1320, probability: 90, delta: -8,  color: "#FFB547" },
  { scenario: "Base Case",    revenue: 1470, probability: 65, delta: 2,   color: "#00D4FF" },
  { scenario: "Optimistic",   revenue: 1640, probability: 35, delta: 14,  color: "#00E5A0" },
];

const RISKS = [
  { id: "1", title: "Scope creep on 3 active projects",      impact: -42, severity: "high",   category: "Cost"      },
  { id: "2", title: "Delayed project kickoffs (2 clients)",   impact: -18, severity: "medium", category: "Revenue"   },
  { id: "3", title: "Underutilized senior consultants",       impact: -25, severity: "medium", category: "Resources" },
  { id: "4", title: "Currency exposure on EU contracts",      impact: -11, severity: "low",    category: "Financial" },
];

const OPPORTUNITIES = [
  { id: "1", title: "Biotech client upsell – Phase 2",     impact: 85,  probability: 70, quarter: "Q3" },
  { id: "2", title: "Gov't retainer contract renewal",      impact: 120, probability: 85, quarter: "Q3" },
  { id: "3", title: "New fintech RFP awarded",              impact: 220, probability: 50, quarter: "Q4" },
];

const SEV: Record<string, { color: string; bg: string; border: string }> = {
  high:   { color: "#FF4D6A", bg: "rgba(255,77,106,0.08)",  border: "rgba(255,77,106,0.2)"  },
  medium: { color: "#FFB547", bg: "rgba(255,181,71,0.08)",  border: "rgba(255,181,71,0.2)"  },
  low:    { color: "#8B5CF6", bg: "rgba(139,92,246,0.08)",  border: "rgba(139,92,246,0.2)"  },
};

function fmt(v: number) { return v >= 1000 ? `$${(v / 1000).toFixed(1)}M` : `$${v}K`; }

const GLASS: React.CSSProperties = { background: "rgba(12,15,22,0.75)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" };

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

export function ForecastingSection() {
  const [activeScenario, setActiveScenario] = useState("Base Case");
  const selected = SCENARIOS.find(s => s.scenario === activeScenario)!;
  const totalRisk = RISKS.reduce((a, r) => a + r.impact, 0);
  const totalOpportunity = OPPORTUNITIES.reduce((a, o) => a + (o.impact * o.probability) / 100, 0);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-[22px] font-bold gradient-text">Revenue Forecasting</h2>
        <p className="text-[12px] text-muted-foreground mt-1">AI-powered scenario modelling and risk intelligence</p>
      </div>

      {/* Scenario selector + chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-3">
          {/* Scenario cards */}
          <div className="grid grid-cols-3 gap-3">
            {SCENARIOS.map(s => {
              const active = s.scenario === activeScenario;
              return (
                <button key={s.scenario} onClick={() => setActiveScenario(s.scenario)}
                  className="relative p-4 rounded-xl text-left transition-all duration-200"
                  style={{
                    background: active ? `rgba(${s.color === "#00D4FF" ? "0,212,255" : s.color === "#00E5A0" ? "0,229,160" : "255,181,71"},0.08)` : "rgba(12,15,22,0.75)",
                    border: `1px solid ${active ? s.color + "40" : "rgba(255,255,255,0.07)"}`,
                    boxShadow: active ? `0 0 20px ${s.color}15` : "none",
                    backdropFilter: "blur(12px)",
                  }}>
                  {active && <div className="absolute top-3 right-3 w-2 h-2 rounded-full" style={{ background: s.color, boxShadow: `0 0 6px ${s.color}` }} />}
                  <p className="text-[10px] font-semibold uppercase tracking-widest mb-2" style={{ color: active ? s.color : "#4A5568" }}>{s.scenario}</p>
                  <p className="text-[20px] font-bold text-foreground leading-tight">{fmt(s.revenue)}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{s.probability}% confidence</p>
                  <div className="flex items-center gap-0.5 text-[11px] font-semibold mt-2"
                    style={{ color: s.delta > 0 ? "#00E5A0" : s.delta < 0 ? "#FF4D6A" : "#4A5568" }}>
                    {s.delta > 0 ? <ChevronUp className="w-3 h-3" /> : s.delta < 0 ? <ChevronDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                    {s.delta > 0 ? "+" : ""}{s.delta}% vs plan
                  </div>
                </button>
              );
            })}
          </div>

          {/* Forecast chart */}
          <div className="rounded-xl overflow-hidden" style={{ ...GLASS, boxShadow: "0 4px 32px rgba(0,0,0,0.4), inset 0 0 60px rgba(0,212,255,0.03)" }}>
            <PanelHead
              title="Revenue Forecast"
              sub="Actual vs model · 2024"
              right={
                <div className="flex items-center gap-4">
                  {[{ label: "Actual", style: { width: 12, height: 2, background: "#00D4FF", display: "inline-block", borderRadius: 1 } },
                    { label: "Forecast", style: { width: 12, height: 2, background: "rgba(255,255,255,0.25)", display: "inline-block", borderRadius: 1 } }
                  ].map(({ label, style }) => (
                    <div key={label} className="flex items-center gap-1.5">
                      <span style={style} />
                      <span className="text-[11px] text-muted-foreground">{label}</span>
                    </div>
                  ))}
                </div>
              }
            />
            <div className="h-[200px] px-2 pb-4 mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData} margin={{ top: 4, right: 8, left: -4, bottom: 0 }}>
                  <defs>
                    <linearGradient id="fcActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="fcForecast" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.1)" stopOpacity={0.12} />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#4A5568", fontSize: 11 }} dy={8} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#4A5568", fontSize: 11 }} tickFormatter={v => `$${v}K`} dx={-4} />
                  <Tooltip
                    content={({ active, payload, label }) => active && payload?.length ? (
                      <div style={{ background: "rgba(7,9,13,0.95)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: "8px", padding: "10px 14px", fontSize: "12px" }}>
                        <p style={{ color: "#A3ADC2", fontWeight: 600, marginBottom: 4 }}>{label}</p>
                        {payload.filter(p => p.value != null).map(p => (
                          <p key={p.name as string} style={{ color: p.name === "actual" ? "#00D4FF" : "#A3ADC2" }}>
                            {p.name === "actual" ? "Actual" : "Forecast"}: ${p.value}K
                          </p>
                        ))}
                      </div>
                    ) : null}
                  />
                  <Area type="monotone" dataKey="forecast" stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} strokeDasharray="5 4" fill="url(#fcForecast)" dot={false} />
                  <Area type="monotone" dataKey="actual"   stroke="#00D4FF" strokeWidth={2} fill="url(#fcActual)" dot={false} activeDot={{ r: 4, fill: "#00D4FF", strokeWidth: 0 }} connectNulls={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right: KPI summary */}
        <div className="space-y-4">
          {/* Selected scenario summary */}
          <div className="rounded-xl overflow-hidden" style={{ ...GLASS, boxShadow: `0 4px 32px rgba(0,0,0,0.4), inset 0 0 40px ${selected.color}10`, borderColor: selected.color + "30" }}>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: `${selected.color}18`, border: `1px solid ${selected.color}30` }}>
                  <Target className="w-3.5 h-3.5" style={{ color: selected.color }} />
                </div>
                <span className="text-[12px] font-semibold" style={{ color: selected.color }}>Q3 — {selected.scenario}</span>
              </div>
              <p className="text-[32px] font-bold text-foreground leading-tight">{fmt(selected.revenue)}</p>
              <p className="text-[11px] text-muted-foreground mt-1">{selected.probability}% confidence · {selected.scenario}</p>
              <div className="mt-4 pt-4 border-t space-y-2.5" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                {[
                  { label: "Net risk exposure", value: fmt(totalRisk), color: "#FF4D6A" },
                  { label: "Weighted upside",   value: `+${fmt(Math.round(totalOpportunity))}`, color: "#00E5A0" },
                  { label: "Adjusted forecast", value: fmt(selected.revenue + Math.round(totalOpportunity) + totalRisk), color: "#EDF0F7" },
                ].map(({ label, value, color }) => (
                  <div key={label} className="flex items-center justify-between text-[12px]">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="font-semibold" style={{ color }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Model accuracy */}
          <div className="rounded-xl p-5" style={{ ...GLASS, boxShadow: "0 4px 32px rgba(0,0,0,0.4), inset 0 0 40px rgba(0,229,160,0.04)" }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[13px] font-semibold text-foreground">Model Accuracy</span>
              <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <Calendar className="w-3 h-3" /> Last 6 months
              </span>
            </div>
            <p className="text-[32px] font-bold leading-tight" style={{ background: "linear-gradient(135deg,#00E5A0,#00D4FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>94.2%</p>
            <div className="mt-3 w-full h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div className="h-full rounded-full" style={{ width: "94.2%", background: "linear-gradient(90deg,#00E5A0,#00D4FF)", boxShadow: "0 0 8px rgba(0,229,160,0.4)" }} />
            </div>
            <p className="text-[11px] text-muted-foreground mt-2">Avg deviation: ±$18K per month</p>
          </div>
        </div>
      </div>

      {/* Risk & Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Risks */}
        <div className="rounded-xl overflow-hidden" style={{ ...GLASS, boxShadow: "0 4px 32px rgba(0,0,0,0.4), inset 0 0 40px rgba(255,77,106,0.03)" }}>
          <div className="px-5 py-4 border-b flex items-center gap-2" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <AlertTriangle className="w-4 h-4" style={{ color: "#FFB547" }} />
            <h3 className="text-[14px] font-semibold text-foreground">Risk Factors</h3>
            <span className="ml-auto text-[11px] font-semibold" style={{ color: "#FF4D6A" }}>{fmt(totalRisk)} total</span>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
            {RISKS.map((r, i) => {
              const sev = SEV[r.severity];
              return (
                <div key={r.id}
                  className="flex items-start justify-between px-5 py-3.5 cursor-pointer animate-in fade-in transition-colors"
                  style={{ animationDelay: `${i * 50}ms`, animationFillMode: "both" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = "rgba(255,77,106,0.025)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold text-foreground leading-tight">{r.title}</p>
                    <span className="inline-flex mt-1 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest"
                      style={{ color: sev.color, background: sev.bg, border: `1px solid ${sev.border}` }}>
                      {r.severity} · {r.category}
                    </span>
                  </div>
                  <span className="text-[13px] font-bold ml-4 shrink-0" style={{ color: "#FF4D6A" }}>−${Math.abs(r.impact)}K</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Opportunities */}
        <div className="rounded-xl overflow-hidden" style={{ ...GLASS, boxShadow: "0 4px 32px rgba(0,0,0,0.4), inset 0 0 40px rgba(0,229,160,0.03)" }}>
          <div className="px-5 py-4 border-b flex items-center gap-2" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <TrendingUp className="w-4 h-4" style={{ color: "#00E5A0" }} />
            <h3 className="text-[14px] font-semibold text-foreground">Opportunities</h3>
            <span className="ml-auto text-[11px] font-semibold" style={{ color: "#00E5A0" }}>+{fmt(Math.round(totalOpportunity))} weighted</span>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
            {OPPORTUNITIES.map((o, i) => {
              const weight = Math.round((o.impact * o.probability) / 100);
              return (
                <div key={o.id}
                  className="flex items-start justify-between px-5 py-3.5 cursor-pointer animate-in fade-in transition-colors"
                  style={{ animationDelay: `${i * 50}ms`, animationFillMode: "both" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = "rgba(0,229,160,0.025)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold text-foreground leading-tight">{o.title}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex-1 h-1 rounded-full max-w-[80px]" style={{ background: "rgba(255,255,255,0.06)" }}>
                        <div className="h-full rounded-full" style={{ width: `${o.probability}%`, background: "#00E5A0", boxShadow: "0 0 6px rgba(0,229,160,0.4)" }} />
                      </div>
                      <span className="text-[10px] text-muted-foreground">{o.probability}% · {o.quarter}</span>
                    </div>
                  </div>
                  <div className="ml-4 shrink-0 text-right">
                    <p className="text-[13px] font-bold" style={{ color: "#00E5A0" }}>+${o.impact}K</p>
                    <p className="text-[10px] text-muted-foreground">~${weight}K wtd</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="px-5 py-3 border-t flex items-center justify-between" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <div className="flex items-center gap-1.5">
              {totalOpportunity + totalRisk >= 0
                ? <TrendingUp className="w-3.5 h-3.5" style={{ color: "#00E5A0" }} />
                : <TrendingDown className="w-3.5 h-3.5" style={{ color: "#FF4D6A" }} />}
              <span className="text-[11px] text-muted-foreground">Net adjusted impact</span>
            </div>
            <span className="text-[13px] font-bold" style={{ color: totalOpportunity + totalRisk >= 0 ? "#00E5A0" : "#FF4D6A" }}>
              {totalOpportunity + totalRisk >= 0 ? "+" : ""}{fmt(Math.round(totalOpportunity + totalRisk))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
