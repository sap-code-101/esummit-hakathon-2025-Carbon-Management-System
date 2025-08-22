'use client';

import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapComponentProps {
  onLocationSelect: (lat: number, lng: number) => void;
  initialLocation?: { lat: number; lng: number };
}

function LocationMarker({ onLocationSelect, initialLocation }: { onLocationSelect: (lat: number, lng: number) => void, initialLocation?: { lat: number; lng: number } }) {
  const [position, setPosition] = useState<L.LatLng | null>(initialLocation ? L.latLng(initialLocation.lat, initialLocation.lng) : null);

  useMapEvents({
    click(e: any) {
      setPosition(e.latlng);
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    },
  });

  return position === null ? null : (
    <Marker position={position} />
  );
}
-74.0060
function MapController({ center }: { center: [number, number] }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, 10);
  }, [map, center]);

  return null;
}

export default function MapComponent({ onLocationSelect, initialLocation }: MapComponentProps) {
  const mapRef = useRef<L.Map>(null);
  const center: [number, number] = initialLocation
    ? [initialLocation.lat, initialLocation.lng]
    : [20.2960, 85.8246]; // Default to NYC

  return (
    <div className="h-full w-full rounded-lg overflow-hidden border">
      <MapContainer
        ref={mapRef}
        center={center}
        zoom={10}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker initialLocation={initialLocation} onLocationSelect={onLocationSelect} />
        <MapController center={center} />
      </MapContainer>
    </div>
  );
}