import React, { useMemo, useState } from "react";
import PotholeMap from "./PotholeMap";

export default function MapSection({ potholes = [] }) {
  const [filter, setFilter] = useState({ low: true, medium: true, high: true, heatmap: false, onlyActive: false });

  const filtered = useMemo(() => {
    return potholes.filter((p) =>
      (filter.low && p.severity === 'Low') ||
      (filter.medium && p.severity === 'Medium') ||
      (filter.high && p.severity === 'High')
    );
  }, [potholes, filter]);

  return (
    <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
        <span className="text-sm text-gray-600 mr-2">Filters:</span>
        <button onClick={() => setFilter((f) => ({ ...f, low: !f.low }))} className={`px-3 py-1.5 rounded-lg text-sm ${filter.low ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>Low</button>
        <button onClick={() => setFilter((f) => ({ ...f, medium: !f.medium }))} className={`px-3 py-1.5 rounded-lg text-sm ${filter.medium ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}`}>Medium</button>
        <button onClick={() => setFilter((f) => ({ ...f, high: !f.high }))} className={`px-3 py-1.5 rounded-lg text-sm ${filter.high ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>High</button>
        <div className="w-px h-6 bg-gray-200 mx-1" />
        <button onClick={() => setFilter((f) => ({ ...f, heatmap: !f.heatmap }))} className={`px-3 py-1.5 rounded-lg text-sm ${filter.heatmap ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>Heatmap View</button>
        <button onClick={() => setFilter((f) => ({ ...f, onlyActive: !f.onlyActive }))} className={`px-3 py-1.5 rounded-lg text-sm ${filter.onlyActive ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>Show only active</button>
      </div>
      <PotholeMap potholes={filtered} />
    </div>
  );
}
