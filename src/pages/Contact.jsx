import React, { useState } from "react";
import AnimatedSection from "../components/AnimatedSection";
import { apiPostAuth } from "../lib/api";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });

  function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", text: "" });
    apiPostAuth("/api/contact", { name, email, phone, message })
      .then(() => {
        setStatus({ type: "success", text: "Your message has been sent." });
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      })
      .catch((err) => setStatus({ type: "error", text: err.message || "Failed to send." }));
  }
  return (
    <div className="py-6 text-center">
      <AnimatedSection delay={0}>
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Contact Us</h1>
        <p className="text-gray-600 mb-4">For inquiries, partnerships, or support, reach out using the form below.</p>
      </AnimatedSection>
      <AnimatedSection className="mb-6" delay={100}>
      <div className="rounded-xl border border-gray-200 bg-white p-4 max-w-xl mx-auto">
        <div className="text-sm text-gray-700">Phone</div>
        <a href="tel:+919876543210" className="mt-1 inline-block text-lg font-semibold text-blue-600 hover:underline">+91 98765 43210</a>
        <div className="mt-1 text-xs text-gray-500">Mon–Fri, 9:00 AM – 6:00 PM IST</div>
      </div>
      </AnimatedSection>
      {status.text && (
        <div className={`max-w-xl mx-auto mb-4 rounded-lg px-3 py-2 text-sm ${status.type === "success" ? "border border-green-200 bg-green-50 text-green-800" : "border border-red-200 bg-red-50 text-red-800"} animate-slide-up`}>
          {status.text}
        </div>
      )}
      <AnimatedSection delay={150}>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 max-w-xl mx-auto text-center">
        <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Your Name" className="px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Your Email" className="px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder="Your Phone Number" inputMode="tel" pattern="[0-9+\-()\s]{7,}" className="px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message" rows="4" className="px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition self-center">Send</button>
      </form>
      </AnimatedSection>
    </div>
  );
}
