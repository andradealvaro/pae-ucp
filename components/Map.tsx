'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface Report {
  id: string;
  latitude: number;
  longitude: number;
  type: string;
  title: string;
  severity: string;
}

interface MapProps {
  reports: Report[];
}

const iconMap = {
  flooding: '💧',
  landslide: '⛰️',
  blockage: '🚧',
  default: '📍',
};

export default function Map({ reports }: MapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    if (!mapRef.current) {
      mapRef.current = L.map(containerRef.current).setView([-22.5054, -43.1919], 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(mapRef.current);
    }

    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        mapRef.current!.removeLayer(layer);
      }
    });

    reports.forEach((report) => {
      const icon = (iconMap[report.type as keyof typeof iconMap] || iconMap.default);
      const marker = L.marker([report.latitude, report.longitude], {
        title: report.title,
      });

      marker.bindPopup(`
        <div class="p-2">
          <h3 class="font-bold">${report.title}</h3>
          <p class="text-sm">${report.type}</p>
          <p class="text-xs text-gray-600">Severidade: ${report.severity}</p>
        </div>
      `);

      marker.addTo(mapRef.current!);
    });
  }, [reports]);

  return (
    <div className="space-y-4">
      <div ref={containerRef} className="w-full h-96 rounded-lg overflow-hidden border border-gray-300" />
      <div className="text-sm text-gray-600">
        <p>💧 Alagamento | ⛰️ Deslizamento | 🚧 Obstrução</p>
      </div>
    </div>
  );
}
