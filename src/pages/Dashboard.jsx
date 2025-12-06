import React from "react";
import AnimatedSection from "../components/AnimatedSection";
import MapSection from "../components/MapSection";
import AnalyticsPanel from "../components/AnalyticsPanel";
import LiveFeed from "../components/LiveFeed";
import DataTable from "../components/DataTable";
import { potholes, severityPie, weeklyTrend, byArea, tableRows } from "../data/mockData";

export default function Dashboard() {
  const stats = {
    total: potholes.length,
    high: potholes.filter((p) => p.severity === "High").length,
    repair: potholes.filter((p) => p.status === "Under Repair").length,
    fixed: potholes.filter((p) => p.status === "Fixed").length,
    delta: 8,
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_22rem] gap-6 py-6">
      <div className="space-y-6">
        <AnimatedSection delay={0}>
          <MapSection potholes={potholes} />
        </AnimatedSection>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <AnimatedSection className="lg:col-span-2" delay={120}>
            <DataTable rows={tableRows} />
          </AnimatedSection>
          <AnimatedSection delay={180}>
            <LiveFeed frameUrl="" confidence={92} timestamp={new Date().toLocaleString()} />
          </AnimatedSection>
        </div>
      </div>
      <AnimatedSection delay={220}>
        <AnalyticsPanel stats={stats} severityData={severityPie} trendData={weeklyTrend} byArea={byArea} />
      </AnimatedSection>
    </div>
  );
}
