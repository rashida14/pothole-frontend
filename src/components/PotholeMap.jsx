import React from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet's default icon paths in bundlers like CRA
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const severityColor = (sev) => {
  if (sev === 'High') return '#EF4444'; // red
  if (sev === 'Medium') return '#F59E0B'; // yellow
  return '#10B981'; // green (Low)
};

export default function PotholeMap({ potholes = [] }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-700 mb-6">Pothole Locations</h2>
      <MapContainer center={[40.7128, -74.006]} zoom={13} scrollWheelZoom={false} className="h-96 rounded-lg">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {potholes.map((p) => (
          <CircleMarker
            key={p.id}
            center={[p.lat, p.lng]}
            radius={10}
            pathOptions={{ color: severityColor(p.severity), fillColor: severityColor(p.severity), fillOpacity: 0.6 }}
          >
            <Popup>
              <div className="text-sm">
                <div className="font-medium">{p.id}</div>
                <div>Severity: {p.severity}</div>
                <div>Status: {p.status}</div>
                <div>{p.timestamp}</div>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
