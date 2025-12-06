import React from "react";
import StatsCard from "./StatsCard";
import SeverityPieChart from "./SeverityPieChart";
import TrendLineChart from "./TrendLineChart";
import LocationBarChart from "./LocationBarChart";

export default function AnalyticsPanel({ stats, severityData, trendData, byArea }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <StatsCard title="Total Potholes" value={stats.total} delta={stats.delta} color="blue" />
        <StatsCard title="High Severity" value={stats.high} color="red" />
        <StatsCard title="Under Repair" value={stats.repair} color="yellow" />
        <StatsCard title="Fixed" value={stats.fixed} color="green" />
      </div>
      <SeverityPieChart data={severityData} />
      <TrendLineChart data={trendData} title="Weekly Detections" />
      <LocationBarChart data={byArea} />
    </div>
  );
}
