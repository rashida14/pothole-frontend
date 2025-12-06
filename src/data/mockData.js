export const potholes = [
  { id: "P-1001", lat: 40.7128, lng: -74.006, severity: "High", status: "Detected", timestamp: "2025-12-01 10:24" },
  { id: "P-1002", lat: 40.7138, lng: -74.005, severity: "Medium", status: "Under Repair", timestamp: "2025-12-01 11:05" },
  { id: "P-1003", lat: 40.7148, lng: -74.004, severity: "Low", status: "Fixed", timestamp: "2025-12-01 12:45" },
  { id: "P-1004", lat: 40.716, lng: -74.003, severity: "High", status: "Detected", timestamp: "2025-12-01 13:15" },
];

export const severityPie = [
  { name: "Low", value: 12 },
  { name: "Medium", value: 18 },
  { name: "High", value: 9 },
];

export const weeklyTrend = [
  { label: "Mon", value: 10 },
  { label: "Tue", value: 14 },
  { label: "Wed", value: 8 },
  { label: "Thu", value: 16 },
  { label: "Fri", value: 12 },
  { label: "Sat", value: 18 },
  { label: "Sun", value: 9 },
];

export const byArea = [
  { name: "Downtown", value: 12 },
  { name: "Uptown", value: 8 },
  { name: "Harbor", value: 5 },
  { name: "Industrial", value: 10 },
];

export const tableRows = potholes.map((p) => ({
  id: p.id,
  image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=300&h=200&fit=crop&auto=format",
  location: `${p.lat.toFixed(4)}, ${p.lng.toFixed(4)}`,
  severity: p.severity,
  status: p.status,
  timestamp: p.timestamp,
}));
