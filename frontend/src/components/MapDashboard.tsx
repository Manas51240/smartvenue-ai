import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

interface HeatZone {
  zone_id: string;
  name: string;
  density_level: number;
  visitor_count: number;
}

const STADIUM_CENTER: [number, number] = [37.7749, -122.4194];

// Mock locations for zones
const ZONE_LOCATIONS: Record<string, [number, number]> = {
  'z1': [37.7760, -122.4194], // North Gate
  'z2': [37.7738, -122.4194], // South Gate
  'z3': [37.7749, -122.4180], // Food Court A
  'z4': [37.7749, -122.4208], // Food Court B
  'z5': [37.7755, -122.4185]  // Merch
};

export const MapDashboard: React.FC = () => {
  const [zones, setZones] = useState<HeatZone[]>([]);

  useEffect(() => {
    const fetchDensity = async () => {
      try {
        const res = await fetch('https://smartvenue-api-160715832584.us-central1.run.app/api/v1/crowd/density');
        const data = await res.json();
        setZones(data);
      } catch (err) {
        console.error("Failed to fetch crowd density", err);
      }
    };
    
    fetchDensity();
    const interval = setInterval(fetchDensity, 5000);
    return () => clearInterval(interval);
  }, []);

  const getColor = (density: number) => {
    if (density > 0.8) return '#ef4444'; // Red
    if (density > 0.5) return '#f59e0b'; // Yellow
    return '#10b981'; // Green
  };

  return (
    <div className="map-container glass-panel">
      {/* We use dark CartoDB tiles to match the premium dark theme */}
      <MapContainer center={STADIUM_CENTER} zoom={16} zoomControl={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {zones.map((z) => {
          const pos = ZONE_LOCATIONS[z.zone_id];
          if (!pos) return null;
          
          return (
            <CircleMarker 
              key={z.zone_id}
              center={pos}
              pathOptions={{
                fillColor: getColor(z.density_level),
                color: getColor(z.density_level),
                fillOpacity: 0.6,
                weight: 0
              }}
              radius={20 + (z.density_level * 30)} // Radius scales with density
            >
              <Popup>
                <div style={{ color: 'black' }}>
                  <strong>{z.name}</strong><br/>
                  Density: {(z.density_level * 100).toFixed(0)}%<br/>
                  Visitors: {z.visitor_count}
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
      
      {/* Layer Overlay Info */}
      <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 1000, background: 'rgba(15,23,42,0.8)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--surface-border)', backdropFilter: 'blur(4px)' }}>
        <h3 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>Live Heatmap</h3>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem' }}>
          <span style={{ color: '#10b981' }}>● Low</span>
          <span style={{ color: '#f59e0b' }}>● Medium</span>
          <span style={{ color: '#ef4444' }}>● High</span>
        </div>
      </div>
    </div>
  );
};
