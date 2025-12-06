import React, { useMemo } from "react";
import AnimatedSection from "../components/AnimatedSection";
import { tableRows, potholes } from "../data/mockData";

export default function Reports() {
  const summary = useMemo(() => {
    const total = potholes.length;
    const high = potholes.filter((p) => p.severity === "High").length;
    const medium = potholes.filter((p) => p.severity === "Medium").length;
    const low = potholes.filter((p) => p.severity === "Low").length;
    const fixed = potholes.filter((p) => p.status === "Fixed").length;
    const repair = potholes.filter((p) => p.status === "Under Repair").length;
    const detected = potholes.filter((p) => p.status === "Detected").length;
    return { total, high, medium, low, fixed, repair, detected };
  }, []);

  const downloadCSV = () => {
    const headers = ["ID","Image","Location","Severity","Status","Timestamp"];
    const rows = tableRows.map(r => [r.id, r.image, r.location, r.severity, r.status, r.timestamp]);
    const csv = [headers, ...rows].map(row => row.map(field => `"${String(field).replaceAll('"','""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pothole-report-${new Date().toISOString().slice(0,10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="py-6 space-y-6">
      <AnimatedSection className="flex items-start justify-between gap-4" delay={0}>
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
          <p className="text-gray-600">Generate, download, and review pothole inspection reports.</p>
        </div>
        <button onClick={downloadCSV} className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition h-10">Download CSV</button>
      </AnimatedSection>

      <section>
        <h2 className="text-sm font-semibold text-gray-700 mb-3">Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 animate-slide-up" style={{animationDelay:'60ms'}}>
            <p className="text-xs text-gray-500">Total</p>
            <p className="text-xl font-semibold text-gray-900">{summary.total}</p>
          </div>
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 animate-slide-up" style={{animationDelay:'120ms'}}>
            <p className="text-xs text-gray-500">High</p>
            <p className="text-xl font-semibold text-red-600">{summary.high}</p>
          </div>
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 animate-slide-up" style={{animationDelay:'180ms'}}>
            <p className="text-xs text-gray-500">Medium</p>
            <p className="text-xl font-semibold text-yellow-600">{summary.medium}</p>
          </div>
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 animate-slide-up" style={{animationDelay:'240ms'}}>
            <p className="text-xs text-gray-500">Low</p>
            <p className="text-xl font-semibold text-emerald-600">{summary.low}</p>
          </div>
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 animate-slide-up" style={{animationDelay:'300ms'}}>
            <p className="text-xs text-gray-500">Under Repair</p>
            <p className="text-xl font-semibold text-blue-600">{summary.repair}</p>
          </div>
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 animate-slide-up" style={{animationDelay:'360ms'}}>
            <p className="text-xs text-gray-500">Fixed</p>
            <p className="text-xl font-semibold text-emerald-600">{summary.fixed}</p>
          </div>
        </div>
      </section>

      <AnimatedSection as="section" className="rounded-xl bg-white shadow-sm border border-gray-100 p-4" delay={180}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-700">Report Preview</h2>
          <span className="text-xs text-gray-500">{tableRows.length} rows</span>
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
              {tableRows.map((r) => (
                <tr key={r.id} className="border-t border-gray-100 hover:bg-gray-50 animate-slide-up">
                  <td className="py-2 px-3 font-medium text-gray-700">{r.id}</td>
                  <td className="py-2 px-3"><img src={r.image} alt={r.id} className="h-10 w-16 object-cover rounded" /></td>
                  <td className="py-2 px-3 text-gray-600">{r.location}</td>
                  <td className="py-2 px-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${r.severity === 'High' ? 'bg-red-100 text-red-700' : r.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-emerald-100 text-emerald-700'}`}>{r.severity}</span>
                  </td>
                  <td className="py-2 px-3 text-gray-700">{r.status}</td>
                  <td className="py-2 px-3 text-gray-600">{r.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AnimatedSection>
    </div>
  );
}
