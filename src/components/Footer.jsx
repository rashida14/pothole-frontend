import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const socials = [
    { name: "Instagram", href: "https://instagram.com/", svg: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7z"/>
        <path d="M12 7a5 5 0 110 10 5 5 0 010-10zm0 2.2a2.8 2.8 0 100 5.6 2.8 2.8 0 000-5.6z"/>
        <circle cx="17.5" cy="6.5" r="1.2"/>
      </svg>
    )},
    { name: "Facebook", href: "https://facebook.com/", svg: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V8.4c0-.9.3-1.5 1.7-1.5H17V4.2c-.3 0-1.2-.1-2.2-.1-2.1 0-3.6 1.3-3.6 3.7V11H9v3h2.2v8h2.3z"/>
      </svg>
    )},
    { name: "Twitter", href: "https://twitter.com/", svg: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M22 5.8a7 7 0 01-2 .6 3.4 3.4 0 001.5-1.9 6.9 6.9 0 01-2.2.9 3.4 3.4 0 00-5.8 3.1A9.6 9.6 0 013 5.1 3.4 3.4 0 004.1 10a3.4 3.4 0 01-1.5-.4v.1a3.4 3.4 0 002.7 3.3 3.5 3.5 0 01-1.5.1 3.4 3.4 0 003.2 2.4A6.8 6.8 0 012 17.8a9.6 9.6 0 005.2 1.5c6.2 0 9.6-5.1 9.6-9.6v-.4A6.7 6.7 0 0022 5.8z"/>
      </svg>
    )},
    { name: "LinkedIn", href: "https://linkedin.com/", svg: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V23h-4V8zM8 8h3.8v2.1h.1C12.7 8.9 14.2 8 16.3 8c3.6 0 4.3 2.2 4.3 5.1V23h-4v-8.2c0-2 0-4.5-2.7-4.5-2.8 0-3.2 2.1-3.2 4.3V23H8V8z"/>
      </svg>
    )},
    { name: "GitHub", href: "https://github.com/", svg: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path fillRule="evenodd" d="M12 .5a11.5 11.5 0 00-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.4.7-4.1-1.6-4.1-1.6-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.6-1.4-5.6-6.1 0-1.3.5-2.3 1.2-3.2 0-.3-.5-1.5.1-3 0 0 1-.3 3.3 1.2a11.3 11.3 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.5.1 2.7.1 3 .8.9 1.2 1.9 1.2 3.2 0 4.8-2.9 5.8-5.6 6.1.5.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0012 .5z" clipRule="evenodd"/>
      </svg>
    )},
  ];

  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-gray-200 bg-gradient-to-b from-white to-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 place-items-center text-center">
          <div className="space-y-3">
            <div className="text-xl font-semibold text-gray-900">VisioRoute</div>
            <p className="text-gray-600 text-sm">AI-powered road health platform for faster, safer and smarter maintenance.</p>
            <div className="flex items-center justify-center gap-6 mt-4">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}
                   className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-700 border border-gray-200 shadow-sm transition transform hover:-translate-y-1 hover:scale-110 hover:text-blue-600">
                  <span className="absolute -top-8 scale-0 group-hover:scale-100 transition text-xs px-2 py-0.5 rounded bg-gray-800 text-white">{s.name}</span>
                  {s.svg}
                </a>
              ))}
            </div>
          </div>

          <div className="text-center">
            <div className="text-sm font-semibold text-gray-900 mb-3">Product</div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li><Link to="/about" className="hover:text-blue-600">About</Link></li>
              <li><Link to="/map" className="hover:text-blue-600">Live Map</Link></li>
              <li><Link to="/analytics" className="hover:text-blue-600">Analytics</Link></li>
              <li><Link to="/reports" className="hover:text-blue-600">Reports</Link></li>
              <li><Link to="/contact" className="hover:text-blue-600">Contact</Link></li>
            </ul>
          </div>

          
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 border-t border-gray-200 pt-6 text-center">
          <p className="text-sm text-gray-600">© {year} VisioRoute. All rights reserved.</p>
          <p className="text-sm text-gray-700">made with love by 177Synergy</p>
        </div>
      </div>
    </footer>
  );
}
