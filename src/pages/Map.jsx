import React from "react";
import AnimatedSection from "../components/AnimatedSection";
import MapSection from "../components/MapSection";
import { potholes } from "../data/mockData";

export default function MapPage() {
  return (
    <div className="py-6">
      <AnimatedSection delay={0}>
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">City Map</h1>
      </AnimatedSection>
      <AnimatedSection delay={120}>
        <MapSection potholes={potholes} />
      </AnimatedSection>
    </div>
  );
}
