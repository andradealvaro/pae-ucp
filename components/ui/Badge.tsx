import { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type Tone = 'default' | 'danger' | 'warning' | 'success' | 'info';

const toneStyles: Record<Tone, string> = {
  default: 'bg-surface-elevated text-muted border-border',
  danger: 'bg-danger/10 text-danger border-danger/20',
  warning: 'bg-warning/10 text-warning border-warning/20',
  success: 'bg-success/10 text-success border-success/20',
  info: 'bg-info/10 text-info border-info/20',
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

export function Badge({ tone = 'default', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium',
        toneStyles[tone],
        className
      )}
      {...props}
    />
  );
}
