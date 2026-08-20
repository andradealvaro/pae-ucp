'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { PrecipitationData, getRainfallColor } from '@/lib/meteorological';
import { useTheme } from '@/lib/theme';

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

const colorToRGB: Record<string, string> = {
  green: '#22c55e',
  yellow: '#f59e0b',
  orange: '#f97316',
  red: '#ef4444',
};

const reportColor: Record<string, string> = {
  flooding: '#3b82f6',
  landslide: '#f97316',
  blockage: '#a855f7',
};

function reportDivIcon(type: string) {
  const color = reportColor[type] || '#3b82f6';
  return L.divIcon({
    className: '',
    html: `<div style="
      width: 14px; height: 14px; border-radius: 50%;
      background: ${color};
      border: 2px solid rgba(255,255,255,0.9);
      box-shadow: 0 0 0 4px ${color}33, 0 2px 8px rgba(0,0,0,0.4);
    "></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}

const TILE_URLS = {
  light: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
};

export default function PrecipitationMap({ stations, reports }: PrecipitationMapProps) {
  const { theme } = useTheme();
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    if (!mapRef.current) {
      mapRef.current = L.map(containerRef.current, {
        zoomControl: true,
        attributionControl: true,
      }).setView([-22.5054, -43.1919], 13);
    }

    if (!tileLayerRef.current) {
      tileLayerRef.current = L.tileLayer(TILE_URLS[theme], {
        attribution: '© OpenStreetMap, © CARTO',
        maxZoom: 20,
        subdomains: 'abcd',
      }).addTo(mapRef.current);
    }

    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker || layer instanceof L.Circle) {
        mapRef.current!.removeLayer(layer);
      }
    });

    stations.forEach((station) => {
      const color = getRainfallColor(station.dailyRainfall);
      const hex = colorToRGB[color];

      L.circle([station.latitude, station.longitude], {
        color: hex,
        fill: true,
        fillColor: hex,
        fillOpacity: 0.12,
        radius: 600,
        weight: 1.5,
        opacity: 0.5,
      }).addTo(mapRef.current!);

      const marker = L.marker([station.latitude, station.longitude], {
        icon: L.divIcon({
          className: '',
          html: `<div style="
            width: 12px; height: 12px; border-radius: 50%;
            background: ${hex};
            border: 2px solid rgba(255,255,255,0.9);
            box-shadow: 0 0 0 3px ${hex}40, 0 2px 6px rgba(0,0,0,0.5);
          "></div>`,
          iconSize: [12, 12],
          iconAnchor: [6, 6],
        }),
      });

      marker.bindPopup(`
        <div style="font-family: inherit; min-width: 160px;">
          <p style="font-weight: 600; font-size: 13px; margin: 0 0 4px;">${station.stationName}</p>
          <p style="font-size: 12px; margin: 0; opacity: 0.8;">Precipitação 24h: <strong>${station.dailyRainfall.toFixed(1)}mm</strong></p>
          <p style="font-size: 11px; margin: 4px 0 0; opacity: 0.5;">Estação INMET</p>
        </div>
      `);

      marker.addTo(mapRef.current!);
    });

    reports.forEach((report) => {
      const marker = L.marker([report.latitude, report.longitude], {
        icon: reportDivIcon(report.type),
      });

      marker.bindPopup(`
        <div style="font-family: inherit; min-width: 160px;">
          <p style="font-weight: 600; font-size: 13px; margin: 0 0 4px;">${report.title}</p>
          <p style="font-size: 12px; margin: 0; opacity: 0.8; text-transform: capitalize;">${report.type} · ${report.severity}</p>
        </div>
      `);

      marker.addTo(mapRef.current!);
    });
  }, [stations, reports, theme]);

  useEffect(() => {
    if (!tileLayerRef.current) return;
    tileLayerRef.current.setUrl(TILE_URLS[theme]);
  }, [theme]);

  return (
    <div className="relative isolate z-0">
      <div
        ref={containerRef}
        className="w-full h-[420px] rounded-xl overflow-hidden border border-border-subtle"
      />
      <div className="absolute bottom-3 left-3 z-[400] flex flex-wrap gap-2 rounded-lg border border-border bg-surface/90 backdrop-blur-md px-3 py-2 text-xs">
        <span className="flex items-center gap-1.5 text-muted">
          <span className="h-2 w-2 rounded-full bg-blue-500" /> Alagamento
        </span>
        <span className="flex items-center gap-1.5 text-muted">
          <span className="h-2 w-2 rounded-full bg-orange-500" /> Deslizamento
        </span>
        <span className="flex items-center gap-1.5 text-muted">
          <span className="h-2 w-2 rounded-full bg-purple-500" /> Obstrução
        </span>
      </div>
    </div>
  );
}
