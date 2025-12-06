import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem("authUser") : null;
      setUser(raw ? JSON.parse(raw) : null);
    } catch {
      setUser(null);
    }
  }, [location.pathname]);

  function handleLogout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("authToken");
      localStorage.removeItem("authUser");
      localStorage.removeItem("isAuthed");
    }
    setUser(null);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-b from-gray-50 via-teal-100 to-blue-100 backdrop-blur border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
        <Link to="/" className="flex items-center">
  <img
    src={process.env.PUBLIC_URL + "/logo.png.png"}
    alt="VisioRoute logo"
    className="h-20 w-auto object-contain"
    loading="eager"
  />
</Link>

        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700  ">
          <motion.div whileHover={{ y: -1 }}>
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
          </motion.div>
          <motion.div whileHover={{ y: -1 }}>
            <Link to="/about" className="hover:text-blue-600 transition">About Us</Link>
          </motion.div>
          <motion.div whileHover={{ y: -1 }}>
            <Link to="/contact" className="hover:text-blue-600 transition">Contact Us</Link>
          </motion.div>
          <motion.div whileHover={{ y: -1 }}>
            <Link to="/dashboard" className="hover:text-blue-600 transition">Dashboard</Link>
          </motion.div>
          {!user ? (
            <Link to="/login" className="hover:text-blue-600 transition">Login</Link>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-gray-800">Hi, {user.name}</span>
              <button onClick={handleLogout} className="px-3 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition">Logout</button>
            </div>
          )}

          <div className="relative">
            <button type="button" onClick={() => setOpen((v) => !v)} className="inline-flex items-center gap-1 hover:text-blue-600 transition">
              Explore
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd"/></svg>
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute right-0 mt-2 w-40 rounded-lg border border-gray-200 bg-white shadow-lg py-1"
                >
                  <Link to="/map" className="block px-3 py-2 hover:bg-gray-50" onClick={() => setOpen(false)}>Map</Link>
                  <Link to="/analytics" className="block px-3 py-2 hover:bg-gray-50" onClick={() => setOpen(false)}>Analytics</Link>
                  <Link to="/reports" className="block px-3 py-2 hover:bg-gray-50" onClick={() => setOpen(false)}>Reports</Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="md:hidden">
          <button onClick={() => setOpen((v) => !v)} className="h-9 w-9 rounded-lg bg-gray-100 grid place-items-center">
            <span className="sr-only">Menu</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-gray-700"><path fillRule="evenodd" d="M3.75 6.75A.75.75 0 014.5 6h15a.75.75 0 010 1.5h-15a.75.75 0 01-.75-.75zm0 5.25a.75.75 0 01.75-.75h15a.75.75 0 010 1.5h-15a.75.75 0 01-.75-.75zm0 5.25a.75.75 0 01.75-.75h15a.75.75 0 010 1.5h-15a.75.75 0 01-.75-.75z" clipRule="evenodd"/></svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-menu"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={`md:hidden border-t border-gray-200 bg-white`}
        >
        <div className="mx-auto max-w-7xl px-4 py-2 space-y-1">
          <Link to="/" className="block px-2 py-2 rounded hover:bg-gray-50" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/about" className="block px-2 py-2 rounded hover:bg-gray-50" onClick={() => setOpen(false)}>About Us</Link>
          <Link to="/contact" className="block px-2 py-2 rounded hover:bg-gray-50" onClick={() => setOpen(false)}>Contact Us</Link>
          <Link to="/dashboard" className="block px-2 py-2 rounded hover:bg-gray-50" onClick={() => setOpen(false)}>Dashboard</Link>
          <div className="pt-2 border-t border-gray-100" />
          <Link to="/map" className="block px-2 py-2 rounded hover:bg-gray-50" onClick={() => setOpen(false)}>Map</Link>
          <Link to="/analytics" className="block px-2 py-2 rounded hover:bg-gray-50" onClick={() => setOpen(false)}>Analytics</Link>
          <Link to="/reports" className="block px-2 py-2 rounded hover:bg-gray-50" onClick={() => setOpen(false)}>Reports</Link>
          {!user ? (
            <Link to="/login" className="block px-2 py-2 rounded hover:bg-gray-50" onClick={() => setOpen(false)}>Login</Link>
          ) : (
            <div className="px-2 py-2">
              <div className="text-gray-800 mb-2">Hi, {user.name}</div>
              <motion.button whileTap={{ scale: 0.98 }} whileHover={{ y: -1 }} onClick={() => { setOpen(false); handleLogout(); }} className="w-full px-3 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition">Logout</motion.button>
            </div>
          )}
        </div>
        </motion.div>
      ) : null}
      </AnimatePresence>
    </header>
  );
}
