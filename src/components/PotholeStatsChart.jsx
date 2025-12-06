import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { date: "Nov 1", potholes: 12 },
  { date: "Nov 2", potholes: 15 },
  { date: "Nov 3", potholes: 9 },
  { date: "Nov 4", potholes: 14 },
  { date: "Nov 5", potholes: 20 },
  { date: "Nov 6", potholes: 18 },
  { date: "Nov 7", potholes: 22 },
];

export default function PotholeStatsChart() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-700 mb-6">Pothole Detection Trends</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" tick={{ fill: "#2563eb" }} />
          <YAxis tick={{ fill: "#2563eb" }} />
          <Tooltip />
          <Line type="monotone" dataKey="potholes" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
