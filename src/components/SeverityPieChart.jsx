import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function SeverityPieChart({ data }) {
  const COLORS = ["#10B981", "#F59E0B", "#EF4444"]; // green, yellow, red
  return (
    <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 sm:p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Severity Distribution</h3>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={80} label>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
