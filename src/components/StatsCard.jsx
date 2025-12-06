import React from "react";

export default function StatsCard({ title, value, delta, icon, color = "blue" }) {
  const colorMap = {
    blue: "text-blue-600 bg-blue-50",
    red: "text-red-600 bg-red-50",
    yellow: "text-yellow-600 bg-yellow-50",
    green: "text-emerald-600 bg-emerald-50",
    gray: "text-gray-600 bg-gray-50",
  };

  return (
    <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 sm:p-5 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <div className="mt-1 flex items-end gap-2">
            <h3 className="text-2xl font-semibold text-gray-900">{value}</h3>
            {delta !== undefined && (
              <span className={`text-xs font-medium ${delta >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                {delta >= 0 ? "+" : ""}{delta}%
              </span>
            )}
          </div>
        </div>
        {icon && (
          <div className={`h-10 w-10 rounded-lg grid place-items-center ${colorMap[color]}`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
