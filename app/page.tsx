'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Map from '@/components/Map';
import ReportForm from '@/components/ReportForm';

interface Report {
  id: string;
  latitude: number;
  longitude: number;
  type: string;
  title: string;
  severity: string;
}

export default function Home() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await fetch('/api/reports');
        if (response.ok) {
          const data = await response.json();
          setReports(data);
        }
      } catch (error) {
        console.error('Erro ao carregar relatórios:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const handleReportSubmit = () => {
    const fetchReports = async () => {
      try {
        const response = await fetch('/api/reports');
        if (response.ok) {
          const data = await response.json();
          setReports(data);
        }
      } catch (error) {
        console.error('Erro ao carregar relatórios:', error);
      }
    };

    fetchReports();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-4">Mapa de Eventos em Tempo Real</h2>
              {loading ? (
                <div className="h-96 flex items-center justify-center text-gray-500">
                  Carregando mapa...
                </div>
              ) : (
                <Map reports={reports} />
              )}
            </div>

            <div className="mt-8 bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-4">Últimos Reportes</h2>
              <div className="space-y-4">
                {reports.length === 0 ? (
                  <p className="text-gray-500">Nenhum reporte ainda</p>
                ) : (
                  reports.map((report) => (
                    <div
                      key={report.id}
                      className="border-l-4 border-blue-500 bg-gray-50 p-4 rounded"
                    >
                      <h3 className="font-bold">{report.title}</h3>
                      <p className="text-sm text-gray-600">
                        {report.type} - Severidade: {report.severity}
                      </p>
                      <p className="text-xs text-gray-500">
                        Coordenadas: {report.latitude.toFixed(4)}, {report.longitude.toFixed(4)}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div>
            <ReportForm onSubmit={handleReportSubmit} />
          </div>
        </div>
      </main>
    </div>
  );
}
