"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import {
  User,
  Bell,
  Shield,
  Link2,
  Mail,
  Smartphone,
  Check,
  RefreshCw,
  Lock,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";

const tabList = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "integrations", label: "Integrations", icon: Link2 },
  { id: "security", label: "Security", icon: Shield },
];

const integrationsList = [
  { id: "xero", name: "Xero", desc: "Accounting & invoicing sync", connected: true, sync: "3 min ago" },
  { id: "harvest", name: "Harvest", desc: "Time tracking integration", connected: true, sync: "Real-time" },
  { id: "slack", name: "Slack", desc: "Team alerts and notifications", connected: true, sync: "Real-time" },
  { id: "jira", name: "Jira", desc: "Project & issue tracking", connected: false, sync: null },
  { id: "gcal", name: "Google Calendar", desc: "Meeting & milestone sync", connected: false, sync: null },
  { id: "hubspot", name: "HubSpot", desc: "CRM and pipeline sync", connected: true, sync: "1 hr ago" },
];

const notificationsList = [
  { id: "project_updates", label: "Project updates", desc: "Status changes and milestone completions", email: true, push: true },
  { id: "billing_alerts", label: "Billing alerts", desc: "Invoice, payment, and overdue notices", email: true, push: false },
  { id: "team_activity", label: "Team activity", desc: "Timesheets submitted and approvals", email: false, push: true },
  { id: "cost_alerts", label: "Budget alerts", desc: "Projects exceeding cost thresholds", email: true, push: true },
  { id: "reports_ready", label: "Reports ready", desc: "Generated reports available to download", email: true, push: false },
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none",
        checked ? "bg-accent" : "bg-secondary"
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200",
          checked ? "translate-x-4" : "translate-x-0"
        )}
      />
    </button>
  );
}

function SettingsRow({ label, desc, children }: { label: string; desc?: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-6 py-4 border-b border-border last:border-0">
      <div className="min-w-0">
        <p className="text-[13px] font-medium text-foreground">{label}</p>
        {desc && <p className="text-[12px] text-muted-foreground mt-0.5 leading-snug">{desc}</p>}
      </div>
      {children && <div className="shrink-0">{children}</div>}
    </div>
  );
}

export function SettingsSection() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [notifState, setNotifState] = useState(
    Object.fromEntries(
      notificationsList.flatMap((n) => [
        [`${n.id}_email`, n.email],
        [`${n.id}_push`, n.push],
      ])
    )
  );
  const [integrations, setIntegrations] = useState(
    Object.fromEntries(integrationsList.map((i) => [i.id, i.connected]))
  );

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-5">
      {/* Sidebar nav */}
      <div className="lg:w-52 shrink-0">
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          {tabList.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-left text-[13px] transition-all duration-150 border-b border-border last:border-0",
                  active
                    ? "bg-accent/5 text-accent font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* ── Profile ── */}
        {activeTab === "profile" && (
          <div className="bg-card border border-border rounded-xl p-6 space-y-6 animate-in fade-in duration-200">
            <div>
              <h3 className="text-[15px] font-semibold text-foreground">Profile settings</h3>
              <p className="text-[12px] text-muted-foreground mt-0.5">Manage your account details and preferences</p>
            </div>

            {/* Avatar */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-xl font-bold text-accent select-none">
                JS
              </div>
              <div>
                <button className="text-[12px] text-accent font-medium hover:underline">Change photo</button>
                <p className="text-[11px] text-muted-foreground mt-0.5">JPG, PNG or GIF. Max 2 MB.</p>
              </div>
            </div>

            {/* Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "First name", value: "Jordan", type: "text" },
                { label: "Last name", value: "Steinberg", type: "text" },
                { label: "Email address", value: "jordan@apexops.co", type: "email" },
                { label: "Job title", value: "Director of Operations", type: "text" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block text-[11px] font-medium text-muted-foreground mb-1.5 uppercase tracking-wide">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    defaultValue={field.value}
                    className="w-full h-9 px-3 rounded-md bg-secondary border border-border text-[13px] text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                  />
                </div>
              ))}
            </div>

            {/* Appearance */}
            <div>
              <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-3">Appearance</p>
              <div className="flex gap-2 flex-wrap">
                {[
                  { id: "light", label: "Light", icon: Sun },
                  { id: "dark", label: "Dark", icon: Moon },
                  { id: "system", label: "System", icon: Monitor },
                ].map((t) => {
                  const TIcon = t.icon;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 rounded-lg border text-[12px] font-medium transition-all",
                        theme === t.id
                          ? "border-accent bg-accent/5 text-accent"
                          : "border-border text-muted-foreground hover:text-foreground hover:bg-secondary"
                      )}
                    >
                      <TIcon className="w-3.5 h-3.5" />
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={handleSave}
                className={cn(
                  "flex items-center gap-2 h-9 px-5 rounded-lg text-[13px] font-semibold transition-all duration-200",
                  saved ? "bg-success/15 text-success" : "bg-accent text-accent-foreground hover:opacity-90"
                )}
              >
                {saved ? <><Check className="w-4 h-4" />Saved</> : "Save changes"}
              </button>
            </div>
          </div>
        )}

        {/* ── Notifications ── */}
        {activeTab === "notifications" && (
          <div className="bg-card border border-border rounded-xl overflow-hidden animate-in fade-in duration-200">
            <div className="px-6 py-5 border-b border-border">
              <h3 className="text-[15px] font-semibold text-foreground">Notification preferences</h3>
              <p className="text-[12px] text-muted-foreground mt-0.5">Choose how you want to be notified</p>
            </div>
            <div className="px-6">
              <div className="flex items-center gap-3 pt-3 pb-2">
                <span className="flex-1" />
                <div className="flex items-center gap-1 text-[11px] text-muted-foreground w-16 justify-center">
                  <Mail className="w-3 h-3" /> Email
                </div>
                <div className="flex items-center gap-1 text-[11px] text-muted-foreground w-16 justify-center">
                  <Smartphone className="w-3 h-3" /> Push
                </div>
              </div>
              {notificationsList.map((n, i) => (
                <div
                  key={n.id}
                  className="flex items-start justify-between gap-6 py-4 border-b border-border last:border-0 animate-in fade-in"
                  style={{ animationDelay: `${i * 40}ms`, animationFillMode: "both" }}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium text-foreground">{n.label}</p>
                    <p className="text-[12px] text-muted-foreground mt-0.5">{n.desc}</p>
                  </div>
                  <div className="flex items-center gap-8 shrink-0 pt-0.5">
                    <Toggle
                      checked={!!notifState[`${n.id}_email`]}
                      onChange={(v) => setNotifState((s) => ({ ...s, [`${n.id}_email`]: v }))}
                    />
                    <Toggle
                      checked={!!notifState[`${n.id}_push`]}
                      onChange={(v) => setNotifState((s) => ({ ...s, [`${n.id}_push`]: v }))}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Integrations ── */}
        {activeTab === "integrations" && (
          <div className="bg-card border border-border rounded-xl overflow-hidden animate-in fade-in duration-200">
            <div className="px-6 py-5 border-b border-border">
              <h3 className="text-[15px] font-semibold text-foreground">Connected integrations</h3>
              <p className="text-[12px] text-muted-foreground mt-0.5">Manage your connected tools and data sources</p>
            </div>
            <div className="divide-y divide-border">
              {integrationsList.map((intg, i) => {
                const on = integrations[intg.id];
                return (
                  <div
                    key={intg.id}
                    className="flex items-center justify-between px-6 py-4 hover:bg-secondary/30 transition-colors animate-in fade-in"
                    style={{ animationDelay: `${i * 40}ms`, animationFillMode: "both" }}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-9 h-9 rounded-lg flex items-center justify-center",
                        on ? "bg-accent/8 text-accent" : "bg-secondary text-muted-foreground"
                      )}>
                        <Link2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-foreground">{intg.name}</p>
                        <p className="text-[11px] text-muted-foreground">{intg.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      {on && intg.sync && (
                        <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-muted-foreground">
                          <RefreshCw className="w-3 h-3" />
                          {intg.sync}
                        </div>
                      )}
                      <Toggle
                        checked={!!on}
                        onChange={(v) => setIntegrations((s) => ({ ...s, [intg.id]: v }))}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Security ── */}
        {activeTab === "security" && (
          <div className="bg-card border border-border rounded-xl overflow-hidden animate-in fade-in duration-200">
            <div className="px-6 py-5 border-b border-border">
              <h3 className="text-[15px] font-semibold text-foreground">Security settings</h3>
              <p className="text-[12px] text-muted-foreground mt-0.5">Manage authentication and access controls</p>
            </div>
            <div className="px-6">
              <SettingsRow label="Two-factor authentication" desc="Add an extra layer of security to your account">
                <Toggle checked={true} onChange={() => {}} />
              </SettingsRow>
              <SettingsRow label="Session timeout" desc="Automatically sign out after 4 hours of inactivity">
                <Toggle checked={false} onChange={() => {}} />
              </SettingsRow>
              <SettingsRow label="Login notifications" desc="Email me when a new device signs into my account">
                <Toggle checked={true} onChange={() => {}} />
              </SettingsRow>
            </div>

            {/* Change password */}
            <div className="px-6 py-5 border-t border-border">
              <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-4">Change password</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
                {["Current password", "New password", "Confirm new password"].map((lbl) => (
                  <div key={lbl} className={lbl === "Current password" ? "sm:col-span-2" : ""}>
                    <label className="block text-[11px] font-medium text-muted-foreground mb-1.5 uppercase tracking-wide">
                      {lbl}
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full h-9 pl-8 pr-3 rounded-md bg-secondary border border-border text-[13px] text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-5">
                <button
                  onClick={handleSave}
                  className={cn(
                    "flex items-center gap-2 h-9 px-5 rounded-lg text-[13px] font-semibold transition-all duration-200",
                    saved ? "bg-success/15 text-success" : "bg-accent text-accent-foreground hover:opacity-90"
                  )}
                >
                  {saved ? <><Check className="w-4 h-4" />Saved</> : "Update password"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
