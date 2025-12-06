import React from "react";

export default function LiveFeed({ frameUrl, confidence, timestamp }) {
  return (
    <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-700">Live Detection Feed</h3>
        <span className="text-xs text-gray-500">{timestamp}</span>
      </div>
      <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
        {frameUrl ? (
          <img src={frameUrl} alt="Live frame" className="w-full h-full object-cover" />)
          : (<div className="w-full h-full grid place-items-center text-gray-400">No feed</div>)}
      </div>
      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="text-gray-600">AI Confidence</span>
        <span className="font-medium text-blue-600">{confidence}%</span>
      </div>
      <div className="mt-3 flex gap-2">
        <button className="px-3 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">Mark as Repaired</button>
        <button className="px-3 py-2 text-sm rounded-lg bg-gray-100 hover:bg-gray-200 transition">Assign to Field Worker</button>
        <button className="px-3 py-2 text-sm rounded-lg bg-gray-100 hover:bg-gray-200 transition">Download Report</button>
      </div>
    </div>
  );
}
