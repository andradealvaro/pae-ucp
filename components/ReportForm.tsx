'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Waves, Mountain, Construction, MapPin, Send, Loader2, CircleCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { cn } from '@/lib/cn';

interface ReportFormProps {
  onSubmit?: () => void;
}

const eventTypes = [
  { value: 'flooding', label: 'Alagamento', icon: Waves },
  { value: 'landslide', label: 'Deslizamento', icon: Mountain },
  { value: 'blockage', label: 'Obstrução', icon: Construction },
];

const severities = [
  { value: 'low', label: 'Baixa', color: 'bg-success' },
  { value: 'medium', label: 'Média', color: 'bg-warning' },
  { value: 'high', label: 'Alta', color: 'bg-orange-500' },
  { value: 'critical', label: 'Crítica', color: 'bg-danger' },
];

export default function ReportForm({ onSubmit }: ReportFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'flooding',
    latitude: '',
    longitude: '',
    severity: 'medium',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Erro ao enviar reporte');

      setFormData({
        title: '',
        description: '',
        type: 'flooding',
        latitude: '',
        longitude: '',
        severity: 'medium',
      });

      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);

      if (onSubmit) onSubmit();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-warning/10 text-warning">
            <MapPin className="h-3.5 w-3.5" strokeWidth={2.25} />
          </span>
          Reportar evento
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="rounded-lg border border-danger/20 bg-danger/10 px-3 py-2 text-xs text-danger"
            >
              {error}
            </motion.div>
          )}

          <div>
            <label className="block text-xs font-medium text-muted mb-2">Tipo de evento</label>
            <div className="grid grid-cols-3 gap-2">
              {eventTypes.map((type) => {
                const Icon = type.icon;
                const active = formData.type === type.value;
                return (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, type: type.value })}
                    className={cn(
                      'flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-xs font-medium transition-all',
                      active
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-border bg-surface-elevated text-muted hover:border-border hover:text-foreground'
                    )}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2.25} />
                    {type.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-muted mb-2">Título</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Ex: Alagamento na Rua Principal"
              className="w-full rounded-lg border border-border bg-surface-elevated px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-muted mb-2">Descrição</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Descreva o evento em detalhes"
              className="w-full rounded-lg border border-border bg-surface-elevated px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-muted mb-2">Severidade</label>
            <div className="grid grid-cols-4 gap-2">
              {severities.map((sev) => {
                const active = formData.severity === sev.value;
                return (
                  <button
                    key={sev.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, severity: sev.value })}
                    className={cn(
                      'flex flex-col items-center gap-1.5 rounded-lg border px-2 py-2 text-[11px] font-medium transition-all',
                      active
                        ? 'border-accent bg-accent/10 text-foreground'
                        : 'border-border bg-surface-elevated text-muted hover:text-foreground'
                    )}
                  >
                    <span className={cn('h-1.5 w-1.5 rounded-full', sev.color)} />
                    {sev.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-muted mb-2">Latitude</label>
              <input
                type="number"
                name="latitude"
                step="0.00001"
                value={formData.latitude}
                onChange={handleChange}
                required
                placeholder="-22.5054"
                className="w-full rounded-lg border border-border bg-surface-elevated px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-2">Longitude</label>
              <input
                type="number"
                name="longitude"
                step="0.00001"
                value={formData.longitude}
                onChange={handleChange}
                required
                placeholder="-43.1919"
                className="w-full rounded-lg border border-border bg-surface-elevated px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all"
              />
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileTap={{ scale: 0.98 }}
            className={cn(
              'w-full flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-all',
              success
                ? 'bg-success text-white'
                : 'bg-accent text-white hover:bg-accent-hover disabled:opacity-60'
            )}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Enviando...
              </>
            ) : success ? (
              <>
                <CircleCheck className="h-4 w-4" /> Reporte enviado
              </>
            ) : (
              <>
                <Send className="h-4 w-4" /> Enviar reporte
              </>
            )}
          </motion.button>
        </form>
      </CardContent>
    </Card>
  );
}
