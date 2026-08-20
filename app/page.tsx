'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Map as MapIcon, ListFilter, Waves, Mountain, Construction, Loader2 } from 'lucide-react';
import Header from '@/components/Header';
import WeatherDashboard from '@/components/WeatherDashboard';
import ReportForm from '@/components/ReportForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { FadeIn, StaggerGroup, StaggerItem } from '@/components/ui/motion';
import { PrecipitationData } from '@/lib/meteorological';

const PrecipitationMap = dynamic(() => import('@/components/PrecipitationMap'), {
  ssr: false,
  loading: () => <div className="h-[420px] bg-surface-elevated rounded-xl animate-pulse" />,
});

interface Report {
  id: string;
  latitude: number;
  longitude: number;
  type: string;
  title: string;
  severity: string;
}

const typeIcon = { flooding: Waves, landslide: Mountain, blockage: Construction };
const severityTone: Record<string, 'success' | 'warning' | 'danger'> = {
  low: 'success',
  medium: 'warning',
  high: 'warning',
  critical: 'danger',
};

export default function Home() {
  const [reports, setReports] = useState<Report[]>([]);
  const [weatherData, setWeatherData] = useState<PrecipitationData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reportsRes, weatherRes] = await Promise.all([
          fetch('/api/reports'),
          fetch('/api/weather'),
        ]);

        if (reportsRes.ok) setReports(await reportsRes.json());
        if (weatherRes.ok) {
          const data = await weatherRes.json();
          setWeatherData(data.data || []);
        }
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 300000);
    return () => clearInterval(interval);
  }, []);

  const handleReportSubmit = async () => {
    try {
      const response = await fetch('/api/reports');
      if (response.ok) setReports(await response.json());
    } catch (error) {
      console.error('Erro ao atualizar relatórios:', error);
    }
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-32 h-[480px] w-[480px] rounded-full bg-accent/25 blur-[120px] dark:bg-accent/10" />
        <div className="absolute -top-20 right-0 h-[420px] w-[420px] rounded-full bg-info/20 blur-[120px] dark:bg-info/10" />
        <div className="absolute top-[40%] left-1/3 h-[360px] w-[360px] rounded-full bg-warning/10 blur-[130px] dark:bg-warning/5" />
      </div>

      <Header />

      <main className="mx-auto max-w-7xl px-6 py-8">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-24 text-muted text-sm">
            <Loader2 className="h-4 w-4 animate-spin" />
            Carregando dados em tempo real...
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <FadeIn>
                <WeatherDashboard data={weatherData} />
              </FadeIn>

              <FadeIn delay={0.1}>
                <Card>
                  <CardHeader>
                    <CardTitle>
                      <MapIcon className="h-4 w-4 text-muted" />
                      Mapa integrado
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <PrecipitationMap stations={weatherData} reports={reports} />
                  </CardContent>
                </Card>
              </FadeIn>

              <FadeIn delay={0.15}>
                <Card>
                  <CardHeader>
                    <CardTitle>
                      <ListFilter className="h-4 w-4 text-muted" />
                      Últimos reportes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {reports.length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-6">
                        Nenhum reporte ainda
                      </p>
                    ) : (
                      <StaggerGroup className="space-y-3">
                        {reports.map((report) => {
                          const Icon = typeIcon[report.type as keyof typeof typeIcon] || Waves;
                          return (
                            <StaggerItem key={report.id}>
                              <div className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface-elevated p-3.5">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 border border-accent/20">
                                  <Icon className="h-4 w-4 text-accent" strokeWidth={2.25} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-2">
                                    <p className="text-sm font-medium truncate">{report.title}</p>
                                    <Badge tone={severityTone[report.severity]}>
                                      {report.severity}
                                    </Badge>
                                  </div>
                                  <p className="text-xs text-muted-foreground mt-1">
                                    {report.latitude.toFixed(4)}, {report.longitude.toFixed(4)}
                                  </p>
                                </div>
                              </div>
                            </StaggerItem>
                          );
                        })}
                      </StaggerGroup>
                    )}
                  </CardContent>
                </Card>
              </FadeIn>
            </div>

            <FadeIn delay={0.2}>
              <div className="lg:sticky lg:top-24">
                <ReportForm onSubmit={handleReportSubmit} />
              </div>
            </FadeIn>
          </div>
        )}
      </main>
    </div>
  );
}
