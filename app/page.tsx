"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { OverviewSection } from "@/components/dashboard/sections/overview";
import { ProjectsSection } from "@/components/dashboard/sections/projects";
import { ProfitabilitySection } from "@/components/dashboard/sections/profitability";
import { TeamSection } from "@/components/dashboard/sections/team";
import { ReportsSection } from "@/components/dashboard/sections/reports";
import { ForecastingSection } from "@/components/dashboard/sections/forecasting";
import { SettingsSection } from "@/components/dashboard/sections/settings";

export type Section =
  | "overview"
  | "projects"
  | "profitability"
  | "team"
  | "reports"
  | "forecasting"
  | "settings";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState<Section>("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderSection = () => {
    switch (activeSection) {
      case "overview":      return <OverviewSection />;
      case "projects":      return <ProjectsSection />;
      case "profitability": return <ProfitabilitySection />;
      case "team":          return <TeamSection />;
      case "reports":       return <ReportsSection />;
      case "forecasting":   return <ForecastingSection />;
      case "settings":      return <SettingsSection />;
      default:              return <OverviewSection />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background relative overflow-hidden">
      {/* Global ambient orbs */}
      <div
        className="fixed pointer-events-none"
        style={{
          top: "-200px",
          right: "-100px",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 65%)",
          zIndex: 0,
        }}
      />
      <div
        className="fixed pointer-events-none"
        style={{
          bottom: "-150px",
          left: "200px",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 65%)",
          zIndex: 0,
        }}
      />

      {/* Dot grid overlay */}
      <div
        className="fixed inset-0 pointer-events-none dot-grid opacity-100"
        style={{ zIndex: 0 }}
      />

      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        collapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
      />

      <div
        className="flex-1 flex flex-col transition-all duration-300 ease-out min-w-0 relative"
        style={{ zIndex: 1, marginLeft: sidebarCollapsed ? "64px" : "240px" }}
      >
        <Header activeSection={activeSection} />
        <main className="flex-1 p-6 overflow-auto">
          <div
            key={activeSection}
            className="animate-in fade-in slide-in-from-bottom-3 duration-400"
          >
            {renderSection()}
          </div>
        </main>
      </div>
    </div>
  );
}
