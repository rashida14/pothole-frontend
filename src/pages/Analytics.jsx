import React from "react";
import AnimatedSection from "../components/AnimatedSection";
import AnalyticsPanel from "../components/AnalyticsPanel";
import { severityPie, weeklyTrend, byArea, potholes } from "../data/mockData";

export default function Analytics() {
  const stats = {
    total: potholes.length,
    high: potholes.filter((p) => p.severity === "High").length,
    repair: potholes.filter((p) => p.status === "Under Repair").length,
    fixed: potholes.filter((p) => p.status === "Fixed").length,
    delta: 8,
  };

  return (
    <div className="py-6">
      <AnimatedSection delay={0}>
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">Analytics</h1>
      </AnimatedSection>
      <AnimatedSection delay={120}>
        <AnalyticsPanel stats={stats} severityData={severityPie} trendData={weeklyTrend} byArea={byArea} />
      </AnimatedSection>
    </div>
  );
}
