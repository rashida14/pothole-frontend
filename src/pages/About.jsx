import React from "react";
import AnimatedSection from "../components/AnimatedSection";

export default function About() {
  return (
    <div className="py-10 space-y-12 text-center">
      <AnimatedSection as="section" className="text-center" delay={0}>
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">About VisioRoute</h1>
        <p className="mt-3 text-lg text-gray-600 max-w-3xl mx-auto">
          VisioRoute is an AI-powered road health platform that continuously detects, classifies,
          and prioritizes potholes and surface distress on city roads. It enables data-driven
          maintenance planning, faster issue resolution, and safer journeys for everyone.
        </p>
      </AnimatedSection>

      <AnimatedSection as="section" className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center place-items-center" delay={120}>
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-semibold text-gray-900">What VisioRoute does</h2>
          <p className="text-gray-700">
            Using computer vision models and geospatial analytics, VisioRoute scans incoming media
            and sensor signals to locate potholes, measure severity, and track their lifecycle from
            detection to repair. A live map consolidates reports, while dashboards highlight trends,
            hotspots, and performance against SLAs.
          </p>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5 mx-auto text-left">
            <li className="animate-slide-up" style={{animationDelay:'60ms'}}><span className="font-medium">Automated detection:</span> Identifies potholes from imagery and field inputs with severity scoring.</li>
            <li className="animate-slide-up" style={{animationDelay:'120ms'}}><span className="font-medium">Smart prioritization:</span> Ranks fixes by safety impact, traffic volume, and cost-to-repair.</li>
            <li className="animate-slide-up" style={{animationDelay:'180ms'}}><span className="font-medium">Actionable map:</span> Visualizes issues, clusters, and progress in real time.</li>
            <li className="animate-slide-up" style={{animationDelay:'240ms'}}><span className="font-medium">Workflows & SLAs:</span> Assigns jobs, tracks status, and measures repair turnaround.</li>
            <li className="animate-slide-up" style={{animationDelay:'300ms'}}><span className="font-medium">Analytics & reports:</span> Trends, compliance, budgeting insights, and exportable summaries.</li>
          </ul>
        </div>
        <div className="flex flex-col items-center gap-4">
          <img
            src="https://www.testapaving.com/wp-content/uploads/2017/01/pot-hole-1024x680.jpg"
            alt="Road pothole"
            className="w-full h-44 object-contain rounded-lg bg-white shadow animate-slide-up"
            loading="eager"
          />
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.F-6C19bPRQrtGWvYhx4vMgHaFj?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Pothole road close-up"
            className="w-full h-44 object-contain rounded-lg bg-white shadow animate-slide-up"
            loading="lazy"
          />
          
        </div>
      </AnimatedSection>

      <AnimatedSection as="section" className="bg-white rounded-2xl border border-gray-200 p-6 text-center" delay={180}>
        <h2 className="text-xl font-semibold text-gray-900">How it works</h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-gray-200 p-4 animate-slide-up" style={{animationDelay:'80ms'}}>
            <div className="text-sm font-medium text-blue-700">Step 1</div>
            <div className="mt-1 font-semibold">Capture & ingest</div>
            <p className="mt-1 text-gray-700 text-sm">
              Collect imagery from patrol vehicles, citizen reports, or field apps. Ingest safely with
              metadata and geo-tags.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 p-4 animate-slide-up" style={{animationDelay:'160ms'}}>
            <div className="text-sm font-medium text-blue-700">Step 2</div>
            <div className="mt-1 font-semibold">Detect & prioritize</div>
            <p className="mt-1 text-gray-700 text-sm">
              Computer vision detects potholes and scores severity. Routing engine prioritizes based on
              risk, traffic, and proximity.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 p-4 animate-slide-up" style={{animationDelay:'240ms'}}>
            <div className="text-sm font-medium text-blue-700">Step 3</div>
            <div className="mt-1 font-semibold">Assign & track</div>
            <p className="mt-1 text-gray-700 text-sm">
              Create jobs, dispatch crews, and track SLAs. Reports quantify performance, costs, and impact.
            </p>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection as="section" delay={220}>
        <h2 className="text-xl font-semibold text-gray-900">Why it matters</h2>
        <p className="mt-2 text-gray-700 max-w-4xl mx-auto text-center">
          Traditional manual road inspections are slow and reactive. VisioRoute provides a continuous,
          objective view of road health to reduce accidents, improve citizen experience, and optimize
          maintenance budgets. By focusing on the right fixes at the right time, cities can significantly
          cut costs and repair times.
        </p>
      </AnimatedSection>
    </div>
  );
}
