import React from "react";

export default function TopNav() {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur bg-white/70 border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-blue-600 text-white grid place-items-center font-bold shadow-sm">AI</div>
          <span className="text-lg sm:text-xl font-semibold text-gray-900">AI Road Health Dashboard</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          <button type="button" className="hover:text-blue-600 transition-colors">Dashboard</button>
          <button type="button" className="hover:text-blue-600 transition-colors">Map</button>
          <button type="button" className="hover:text-blue-600 transition-colors">Analytics</button>
          <button type="button" className="hover:text-blue-600 transition-colors">Reports</button>
          <button type="button" className="hover:text-blue-600 transition-colors">Team</button>
        </nav>
        <div className="flex items-center gap-3">
          <button className="h-9 w-9 rounded-full bg-gray-100 hover:bg-gray-200 transition grid place-items-center shadow-sm">
            <span className="sr-only">Profile</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-gray-600"><path fillRule="evenodd" d="M12 2.25a4.5 4.5 0 00-2.25 8.406 7.5 7.5 0 00-4.5 6.844.75.75 0 001.5 0 6 6 0 1112 0 .75.75 0 001.5 0 7.5 7.5 0 00-4.5-6.844A4.5 4.5 0 0012 2.25z" clipRule="evenodd"/></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
