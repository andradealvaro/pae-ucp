'use client';

import { useEffect, useState } from 'react';
import { PrecipitationData, generateWeatherAlert, getRainfallColor } from '@/lib/meteorological';

interface WeatherDashboardProps {
  data: PrecipitationData[];
}

export default function WeatherDashboard({ data }: WeatherDashboardProps) {
  const [alerts, setAlerts] = useState<Record<string, any>>({});

  useEffect(() => {
    const newAlerts: Record<string, any> = {};
    data.forEach((station) => {
      const alert = generateWeatherAlert(station.dailyRainfall);
      if (alert) {
        newAlerts[station.stationId] = alert;
      }
    });
    setAlerts(newAlerts);
  }, [data]);

  const maxRainfall = Math.max(...data.map((s) => s.dailyRainfall));
  const avgRainfall =
    data.reduce((sum, s) => sum + s.dailyRainfall, 0) / data.length;

  const criticalStations = data.filter((s) => s.dailyRainfall >= 20);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4">📊 Dashboard Meteorológico</h2>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded">
            <p className="text-sm text-gray-600">Precipitação Máxima</p>
            <p className="text-3xl font-bold text-blue-600">{maxRainfall.toFixed(1)}mm</p>
          </div>
          <div className="bg-blue-50 p-4 rounded">
            <p className="text-sm text-gray-600">Precipitação Média</p>
            <p className="text-3xl font-bold text-blue-600">{avgRainfall.toFixed(1)}mm</p>
          </div>
          <div className="bg-red-50 p-4 rounded">
            <p className="text-sm text-gray-600">Estações Críticas</p>
            <p className="text-3xl font-bold text-red-600">{criticalStations.length}</p>
          </div>
        </div>

        {criticalStations.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded p-4 mb-6">
            <h3 className="font-bold text-red-700 mb-2">⚠️ Alertas Críticos</h3>
            {criticalStations.map((station) => {
              const alert = alerts[station.stationId];
              return (
                <div key={station.stationId} className="text-sm text-red-700 mb-2">
                  <p className="font-semibold">{station.stationName}</p>
                  <p>{alert?.message} ({station.dailyRainfall.toFixed(1)}mm)</p>
                </div>
              );
            })}
          </div>
        )}

        <h3 className="font-bold text-lg mb-3">Estações de Monitoramento</h3>
        <div className="space-y-3">
          {data.map((station) => {
            const color = getRainfallColor(station.dailyRainfall);
            const colorMap = {
              green: 'bg-green-100 border-l-4 border-green-500',
              yellow: 'bg-yellow-100 border-l-4 border-yellow-500',
              orange: 'bg-orange-100 border-l-4 border-orange-500',
              red: 'bg-red-100 border-l-4 border-red-500',
            };

            return (
              <div key={station.stationId} className={`p-3 rounded ${colorMap[color]}`}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{station.stationName}</p>
                    <p className="text-xs text-gray-600">
                      {station.latitude.toFixed(4)}, {station.longitude.toFixed(4)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">
                      {station.dailyRainfall.toFixed(1)}mm
                    </p>
                    <p className="text-xs text-gray-600">24h</p>
                  </div>
                </div>
                {alerts[station.stationId] && (
                  <p className="text-xs mt-2 font-semibold">
                    {alerts[station.stationId].message}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="font-bold text-sm mb-2">Legenda de Cores</h3>
        <div className="grid grid-cols-4 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>&lt;5mm</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span>5-10mm</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span>10-20mm</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>&gt;20mm</span>
          </div>
        </div>
      </div>
    </div>
  );
}
