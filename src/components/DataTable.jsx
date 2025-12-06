import React from "react";

export default function DataTable({ rows }) {
  return (
    <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-700">Recent Detections</h3>
        <input
          type="text"
          placeholder="Search..."
          className="px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500">
              <th className="py-2 px-3">ID</th>
              <th className="py-2 px-3">Image</th>
              <th className="py-2 px-3">Location</th>
              <th className="py-2 px-3">Severity</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="py-2 px-3 font-medium text-gray-700">{r.id}</td>
                <td className="py-2 px-3">
                  <img src={r.image} alt={r.id} className="h-10 w-16 object-cover rounded" />
                </td>
                <td className="py-2 px-3 text-gray-600">{r.location}</td>
                <td className="py-2 px-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    r.severity === 'High' ? 'bg-red-100 text-red-700' : r.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>{r.severity}</span>
                </td>
                <td className="py-2 px-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    r.status === 'Fixed' ? 'bg-emerald-100 text-emerald-700' : r.status === 'Under Repair' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                  }`}>{r.status}</span>
                </td>
                <td className="py-2 px-3 text-gray-600">{r.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
