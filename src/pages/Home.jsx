import React, { useRef, useState, useEffect } from "react";
import AnimatedSection from "../components/AnimatedSection";
import { apiPostAuth } from "../lib/api";

export default function Home() {
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const [submitting, setSubmitting] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState("");

  function onDetectClick() {
    setCameraError("");
    startCamera().catch((err) => {
      setCameraError(err?.message || "Unable to access camera");
      if (fileInputRef.current) fileInputRef.current.click();
    });
  }

  useEffect(() => {
    if (cameraOpen && mediaStreamRef.current && videoRef.current) {
      const video = videoRef.current;
      video.srcObject = mediaStreamRef.current;
      video.play().catch(() => {});
    }
  }, [cameraOpen]);

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setSubmitting(true);
      const imageData = await readFileAsDataURL(file);
      const { latitude, longitude } = await getGeoLocation();
      await apiPostAuth("/api/reports", { imageData, latitude, longitude });
      alert("Pothole report submitted successfully.");
    } catch (err) {
      alert(err?.message || "Failed to submit report");
    } finally {
      setSubmitting(false);
      e.target.value = "";
    }
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function getGeoLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) return reject(new Error("Geolocation not supported"));
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        },
        (err) => {
          reject(new Error(err?.message || "Unable to get location"));
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });
  }

  async function startCamera() {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error("Camera not supported in this browser");
    const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: "environment" } } });
    mediaStreamRef.current = stream;
    setCameraOpen(true);
  }

  function stopCamera() {
    const stream = mediaStreamRef.current;
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraOpen(false);
  }

  async function captureAndSubmit() {
    if (!videoRef.current) return;
    try {
      setSubmitting(true);
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      const w = video.videoWidth || 1280;
      const h = video.videoHeight || 720;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, w, h);
      const imageData = canvas.toDataURL("image/jpeg", 0.9);
      const { latitude, longitude } = await getGeoLocation();
      await apiPostAuth("/api/reports", { imageData, latitude, longitude });
      alert("Pothole report submitted successfully.");
      stopCamera();
    } catch (err) {
      alert(err?.message || "Failed to submit report");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="py-6 space-y-16">
      {/* Hero Section */}
      <AnimatedSection as="section" className="relative overflow-hidden rounded-2xl shadow-sm border border-gray-100" delay={0}>
        <img
          src="https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1974&auto=format&fit=crop"
          alt="City road"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 via-blue-900/40 to-blue-900/10" />
        <div className="relative p-10 sm:p-14 md:p-20 text-white">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
            Safer Roads. Smarter Cities.
          </h1>
          <p className="mt-4 max-w-2xl text-white/90">
            Our AI-driven system detects and prioritizes potholes in real time, enabling faster repairs,
            reduced accidents, and better urban mobility.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/dashboard" className="px-5 py-2.5 rounded-lg bg-white text-blue-700 font-medium hover:bg-gray-100 transition">Go to Dashboard</a>
            <a href="/map" className="px-5 py-2.5 rounded-lg bg-blue-600/80 hover:bg-blue-600 transition">View City Map</a>
            <button onClick={onDetectClick} disabled={submitting} className="px-5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 transition">
              {submitting ? "Submitting..." : "Detect"}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
        </div>
      </AnimatedSection>

      {cameraOpen && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl overflow-hidden w-full max-w-md shadow-xl">
            <div className="bg-gray-900">
              <video ref={videoRef} className="w-full h-80 object-cover" playsInline muted />
            </div>
            <div className="p-4 space-y-3">
              {cameraError && (
                <div className="text-sm text-red-600">{cameraError}</div>
              )}
              {typeof window !== "undefined" && window.location.protocol !== "https:" && window.location.hostname !== "localhost" && (
                <div className="text-xs text-amber-600">Tip: Most browsers require HTTPS for camera access. Use https or localhost.</div>
              )}
              <div className="flex gap-3 justify-end">
                <button onClick={() => fileInputRef.current?.click()} className="px-4 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700">Choose from gallery</button>
                <button onClick={stopCamera} className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800">Cancel</button>
                <button onClick={captureAndSubmit} disabled={submitting} className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white disabled:opacity-70">
                  {submitting ? "Submitting..." : "Capture"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quotes */}
      <AnimatedSection as="section" className="grid grid-cols-1 md:grid-cols-3 gap-6" delay={100}>
        {[
          {
            quote: "The road to safety is paved with timely maintenance.",
            author: "Urban Safety Council",
            img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2069&auto=format&fit=crop",
          },
          {
            quote: "Every pothole left unrepaired is a risk unaddressed.",
            author: "City Mobility Taskforce",
            img: "https://images.unsplash.com/photo-1449960238630-7e720e630019?q=80&w=2070&auto=format&fit=crop",
          },
          {
            quote: "Smart infrastructure begins with smart data.",
            author: "Future Cities Lab",
            img: "https://images.unsplash.com/photo-1478033394151-c931d5a4bdd6?q=80&w=2070&auto=format&fit=crop",
          },
        ].map((q, idx) => (
          <figure key={idx} className="relative overflow-hidden rounded-xl border border-gray-100 shadow-sm animate-slide-up" style={{ animationDelay: `${(idx+1)*80}ms` }}>
            <img src={q.img} alt="Road" className="h-48 w-full object-cover" />
            <figcaption className="p-5">
              <p className="text-gray-900 font-medium">“{q.quote}”</p>
              <p className="text-sm text-gray-500 mt-1">— {q.author}</p>
            </figcaption>
          </figure>
        ))}
      </AnimatedSection>

      {/* Impact Section */}
      <AnimatedSection as="section" delay={150}>
        <h2 className="text-2xl font-semibold text-gray-900">Impact of Potholes</h2>
        <p className="text-gray-600 mt-1 mb-6">Potholes lead to vehicle damage, accidents, congestion, and significant economic losses.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: "Vehicle Damage", desc: "Tires, suspension, and alignment repairs escalate costs." },
            { title: "Accident Risk", desc: "Sudden swerves and braking increase collision chances." },
            { title: "Traffic Delays", desc: "Avoidance and reduced speeds cause congestion." },
            { title: "City Budgets", desc: "Unplanned repairs strain municipal resources." },
          ].map((c) => (
            <div key={c.title} className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 animate-slide-up">
              <h3 className="font-semibold text-gray-900">{c.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{c.desc}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Causes Section */}
      <AnimatedSection as="section" delay={200}>
        <h2 className="text-2xl font-semibold text-gray-900">Causes of Potholes</h2>
        <p className="text-gray-600 mt-1 mb-6">Understanding root causes helps prioritize prevention and maintenance.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[ 
            {
              title: "Water Infiltration",
              desc: "Water seeps into cracks, freezes/expands, and weakens road layers.",
              img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1974&auto=format&fit=crop",
            },
            {
              title: "Heavy Traffic Loads",
              desc: "High axle loads stress pavements beyond design capacity.",
              img: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=2071&auto=format&fit=crop",
            },
            {
              title: "Aging Infrastructure",
              desc: "Delayed resurfacing and poor drainage accelerate failures.",
              img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1959&auto=format&fit=crop",
            },
          ].map((item) => (
            <article key={item.title} className="overflow-hidden rounded-xl border border-gray-100 shadow-sm animate-slide-up">
              <img src={item.img} alt={item.title} className="h-44 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </AnimatedSection>

      {/* Photo Strip */}
      <AnimatedSection as="section" className="grid grid-cols-2 md:grid-cols-4 gap-4" delay={250}>
        {[
          "https://images.unsplash.com/photo-1487956382158-bb926046304a?q=80&w=2069&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2069&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1465310477141-6fb93167a273?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1482192505345-5655af888cc4?q=80&w=2071&auto=format&fit=crop",
        ].map((src, i) => (
          <img key={i} src={src} alt="City roads" className="h-40 w-full object-cover rounded-xl border border-gray-100 shadow-sm animate-slide-up" style={{ animationDelay: `${(i+1)*70}ms` }} />
        ))}
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection as="section" className="rounded-2xl bg-blue-600 text-white p-8 sm:p-10 md:p-12 shadow-sm" delay={300}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold">Join the mission for safer roads</h2>
            <p className="text-white/90 mt-2">Leverage AI insights to plan proactive maintenance and reduce accidents city-wide.</p>
          </div>
          <div className="flex gap-3 md:justify-end">
            <a href="/analytics" className="px-5 py-2.5 rounded-lg bg-white text-blue-700 font-medium hover:bg-gray-100 transition">View Analytics</a>
            <a href="/contact" className="px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 transition">Contact Us</a>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
