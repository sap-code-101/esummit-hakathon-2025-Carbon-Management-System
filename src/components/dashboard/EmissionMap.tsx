'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface EmissionMapProps {
  lat: number;
  lon: number;
}

export function EmissionMap({ lat, lon }: EmissionMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Cleanup existing map
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
    }

    // Create new map
    const map = L.map(mapRef.current).setView([lat, lon], 10);
    mapInstanceRef.current = map;

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Add center marker
    L.marker([lat, lon])
      .addTo(map)
      .bindPopup(`Location: ${lat.toFixed(4)}, ${lon.toFixed(4)}`);

    // Generate mock heat map data points around the location
    const heatData: [number, number, number][] = [];
    for (let i = 0; i < 100; i++) {
      const offsetLat = lat + (Math.random() - 0.5) * 0.1;
      const offsetLon = lon + (Math.random() - 0.5) * 0.1;
      const intensity = Math.random() * 100;
      heatData.push([offsetLat, offsetLon, intensity]);
    }

    // Add heat map circles to simulate emission hotspots
    heatData.forEach(([heatLat, heatLon, intensity]) => {
      const color = intensity > 70 ? '#EF4444' : intensity > 40 ? '#F97316' : '#10B981';
      const radius = Math.max(100, intensity * 50);

      L.circle([heatLat, heatLon], {
        color: color,
        fillColor: color,
        fillOpacity: 0.3,
        radius: radius,
        weight: 1,
      }).addTo(map).bindPopup(`Emission Level: ${intensity.toFixed(1)}`);
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lat, lon]);

  return (
    <div
      ref={mapRef}
      className="w-full h-96 rounded-lg border border-gray-200 bg-gray-100"
      style={{ minHeight: '384px' }}
    />
  );
}