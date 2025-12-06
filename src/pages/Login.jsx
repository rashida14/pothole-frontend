import React, { useState } from "react";
import AnimatedSection from "../components/AnimatedSection";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { apiPost } from "../lib/api";

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const message = location.state?.message;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    apiPost("/api/auth/login", { email, password })
      .then((data) => {
        if (typeof window !== "undefined") {
          localStorage.setItem("authToken", data.token);
          localStorage.setItem("authUser", JSON.stringify(data.user));
        }
        if (typeof window !== "undefined") {
          window.alert("Login successful. Redirecting to home page.");
        }
        navigate("/", { replace: true });
      })
      .catch((err) => {
        setError(err.message || "Login failed");
      });
  }
  return (
    <div className="py-10 min-h-[70vh] grid place-items-center">
      <AnimatedSection className="w-full max-w-md" delay={0}>
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Welcome back</h1>
          <p className="text-gray-600 text-sm mt-1">Sign in to your VisioRoute account</p>
        </div>

        {message && (
          <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 text-amber-800 text-sm px-3 py-2 animate-slide-up">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-3 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm px-3 py-2 animate-slide-up">{error}</div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="text-left">
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="text-left">
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <a href="#" className="text-xs text-blue-600 hover:underline">Forgot?</a>
            </div>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
              Remember me
            </label>
          </div>

          <button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-white font-medium hover:bg-blue-700 transition">
            Sign in
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don&apos;t have an account? <Link to="/signup" className="text-blue-600 hover:underline">Sign up</Link>
        </p>
      </div>
      </AnimatedSection>
    </div>
  );
}
