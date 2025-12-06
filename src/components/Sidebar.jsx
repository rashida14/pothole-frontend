import React from "react";

const Icon = ({ path, active }) => (
  <div
    className={`h-11 w-11 rounded-xl grid place-items-center hover:bg-gray-100 transition shadow-sm ${
      active ? "bg-blue-50 ring-2 ring-blue-600" : "bg-white"
    }`}
  >
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`h-5 w-5 ${active ? "text-blue-600" : "text-gray-600"}`}>
      <path d={path} />
    </svg>
  </div>
);

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col gap-4 p-4 border-r border-gray-200 bg-white/80 backdrop-blur sticky top-16 h-[calc(100vh-4rem)] w-20">
      <Icon active path="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 101.061 1.06l8.69-8.69z" />
      <Icon path="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12" />
      <Icon path="M3 5.25h18m-12 6h12m-12 6h12" />
      <Icon path="M17.982 18.725A7.5 7.5 0 005.25 15v2.25A2.25 2.25 0 007.5 19.5h9a2.25 2.25 0 001.482-.775z" />
    </aside>
  );
}
