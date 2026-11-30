import { useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Polyline, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

type Point = [number, number];
const pickup: Point = [13.0569, 80.2425];
const hospital: Point = [13.0604, 80.2496];

function icon(color: string, glyph: string) {
  return L.divIcon({ className: "lifelink-map-icon", html: `<div style="--marker-color:${color}">${glyph}</div>`, iconSize: [32, 32], iconAnchor: [16, 16] });
}

const pickupIcon = icon("#fb7185", "●");
const hospitalIcon = icon("#60a5fa", "✚");
const ambulanceIcon = icon("#22d3ee", "▰");

function Recenter({ center }: { center: Point }) { const map = useMap(); useEffect(() => { map.setView(center); }, [map, center]); return null; }

export default function RealMap({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const [progress, setProgress] = useState(.46);
  useEffect(() => { const timer = window.setInterval(() => setProgress(value => value >= .95 ? .18 : value + .015), 1800); return () => window.clearInterval(timer); }, []);
  const ambulance: Point = useMemo(() => [pickup[0] + (hospital[0] - pickup[0]) * progress, pickup[1] + (hospital[1] - pickup[1]) * progress], [progress]);
  return <div className={`real-map ${compact ? "real-map-compact" : ""} ${className}`}>
    <div className="real-map-badge">◉ DEMO GPS — simulated movement</div>
    <MapContainer center={pickup} zoom={14} scrollWheelZoom={false} zoomControl={!compact} attributionControl={false}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Recenter center={pickup} />
      <Polyline positions={[pickup, hospital]} pathOptions={{ color: "#22d3ee", weight: 4, opacity: .85, dashArray: "7 8" }} />
      <Marker position={pickup} icon={pickupIcon} /><Marker position={hospital} icon={hospitalIcon} /><Marker position={ambulance} icon={ambulanceIcon} />
    </MapContainer>
    <div className="real-map-legend"><span><i className="legend-dot cyan" /> Ambulance</span><span><i className="legend-dot rose" /> Pickup</span><span><i className="legend-dot blue" /> Hospital</span></div>
  </div>;
}
