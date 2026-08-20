'use client';

import { motion } from 'framer-motion';
import { ShieldAlert, ActivitySquare } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 border-b border-border-subtle bg-background/60 backdrop-blur-xl"
    >
      <div className="h-[3px] w-full bg-gradient-to-r from-accent via-info to-warning" />

      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-info shadow-[0_2px_10px_-2px_rgba(29,78,216,0.5)]">
            <ShieldAlert className="h-4.5 w-4.5 text-white" strokeWidth={2.25} />
          </div>
          <div>
            <h1 className="text-[15px] font-semibold tracking-tight leading-none">
              SOS Petrópolis
            </h1>
            <p className="text-xs text-muted mt-1">Mapeamento de risco em tempo real</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
            <ActivitySquare className="h-3.5 w-3.5" strokeWidth={2.25} />
            Monitoramento contínuo
          </div>
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}
