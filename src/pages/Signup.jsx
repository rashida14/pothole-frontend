import React, { useState } from "react";
import AnimatedSection from "../components/AnimatedSection";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { apiPost } from "../lib/api";

export default function Signup() {
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    apiPost("/api/auth/signup", { name, email, password })
      .then((data) => {
        if (typeof window !== "undefined") {
          localStorage.setItem("authToken", data.token);
          localStorage.setItem("authUser", JSON.stringify(data.user));
        }
        if (typeof window !== "undefined") {
          window.alert("Account created successfully. Redirecting to home page.");
        }
        navigate("/", { replace: true });
      })
      .catch((err) => setError(err.message || "Signup failed"));
  }

  return (
    <div className="py-10 min-h-[70vh] grid place-items-center">
      <AnimatedSection className="w-full max-w-md" delay={0}>
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Create your account</h1>
          <p className="text-gray-600 text-sm mt-1">Join VisioRoute to access all features</p>
        </div>

        {error && (
          <div className="mb-3 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm px-3 py-2 animate-slide-up">{error}</div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="text-left">
            <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
            <input
              type="text"
              placeholder="Jane Doe"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="text-left">
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="text-left">
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              placeholder="Create a strong password"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="text-left">
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm password</label>
            <input
              type="password"
              placeholder="Re-enter your password"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              minLength={6}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>

          <button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-white font-medium hover:bg-blue-700 transition">
            Create account
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Log in</Link>
        </p>
      </div>
      </AnimatedSection>
    </div>
  );
}
