'use client';

import { useEffect, useState } from 'react';
import { CloudRain, Droplets, TriangleAlert, Activity } from 'lucide-react';
import { PrecipitationData, generateWeatherAlert, getRainfallColor, WeatherAlert } from '@/lib/meteorological';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { StaggerGroup, StaggerItem } from '@/components/ui/motion';

interface WeatherDashboardProps {
  data: PrecipitationData[];
}

const colorTone: Record<string, 'success' | 'warning' | 'danger'> = {
  green: 'success',
  yellow: 'warning',
  orange: 'warning',
  red: 'danger',
};

const barColor: Record<string, string> = {
  green: 'bg-success',
  yellow: 'bg-warning',
  orange: 'bg-warning',
  red: 'bg-danger',
};

export default function WeatherDashboard({ data }: WeatherDashboardProps) {
  const [alerts, setAlerts] = useState<Record<string, WeatherAlert>>({});

  useEffect(() => {
    const newAlerts: Record<string, WeatherAlert> = {};
    data.forEach((station) => {
      const alert = generateWeatherAlert(station.dailyRainfall);
      if (alert) newAlerts[station.stationId] = alert;
    });
    setAlerts(newAlerts);
  }, [data]);

  if (data.length === 0) return null;

  const maxRainfall = Math.max(...data.map((s) => s.dailyRainfall));
  const avgRainfall = data.reduce((sum, s) => sum + s.dailyRainfall, 0) / data.length;
  const criticalStations = data.filter((s) => s.dailyRainfall >= 20);
  const maxScale = Math.max(maxRainfall, 20);

  const stats = [
    {
      label: 'Precipitação máxima',
      value: `${maxRainfall.toFixed(1)}mm`,
      icon: CloudRain,
      tone: 'text-accent',
      bg: 'bg-accent/10 border-accent/20',
    },
    {
      label: 'Precipitação média',
      value: `${avgRainfall.toFixed(1)}mm`,
      icon: Droplets,
      tone: 'text-info',
      bg: 'bg-info/10 border-info/20',
    },
    {
      label: 'Estações críticas',
      value: String(criticalStations.length),
      icon: TriangleAlert,
      tone: criticalStations.length > 0 ? 'text-danger' : 'text-muted',
      bg: criticalStations.length > 0 ? 'bg-danger/10 border-danger/20' : 'bg-surface-elevated border-border',
    },
  ];

  return (
    <div className="space-y-4">
      <StaggerGroup className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <StaggerItem key={stat.label}>
            <Card className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-muted font-medium">{stat.label}</span>
                <div className={`flex h-7 w-7 items-center justify-center rounded-lg border ${stat.bg}`}>
                  <stat.icon className={`h-3.5 w-3.5 ${stat.tone}`} strokeWidth={2.25} />
                </div>
              </div>
              <p className="text-2xl font-semibold tracking-tight tabular-nums">{stat.value}</p>
            </Card>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {criticalStations.length > 0 && (
        <StaggerGroup>
          <StaggerItem>
            <Card className="border-danger/20 bg-danger/5">
              <CardHeader className="border-b-danger/10">
                <CardTitle className="text-danger">
                  <TriangleAlert className="h-4 w-4" />
                  Alertas críticos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-4">
                {criticalStations.map((station) => (
                  <div key={station.stationId} className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium">{station.stationName}</p>
                      <p className="text-xs text-muted mt-0.5">
                        {alerts[station.stationId]?.message}
                      </p>
                    </div>
                    <Badge tone="danger">{station.dailyRainfall.toFixed(1)}mm</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </StaggerItem>
        </StaggerGroup>
      )}

      <Card>
        <CardHeader>
          <CardTitle>
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-success/10 text-success">
              <Activity className="h-3.5 w-3.5" strokeWidth={2.25} />
            </span>
            Estações de monitoramento
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.map((station) => {
            const color = getRainfallColor(station.dailyRainfall);
            const pct = Math.min((station.dailyRainfall / maxScale) * 100, 100);

            return (
              <div key={station.stationId}>
                <div className="flex items-center justify-between mb-1.5">
                  <div>
                    <p className="text-sm font-medium">{station.stationName}</p>
                    <p className="text-xs text-muted-foreground">
                      {station.latitude.toFixed(4)}, {station.longitude.toFixed(4)}
                    </p>
                  </div>
                  <Badge tone={colorTone[color]}>{station.dailyRainfall.toFixed(1)}mm</Badge>
                </div>
                <div className="h-1.5 w-full rounded-full bg-surface-elevated overflow-hidden">
                  <div
                    className={`h-full rounded-full ${barColor[color]} transition-all duration-700 ease-out`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
