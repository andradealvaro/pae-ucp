'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { PrecipitationData, getRainfallColor } from '@/lib/meteorological';

interface Report {
  id: string;
  latitude: number;
  longitude: number;
  type: string;
  title: string;
  severity: string;
}

interface PrecipitationMapProps {
  stations: PrecipitationData[];
  reports: Report[];
}

const colorToRGB: Record<string, [number, number, number]> = {
  green: [34, 197, 94],
  yellow: [202, 138, 4],
  orange: [245, 127, 23],
  red: [239, 68, 68],
};

export default function PrecipitationMap({ stations, reports }: PrecipitationMapProps) {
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
      if (layer instanceof L.Marker || layer instanceof L.Circle) {
        mapRef.current!.removeLayer(layer);
      }
    });

    stations.forEach((station) => {
      const color = getRainfallColor(station.dailyRainfall);
      const [r, g, b] = colorToRGB[color];

      const circle = L.circle([station.latitude, station.longitude], {
        color: `rgb(${r}, ${g}, ${b})`,
        fill: true,
        fillColor: `rgb(${r}, ${g}, ${b})`,
        fillOpacity: 0.6,
        radius: 500,
        weight: 2,
      });

      circle.bindPopup(`
        <div class="p-2">
          <h3 class="font-bold">${station.stationName}</h3>
          <p class="text-sm">Precipitação 24h: <strong>${station.dailyRainfall.toFixed(1)}mm</strong></p>
          <p class="text-xs text-gray-600">Atualizado: ${new Date(station.timestamp).toLocaleTimeString('pt-BR')}</p>
        </div>
      `);

      circle.addTo(mapRef.current!);

      const marker = L.marker([station.latitude, station.longitude], {
        title: station.stationName,
      });

      marker.bindPopup(`
        <div class="p-2">
          <h3 class="font-bold">${station.stationName}</h3>
          <p class="text-sm">Precipitação 24h: <strong>${station.dailyRainfall.toFixed(1)}mm</strong></p>
          <p class="text-xs text-gray-600">Estação INMET</p>
        </div>
      `);

      marker.addTo(mapRef.current!);
    });

    reports.forEach((report) => {
      const marker = L.marker([report.latitude, report.longitude], {
        title: report.title,
        icon: L.icon({
          iconUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"%3E%3Ccircle cx="12" cy="12" r="10" stroke="orange" stroke-width="2"/%3E%3C/svg%3E',
          iconSize: [25, 25],
        }),
      });

      marker.bindPopup(`
        <div class="p-2">
          <h3 class="font-bold">${report.title}</h3>
          <p class="text-sm">${report.type} - ${report.severity}</p>
        </div>
      `);

      marker.addTo(mapRef.current!);
    });
  }, [stations, reports]);

  return (
    <div className="space-y-4">
      <div ref={containerRef} className="w-full h-96 rounded-lg overflow-hidden border border-gray-300" />
      <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
        <p className="font-semibold mb-2">Legenda:</p>
        <p>🟢 Círculos coloridos = Estações INMET (precipitação 24h)</p>
        <p>📍 Marcadores laranja = Eventos reportados</p>
      </div>
    </div>
  );
}
